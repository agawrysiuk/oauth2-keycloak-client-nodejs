/**
 * OAuth2 Client for Keycloak M2M authentication.
 *
 * Fetches access tokens using client_credentials grant flow.
 * Caches tokens until expiration for performance.
 */
declare class OAuth2Client {
    private token;
    private tokenExpiresAt;
    /**
     * Get access token (cached or fetch new).
     *
     * Returns cached token if still valid (with configurable buffer).
     * Otherwise fetches new token from Keycloak.
     *
     * @returns Access token string
     * @throws Error if token fetch fails
     */
    getToken(): Promise<string>;
    /**
     * Get Authorization headers with Bearer token.
     *
     * Convenience method for making authenticated API requests.
     *
     * @returns Headers object with Authorization and Content-Type
     */
    getAuthHeaders(): Promise<Record<string, string>>;
}
export declare const oauth2Client: OAuth2Client;
export {};
//# sourceMappingURL=oauth2-client.d.ts.map