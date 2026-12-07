// This module is the only place that reads the bundled JSON.
// In a later task, replace the read functions with state or API calls.
import demo from './demo.json';

export const pricing = { rate: 550, allowance: 300, minimumHours: 2 };
export const areas = ['All', 'Gulberg', 'DHA', 'Johar Town', 'Model Town'];
export const transmissions = ['All', 'Manual', 'Automatic'];
export const statuses = ['All', 'Requested', 'Accepted', 'In progress', 'Completed', 'Cancelled', 'Declined'];
export function getDrivers() { return demo.drivers; }
export function getDriver(id) { return demo.drivers.find(d => d.id === id); }
export function getProfile(role, driverId) {
  return demo.demoProfiles.find(p => p.role === role && (role !== 'driver' || p.id === driverId));
}
export function getVehicles() { return demo.vehicles; }
export function getBookings() { return demo.bookings; }
export function getBooking(id) { return demo.bookings.find(b => b.id === id); }
export function getFeedback() { return demo.feedback; }
export function fareFor(hours) { return hours * pricing.rate + pricing.allowance; }
export function money(amount) { return 'PKR ' + amount.toLocaleString('en-PK'); }
