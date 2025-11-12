const express = require('express');
const router = express.Router();
const { getUser } = require('./userController');

router.get('/user/:id', getUser);

module.exports = router;
