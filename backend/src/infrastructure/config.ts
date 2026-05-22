import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '../.env') });

export const loadConfig = () => ({
  port: Number(process.env.PORT ?? 4000),
  directusBaseUrl: process.env.DIRECTUS_BASE_URL ?? 'http://localhost:8055',
  sendGridApiKey: process.env.SENDGRID_API_KEY ?? '',
  azureTenantId: process.env.AZURE_AD_TENANT_ID ?? '',
  azureClientId: process.env.AZURE_AD_CLIENT_ID ?? '',
  azureClientSecret: process.env.AZURE_AD_CLIENT_SECRET ?? '',
  oneDriveClientId: process.env.ONEDRIVE_CLIENT_ID ?? '',
  oneDriveClientSecret: process.env.ONEDRIVE_CLIENT_SECRET ?? '',
  oneDriveTenantId: process.env.ONEDRIVE_TENANT_ID ?? '',
  oneDriveRootFolder: process.env.ONEDRIVE_ROOT_FOLDER ?? ''
});
