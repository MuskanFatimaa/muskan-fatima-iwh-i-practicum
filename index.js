require('dotenv').config();
console.log('Loaded token:', process.env.PRIVATE_APP_ACCESS ? 'YES' : 'NO');
const express = require('express');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Pug setup
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

// HubSpot token from .env
const PRIVATE_APP_ACCESS = process.env.PRIVATE_APP_ACCESS;


// --- ROUTE 1: Homepage - List all Contacts ---
app.get('/', async (req, res) => {
  try {
    const response = await axios.get(
      'https://api.hubapi.com/crm/v3/objects/contacts',
      {
        headers: { Authorization: `Bearer ${PRIVATE_APP_ACCESS}` },
        params: { properties: ['firstname', 'lastname', 'email'] }
      }
    );

    res.render('homepage', { contacts: response.data.results });
  } catch (error) {
    console.error('HubSpot API Error:', error.response?.data || error.message);
    res.status(500).send('Error fetching records');
  }
});

// --- ROUTE 2: Form page to add a new Contact ---
app.get('/update-cobj', (req, res) => {
  res.render('updates', {
    title: 'Add New Contact | HubSpot Practicum'
  });
});

// --- ROUTE 3: Handle form submission and create new Contact ---
app.post('/update-cobj', async (req, res) => {
  const { firstname, lastname, email } = req.body;

  try {
    await axios.post(
      'https://api.hubapi.com/crm/v3/objects/contacts',
      { properties: { firstname, lastname, email } },
      {
        headers: {
          Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
          'Content-Type': 'application/json'
        }
      }
    );

    res.redirect('/');
  } catch (error) {
    console.error('HubSpot API Error:', error.response?.data || error.message);
    res.status(500).send('Error creating record');
  }
});

// --- Start server ---
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
