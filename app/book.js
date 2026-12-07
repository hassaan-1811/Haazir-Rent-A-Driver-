import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Screen, Heading, Card, Section, Muted, Field, Chips, LabelValue, Button, Dialog, s } from '../components/UI';
import { getDriver, getVehicles, pricing, fareFor, money } from '../data/demoData';

export default function BookingForm() {
  const router = useRouter();
  const { driverId } = useLocalSearchParams();
  const driver = getDriver(driverId);
  const [pickup, setPickup] = useState('Sample pickup, ' + (driver?.area || 'Gulberg'));
  const [date, setDate] = useState('2027-01-15');
  const [time, setTime] = useState('15:00');
  const [vehicle, setVehicle] = useState(driver?.transmission === 'Manual' ? getVehicles()[1].name : getVehicles()[0].name);
  const [hours, setHours] = useState('4');
  const [errors, setErrors] = useState({});
  const [confirm, setConfirm] = useState(false);
  const duration = Number(hours);
  const validHours = /^\d+$/.test(hours.trim()) && Number.isSafeInteger(duration) && duration >= pricing.minimumHours && Number.isSafeInteger(fareFor(duration));
  function validate() {
    const next = {};
    if (!pickup.trim()) next.pickup = 'Enter a pickup area.';
    if (!validHours) next.hours = 'Enter at least 2 whole hours.';
    const dateOk = /^\d{4}-\d{2}-\d{2}$/.test(date);
    const timeOk = /^([01]\d|2[0-3]):[0-5]\d$/.test(time);
    const scheduled = new Date(date + 'T' + time + ':00');
    if (!dateOk || Number.isNaN(scheduled.getTime()) || (dateOk && timeOk && (scheduled.getFullYear() !== Number(date.slice(0,4)) || scheduled.getMonth()+1 !== Number(date.slice(5,7)) || scheduled.getDate() !== Number(date.slice(8,10))))) next.date = 'Enter a valid date (YYYY-MM-DD).';
    if (!timeOk) next.time = 'Enter a valid 24-hour time (HH:MM).';
    if (!next.date && !next.time && scheduled <= new Date()) next.date = 'Choose a future date and time.';
    if (driver.transmission !== 'Both' && !vehicle.endsWith(driver.transmission)) next.vehicle = 'Choose a compatible vehicle.';
    setErrors(next);
    if (Object.keys(next).length === 0) setConfirm(true);
  }
  function openPreview() {
    setConfirm(false);
    router.push({ pathname: '/booking/[id]', params: { id: 'preview', driverId, pickup: pickup.trim(), date, time, vehicle, hours } });
  }
  if (!driver || driver.approval !== 'Approved') return <Screen><Heading title="Driver unavailable" /><Button title="Browse drivers" onPress={() => router.dismissTo('/drivers')} /></Screen>;
  return <Screen><Heading title="Book a driver" subtitle="Preview an hourly booking. No request will be sent." />
    <Card><Section>{driver.name}</Section><Muted>{driver.area} · {driver.transmission} · {driver.availability}</Muted></Card>
    <Card><Section>Trip details</Section><Field label="Pickup area" value={pickup} onChangeText={setPickup} error={errors.pickup} /><Field label="Date (YYYY-MM-DD)" value={date} onChangeText={setDate} error={errors.date} /><Field label="Time (HH:MM)" value={time} onChangeText={setTime} error={errors.time} /><Text style={s.label}>Vehicle</Text><Chips options={getVehicles().map(v => v.name)} value={vehicle} onChange={setVehicle} />{errors.vehicle && <Text style={s.error}>{errors.vehicle}</Text>}<Field label="Duration in hours" value={hours} onChangeText={setHours} keyboardType="number-pad" error={errors.hours} /><Muted>Minimum booking duration is two hours.</Muted></Card>
    <Card><Section>Fare preview</Section><LabelValue label="Hourly rate" value={money(pricing.rate)} /><LabelValue label="Driving charge" value={validHours ? money(duration * pricing.rate) : '—'} /><LabelValue label="Return travel allowance" value={money(pricing.allowance)} /><View style={s.hero}><Text style={s.heroText}>Estimated total</Text><Text style={s.heroTitle}>{validHours ? money(fareFor(duration)) : '—'}</Text></View><Muted>Illustrative pricing only. No actual payment.</Muted></Card>
    <Button title="Preview booking request" onPress={validate} />
    <Dialog visible={confirm} title="Preview request?" onClose={() => setConfirm(false)}><Muted>{driver.name} · {hours} hours · {money(fareFor(duration))}</Muted><Muted>Next screen displays your entered values. Nothing is saved to history.</Muted><Button title="Open booking detail" onPress={openPreview} /></Dialog>
  </Screen>;
}
