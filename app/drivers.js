import React, { useState } from 'react';
import { View, Text, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen, Heading, Card, Section, Muted, Chips, Button, Badge, Avatar, Dialog, LabelValue, s } from '../components/UI';
import { areas, transmissions, getDrivers, pricing, money } from '../data/demoData';

export default function DriversScreen() {
  const router = useRouter();
  const [area, setArea] = useState('All');
  const [transmission, setTransmission] = useState('All');
  const [selected, setSelected] = useState(null);
  const drivers = getDrivers().filter(d => d.approval === 'Approved' && (area === 'All' || d.area === area) && (transmission === 'All' || d.transmission === transmission || d.transmission === 'Both'));
  function book(driver) { setSelected(null); router.push({ pathname: '/book', params: { driverId: driver.id } }); }
  function renderDriver({ item }) {
    return <Card><View style={s.line}><Avatar name={item.name} /><View style={{flex: 1, gap: 4}}><Section>{item.name}</Section><Muted>{item.area} · {item.experience} years</Muted><Badge status={item.approval} /></View></View>
      <LabelValue label="Transmission" value={item.transmission} /><LabelValue label="Sample rating" value={item.rating + ' / 5'} /><LabelValue label="Hourly rate" value={money(pricing.rate)} />
      <Button title="View profile" secondary onPress={() => setSelected(item)} /><Button title="Book driver" onPress={() => book(item)} />
    </Card>;
  }
  return <Screen scroll={false}>
    <FlatList data={drivers} renderItem={renderDriver} keyExtractor={item => item.id} contentContainerStyle={s.content}
      ListHeaderComponent={<View style={{gap: 12}}><Heading title="Find a driver" subtitle="Choose an approved driver in Lahore." /><Card><Section>Filter drivers</Section><Text style={s.label}>Area</Text><Chips options={areas} value={area} onChange={setArea} /><Text style={s.label}>Transmission</Text><Chips options={transmissions} value={transmission} onChange={setTransmission} /></Card><Muted>{drivers.length} matching drivers · sample availability only</Muted></View>}
      ListEmptyComponent={<Card><Section>No drivers match</Section><Button title="Clear filters" secondary onPress={() => {setArea('All'); setTransmission('All');}} /></Card>} />
    <Dialog visible={selected !== null} title="Driver profile" onClose={() => setSelected(null)}>
      {selected && <><View style={s.line}><Avatar name={selected.name} /><Section>{selected.name}</Section></View><Badge status={selected.approval} /><LabelValue label="Area" value={selected.area} /><LabelValue label="Experience" value={selected.experience + ' years'} /><LabelValue label="Transmission" value={selected.transmission} /><LabelValue label="Sample availability" value={selected.availability} /><Muted>Fictional profile. No real identity checks have occurred.</Muted><Button title="Book this driver" onPress={() => book(selected)} /></>}
    </Dialog>
  </Screen>;
}
