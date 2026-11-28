import React, { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { Screen } from '../../components/ui/Screen';
import { LoadingBlock, ErrorBlock, EmptyBlock } from '../../components/ui/StateBlock';
import { notificationService } from '../../services/notificationService';
import { Notificacion } from '../../types/models';
import { colors } from '../../theme/colors';
import { formatDate } from '../../utils/format';

export function NotificationsScreen() {
  const [items, setItems] = useState<Notificacion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const load = async () => { setError(null); try { setItems(await notificationService.list(false)); } catch(e:any){ setError(e?.message ?? 'Error'); } finally { setLoading(false); } };
  useEffect(()=>{load();},[]);
  return <Screen>
    <Text style={{color:colors.text,fontSize:28,fontWeight:'800'}}>Notificaciones</Text>
    {loading?<LoadingBlock/>:error?<ErrorBlock text={error} onRetry={load}/>:items.length?items.map(n=>(
      <View key={n.id_notificacion} style={{backgroundColor:colors.surface,borderColor:colors.surfaceBorder,borderWidth:1,borderRadius:16,padding:14,gap:4}}>
        <Text style={{color:'#fff',fontWeight:'800'}}>{n.titulo_tarea ?? 'Tarea'}</Text>
        <Text style={{color:'#fff'}}>{n.texto}</Text>
        <Text style={{color:colors.textMuted}}>{formatDate(n.fecha)} · {n.periodicidad} · {n.activa ? 'Activa' : 'Inactiva'}</Text>
      </View>
    )):<EmptyBlock text="No tienes notificaciones." />}
  </Screen>;
}
