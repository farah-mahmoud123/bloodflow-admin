// Fictional demo data copied from the approved design (pages 35 and 42). Not from a real database.

// The design shows these totals but only 4 transfer rows, so the totals are stored, not derived.
export const transferSummary = { total: 18, awaitingDispatch: 3, inTransit: 6, delayed: 1 }

// destination is null when the receiving facility is not verified; it is never guessed.
export const transfers = [
  { id: 'BF-TR-0182', requestId: 'BF-REQ-0248', origin: 'Nile Blood Bank', destination: null, units: 'O+ Red Blood Cells · 4 units', note: 'Source: Nile Blood Bank · Destination unverified', status: 'In Transit · Exception', statusTone: 'warning' },
  { id: 'BF-TR-0181', requestId: 'BF-REQ-0247', origin: 'Delta Regional Blood Bank', destination: 'Al-Shifa Medical Center', units: 'A− Platelets · 2 units', note: 'Prepared · ETA 16:00', status: 'Awaiting Dispatch', statusTone: 'warning' },
  { id: 'BF-TR-0180', requestId: 'BF-REQ-0246', origin: 'Nile Blood Bank', destination: 'Central General Hospital', units: 'B+ Plasma · 6 units', note: 'Dispatched 02 Dec 2026 · ETA 13:45', status: 'Delayed', statusTone: 'warning' },
  { id: 'BF-TR-0179', requestId: 'BF-REQ-0245', origin: 'Delta Regional Blood Bank', destination: 'Al-Shifa Medical Center', units: 'AB− Red Blood Cells · 3 units', note: 'Receipt unverified · evidence incomplete', status: 'Unverified', statusTone: 'info' },
]

export const UNVERIFIED_DESTINATION = '__unverified'

// Only BF-TR-0182 has full details in the design
export const transferDetails = {
  'BF-TR-0182': {
    statusTag: 'IN TRANSIT · EXCEPTION REVIEW',
    summary: 'Nile Blood Bank → Destination unverified · O+ Red Blood Cells · 4 units · Dispatched 02 Dec 2026, 11:05 · ETA 11:50',
    lifecycle: [
      { label: 'Created', state: 'done' },
      { label: 'Prepared', state: 'done' },
      { label: 'Dispatched', state: 'done' },
      { label: 'In Transit', state: 'current' },
      { label: 'Receipt unverified', state: 'pending' },
    ],
    route: {
      destination: 'Unverified — confirm receiving facility',
      bloodGroup: 'O+',
      component: 'Red Blood Cells',
      quantity: '4 units',
      type: 'Inter-facility',
    },
    dispatch: {
      preparedAt: '02 Dec 2026 · 10:55',
      dispatchedAt: '02 Dec 2026 · 11:05',
      eta: '02 Dec 2026 · 11:50',
      currentStatus: 'In Transit',
      reference: 'DSP-0182 · Demo record',
      warning: 'ETA is illustrative. Destination, receipt confirmation and in-transit temperature telemetry are not verified in this demo; do not mark as received or fulfilled.',
    },
    events: [
      { text: '10:55 · Preparation completed and transfer packed by authorized Blood Bank Staff.', flagged: false },
      { text: '11:05 · Dispatch recorded; handoff reference DSP-0182 created.', flagged: false },
      { text: '11:20 · In-transit status recorded; destination, temperature log and delivery confirmation remain unverified.', flagged: true },
    ],
    exceptions: 'Exception: destination and cold-chain telemetry are unverified. Record event time, facility, evidence, owner and resolution. System Admin monitors and audits; authorized facility staff retain dispatch and receipt actions.',
  },
}