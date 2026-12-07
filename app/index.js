import React, { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen, Card, Section, Muted, Button, Field, Chips, Dialog, s } from '../components/UI';
import { colors as c } from '../components/theme';
import { getDrivers, getProfile, getVehicles } from '../data/demoData';
import { useDemo } from '../context/DemoContext';

const roles = [
  { id: 'owner', title: 'Car owner', description: 'Browse drivers and request a ride in your own car.' },
  { id: 'driver', title: 'Driver', description: 'Preview requests and trip handover steps.' },
  { id: 'admin', title: 'Administrator', description: 'Review fictional approvals and issue reports.' },
];
export default function RoleScreen() {
  const router = useRouter();
  const { role, setRole, driverId, setDriverId } = useDemo();
  const [selected, setSelected] = useState(role);
  const [selectedDriver, setSelectedDriver] = useState(driverId);
  const [resetOpen, setResetOpen] = useState(false);
  const profile = getProfile(selected, selectedDriver);
  const drivers = getDrivers();
  function enter() {
    setRole(selected); setDriverId(selectedDriver);
    router.push(selected === 'owner' ? '/drivers' : selected === 'driver' ? '/history' : '/admin');
  }
  return <Screen home>
    <View style={s.hero}><Text style={s.heroText}>LAHORE / HOURLY DRIVER BOOKING</Text><Text style={s.heroTitle}>haazir.</Text><Text style={s.heroText}>Your car. Your journey.\nA driver when you need one.</Text></View>
    <Section>Choose your  role</Section>
    {roles.map(item => <Pressable key={item.id} onPress={() => setSelected(item.id)} style={[s.card, selected === item.id && { borderColor: c.green, backgroundColor: c.mint }]} accessibilityRole="button" accessibilityState={{selected: selected === item.id}}>
      <View style={s.line}><Text style={s.section}>{item.title}</Text><Text style={s.link}>{selected === item.id ? 'Selected' : 'Select'}</Text></View><Muted>{item.description}</Muted>
    </Pressable>)}
    <Card><Section>Sample profile</Section>
      {selected === 'driver' && <Chips options={drivers.map(d => d.name)} value={getDrivers().find(d => d.id === selectedDriver).name} onChange={name => setSelectedDriver(drivers.find(d => d.name === name).id)} />}
      <Field label="Name (sample)" value={profile.name} editable={false} />
      {selected === 'owner' && <Muted>Vehicle: {getVehicles()[0].name}</Muted>}
      <Muted>Fixed  profiles; no login or personal information required.</Muted>
    </Card>
    <Button title="Continue" onPress={enter} />
    <Button title="Reset  preview" secondary onPress={() => setResetOpen(true)} />
    <Dialog visible={resetOpen} title="Reset role selection?" onClose={() => setResetOpen(false)}><Muted>Task 1 has no stored records. This resets the  role selection only.</Muted><Button title="Reset" onPress={() => {setSelected('owner'); setSelectedDriver('D01'); setRole('owner'); setDriverId('D01'); setResetOpen(false);}} /></Dialog>
  </Screen>;
}
