export interface IdentityProvider {
  validateCredentials(email: string, password: string): Promise<boolean>;
  resolveRole(email: string): Promise<string>;
}
