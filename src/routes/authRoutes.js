const express = require('express');
const router = express.Router();
const { AccessToken } = require('livekit-server-sdk');
const { apiKey, apiSecret } = require('../config/livekit');

// GET: /api/auth/token?room=Meeting123&user=Subhadip
router.get('/token', async (req, res) => {
  const { room, user } = req.query;

  if (!room || !user) {
    return res.status(400).json({ error: 'Missing room or user parameter' });
  }

  try {
    // Create a new Access Token
    const at = new AccessToken(apiKey, apiSecret, {
      identity: user,
      name: user,
    });

    // Grant permissions: join room, send video, send audio
    at.addGrant({ 
      roomJoin: true, 
      room: room, 
      canPublish: true, 
      canSubscribe: true 
    });

    const token = await at.toJwt();
    res.json({ token });
  } catch (error) {
    console.error('Token Generation Error:', error);
    res.status(500).json({ error: 'Failed to generate token' });
  }
});

module.exports = router;