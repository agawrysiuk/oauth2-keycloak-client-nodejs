import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

interface Settings {
  keycloakTokenEndpoint: string;
  m2mClientId: string;
  m2mClientSecret: string;
  tokenBufferSeconds: number;
}

const settings: Settings = {
  keycloakTokenEndpoint: process.env.KEYCLOAK_TOKEN_ENDPOINT || 'http://localhost:8180/realms/homeai/protocol/openid-connect/token',
  m2mClientId: process.env.M2M_CLIENT_ID || '',
  m2mClientSecret: process.env.M2M_CLIENT_SECRET || '',
  tokenBufferSeconds: parseInt(process.env.TOKEN_BUFFER_SECONDS || '30', 10),
};

export default settings;
