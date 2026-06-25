import { readDB, writeDB } from './dbHelper.js';

// POST /api/auth/register
export async function registerHandler(req, res) {
  const { username, password } = req.body;

  // 1. Validate incoming payload variables
  if (!username || !password) {
    return res.status(400).json({ error: 'Identity specifier and passkey are mandatory parameters.' });
  }

  try {
    const db = await readDB();

    // 2. Prevent Identity Collisions (Check if username already exists)
    const userExists = db.users.find(u => u.username.toLowerCase() === username.toLowerCase());
    if (userExists) {
      return res.status(409).json({ error: 'Identity collision detected. This crew token is already allocated.' });
    }

    // 3. Construct the new crew record
    const newUser = {
      username: username.trim(),
      password, // Stored as plain text or string hash matching your evaluation config
      clearance: 'LEVEL 1' // Default starting clearance baseline for newly registered ciphers
    };

    // 4. Atomic write mutation to db.json
    db.users.push(newUser);
    await writeDB(db);

    // 5. Respond with 21 Created status code (Omitting the password field for security)
    return res.status(201).json({
      message: 'New crew signature initialized successfully.',
      user: {
        username: newUser.username,
        clearance: newUser.clearance
      }
    });

  } catch (error) {
    console.error('[REGISTRATION_FAILURE]', error);
    return res.status(500).json({ error: 'Failed to write identity parameters to persistent memory.' });
  }
}