import React, { useState } from 'react';
import { Alert, Text, View } from 'react-native';
import { Screen } from '../../components/ui/Screen';
import { AppInput } from '../../components/ui/AppInput';
import { AppButton } from '../../components/ui/AppButton';
import { useAuth } from '../../context/AuthContext';
import { colors } from '../../theme/colors';
import { apiErrorMessage } from '../../utils/apiError';

export function LoginScreen({ navigation }: any) {
  const { login } = useAuth();
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [loading, setLoading] = useState(false);

  const onLogin = async () => {
    if (!correo || !contrasena) return Alert.alert('Faltan datos', 'Ingresa correo y contraseña.');
    setLoading(true);
    try { await login(correo.trim(), contrasena); }
    catch (e: any) { Alert.alert('No se pudo iniciar sesión', apiErrorMessage(e, 'Verifica tus datos o la conexión.')); }
    finally { setLoading(false); }
  };

  return (
    <Screen>
      <View style={{ marginTop: 40, gap: 8 }}>
        <Text style={{ color: colors.text, fontSize: 36, fontWeight: '800', textAlign: 'center' }}>SAID</Text>
        <Text style={{ color: colors.textMuted, textAlign: 'center', marginBottom: 20 }}>Sistema de Aprendizaje Interactivo Digital</Text>
      </View>
      <AppInput label="Correo" value={correo} onChangeText={setCorreo} placeholder="correo@ejemplo.com" keyboardType="email-address" />
      <AppInput label="Contraseña" value={contrasena} onChangeText={setContrasena} placeholder="Mínimo 6 caracteres" secureTextEntry />
      <AppButton title={loading ? 'Ingresando...' : 'Iniciar sesión'} onPress={onLogin} />
      <AppButton title="Crear cuenta" variant="ghost" onPress={() => navigation.navigate('Register')} />
    </Screen>
  );
}
