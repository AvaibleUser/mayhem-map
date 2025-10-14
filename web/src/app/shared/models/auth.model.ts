export interface Session {
  token: string;
  id: number;
  email: string;
  username: string;
  role: Role;
  firstname: string;
  lastname: string;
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
