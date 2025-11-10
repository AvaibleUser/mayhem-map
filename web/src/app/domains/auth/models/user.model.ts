import { DisasterSubtype } from '@/report/models/disaster.model';
import { Enum } from '@shared/models/util.model';

export const roles = {
  USER: 'USER',
  JOURNALIST: 'JOURNALIST',
  ADMIN: 'ADMIN',
} as const;

export type Role = Enum<typeof roles>;

export const interactions = {
  VIEWED: 'VIEWED',
  SHARED: 'SHARED',
  REPORTED: 'REPORTED',
} as const;

export type Interaction = Enum<typeof interactions>;

export const badges = {
  VOLUNTEER: 'VOLUNTEER',
  REPORTER: 'REPORTER',
  SPREADER: 'SPREADER',
};

export type Badge = Enum<typeof badges>;

export interface User {
  _id: string;
  email: string;
  name: string;
  role: Role;
  profile: {
    profession?: string;
    residence: { country?: string; city?: string };
    bloodType?: string;
    languages: string[];
    skills: string[];
  };
  preferences: {
    followedDisasterTypes: DisasterSubtype[];
    savedDisasters: string[];
    interactionHistory: {
      disaster: string;
      action: Interaction;
      date: Date;
    }[];
  };
  badges: { type: Badge; disaster: string; event: string; date: Date }[];
  deleted: boolean;
  banned: boolean;
  createdAt: Date;
  lastActive: Date;
}

export type { User as UserInfo };

export type Token = User & { token: string };

export type AddUser = Omit<
  User,
  '_id' | 'role' | 'preferences' | 'badges' | 'deleted' | 'banned' | 'createdAt' | 'lastActive'
> & { password: string, confirmPassword: string };

export interface Login {
  email: string;
  password: string;
}

export type { Login as LoginInfo };
