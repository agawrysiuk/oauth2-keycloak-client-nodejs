"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
// Load environment variables from .env file
dotenv_1.default.config();
const settings = {
    keycloakTokenEndpoint: process.env.KEYCLOAK_TOKEN_ENDPOINT || 'http://localhost:8180/realms/homeai/protocol/openid-connect/token',
    m2mClientId: process.env.M2M_CLIENT_ID || '',
    m2mClientSecret: process.env.M2M_CLIENT_SECRET || '',
    tokenBufferSeconds: parseInt(process.env.TOKEN_BUFFER_SECONDS || '30', 10),
};
exports.default = settings;
//# sourceMappingURL=settings.js.map