import React, { useEffect, useState } from 'react';
import { Alert, Text, View } from 'react-native';
import { Screen } from '../../components/ui/Screen';
import { AppInput } from '../../components/ui/AppInput';
import { AppButton } from '../../components/ui/AppButton';
import { EmptyBlock } from '../../components/ui/StateBlock';
import { notesMock } from '../../services/mocks/notes.mock';
import { Nota } from '../../types/models';
import { colors } from '../../theme/colors';
import { formatDate } from '../../utils/format';
import { useAuth } from '../../context/AuthContext';

export function NotesScreen() {
  const { user } = useAuth();
  const [notes, setNotes] = useState<Nota[]>([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const load = async () => setNotes(await notesMock.list());
  useEffect(() => { load(); }, []);

  const add = async () => {
    if (!title.trim() || !content.trim()) return Alert.alert('Faltan datos', 'Título y contenido son obligatorios.');
    await notesMock.save({ id_usuario: user?.id_usuario ?? 1, titulo: title.trim(), contenido: content.trim(), color_categoria: '#3B82F6', categoria: 'General' });
    setTitle(''); setContent(''); load();
  };

  return <Screen>
    <Text style={{ color: colors.text, fontSize: 28, fontWeight:'800' }}>Notas</Text>
    <Text style={{ color: colors.warning }}>Fuente temporal: mock local (G-1), hasta crear /api/notas en backend.</Text>
    <AppInput label="Título" value={title} onChangeText={setTitle} />
    <AppInput label="Contenido" value={content} onChangeText={setContent} />
    <AppButton title="Crear nota" onPress={add} />
    {notes.length ? notes.map(n => <View key={n.id_nota} style={{ backgroundColor: colors.surface, borderColor: colors.surfaceBorder, borderWidth:1,borderRadius:16,padding:14,gap:4 }}>
      <Text style={{ color:'#fff', fontWeight:'800', fontSize:18 }}>{n.titulo}</Text>
      <Text style={{ color:'#fff' }}>{n.contenido}</Text>
      <Text style={{ color: colors.textMuted }}>{formatDate(n.fecha_creacion)}</Text>
    </View>) : <EmptyBlock text="No tienes notas." />}
  </Screen>;
}
