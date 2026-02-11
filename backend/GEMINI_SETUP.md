# Gemini API Setup Guide

## Overview
The Sentinel City application uses Google's Gemini AI to generate outbreak predictions and health recommendations. Follow these steps to configure the API.

## Steps to Set Up Gemini API

### 1. Get Your Gemini API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click **"Get API Key"** or **"Create API Key"**
4. Copy the generated API key (it starts with `AIza...`)

### 2. Configure Backend Environment

1. Navigate to the `backend` folder of your project:
   ```bash
   cd backend
   ```

2. Create a `.env` file in the backend directory:
   ```bash
   # Windows PowerShell
   New-Item -Path .env -ItemType File

   # Or manually create the file
   ```

3. Add your API key to the `.env` file:
   ```env
   GEMINI_API_KEY=your_actual_api_key_here
   NODE_ENV=development
   PORT=5000
   ```

   **Example:**
   ```env
   GEMINI_API_KEY=AIzaSyDXXXXXXXXXXXXXXXXXXXXXXXXXXXX
   NODE_ENV=development
   PORT=5000
   ```

### 3. Verify Setup

1. Make sure the `.env` file is in the `backend/` directory
2. Restart your backend server:
   ```bash
   cd backend
   npm start
   # or
   node server.js
   ```

3. Check the console output - you should NOT see any API key errors

### 4. Test the AI Predictions

1. Start both frontend and backend servers
2. Select a ward from the map
3. Navigate to the "Outbreak Predictions" panel
4. You should see AI-generated predictions (not the "Unable to analyze" fallback)

## Troubleshooting

### Problem: "Unable to analyze real-time data"
**Causes:**
- Missing or invalid GEMINI_API_KEY
- API key not loaded properly
- No data available for the selected ward

**Solutions:**
1. Verify `.env` file exists in `backend/` folder
2. Check that API key is correctly copied (no extra spaces)
3. Restart the backend server after adding the API key
4. Ensure the ward has some signal data or disease data

### Problem: "Unable to connect to AI prediction service"
**Causes:**
- Backend server not running
- Network connectivity issues
- API quota exceeded

**Solutions:**
1. Ensure backend server is running on port 5000
2. Check backend console logs for specific errors
3. Verify your API key is still valid
4. Check [Google AI Studio](https://makersuite.google.com/) for quota limits

### Problem: Always shows "Unknown" risk
**Causes:**
- Insufficient ward data
- No disease reports or signals for the ward

**Solutions:**
1. Add disease data through Admin Panel or Pharmacist Dashboard
2. Update environmental signals (clinic visits, pharmacy sales, etc.)
3. The AI needs data to make predictions

## API Key Security

⚠️ **Important Security Notes:**

1. **Never commit `.env` files to Git**
   - The `.env` file should be in your `.gitignore`
   - Never share your API key publicly

2. **Keep your API key private**
   - Don't paste it in chat messages or screenshots
   - Don't include it in frontend code

3. **Rotate keys if exposed**
   - If you accidentally expose your key, delete it immediately
   - Generate a new one from Google AI Studio

## Free Tier Limits

Google Gemini API free tier includes:
- 60 requests per minute
- 1,500 requests per day
- Sufficient for development and testing

For production, consider upgrading to a paid plan.

## Alternative: Disable AI Predictions

If you don't want to use AI predictions:

1. The app will automatically fall back to rule-based alerts
2. The Outbreak Predictions panel will show "Unable to analyze" message
3. All other features (Dashboard, Maps, etc.) will work normally

## Getting Help

- **Google AI Documentation**: https://ai.google.dev/docs
- **Gemini API Reference**: https://ai.google.dev/api
- **Rate Limits**: https://ai.google.dev/pricing

---

**Last Updated:** February 2026
**Compatible with:** Gemini 2.0 Flash Lite model
