export interface Session {
  token: string;
  id: string;
  name: string;
  role: Role;
}

export interface Auth {
  session: Session;
}

export const Roles = {
  USER: 'USER',
  JOURNALIST: 'JOURNALIST',
  ADMIN: 'ADMIN',
  VISITOR: 'VISITOR',
} as const;

export type Role = (typeof Roles)[keyof typeof Roles];
