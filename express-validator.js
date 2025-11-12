// Sample Input Data

/*

{
  "name": "Muhammad Fahad",
  "email": "fahad@example.com",
  "password": "fahad123"
}

*/


const express = require('express');
const { body, validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

const router = express.Router();

// Signup Route (Production-grade)
router.post('/signup', [
  body('name').notEmpty().withMessage('Name required'),
  body('email').isEmail().withMessage('Invalid email format'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters')
], async (req, res) => {
  try {
    // Validation Errors Check
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, password } = req.body;

    // Check if user already exists
    let existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: 'User already exists' });

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save user
    const newUser = new User({ name, email, password: hashedPassword });
    await newUser.save();

    // Generate JWT Token
    const token = jwt.sign({ id: newUser._id }, 'secretkey', { expiresIn: '1h' });

    res.status(201).json({
      message: 'Signup successful',
      token
    });

  } catch (error) {
    res.status(500).json({ message: 'Server Error', error });
  }
});

module.exports = router;