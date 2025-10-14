export const Roles = {
  USER: "USER",
  JOURNALIST: "JOURNALIST",
  ADMIN: "ADMIN",
} as const;

export type Role = (typeof Roles)[keyof typeof Roles];
