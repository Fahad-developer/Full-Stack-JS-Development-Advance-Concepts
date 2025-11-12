const redis = require('redis');

// Redis client
const client = redis.createClient();
client.on('error', (err) => console.log('Redis Error:', err));

(async () => { await client.connect(); })();

// Simulated DB fetch
const fetchUserFromDB = async (userId) => {
  console.log('Fetching from DB...');
  return { id: userId, name: 'Fahad', role: 'Developer' };
};

// Controller function
const getUser = async (req, res) => {
  const userId = req.params.id;
  const cacheKey = `user:${userId}`;

  try {
    // 1 Check Redis cache
    const cachedData = await client.get(cacheKey);
    if (cachedData) {
      console.log('Cache hit');
      return res.json(JSON.parse(cachedData));
    }

    // 2 Cache miss → fetch from DB
    const userData = await fetchUserFromDB(userId);

    // 3 Store in Redis for 60 seconds
    await client.setEx(cacheKey, 60, JSON.stringify(userData));

    res.json(userData);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

module.exports = { getUser };
