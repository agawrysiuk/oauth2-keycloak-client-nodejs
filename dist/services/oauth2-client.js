"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.oauth2Client = void 0;
const axios_1 = __importDefault(require("axios"));
const settings_1 = __importDefault(require("../config/settings"));
/**
 * OAuth2 Client for Keycloak M2M authentication.
 *
 * Fetches access tokens using client_credentials grant flow.
 * Caches tokens until expiration for performance.
 */
class OAuth2Client {
    constructor() {
        this.token = null;
        this.tokenExpiresAt = 0;
    }
    /**
     * Get access token (cached or fetch new).
     *
     * Returns cached token if still valid (with configurable buffer).
     * Otherwise fetches new token from Keycloak.
     *
     * @returns Access token string
     * @throws Error if token fetch fails
     */
    getToken() {
        return __awaiter(this, void 0, void 0, function* () {
            // Return cached token if still valid (with buffer)
            const bufferMs = settings_1.default.tokenBufferSeconds * 1000;
            if (this.token && Date.now() < this.tokenExpiresAt - bufferMs) {
                return this.token;
            }
            // Fetch new token
            console.log('[OAuth2Client] Fetching M2M token from Keycloak');
            const response = yield axios_1.default.post(settings_1.default.keycloakTokenEndpoint, new URLSearchParams({
                grant_type: 'client_credentials',
                client_id: settings_1.default.m2mClientId,
                client_secret: settings_1.default.m2mClientSecret,
            }), {
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            });
            this.token = response.data.access_token;
            this.tokenExpiresAt = Date.now() + response.data.expires_in * 1000;
            console.log(`[OAuth2Client] Token obtained, expires in ${response.data.expires_in}s`);
            return this.token;
        });
    }
    /**
     * Get Authorization headers with Bearer token.
     *
     * Convenience method for making authenticated API requests.
     *
     * @returns Headers object with Authorization and Content-Type
     */
    getAuthHeaders() {
        return __awaiter(this, void 0, void 0, function* () {
            const token = yield this.getToken();
            return {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
            };
        });
    }
}
// Global client instance
exports.oauth2Client = new OAuth2Client();
//# sourceMappingURL=oauth2-client.js.map