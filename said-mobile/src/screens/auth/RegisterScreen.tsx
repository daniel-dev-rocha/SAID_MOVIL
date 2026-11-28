import React, { useState } from 'react';
import { Alert } from 'react-native';
import { Screen } from '../../components/ui/Screen';
import { AppInput } from '../../components/ui/AppInput';
import { AppButton } from '../../components/ui/AppButton';
import { useAuth } from '../../context/AuthContext';

export function RegisterScreen() {
  const { register } = useAuth();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ nombre_usuario: '', apellido_usuario: '', correo_usuario: '', contrasena: '' });
  const set = (k: string, v: string) => setForm((s) => ({ ...s, [k]: v }));

  const submit = async () => {
    if (loading) return;
    const payload = {
      nombre_usuario: form.nombre_usuario.trim(),
      apellido_usuario: form.apellido_usuario.trim(),
      correo_usuario: form.correo_usuario.trim().toLowerCase(),
      contrasena: form.contrasena,
    };
    if (Object.values(payload).some((v) => !v)) return Alert.alert('Faltan datos', 'Completa todos los campos.');
    if (payload.contrasena.length < 6) return Alert.alert('Contraseña', 'Debe tener mínimo 6 caracteres.');
    setLoading(true);
    try {
      await register(payload);
    } catch (e: any) {
      const detail = e?.response?.data?.detail;
      const msg = typeof detail === 'string'
        ? detail
        : Array.isArray(detail)
          ? detail.map((d: any) => d?.msg ?? JSON.stringify(d)).join('\n')
          : e?.message ?? 'Revisa los datos o la conexión con el backend.';
      Alert.alert('No se pudo registrar', msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <AppInput label="Nombre" value={form.nombre_usuario} onChangeText={(v: string) => set('nombre_usuario', v)} />
      <AppInput label="Apellido" value={form.apellido_usuario} onChangeText={(v: string) => set('apellido_usuario', v)} />
      <AppInput label="Correo" value={form.correo_usuario} onChangeText={(v: string) => set('correo_usuario', v)} keyboardType="email-address" autoCapitalize="none" />
      <AppInput label="Contraseña" value={form.contrasena} onChangeText={(v: string) => set('contrasena', v)} secureTextEntry />
      <AppButton title={loading ? 'Registrando...' : 'Registrarme'} onPress={submit} loading={loading} disabled={loading} />
    </Screen>
  );
}
