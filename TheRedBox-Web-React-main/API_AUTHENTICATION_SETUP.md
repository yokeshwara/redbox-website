# API Authentication Setup Guide

## Bearer Token Configuration

Your application now requires a Bearer token for all API authentication. Follow these steps to set it up:

### Step 1: Get Your Bearer Token

Contact your backend team or check your admin panel to get your API Bearer token. It should look something like:
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Step 2: Add Environment Variable

You have two options:

#### Option A: Public Token (RECOMMENDED for public APIs)
Add to your `.env.local` file:
```bash
NEXT_PUBLIC_API_TOKEN=your_bearer_token_here
```

This makes the token visible in the browser (only use for public APIs or non-sensitive data).

#### Option B: Private Token (SECURE for sensitive data)
Add to your `.env.local` file:
```bash
API_TOKEN=your_bearer_token_here
```

This keeps the token server-side only (more secure).

### Step 3: Deploy to Vercel

If deploying to Vercel:
1. Go to your project settings
2. Navigate to **Environment Variables** (Vars section in v0)
3. Add the variable:
   - **Key**: `NEXT_PUBLIC_API_TOKEN` or `API_TOKEN`
   - **Value**: Your Bearer token

### Integrated APIs

All these APIs now use Bearer token authentication:

#### Menu API
- **Endpoint**: `/api/menu/public-view/`
- **Method**: GET
- **Headers**: `Authorization: Bearer {token}`

#### Franchise Contact API
- **Endpoint**: `/api/franchise/contact/`
- **Method**: POST
- **Headers**: `Authorization: Bearer {token}`

#### Franchise Career API
- **Endpoint**: `/api/franchise/career/`
- **Method**: POST
- **Headers**: `Authorization: Bearer {token}`

#### Franchise Create API
- **Endpoint**: `/api/franchise/public/create/`
- **Method**: POST
- **Headers**: `Authorization: Bearer {token}`

### Verification

Check your browser console (F12) for logs like:
```
[v0] Using Bearer token for authentication
[v0] Fetching from URL: https://theredbox-admin-python-xxre.onrender.com/api/menu/public-view/
[v0] Menu items loaded: 12 items
```

### Troubleshooting

**401 Unauthorized Error**:
- Verify your Bearer token is correct
- Check that the environment variable is properly set
- Make sure the API is expecting Bearer token format

**CORS Errors**:
- Check if your backend API has CORS enabled
- For development, your backend should allow `http://localhost:3000`
- For production, add your Vercel domain to CORS whitelist

**Network Errors**:
- Verify the API base URL is correct: `https://theredbox-admin-python-xxre.onrender.com`
- Check if the backend server is running and accessible
- Look at browser network tab (F12) to see actual request/response

### Files Modified

- `lib/menu-api.ts` - Menu fetching with Bearer token
- `lib/franchise-api.ts` - Franchise forms with Bearer token
- `app/menu/page.tsx` - Menu page using dynamic API
- `components/contact-form.tsx` - Contact form with API integration
- `components/sections/join-family.tsx` - Career form with API integration
- `app/franchise/page.tsx` - Franchise form with API integration
- `app/franchise-model/page.tsx` - Franchise modal with API integration
