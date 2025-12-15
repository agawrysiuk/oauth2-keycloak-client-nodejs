# @agawrysiuk/oauth2-keycloak-client

OAuth2 client for Keycloak M2M (machine-to-machine) authentication using client credentials grant flow.

## Features

- Fetches access tokens from Keycloak using client credentials
- Automatic token caching with expiration tracking
- Configurable token refresh buffer to prevent expired tokens
- TypeScript support with full type definitions
- Configurable via environment variables
- Convenient method for getting Authorization headers

## Installation

### From GitHub

```bash
npm install github:agawrysiuk/oauth2-keycloak-client-nodejs#main
```

### Update to latest version

```bash
# Update package.json to point to new tag
# "dependencies": {
#   "@agawrysiuk/oauth2-keycloak-client": "github:agawrysiuk/oauth2-keycloak-client-nodejs#v1.0.1"
# }

npm install
```

## Usage

### Basic Usage

```typescript
import { oauth2Client } from '@agawrysiuk/oauth2-keycloak-client';

// Get access token
async function makeAuthenticatedRequest() {
  try {
    const token = await oauth2Client.getToken();
    console.log('Access token:', token);
  } catch (error) {
    console.error('Failed to get token:', error.message);
  }
}
```

### Getting Authorization Headers

```typescript
import { oauth2Client } from '@agawrysiuk/oauth2-keycloak-client';
import axios from 'axios';

// Use getAuthHeaders() for convenient header creation
async function callProtectedAPI() {
  const headers = await oauth2Client.getAuthHeaders();

  const response = await axios.get('https://api.example.com/data', {
    headers,
  });

  return response.data;
}
```

### In Express Application

```typescript
import express from 'express';
import axios from 'axios';
import { oauth2Client } from '@agawrysiuk/oauth2-keycloak-client';

const app = express();

app.get('/proxy-data', async (req, res) => {
  try {
    // Get auth headers with token
    const headers = await oauth2Client.getAuthHeaders();

    // Call downstream service
    const response = await axios.get('http://downstream-service/api/data', {
      headers,
    });

    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch data' });
  }
});
```

## Configuration

The client reads configuration from environment variables. Create a `.env` file in your project root:

```bash
# Keycloak token endpoint
KEYCLOAK_TOKEN_ENDPOINT=http://localhost:8180/realms/homeai/protocol/openid-connect/token

# OAuth2 client credentials
M2M_CLIENT_ID=your-client-id
M2M_CLIENT_SECRET=your-client-secret

# Token refresh buffer in seconds (default: 30)
# Token will be refreshed this many seconds before expiration
TOKEN_BUFFER_SECONDS=30
```

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `KEYCLOAK_TOKEN_ENDPOINT` | Keycloak token endpoint URL | `http://localhost:8180/realms/homeai/protocol/openid-connect/token` |
| `M2M_CLIENT_ID` | OAuth2 client ID | _(empty)_ |
| `M2M_CLIENT_SECRET` | OAuth2 client secret | _(empty)_ |
| `TOKEN_BUFFER_SECONDS` | Seconds before expiration to refresh token | `30` |

## How It Works

1. **Token Request**: Client sends client credentials to Keycloak token endpoint
2. **Token Caching**: Access token is cached in memory with expiration time
3. **Automatic Refresh**: Token is automatically refreshed when:
   - No token exists
   - Current token expires within buffer period (default: 30 seconds)
4. **Reuse**: Cached token is returned for subsequent requests until refresh needed

### Token Flow

```
┌─────────────┐
│ Application │
└──────┬──────┘
       │ getToken()
       ▼
┌─────────────────┐
│ OAuth2Client    │
│ - Check cache   │
│ - Valid? Return │
│ - Expired? Fetch│
└──────┬──────────┘
       │ (if expired)
       ▼
┌─────────────────┐
│   Keycloak      │
│ Token Endpoint  │
└─────────────────┘
```

## Grant Type

This client uses the **client_credentials** grant type, which is designed for:
- Machine-to-machine (M2M) authentication
- Service-to-service communication
- Backend services without user context

**Not suitable for:**
- User authentication (use authorization_code instead)
- Frontend applications (tokens are long-lived and sensitive)

## Error Handling

The client throws errors if token fetching fails:

```typescript
try {
  const token = await oauth2Client.getToken();
} catch (error) {
  // Possible errors:
  // - Network errors (Keycloak unreachable)
  // - Invalid credentials (401 Unauthorized)
  // - Malformed response
  console.error('Token fetch failed:', error);
}
```

## Development

### Build

```bash
npm install
npm run build
```

### Test in Local Project

```bash
# In oauth2-keycloak-client-nodejs folder
npm link

# In your project folder
npm link @agawrysiuk/oauth2-keycloak-client
```

## Dependencies

- `axios` - HTTP client for token requests
- `dotenv` - Environment variable management

## License

ISC

## Author

Arkadiusz Gawrysiuk
