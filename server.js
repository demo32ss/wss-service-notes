// npm i express body-parser @livekit/server-sdk cors
const express = require('express');
const bodyParser = require('body-parser');
const { AccessToken, VideoGrant } = require('livekit-server-sdk'); // paket adı değişebilir
const cors = require('cors');

const app = express();
app.use(bodyParser.json());
app.use(cors());

// CONFIG - env değişkeni kullan
const API_KEY = process.env.LK_API_KEY || 'APIdU7nXgLuaiKT';
const API_SECRET = process.env.LK_API_SECRET || 'JszAt7bPn811h0mpM3MqEmR4mJdk3L9ICp5YsomPCBO';
const LIVEKIT_HOST = process.env.LK_HOST || 'wss://service-notes-mry1cgdv.livekit.cloud';

app.get('/api/livekit/token', (req, res) => {
  const room = req.query.room || ('room_' + Date.now());
  const uid = req.query.uid || 'guest_' + Date.now();

  // create access token
  const at = new AccessToken(API_KEY, API_SECRET, { identity: uid });
  // grant permissions for room (publish+subscribe)
  const grant = new VideoGrant({ room });
  at.addGrant(grant);
  const jwt = at.toJwt();
  res.send(jwt);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Token server listening on', PORT));
