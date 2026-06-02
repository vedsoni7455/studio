export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  bloodType: string;
  lastVisit: string;
  status: 'Critical' | 'Stable' | 'Recovering';
  riskScore: number;
  abhabId: string;
}

export const patients: Patient[] = [
  {
    id: 'P001',
    name: 'Rajesh Kumar',
    age: 45,
    gender: 'Male',
    bloodType: 'O+',
    lastVisit: '2025-05-12',
    status: 'Stable',
    riskScore: 24,
    abhabId: 'rajesh.kumar@abdm',
  },
  {
    id: 'P002',
    name: 'Anita Sharma',
    age: 32,
    gender: 'Female',
    bloodType: 'A-',
    lastVisit: '2025-05-14',
    status: 'Critical',
    riskScore: 78,
    abhabId: 'anita.sharma@abdm',
  },
  {
    id: 'P003',
    name: 'Vikram Singh',
    age: 58,
    gender: 'Male',
    bloodType: 'B+',
    lastVisit: '2025-05-10',
    status: 'Recovering',
    riskScore: 12,
    abhabId: 'vikram.singh@abdm',
  },
];

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  time: string;
  type: 'Teleconsult' | 'In-person' | 'Follow-up';
}

export const appointments: Appointment[] = [
  { id: 'A1', patientId: 'P001', patientName: 'Rajesh Kumar', time: '10:30 AM', type: 'Teleconsult' },
  { id: 'A2', patientId: 'P002', patientName: 'Anita Sharma', time: '11:45 AM', type: 'In-person' },
  { id: 'A3', patientId: 'P003', patientName: 'Vikram Singh', time: '02:15 PM', type: 'Follow-up' },
];
