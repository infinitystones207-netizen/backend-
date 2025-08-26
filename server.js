const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const axios = require('axios');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Endpoint to send a missed call text (demo mode or use Twilio if desired)
app.post('/api/send-missed-call-text', async (req, res) => {
  const { phoneNumber, message } = req.body;
  if (!phoneNumber || !message) {
    return res.status(400).json({ error: 'Missing phone number or message.' });
  }

  // Here you would send the SMS using Twilio or another provider
  // For demo, pretend the SMS was sent
  console.log(`Would send SMS to ${phoneNumber}: ${message}`);
  return res.json({ success: true, message: 'SMS sent (demo mode)' });
});

// Endpoint to get a random joke from an external API
app.get('/api/random-joke', async (req, res) => {
  try {
    const response = await axios.get('https://official-joke-api.appspot.com/random_joke');
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch joke.' });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Backend listening on port ${PORT}`);
});
