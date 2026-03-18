// 1. Force dotenv to load first
require('dotenv').config(); 

const { RoomServiceClient } = require('livekit-server-sdk');

const apiKey = process.env.LIVEKIT_API_KEY;
const apiSecret = process.env.LIVEKIT_API_SECRET;
const wsUrl = process.env.NEXT_PUBLIC_LIVEKIT_URL;

// 2. Critical Check: This stops the 'startsWith' error if .env is missing
if (!wsUrl) {
    console.error("FATAL ERROR: NEXT_PUBLIC_LIVEKIT_URL is missing in .env file!");
    process.exit(1); 
}

// 3. Initialize the service
const roomService = new RoomServiceClient(wsUrl, apiKey, apiSecret);

module.exports = {
  roomService,
  apiKey,
  apiSecret,
  wsUrl
};