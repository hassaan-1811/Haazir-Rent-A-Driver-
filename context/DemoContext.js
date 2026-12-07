import React, { createContext, useContext, useState } from 'react';

const DemoContext = createContext(null);

export function DemoProvider({ children }) {
  // Only the current demo role and driver selection are shared.
  // Bookings, approvals and feedback remain read-only in Task 1.
  const [role, setRole] = useState('owner');
  const [driverId, setDriverId] = useState('D01');
  return (
    <DemoContext.Provider value={{ role, setRole, driverId, setDriverId }}>
      {children}
    </DemoContext.Provider>
  );
}

export function useDemo() { return useContext(DemoContext); }
