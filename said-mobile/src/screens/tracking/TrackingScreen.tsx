import React, { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { Screen } from '../../components/ui/Screen';
import { LoadingBlock, ErrorBlock, EmptyBlock } from '../../components/ui/StateBlock';
import { taskService } from '../../services/taskService';
import { RegistroHistorial } from '../../types/models';
import { colors } from '../../theme/colors';
import { formatDate } from '../../utils/format';

export function TrackingScreen() {
  const [items, setItems] = useState<RegistroHistorial[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const load = async () => { setError(null); try { setItems(await taskService.history()); } catch(e:any){ setError(e?.message ?? 'Error'); } finally { setLoading(false); } };
  useEffect(()=>{load();},[]);
  const total = items.length;
  const enProceso = items.filter(i=>i.estado==='en_proceso').length;
  const terminadas = items.filter(i=>i.estado==='terminada').length;
  return <Screen>
    <Text style={{color:colors.text,fontSize:28,fontWeight:'800'}}>Seguimiento</Text>
    {loading?<LoadingBlock/>:error?<ErrorBlock text={error} onRetry={load}/>:<>
      <View style={{flexDirection:'row',gap:10}}><Stat label="Registro de historial" value={total}/><Stat label="Cambios a en proceso" value={enProceso}/></View>
      <Stat label="Cambios a Terminada" value={terminadas}/>
      <Text style={{color:'#fff',fontSize:20,fontWeight:'800',marginTop:8}}>Bitácora de cambios</Text>
      {items.length?items.slice(0,20).map(h=><View key={h.id_historial} style={{backgroundColor:colors.surface,borderColor:colors.surfaceBorder,borderWidth:1,borderRadius:16,padding:14,gap:4}}>
        <Text style={{color:'#fff',fontWeight:'800'}}>{h.titulo_tarea ?? `Tarea ${h.id_tarea}`}</Text>
        <Text style={{color:colors.textMuted}}>{h.estado} · {h.prioridad} · {formatDate(h.fecha)}</Text>
        {h.observacion ? <Text style={{color:'#fff'}}>{h.observacion}</Text> : null}
      </View>):<EmptyBlock text="No hay historial todavía."/>}
    </>}
  </Screen>;
}
function Stat({label,value}:{label:string;value:number}){ return <View style={{flex:1,backgroundColor:colors.surface,borderColor:colors.surfaceBorder,borderWidth:1,borderRadius:16,padding:14}}><Text style={{color:'#fff',fontSize:28,fontWeight:'800'}}>{value}</Text><Text style={{color:'#fff'}}>{label}</Text></View>; }
