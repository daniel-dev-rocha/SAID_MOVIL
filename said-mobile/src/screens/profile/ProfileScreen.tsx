import React from 'react';
import { Alert, Text, View } from 'react-native';
import { Screen } from '../../components/ui/Screen';
import { AppButton } from '../../components/ui/AppButton';
import { useAuth } from '../../context/AuthContext';
import { colors } from '../../theme/colors';

export function ProfileScreen() {
  const { user, logout } = useAuth();
  return <Screen>
    <View style={{ alignItems:'center', gap:8, marginTop:12 }}>
      <View style={{ width:110,height:110,borderRadius:55,backgroundColor:'#11118A',borderWidth:2,borderColor:colors.surfaceBorder,alignItems:'center',justifyContent:'center' }}><Text style={{fontSize:42}}>👤</Text></View>
      <Text style={{color:'#fff',fontSize:28,fontWeight:'800'}}>{user?.nombre_usuario} {user?.apellido_usuario}</Text>
      <Text style={{color:colors.textMuted}}>{user?.correo_usuario}</Text>
    </View>
    <AppButton title="Cerrar sesión" onPress={() => Alert.alert('Cerrar sesión','¿Deseas salir?', [{text:'Cancelar',style:'cancel'},{text:'Salir',style:'destructive',onPress:()=>void logout()}])} />
  </Screen>;
}
