export type Settings = {
  phone: string;
  email: string;
  address: string;
  timezone: string;
  days: number[];
  start: string;
  end: string;
  slotMinutes: number;
  capacity: number;
  blockedDates: string[];
  bookingEnabled: boolean;
  contactEnabled: boolean;
};
export type Appointment = {
  id: string;
  service: string;
  date: string;
  time: string;
  seat: number;
  name: string;
  phone: string;
  email: string;
  note: string;
  status: 'requested' | 'confirmed' | 'cancelled' | 'completed';
  created_at: string;
  updated_at: string;
  demo: number;
};
export type Staff = { id: string; email: string; role: 'admin' | 'receptionist' };
export type Enquiry = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: string;
  created_at: string;
  demo: number;
};
export type Audit = {
  id: number;
  actor: string;
  action: string;
  record_id: string;
  details: string;
  created_at: string;
};
