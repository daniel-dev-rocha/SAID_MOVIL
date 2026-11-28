import React, { useEffect, useState } from 'react';
import { Alert, Pressable, Text, View } from 'react-native';
import { Screen } from '../../components/ui/Screen';
import { AppInput } from '../../components/ui/AppInput';
import { AppButton } from '../../components/ui/AppButton';
import { LoadingBlock, ErrorBlock, EmptyBlock } from '../../components/ui/StateBlock';
import { categoryService } from '../../services/categoryService';
import { Categoria } from '../../types/models';
import { colors } from '../../theme/colors';

const PALETTE = ['#EF4444','#F59E0B','#22C55E','#3B82F6','#EC4899','#A855F7','#14B8A6'];

export function SettingsScreen() {
  const [cats, setCats] = useState<Categoria[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [color, setColor] = useState(PALETTE[3]);
  const load = async () => { setError(null); try { setCats(await categoryService.list()); } catch(e:any){ setError(e?.message ?? 'Error'); } finally { setLoading(false); } };
  useEffect(()=>{load();},[]);

  const create = async () => {
    if (!name.trim()) return Alert.alert('Nombre requerido','Escribe el nombre de la categoría.');
    try { await categoryService.create({ descripcion: name.trim(), color_categoria: color }); setName(''); load(); } catch(e:any){ Alert.alert('Error', e?.response?.data?.detail ?? 'No se pudo crear.'); }
  };
  const remove = (c: Categoria) => Alert.alert('Eliminar categoría','¿Deseas eliminar esta categoría?', [{text:'Cancelar',style:'cancel'},{text:'Eliminar',style:'destructive',onPress:async()=>{ try{await categoryService.remove(c.id_tipo_tarea); load();}catch(e:any){Alert.alert('No se pudo eliminar', e?.response?.data?.detail ?? 'Puede estar en uso.');}}}]);

  return <Screen>
    <Text style={{color:colors.text,fontSize:28,fontWeight:'800'}}>Configuración</Text>
    <View style={{backgroundColor:colors.surface,borderColor:colors.surfaceBorder,borderWidth:1,borderRadius:16,padding:14,gap:10}}>
      <Text style={{color:'#fff',fontWeight:'800',fontSize:18}}>Categorías</Text>
      <AppInput placeholder="Nombre de la categoría" value={name} onChangeText={setName} />
      <View style={{flexDirection:'row',gap:8,flexWrap:'wrap'}}>{PALETTE.map(p => <Pressable key={p} onPress={()=>setColor(p)} style={{width:34,height:34,borderRadius:17,backgroundColor:p,borderWidth: color===p?3:1,borderColor:'#fff'}} />)}</View>
      <AppButton title="+ Crear" onPress={create} />
    </View>
    {loading?<LoadingBlock/>:error?<ErrorBlock text={error} onRetry={load}/>:cats.length?cats.map(c=><View key={c.id_tipo_tarea} style={{flexDirection:'row',alignItems:'center',gap:10,backgroundColor:colors.surface,borderColor:colors.surfaceBorder,borderWidth:1,borderRadius:14,padding:12}}>
      <View style={{width:14,height:14,borderRadius:7,backgroundColor:c.color_categoria}} />
      <Text style={{color:'#fff',flex:1,fontWeight:'600'}}>{c.descripcion}</Text>
      <Pressable onPress={()=>remove(c)}><Text style={{color:'#fff',fontSize:18}}>🗑</Text></Pressable>
    </View>):<EmptyBlock text="Crea tu primera categoría."/>}
  </Screen>;
}
