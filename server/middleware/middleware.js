// A simple weight mapping for hierarchical clearance validation
const CLEARANCE_LEVELS = {
  'LEVEL 1': 1,
  'LEVEL 2': 2,
  'LEVEL 3': 3
};

export function clearanceGuard(req, res, next) {
  // 1. Authenticated Session Check
  if (!req.session || !req.session.user) {
    return res.status(401).json({ error: 'Unauthorized. Active terminal session required.' });
  }

  const userClearance = req.session.user.clearance;
  
  // For POST requests creating a task, validate against the incoming target clearance
  if (req.method === 'POST') {
    const { clearanceRequired } = req.body;
    if (CLEARANCE_LEVELS[userClearance] < CLEARANCE_LEVELS[clearanceRequired]) {
      return res.status(403).json({ error: 'Forbidden. Insufficient security clearance parameters.' });
    }
    return next();
  }

  // NOTE: For DELETE requests, the task clearance check happens right inside the handler 
  // after reading the target task payload from db.json.
  next();
}
export { CLEARANCE_LEVELS };