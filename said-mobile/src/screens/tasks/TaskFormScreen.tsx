import React, { useEffect, useMemo, useState } from 'react';
import { Alert, Modal, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { Screen } from '../../components/ui/Screen';
import { AppInput } from '../../components/ui/AppInput';
import { AppButton } from '../../components/ui/AppButton';
import { LoadingBlock, ErrorBlock } from '../../components/ui/StateBlock';
import { categoryService } from '../../services/categoryService';
import { taskService } from '../../services/taskService';
import { Categoria, EstadoTarea, Prioridad } from '../../types/models';
import { colors } from '../../theme/colors';

const PRIORITIES: Prioridad[] = ['alta', 'media', 'baja'];
const STATUSES: { label: string; value: EstadoTarea }[] = [{ label: 'Pendiente', value: 'pendiente' }, { label: 'En proceso', value: 'en_proceso' }, { label: 'Terminada', value: 'terminada' }];
const PALETTE = ['#EF4444', '#F59E0B', '#22C55E', '#3B82F6', '#EC4899', '#A855F7'];

function toLocalDateInput(d: Date) { const y = d.getFullYear(); const m = String(d.getMonth() + 1).padStart(2, '0'); const day = String(d.getDate()).padStart(2, '0'); return `${y}-${m}-${day}`; }
function toLocalTimeInput(d: Date) { return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; }
function mergeDateTime(datePart: Date, timePart: Date) { const d = new Date(datePart); d.setHours(timePart.getHours(), timePart.getMinutes(), 0, 0); return d; }

export function TaskFormScreen({ navigation, route }: any) {
  const id = route.params?.id as number | undefined;
  const editing = !!id;
  const [loading, setLoading] = useState(!!id);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cats, setCats] = useState<Categoria[]>([]);
  const [catModal, setCatModal] = useState(false);
  const [newCatName, setNewCatName] = useState('');
  const [newCatColor, setNewCatColor] = useState(PALETTE[3]);

  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [due, setDue] = useState(() => { const d = new Date(); d.setHours(d.getHours() + 1, 0, 0, 0); return d; });
  const [showDate, setShowDate] = useState(false);
  const [showTime, setShowTime] = useState(false);
  const [prioridad, setPrioridad] = useState<Prioridad>('media');
  const [estado, setEstado] = useState<EstadoTarea>('pendiente');
  const [catId, setCatId] = useState<number | undefined>();

  const load = async () => {
    setError(null);
    try {
      const categories = await categoryService.list();
      setCats(categories);
      if (!id && categories[0]) setCatId(categories[0].id_tipo_tarea);
      if (id) {
        const t = await taskService.getById(id);
        setTitulo(t.titulo); setDescripcion(t.descripcion ?? ''); setDue(new Date(t.fecha_vencimiento)); setPrioridad(t.prioridad); setEstado(t.estado); setCatId(t.id_tipo_tarea);
      }
    } catch (e: any) { setError(e?.response?.data?.detail ?? e?.message ?? 'No se pudo cargar el formulario.'); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, [id]);

  const selectedCat = useMemo(() => cats.find((c) => c.id_tipo_tarea === catId), [cats, catId]);

  const createCategory = async () => {
    const name = newCatName.trim();
    if (!name) return Alert.alert('Nombre requerido', 'Escribe el nombre de la nueva categoría.');
    try {
      const created = await categoryService.create({ descripcion: name, color_categoria: newCatColor });
      setCats((prev) => [...prev, created]);
      setCatId(created.id_tipo_tarea);
      setNewCatName('');
      setCatModal(false);
    } catch (e: any) { Alert.alert('No se pudo crear la categoría', e?.response?.data?.detail ?? 'Intenta de nuevo.'); }
  };

  const onDateChange = (_: DateTimePickerEvent, selected?: Date) => { setShowDate(Platform.OS === 'ios'); if (selected) setDue((prev) => mergeDateTime(selected, prev)); };
  const onTimeChange = (_: DateTimePickerEvent, selected?: Date) => { setShowTime(Platform.OS === 'ios'); if (selected) setDue((prev) => mergeDateTime(prev, selected)); };

  const save = async () => {
    if (saving) return;
    if (!titulo.trim()) return Alert.alert('Faltan datos', 'El título y la fecha de vencimiento son obligatorios.');
    if (!catId) return Alert.alert('Faltan datos', 'Selecciona o crea una categoría.');
    if (titulo.trim().length > 150) return Alert.alert('Título muy largo', 'Máximo 150 caracteres.');
    if (descripcion.length > 500) return Alert.alert('Descripción muy larga', 'Máximo 500 caracteres.');
    setSaving(true);
    const payload = {
      id_tipo_tarea: catId,
      titulo: titulo.trim(),
      descripcion: descripcion.trim(),
      fecha_vencimiento: due.toISOString(),
      prioridad,
      ...(editing ? { estado } : {}),
    };
    try {
      if (id) await taskService.update(id, payload);
      else await taskService.create(payload as any);
      Alert.alert('Listo', id ? 'Tarea actualizada correctamente.' : 'Tarea creada correctamente.');
      navigation.goBack();
    } catch (e: any) {
      Alert.alert('No se pudo guardar la tarea', e?.response?.data?.detail ?? e?.message ?? 'Revisa los datos o la conexión.');
    } finally { setSaving(false); }
  };

  if (loading) return <Screen><LoadingBlock /></Screen>;
  if (error) return <Screen><ErrorBlock text={error} onRetry={load} /></Screen>;

  return (
    <Screen>
      <AppInput label="Título *" value={titulo} onChangeText={setTitulo} placeholder="Título de la tarea" maxLength={150} />
      <Text style={styles.count}>{titulo.length}/150</Text>
      <AppInput label="Descripción" value={descripcion} onChangeText={setDescripcion} placeholder="Descripción" multiline style={{ minHeight: 90, textAlignVertical: 'top' }} />
      <Text style={styles.count}>{descripcion.length}/500</Text>

      <Text style={styles.label}>Fecha y hora de vencimiento *</Text>
      <View style={styles.row}>
        <Pressable style={styles.pickerBtn} onPress={() => setShowDate(true)}><Text style={styles.pickerText}>📅 {toLocalDateInput(due)}</Text></Pressable>
        <Pressable style={styles.pickerBtn} onPress={() => setShowTime(true)}><Text style={styles.pickerText}>🕒 {toLocalTimeInput(due)}</Text></Pressable>
      </View>
      {showDate && <DateTimePicker value={due} mode="date" display={Platform.OS === 'ios' ? 'spinner' : 'default'} onChange={onDateChange} />}
      {showTime && <DateTimePicker value={due} mode="time" display={Platform.OS === 'ios' ? 'spinner' : 'default'} onChange={onTimeChange} />}

      <Text style={styles.label}>Prioridad</Text>
      <View style={styles.rowWrap}>{PRIORITIES.map((p) => <Pressable key={p} onPress={() => setPrioridad(p)} style={[styles.chip, prioridad === p && { backgroundColor: colors.priority[p], borderColor: colors.priority[p] }]}><Text style={styles.chipText}>{p.toUpperCase()}</Text></Pressable>)}</View>

      <Text style={styles.label}>Categoría *</Text>
      <Pressable style={styles.pickerBtn} onPress={() => setCatModal(true)}><Text style={styles.pickerText}>{selectedCat ? selectedCat.descripcion : 'Seleccionar categoría'}</Text></Pressable>

      {editing && <>
        <Text style={styles.label}>Estado</Text>
        <View style={styles.rowWrap}>{STATUSES.map((s) => <Pressable key={s.value} onPress={() => setEstado(s.value)} style={[styles.chip, estado === s.value && styles.chipActive]}><Text style={styles.chipText}>{s.label}</Text></Pressable>)}</View>
      </>}

      <AppButton title={saving ? 'Guardando...' : id ? 'Guardar cambios' : 'Crear tarea'} onPress={save} loading={saving} disabled={saving} />
      <AppButton title="Cancelar" variant="ghost" onPress={() => navigation.goBack()} />

      <Modal visible={catModal} transparent animationType="slide" onRequestClose={() => setCatModal(false)}>
        <View style={styles.modalOverlay}><View style={styles.modalCard}>
          <Text style={styles.modalTitle}>Seleccionar categoría</Text>
          {cats.map((c) => <Pressable key={c.id_tipo_tarea} onPress={() => { setCatId(c.id_tipo_tarea); setCatModal(false); }} style={[styles.catRow, catId === c.id_tipo_tarea && styles.catRowActive]}><View style={[styles.dot, { backgroundColor: c.color_categoria }]} /><Text style={styles.chipText}>{c.descripcion}</Text></Pressable>)}
          <Text style={[styles.label, { marginTop: 8 }]}>+ Crear nueva categoría</Text>
          <AppInput placeholder="Nombre de la nueva categoría" value={newCatName} onChangeText={setNewCatName} />
          <View style={styles.rowWrap}>{PALETTE.map((c) => <Pressable key={c} onPress={() => setNewCatColor(c)} style={[styles.colorDot, { backgroundColor: c }, newCatColor === c && styles.colorDotActive]} />)}</View>
          <AppButton title="Crear categoría" onPress={createCategory} />
          <AppButton title="Cerrar" variant="ghost" onPress={() => setCatModal(false)} />
        </View></View>
      </Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  label: { color: colors.text, fontWeight: '700' },
  count: { color: colors.textMuted, fontSize: 12, textAlign: 'right', marginTop: -6 },
  row: { flexDirection: 'row', gap: 8 },
  rowWrap: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  pickerBtn: { flex: 1, backgroundColor: colors.surface, borderColor: colors.surfaceBorder, borderWidth: 1, padding: 14, borderRadius: 12 },
  pickerText: { color: colors.text, fontWeight: '600' },
  chip: { paddingHorizontal: 12, paddingVertical: 10, borderRadius: 999, borderWidth: 1, borderColor: colors.surfaceBorder, backgroundColor: colors.surface },
  chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { color: '#fff', fontWeight: '700' },
  modalOverlay: { flex: 1, backgroundColor: colors.overlay, justifyContent: 'flex-end' },
  modalCard: { backgroundColor: colors.bgBottom, borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 16, gap: 10, maxHeight: '85%' },
  modalTitle: { color: colors.text, fontSize: 22, fontWeight: '800' },
  catRow: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12, borderRadius: 12, borderWidth: 1, borderColor: colors.surfaceBorder, backgroundColor: colors.surface },
  catRowActive: { borderColor: colors.primary },
  dot: { width: 14, height: 14, borderRadius: 7 },
  colorDot: { width: 34, height: 34, borderRadius: 17, borderWidth: 2, borderColor: 'transparent' },
  colorDotActive: { borderColor: '#fff' },
});
