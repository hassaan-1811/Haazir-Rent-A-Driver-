import React, { useState } from 'react';
import { View, Text, Pressable, TextInput, StyleSheet, ScrollView, Modal, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { colors as c } from './theme';
import { useDemo } from '../context/DemoContext';

export function Button({ title, onPress, secondary = false, danger = false, disabled = false }) {
  return <Pressable accessibilityRole="button" disabled={disabled} onPress={onPress}
    style={[s.button, secondary && s.secondary, danger && s.danger, disabled && s.disabled]}>
    <Text style={[s.buttonText, secondary && { color: c.green }, danger && { color: c.red }]}>{title}</Text>
  </Pressable>;
}
export function Card({ children }) { return <View style={s.card}>{children}</View>; }
export function Heading({ title, subtitle }) {
  return <View style={{ gap: 5, marginBottom: 6 }}><Text style={s.heading}>{title}</Text>{subtitle ? <Text style={s.muted}>{subtitle}</Text> : null}</View>;
}
export function Section({ children }) { return <Text style={s.section}>{children}</Text>; }
export function Muted({ children }) { return <Text style={s.muted}>{children}</Text>; }
export function LabelValue({ label, value }) {
  return <View style={s.line}><Text style={s.muted}>{label}</Text><Text style={s.value}>{value}</Text></View>;
}
export function Field({ label, value, onChangeText, placeholder, keyboardType, multiline = false, error, editable = true }) {
  return <View style={{ gap: 5 }}><Text style={s.label}>{label}</Text>
    <TextInput style={[s.input, multiline && { minHeight: 84, textAlignVertical: 'top' }, error && { borderColor: c.red }]}
      accessibilityLabel={label} editable={editable} value={value} onChangeText={onChangeText} placeholder={placeholder}
      placeholderTextColor={c.muted} keyboardType={keyboardType} multiline={multiline} />
    {error ? <Text style={s.error}>{error}</Text> : null}</View>;
}
export function Chips({ options, value, onChange }) {
  return <View style={s.chips}>{options.map(option => <Pressable key={option} onPress={() => onChange(option)} accessibilityRole="button" accessibilityState={{selected: value === option}}
    style={[s.chip, value === option && s.chipSelected]}><Text style={[s.chipText, value === option && { color: c.white }]}>{option}</Text></Pressable>)}</View>;
}
export function Badge({ status }) {
  const good = ['Approved', 'Accepted', 'Completed', 'In progress'].includes(status);
  const bad = ['Rejected', 'Cancelled', 'Declined'].includes(status);
  return <View style={[s.badge, { backgroundColor: good ? c.mint : bad ? c.redBg : c.amberBg }]}><Text style={{color: good ? c.green : bad ? c.red : c.amber, fontSize: 12, fontWeight: '700'}}>{status === 'Approved' ? 'Approved' : status}</Text></View>;
}
export function Avatar({ name }) { return <View style={s.avatar}><Text style={s.avatarText}>{name[0]}</Text></View>; }
export function CheckRow({ label, value, onValueChange }) {
  return <View style={s.line}><Text style={[s.label, { flex: 1 }]}>{label}</Text><Switch accessibilityLabel={label} value={value} onValueChange={onValueChange} trackColor={{true: c.green}} /></View>;
}
export function Dialog({ visible, title, children, onClose }) {
  return <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
    <View style={s.overlay}><View style={s.dialog}><ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ gap: 14 }}>
      <Section>{title}</Section>{children}<Button title="Close" secondary onPress={onClose} />
    </ScrollView></View></View>
  </Modal>;
}
export function usePreview() {
  // A small custom hook: lets any screen display a non-persistent action preview.
  const [message, setMessage] = useState('');
  return { message, showPreview: setMessage, closePreview: () => setMessage('') };
}
export function PreviewDialog({ preview }) {
  return <Dialog visible={Boolean(preview.message)} title="Task 1 preview" onClose={preview.closePreview}>
    <Text style={s.body}>{preview.message}</Text><Muted>No record has been changed or saved.</Muted>
  </Dialog>;
}
export function Screen({ children, scroll = true, home = false }) {
  const router = useRouter();
  const { role } = useDemo();
  return <SafeAreaView style={s.screen} edges={home ? ['top','bottom','left','right'] : ['bottom','left','right']}>
    {scroll ? <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={s.content}>{children}</ScrollView> : <View style={{flex: 1}}>{children}</View>}
    {!home && role === 'owner' && <View style={s.nav}><Pressable style={s.navItem} onPress={() => router.dismissTo('/drivers')}><Text style={s.link}>Browse drivers</Text></Pressable><Pressable style={s.navItem} onPress={() => router.dismissTo('/history')}><Text style={s.link}>History</Text></Pressable></View>}
    {!home && role === 'driver' && <View style={s.nav}><Pressable style={s.navItem} onPress={() => router.dismissTo('/history')}><Text style={s.link}>My requests</Text></Pressable></View>}
    {!home && role === 'admin' && <View style={s.nav}><Pressable style={s.navItem} onPress={() => router.dismissTo('/admin')}><Text style={s.link}>Admin review</Text></Pressable></View>}
  </SafeAreaView>;
}
export const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: c.background }, content: { padding: 18, gap: 14, paddingBottom: 26 },
  heading: { fontSize: 28, fontWeight: '800', color: c.ink, letterSpacing: -0.6 }, section: { fontSize: 18, fontWeight: '700', color: c.ink },
  body: { fontSize: 15, color: c.ink, lineHeight: 22 }, muted: { fontSize: 14, color: c.muted, lineHeight: 20 }, label: { fontSize: 14, color: c.ink, fontWeight: '600' },
  card: { backgroundColor: c.white, borderRadius: 16, borderWidth: 1, borderColor: c.border, padding: 15, gap: 12 },
  button: { backgroundColor: c.green, borderRadius: 11, minHeight: 48, justifyContent: 'center', alignItems: 'center', padding: 12 },
  buttonText: { color: c.white, fontSize: 15, fontWeight: '700', textAlign: 'center' }, secondary: { backgroundColor: c.mint }, danger: { backgroundColor: c.redBg }, disabled: { opacity: 0.45 },
  input: { borderColor: c.border, borderWidth: 1, borderRadius: 10, padding: 12, minHeight: 48, backgroundColor: c.white, color: c.ink, fontSize: 16 }, error: { color: c.red, fontSize: 13 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 }, chip: { borderWidth: 1, borderColor: c.border, borderRadius: 20, backgroundColor: c.white, paddingVertical: 10, paddingHorizontal: 13 },
  chipSelected: { backgroundColor: c.green, borderColor: c.green }, chipText: { color: c.ink, fontSize: 13, fontWeight: '600' },
  line: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 }, value: { color: c.ink, fontSize: 14, fontWeight: '600', flexShrink: 1, textAlign: 'right' },
  badge: { alignSelf: 'flex-start', paddingVertical: 5, paddingHorizontal: 9, borderRadius: 7 }, avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: c.mint, alignItems: 'center', justifyContent: 'center' }, avatarText: { color: c.green, fontSize: 22, fontWeight: '800' },
  notice: { paddingHorizontal: 18, minHeight: 44, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: c.amberBg, gap: 8 }, noticeText: { color: c.amber, fontSize: 12, fontWeight: '700', flexShrink: 1 }, link: { color: c.green, fontWeight: '700', fontSize: 14 },
  nav: { flexDirection: 'row', backgroundColor: c.white, borderTopWidth: 1, borderColor: c.border }, navItem: { flex: 1, alignItems: 'center', padding: 16 },
  overlay: { flex: 1, backgroundColor: '#0008', justifyContent: 'center', padding: 20 }, dialog: { backgroundColor: c.white, borderRadius: 20, padding: 20, maxHeight: '85%' },
  hero: { backgroundColor: c.dark, borderRadius: 20, padding: 22, gap: 8 }, heroTitle: { color: c.white, fontSize: 31, fontWeight: '800' }, heroText: { color: '#D4E9DF', fontSize: 15, lineHeight: 22 },
});
