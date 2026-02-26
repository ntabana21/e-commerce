export enum UserRole {
  ADMIN = 'admin',
  MANAGER = 'manager',
  USER = 'user',
  CUSTOMER = 'customer',
}

export const ROLE_DESCRIPTIONS = {
  [UserRole.ADMIN]: 'Full system access',
  [UserRole.MANAGER]: 'Manager-level access',
  [UserRole.USER]: 'Standard user access',
  [UserRole.CUSTOMER]: 'Customer access',
};
