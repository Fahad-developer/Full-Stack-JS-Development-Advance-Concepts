const express = require('express');
const bodyParser = require('body-parser');
const { signupUser } = require('./controllers/userController');
require('./workers/emailWorker'); // Start worker

const app = express();
app.use(bodyParser.json());

app.post('/signup', signupUser);

app.listen(3000, () => console.log('Server running on port 3000'));