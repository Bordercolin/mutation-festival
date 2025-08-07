export type User = {
  email: string;
  username: string;
  password?: string;
  confirmPassword?: string;
};
export type ChangeUsername = {
  username: string;
  id: number;
};
