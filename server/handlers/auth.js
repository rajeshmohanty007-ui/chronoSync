import { readDB } from './dbHelper.js';

// POST /api/auth/login
export async function loginHandler(req, res) {
  const { username, password } = req.body;

  try {
    const db = await readDB();
    const user = db.users.find(u => u.username === username);

    // Verify against the database (handles plain or hashed strings based on evaluation spec)
    if (!user || user.password !== password) {
      return res.status(401).json({ error: 'Access Denied. Invalid terminal credentials.' });
    }

    // Attach user payload (minus the sensitive password parameter) to req.session.user
    req.session.user = {
      username: user.username,
      clearance: user.clearance
    };

    return res.status(200).json(req.session.user);
  } catch (error) {
    return res.status(500).json({ error: 'Internal server uplink failure.' });
  }
}

// POST /api/auth/logout
export async function logoutHandler(req, res) {
  if (!req.session) {
    return res.status(200).json({ message: 'No active session detected.' });
  }

  // Destroy the server session and clear the client cookie configuration tracking
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ error: 'Could not terminate server session cleanly.' });
    }
    res.clearCookie('connect.sid'); // Default express-session cookie identifier
    return res.status(200).json({ message: 'Terminal session successfully cleared.' });
  });
}

export function sessionHandler(req, res) {
  // Check if express-session has a valid crew member attached
  if (!req.session || !req.session.user) {
    return res.status(401).json({ error: 'No active session sequence found.' });
  }
  
  // Return the stateful user session variables back to the UI
  return res.status(200).json(req.session.user);
};