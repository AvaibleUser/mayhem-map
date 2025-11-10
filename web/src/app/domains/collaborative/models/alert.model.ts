import { Geo } from '@shared/models/location.model';

export interface Alert {
  _id: string;
  disaster: string;
  content: {
    text: string;
    geometry?: Geo;
    media?: {
      url: string;
      caption?: string;
    }[];
  };
  status: {
    verified: boolean;
    sensitive: boolean;
    inappropriate: boolean;
    reason?: string;
  };
  createdAt: Date;
}

export type { Alert as AlertInfo };

export type AddAlert = Omit<Alert, '_id' | 'disaster' | 'createdAt' | 'status'>;
