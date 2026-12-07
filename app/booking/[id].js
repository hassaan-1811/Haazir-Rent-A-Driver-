import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Screen, Heading, Card, Section, Muted, Badge, LabelValue, Button, Field, Chips, CheckRow, Dialog, PreviewDialog, usePreview, s } from '../../components/UI';
import { useDemo } from '../../context/DemoContext';
import { getBooking, getDriver, getFeedback, pricing, fareFor, money } from '../../data/demoData';

export default function BookingDetail() {
  const params = useLocalSearchParams();
  const router = useRouter();
  const { role, driverId } = useDemo();
  // A preview is built from form parameters, not inserted into the sample JSON.
  const booking = params.id === 'preview' && getDriver(params.driverId) ? {
    id: 'preview', ownerId: 'O01', driverId: params.driverId, pickup: params.pickup || '', vehicle: params.vehicle || '',
    date: params.date || '', time: params.time || '', duration: Number(params.hours), rate: pricing.rate,
    allowance: pricing.allowance, total: fareFor(Number(params.hours)), status: 'Requested', startNote: '', endNote: '', cashConfirmed: false,
  } : getBooking(params.id);
  const [startChecked, setStartChecked] = useState(false);
  const [endChecked, setEndChecked] = useState(false);
  const [startNote, setStartNote] = useState('');
  const [endNote, setEndNote] = useState('');
  const [cash, setCash] = useState(false);
  const [issueOpen, setIssueOpen] = useState(false);
  const [issue, setIssue] = useState('');
  const [ratingOpen, setRatingOpen] = useState(false);
  const [rating, setRating] = useState('5');
  const [comment, setComment] = useState('');
  const [pendingAction, setPendingAction] = useState('');
  const preview = usePreview();
  if (!booking || (role === 'driver' && booking.driverId !== driverId) || (role !== 'owner' && booking.id === 'preview')) {
    return <Screen><Heading title="Booking not available" subtitle="Choose a sample record for the current role." /><Button title="Return to role selection" onPress={() => router.dismissTo('/')} /></Screen>;
  }
  const driver = getDriver(booking.driverId);
  const isOwner = role === 'owner';
  const isDriver = role === 'driver';
  const approved = driver.approval === 'Approved';
  const canCancel = isOwner && ['Requested', 'Accepted'].includes(booking.status);
  const canAccept = isDriver && approved && booking.status === 'Requested';
  const canStart = isDriver && approved && booking.status === 'Accepted';
  const canComplete = isDriver && approved && booking.status === 'In progress';
  const issues = getFeedback().filter(f => f.bookingId === booking.id);
  function confirmAction() { const action = pendingAction; setPendingAction(''); preview.showPreview(action + ' would update the booking in a later task. The current status remains ' + booking.status + '.'); }
  function showIssue() { setIssueOpen(false); preview.showPreview('Issue preview: ' + issue); }
  function showRating() { setRatingOpen(false); preview.showPreview('Rating preview: ' + rating + '/5' + (comment.trim() ? ' · ' + comment.trim() : '')); }
  return <Screen><Heading title={booking.id === 'preview' ? 'Request preview' : 'Booking #' + booking.id} subtitle="Read-only booking scenario" />
    <View style={s.hero}><Text style={s.heroText}>CURRENT STATUS</Text><Text style={s.heroTitle}>{booking.status}</Text><Text style={s.heroText}>{money(booking.total)} · {booking.duration} hours</Text></View>
    <Card><Section>Booking information</Section><LabelValue label="Driver" value={driver.name} /><LabelValue label="Vehicle" value={booking.vehicle} /><LabelValue label="Pickup" value={booking.pickup} /><LabelValue label="Scheduled" value={booking.date + ' · ' + booking.time} /><Badge status={driver.approval} /></Card>
    <Card><Section>Start handover checklist</Section><Muted>{booking.startNote || 'Sample fuel, odometer and vehicle condition notes go here.'}</Muted>
      {booking.startedAt ? <LabelValue label="Started at (sample)" value={booking.startedAt} /> : null}
      {canStart && <><Field label="Condition notes" value={startNote} onChangeText={setStartNote} multiline placeholder="Sample fuel and condition" /><CheckRow label="Start condition checked" value={startChecked} onValueChange={setStartChecked} /><Button title="Start trip (preview)" disabled={!startChecked || !startNote.trim()} onPress={() => setPendingAction('Start trip')} /></>}
    </Card>
    <Card><Section>End handover checklist</Section><Muted>{booking.endNote || 'Return condition and odometer notes appear here.'}</Muted>
      {booking.endedAt ? <LabelValue label="Ended at (sample)" value={booking.endedAt} /> : null}
      {canComplete && <><Field label="Return condition notes" value={endNote} onChangeText={setEndNote} multiline placeholder="Sample return condition" /><CheckRow label="End condition checked" value={endChecked} onValueChange={setEndChecked} /></>}
    </Card>
    <Card><Section>{booking.status === 'Completed' ? 'Sample receipt' : 'Fare summary'}</Section><LabelValue label="Driving charge" value={money(booking.rate * booking.duration)} /><LabelValue label="Return allowance" value={money(booking.allowance)} /><LabelValue label="Total" value={money(booking.total)} /><LabelValue label="Simulated cash" value={booking.cashConfirmed ? 'Confirmed' : 'Not confirmed'} />
      {canComplete && <><CheckRow label="Simulate cash received" value={cash} onValueChange={setCash} /><Button title="Complete trip (preview)" disabled={!endChecked || !endNote.trim() || !cash} onPress={() => setPendingAction('Complete trip')} /></>}
    </Card>
    <Card><Section>Booking actions</Section>
      {canAccept && <><Button title="Accept request (preview)" onPress={() => setPendingAction('Accept request')} /><Button title="Decline request (preview)" danger onPress={() => setPendingAction('Decline request')} /></>}
      {canCancel && <Button title="Cancel booking (preview)" danger onPress={() => setPendingAction('Cancel booking')} />}
      {isDriver && !approved && <Muted>Only -approved drivers may act on requests.</Muted>}
      {isOwner && booking.status === 'Completed' && <Button title="Rate this booking" onPress={() => setRatingOpen(true)} />}
      {role !== 'admin' && booking.id !== 'preview' && <Button title="Report an issue" secondary onPress={() => setIssueOpen(true)} />}
      {role === 'admin' && <Muted>Admin view is read-only. Existing issue notes are shown below.</Muted>}
      {!canAccept && !canCancel && !canStart && !canComplete && <Muted>No trip transition is available for this role and status.</Muted>}
      {issues.map(f => <Muted key={f.id}>{f.note}</Muted>)}
    </Card>
    <Dialog visible={Boolean(pendingAction)} title="Confirm  action" onClose={() => setPendingAction('')}><Muted>{pendingAction}? This is a preview only; the sample record will not change.</Muted><Button title="Confirm preview" onPress={confirmAction} /></Dialog>
    <Dialog visible={issueOpen} title="Report a sample issue" onClose={() => setIssueOpen(false)}><Field label="Issue note" value={issue} onChangeText={setIssue} multiline placeholder="Describe a fictional issue" /><Button title="Preview report" disabled={!issue.trim()} onPress={showIssue} /></Dialog>
    <Dialog visible={ratingOpen} title="Rate completed booking" onClose={() => setRatingOpen(false)}><Chips options={['1','2','3','4','5']} value={rating} onChange={setRating} /><Field label="Optional comment" value={comment} onChangeText={setComment} multiline /><Button title="Preview rating" onPress={showRating} /></Dialog>
    <PreviewDialog preview={preview} />
  </Screen>;
}
