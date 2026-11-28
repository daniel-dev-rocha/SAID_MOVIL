import React, { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Screen } from '../../components/ui/Screen';
import { LoadingBlock, ErrorBlock, EmptyBlock } from '../../components/ui/StateBlock';
import { TaskCard } from '../../components/tasks/TaskCard';
import { taskService } from '../../services/taskService';
import { Tarea } from '../../types/models';
import { colors } from '../../theme/colors';

const DAYS = [1,3,7,15];
export function RemindersScreen({ navigation }: any) {
  const [days, setDays] = useState(3);
  const [tasks, setTasks] = useState<Tarea[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const load = async (d=days) => { setError(null); setLoading(true); try { setTasks(await taskService.upcoming(d)); } catch(e:any){ setError(e?.message ?? 'Error'); } finally { setLoading(false); } };
  useEffect(()=>{load();},[days]);
  return <Screen>
    <Text style={{ color: colors.text, fontSize: 28, fontWeight:'800' }}>Recordatorios</Text>
    <View style={{ flexDirection:'row', gap:8, flexWrap:'wrap' }}>{DAYS.map(d => <Pressable key={d} onPress={()=>setDays(d)} style={{ paddingHorizontal:12,paddingVertical:8,borderRadius:999, backgroundColor: days===d?colors.primary:colors.surface, borderWidth:1,borderColor:colors.surfaceBorder }}><Text style={{color:'#fff'}}>{d} Día{d>1?'s':''}</Text></Pressable>)}</View>
    {loading?<LoadingBlock/>:error?<ErrorBlock text={error} onRetry={()=>load()}/>:tasks.length?tasks.map(t=><TaskCard key={t.id_tarea} task={t} onPress={()=>navigation.navigate('TaskDetail',{id:t.id_tarea})}/>):<EmptyBlock text="No hay tareas próximas a vencer en este rango."/>}
  </Screen>;
}
