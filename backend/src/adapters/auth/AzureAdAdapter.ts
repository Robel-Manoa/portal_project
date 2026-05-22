import axios from 'axios';
import { IdentityProvider } from '../../ports/IdentityProvider';
import { loadConfig } from '../../infrastructure/config';

const config = loadConfig();

export const createDirectusAuthAdapter = (cfg: ReturnType<typeof loadConfig>): IdentityProvider => {
  const directusAuth = axios.create({ baseURL: `${cfg.directusBaseUrl}/auth`, timeout: 10000 });

  return {
    async validateCredentials(email, password) {
      try {
        const response = await directusAuth.post('/login', { email, password });
        return Boolean(response.data?.data?.access_token);
      } catch {
        return false;
      }
    },

    async resolveRole(email) {
      return 'employee';
    }
  };
};
