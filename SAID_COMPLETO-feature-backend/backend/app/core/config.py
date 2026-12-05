"""
Configuración central de la aplicación.

Toda la configuración se lee de variables de entorno (archivo .env en la
raíz de /backend). Mantener la configuración en un solo lugar facilita
mover el proyecto entre entornos (local, pruebas, producción) sin tocar
el código.
"""
from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    # Base de datos
    # En local se usan las variables DB_*. En producción (Render, Railway,
    # Neon, etc.) basta con definir DATABASE_URL con la cadena de conexión
    # completa que entrega el proveedor.
    database_url: str | None = None

    db_host: str = "localhost"
    db_port: int = 5432
    db_name: str = "SAID_DB"
    db_user: str = "postgres"
    db_password: str = "Sena1234"
    db_connect_timeout: int = 10

    # Seguridad
    secret_key: str = "clave-de-desarrollo-cambiar-en-produccion"
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 480

    # CORS
    frontend_origins: str = "http://localhost:5173,http://127.0.0.1:5173"

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")

    @property
    def cors_origins(self) -> list[str]:
        return [origin.strip() for origin in self.frontend_origins.split(",") if origin.strip()]

    @property
    def postgres_dsn(self) -> str | None:
        """Devuelve DATABASE_URL normalizada para psycopg2, si está definida."""
        if not self.database_url:
            return None
        dsn = self.database_url.strip()

        # Si pegaron la línea completa del .env ("DATABASE_URL=postgresql://...")
        # en el campo del panel, se quita el prefijo.
        if dsn.lower().startswith("database_url="):
            dsn = dsn.split("=", 1)[1].strip()

        # Si el valor llegó entre comillas (por ejemplo al pegarlo en un panel
        # web), se quitan para que psycopg2 lo interprete bien.
        if len(dsn) >= 2 and dsn[0] == dsn[-1] and dsn[0] in "\"'":
            dsn = dsn[1:-1].strip()

        # Algunos proveedores entregan "postgres://" y psycopg2 espera
        # "postgresql://". Ambas son válidas, pero se normaliza por seguridad.
        if dsn.startswith("postgres://"):
            dsn = "postgresql://" + dsn[len("postgres://"):]
        return dsn


@lru_cache
def get_settings() -> Settings:
    """Cachea la configuración para no releer el .env en cada request."""
    return Settings()
