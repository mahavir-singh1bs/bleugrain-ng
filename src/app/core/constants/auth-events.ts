export const AUTH_EVENTS = {
  loginSuccess: 'auth:loginSuccess',
  loginFailed: 'auth:loginFailed',
  logoutSuccess: 'auth:logoutSuccess',
  notAuthenticated: 'auth:notAuthenticated',
  notAuthorized: 'auth:notAuthorized',
  sessionTimeout: 'auth:sessionTimeout',
} as const;

export const USER_ROLES = {
  admin: 'ROLE_ADMIN',
  user: 'ROLE_USER',
  guest: 'ROLE_GUEST',
  farmer: 'ROLE_FARMER',
  broker: 'ROLE_BROKER',
  agent: 'ROLE_AGENT',
  retailer: 'ROLE_RETAILER',
  companyAdmin: 'ROLE_COMPANY_ADMIN',
  superAdmin: 'ROLE_SUPER_ADMIN',
} as const;
