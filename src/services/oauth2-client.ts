import axios from 'axios';
import settings from '../config/settings';

interface TokenResponse {
  access_token: string;
  expires_in: number;
  token_type: string;
}

/**
 * OAuth2 Client for Keycloak M2M authentication.
 *
 * Fetches access tokens using client_credentials grant flow.
 * Caches tokens until expiration for performance.
 */
class OAuth2Client {
  private token: string | null = null;
  private tokenExpiresAt: number = 0;

  /**
   * Get access token (cached or fetch new).
   *
   * Returns cached token if still valid (with configurable buffer).
   * Otherwise fetches new token from Keycloak.
   *
   * @returns Access token string
   * @throws Error if token fetch fails
   */
  async getToken(): Promise<string> {
    // Return cached token if still valid (with buffer)
    const bufferMs = settings.tokenBufferSeconds * 1000;
    if (this.token && Date.now() < this.tokenExpiresAt - bufferMs) {
      return this.token;
    }

    // Fetch new token
    console.log('[OAuth2Client] Fetching M2M token from Keycloak');

    const response = await axios.post<TokenResponse>(
      settings.keycloakTokenEndpoint,
      new URLSearchParams({
        grant_type: 'client_credentials',
        client_id: settings.m2mClientId,
        client_secret: settings.m2mClientSecret,
      }),
      {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      }
    );

    this.token = response.data.access_token;
    this.tokenExpiresAt = Date.now() + response.data.expires_in * 1000;

    console.log(`[OAuth2Client] Token obtained, expires in ${response.data.expires_in}s`);
    return this.token;
  }

  /**
   * Get Authorization headers with Bearer token.
   *
   * Convenience method for making authenticated API requests.
   *
   * @returns Headers object with Authorization and Content-Type
   */
  async getAuthHeaders(): Promise<Record<string, string>> {
    const token = await this.getToken();
    return {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    };
  }
}

// Global client instance
export const oauth2Client = new OAuth2Client();
