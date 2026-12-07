import React, { useState } from 'react';
import { FlatList, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen, Heading, Card, Section, Muted, Chips, Badge, LabelValue, Button, s } from '../components/UI';
import { useDemo } from '../context/DemoContext';
import { getBookings, getDriver, money, statuses } from '../data/demoData';

export default function HistoryScreen() {
  const router = useRouter();
  const { role, driverId } = useDemo();
  const [status, setStatus] = useState('All');
  const bookings = getBookings().filter(b => (role === 'driver' ? b.driverId === driverId : b.ownerId === 'O01') && (status === 'All' || b.status === status));
  function renderBooking({ item }) {
    return <Card><View style={s.line}><Section>#{item.id}</Section><Badge status={item.status} /></View>
      <Muted>{getDriver(item.driverId).name} · {item.pickup}</Muted><LabelValue label="Scheduled" value={item.date + ' · ' + item.time} /><LabelValue label="Fare" value={money(item.total)} />
      <Button title={item.status === 'Completed' ? 'View receipt & feedback' : 'View booking'} secondary onPress={() => router.push({ pathname: '/booking/[id]', params: { id: item.id } })} />
    </Card>;
  }
  return <Screen scroll={false}>
    <FlatList data={bookings} keyExtractor={item => item.id} renderItem={renderBooking} contentContainerStyle={s.content}
      ListHeaderComponent={<View style={{gap: 12}}><Heading title={role === 'driver' ? 'My requests' : 'Your bookings'} subtitle={role === 'driver' ? getDriver(driverId).name + ' · assigned sample requests' : 'Sample history and receipts. No new records are saved.'} />
        {role === 'driver' && <Card><Section>Driver approval</Section><Badge status={getDriver(driverId).approval} /><Muted>{getDriver(driverId).reason || 'Sample profile status'}</Muted></Card>}
        <Chips options={statuses} value={status} onChange={setStatus} /><Muted>{bookings.length} sample bookings</Muted></View>}
      ListEmptyComponent={<Card><Section>No bookings yet</Section><Muted>There are no sample records matching this filter.</Muted><Button title="Clear filter" secondary onPress={() => setStatus('All')} />{role === 'owner' && <Button title="Browse drivers" onPress={() => router.dismissTo('/drivers')} />}</Card>} />
  </Screen>;
}
