import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen, Heading, Card, Section, Muted, Chips, Badge, LabelValue, CheckRow, Field, Button, Dialog, PreviewDialog, usePreview, s } from '../components/UI';
import { getDrivers, getFeedback, getBooking } from '../data/demoData';

export default function AdminScreen() {
  const router = useRouter();
  const drivers = getDrivers();
  const issues = getFeedback().filter(f => f.type === 'issue');
  const [filter, setFilter] = useState('Pending');
  const [selected, setSelected] = useState(null);
  const [identity, setIdentity] = useState(false);
  const [license, setLicense] = useState(false);
  const [interview, setInterview] = useState(false);
  const [reason, setReason] = useState('');
  const preview = usePreview();
  function review(driver) {
    setSelected(driver); setIdentity(driver.checklist.identity); setLicense(driver.checklist.license); setInterview(driver.checklist.interview); setReason(driver.reason);
  }
  function decision(status) {
    const name = selected.name;
    setSelected(null);
    preview.showPreview(status + ' preview for ' + name + '. Reason: ' + (reason.trim() || 'Sample checklist complete') + '.');
  }
  const visibleDrivers = drivers.filter(d => filter === 'All' || d.approval === filter);
  return <Screen><Heading title="Admin review" subtitle="Fictional approvals and issue records. No identity verification." />
    <View style={{flexDirection: 'row', gap: 12}}><View style={{flex: 1}}><Card><Text style={s.heading}>{drivers.filter(d => d.approval === 'Pending').length}</Text><Muted>Pending reviews</Muted></Card></View><View style={{flex: 1}}><Card><Text style={s.heading}>{issues.length}</Text><Muted>Reported issues</Muted></Card></View></View>
    <Section>Driver approval queue</Section><Chips options={['Pending','Approved','Rejected','All']} value={filter} onChange={setFilter} />
    {visibleDrivers.map(d => <Card key={d.id}><View style={s.line}><Section>{d.name}</Section><Badge status={d.approval} /></View><Muted>{d.area} · {d.experience} years</Muted>{d.reason ? <Muted>{d.reason}</Muted> : null}<Button title="Review checklist" secondary onPress={() => review(d)} /></Card>)}
    {visibleDrivers.length === 0 && <Card><Muted>No drivers in this category.</Muted></Card>}
    <Section>Reported issues</Section>{issues.map(f => <Card key={f.id}><Section>Booking #{f.bookingId}</Section><Muted>{f.note}</Muted><LabelValue label="Status" value={getBooking(f.bookingId).status} /><Button title="Open linked booking" onPress={() => router.push({pathname: '/booking/[id]', params: {id: f.bookingId}})} /></Card>)}
    <Dialog visible={selected !== null} title="Fictional approval checklist" onClose={() => setSelected(null)}>
      {selected && <><Section>{selected.name}</Section><Badge status={selected.approval} /><Muted>These are invented checklist flags. Do not enter real identity information.</Muted><CheckRow label="Sample identity check" value={identity} onValueChange={setIdentity} /><CheckRow label="Sample license check" value={license} onValueChange={setLicense} /><CheckRow label="Sample interview check" value={interview} onValueChange={setInterview} /><Field label="Decision reason" value={reason} onChangeText={setReason} multiline placeholder="Enter a fictional reason" /><Button title="Approve (preview)" disabled={!identity || !license || !interview} onPress={() => decision('Approve')} /><Button title="Reject (preview)" danger disabled={!reason.trim()} onPress={() => decision('Reject')} /></>}
    </Dialog><PreviewDialog preview={preview} />
  </Screen>;
}
