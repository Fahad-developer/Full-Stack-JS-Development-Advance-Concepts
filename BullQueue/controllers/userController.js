const emailQueue = require('../queues/emailQueue');

// Simulated DB
let users = [];

const signupUser = async (req, res) => {
  const { name, email } = req.body;

  // 1 Save user in DB (simulated)
  const newUser = { id: users.length + 1, name, email };
  users.push(newUser);

  // 2 Add email job to Bull Queue
  await emailQueue.add({
    name: newUser.name,
    email: newUser.email
  });

  res.status(201).json({
    message: 'Signup successful! Welcome email will be sent shortly.',
    user: newUser
  });
};

module.exports = { signupUser };
