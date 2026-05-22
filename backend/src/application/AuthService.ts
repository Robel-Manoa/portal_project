import { DirectusRepository } from '../ports/DirectusRepository';
import { IdentityProvider } from '../ports/IdentityProvider';

export class AuthService {
  constructor(
    private repository: DirectusRepository,
    private identityProvider: IdentityProvider
  ) {}

  async login(email: string, password: string) {
    const valid = await this.identityProvider.validateCredentials(email, password);
    if (!valid) {
      return { success: false, message: 'Invalid credentials' };
    }

    const user = await this.repository.authenticateUser(email, password);
    if (!user) {
      return { success: false, message: 'Unable to resolve user profile' };
    }

    return {
      success: true,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        department: user.department
      }
    };
  }
}
