# TextBuddy Setup Guide

## Prerequisites

- Node.js (v16 or higher)
- PostgreSQL (v13 or higher)
- Anthropic API key
- React Native development environment (for mobile app)

## Backend Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy the example environment file:

```bash
cp .env.example .env
```

Edit `.env` and fill in your configuration:

```
PORT=3000
DATABASE_URL=postgresql://username:password@localhost:5432/textbuddy
JWT_SECRET=your-super-secret-jwt-key
ANTHROPIC_API_KEY=your-anthropic-api-key
```

### 3. Set Up Database

Create a PostgreSQL database:

```bash
createdb textbuddy
```

Run the schema setup:

```bash
psql -d textbuddy -f server/database/schema.sql
```

### 4. Start the Server

```bash
npm run server
```

The backend API will be running at `http://localhost:3000`

## Frontend Setup (React Native)

### 1. Install Dependencies

```bash
cd client
npm install
```

### 2. Configure API URL

Update `client/src/services/api.js` with your backend URL if different from localhost.

### 3. iOS Setup (macOS only)

```bash
cd ios
pod install
cd ..
```

### 4. Run the App

**iOS:**
```bash
npm run ios
```

**Android:**
```bash
npm run android
```

## Getting Your Anthropic API Key

1. Sign up at https://console.anthropic.com/
2. Navigate to API Keys section
3. Create a new API key
4. Copy the key to your `.env` file

## Testing the Setup

### 1. Check Backend Health

```bash
curl http://localhost:3000/health
```

Should return: `{"status":"ok","timestamp":"..."}`

### 2. Test Scenarios Endpoint

```bash
curl http://localhost:3000/api/scenarios
```

Should return a list of available practice scenarios.

## Troubleshooting

### Database Connection Issues

- Verify PostgreSQL is running: `pg_isready`
- Check your DATABASE_URL in `.env`
- Ensure database exists: `psql -l`

### API Key Issues

- Verify your Anthropic API key is valid
- Check you have credits remaining in your account
- Ensure the key is correctly set in `.env`

### React Native Build Issues

**iOS:**
- Clean build: `cd ios && xcodebuild clean && cd ..`
- Reset Metro bundler: `npm start -- --reset-cache`

**Android:**
- Clean Gradle: `cd android && ./gradlew clean && cd ..`
- Check Android SDK installation

## Development Workflow

### Running Both Server and Client

From the root directory:

```bash
npm run dev
```

This will start both the backend server and React Native bundler.

### Database Migrations

After making schema changes, update the database:

```bash
psql -d textbuddy -f server/database/schema.sql
```

## Production Deployment

### Backend

1. Set `NODE_ENV=production` in environment
2. Use a secure JWT_SECRET
3. Configure PostgreSQL with connection pooling
4. Set up SSL certificates
5. Use a process manager like PM2

### Mobile App

1. Build for iOS: `cd client && npm run ios --configuration Release`
2. Build for Android: `cd client && cd android && ./gradlew assembleRelease`
3. Submit to App Store / Google Play

## Security Considerations

- Never commit `.env` files
- Rotate JWT secrets regularly
- Use HTTPS in production
- Implement rate limiting (already configured)
- Validate all user inputs
- Keep dependencies updated

## Support

For issues or questions:
- Check the README.md
- Review the code documentation
- File an issue on the project repository
