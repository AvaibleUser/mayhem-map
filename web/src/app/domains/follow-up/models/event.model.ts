import { Enum } from '@shared/models/util.model';

export const type = {
  UPDATE: 'UPDATE',
  INCIDENT: 'INCIDENT',
  RESPONSE: 'RESPONSE',
  INVESTIGATION: 'INVESTIGATION',
  AID_RECEIVED: 'AID_RECEIVED',
} as const;

export type Type = Enum<typeof type>;
export type { Type as EventType };

export const severity = {
  LOW: 'LOW',
  MEDIUM: 'MEDIUM',
  HIGH: 'HIGH',
  CRITICAL: 'CRITICAL',
} as const;

export type Severity = Enum<typeof severity>;
export type { Severity as EventSeverity };

export interface Event {
  _id: string;
  disaster: string;
  date: Date;
  title: string;
  description: string;
  geometry?: {
    type: 'Point' | 'Polygon';
    coordinates: [number, number] | [[number, number][]];
  };
  type: Type;
  severity: Severity;
  affectedPeople?: {
    dead?: number;
    injured?: number;
    displaced?: number;
  };
  images?: string[];
  sources?: string[];
  createdAt: Date;
  createdBy: string;
}

export type { Event as EventInfo };

export type AddEvent = Omit<Event, '_id' | 'disaster' | 'images' | 'createdAt' | 'createdBy'>;
