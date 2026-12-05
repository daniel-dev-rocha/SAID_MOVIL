"""
Capa de acceso a la conexión de PostgreSQL usando psycopg2.

Se usa un pool de conexiones (ThreadedConnectionPool) para no abrir/cerrar
una conexión TCP en cada request, y un context manager (`get_cursor`) que
garantiza que la conexión siempre se devuelva al pool -incluso si ocurre
un error- y que los cambios se confirmen (commit) o se reviertan
(rollback) de forma consistente.

En producción se puede configurar la conexión con una sola variable
`DATABASE_URL` (la entregan Neon, Render, Railway, Supabase, etc.). Si no
existe, se usan las variables DB_HOST, DB_PORT, DB_NAME, DB_USER y
DB_PASSWORD pensadas para desarrollo local.
"""
from contextlib import contextmanager

import psycopg2
import psycopg2.extras
from psycopg2.pool import ThreadedConnectionPool

from app.core.config import get_settings

settings = get_settings()

_pool: ThreadedConnectionPool | None = None


def _connection_kwargs() -> dict:
    """Argumentos de conexión: DATABASE_URL si existe, si no DB_* locales."""
    dsn = settings.postgres_dsn
    if dsn:
        return {"dsn": dsn, "connect_timeout": settings.db_connect_timeout}
    return {
        "host": settings.db_host,
        "port": settings.db_port,
        "dbname": settings.db_name,
        "user": settings.db_user,
        "password": settings.db_password,
        "connect_timeout": settings.db_connect_timeout,
    }


def init_pool(minconn: int = 1, maxconn: int = 5) -> None:
    """Crea el pool de conexiones. Se llama una vez al iniciar la app."""
    global _pool
    if _pool is None:
        _pool = ThreadedConnectionPool(minconn, maxconn, **_connection_kwargs())


def close_pool() -> None:
    """Cierra todas las conexiones del pool. Se llama al apagar la app."""
    global _pool
    if _pool is not None:
        _pool.closeall()
        _pool = None


def _acquire_connection():
    """
    Entrega una conexión sana del pool.

    Las bases de datos administradas (por ejemplo Neon) suspenden las
    conexiones inactivas; si el pool conserva una conexión muerta el
    primer request fallaría. Por eso se valida con `SELECT 1` y, si está
    rota, se descarta y se reintenta una vez.
    """
    global _pool
    if _pool is None:
        init_pool()

    last_error: Exception | None = None
    for _ in range(2):
        conn = _pool.getconn()
        try:
            with conn.cursor() as cursor:
                cursor.execute("SELECT 1")
            conn.rollback()
            return conn
        except psycopg2.Error as exc:
            last_error = exc
            _pool.putconn(conn, close=True)

    raise last_error or RuntimeError("No se pudo obtener una conexión a PostgreSQL")


@contextmanager
def get_cursor(commit: bool = False):
    """
    Entrega un cursor tipo diccionario (cada fila se puede leer como
    fila["columna"]) tomado del pool de conexiones.

    Uso:
        with get_cursor(commit=True) as cur:
            cur.execute("INSERT INTO ...")
    """
    conn = _acquire_connection()
    try:
        cursor = conn.cursor(cursor_factory=psycopg2.extras.RealDictCursor)
        try:
            yield cursor
            if commit:
                conn.commit()
            else:
                conn.rollback()
        except Exception:
            conn.rollback()
            raise
        finally:
            cursor.close()
    finally:
        _pool.putconn(conn)
