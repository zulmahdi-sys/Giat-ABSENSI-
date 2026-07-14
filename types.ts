export type EventItem = {
  id: string;
  name: string;
  description: string | null;
  location: string | null;
  event_date: string; // ISO date
  created_at: string;
};

export type Attendance = {
  id: string;
  event_id: string;
  full_name: string;
  phone: string;
  email: string | null;
  notes: string | null;
  created_at: string;
};
