export interface UserProfile {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string | null;
  timezone?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface AuthUser {
  user: UserProfile;
  authenticated: boolean;
}