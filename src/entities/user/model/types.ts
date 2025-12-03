export enum UserRole {
  Admin = "admin",
  Moderator = "moderator",
  User = "user",
}

export interface User {
  uuid: string
  login: string
  email: string | null
  name: string | null
  scoreBalance: string
  totalPointsEarned: string
  referrerId: number | null
  referralScoreDeposits: string
  referralScoreFees: string
  lang: string | null
  role: UserRole | null
  createdAt: string
  updatedAt: string | null
}

export interface UserSchema {
  userState?: User;
}