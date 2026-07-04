export interface ProfileDto {
  firstName?: string;
  lastName?: string;
  nationalCode?: string;
  phone?: string;
  address?: string;
  avatarUrl?: string;
}

export interface ProfileResponse {
  _id: string;
  userId: string; // استفاده از any توصیه نمی‌شود
  firstName?: string;
  lastName?: string;
  nationalCode?: string;
  phone?: string;
  address?: string;
  avatarUrl?: string;
  createdAt?: string;
  updatedAt?: string;
}
