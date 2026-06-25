import { readDB, writeDB } from './dbHelper.js';
import { CLEARANCE_LEVELS } from '../middleware/middleware.js';

// GET /api/nexus/tasks
export async function getTasksHandler(req, res) {
  try {
    const db = await readDB();
    const now = Date.now();

    // Server-Side Security Filter: Evict expired records where expirationTimestamp < now
    const activeTasks = db.tasks.filter(task => task.expirationTimestamp >= now);

    // If any tasks expired, commit the pruned list back to db.json asynchronously
    if (activeTasks.length !== db.tasks.length) {
      db.tasks = activeTasks;
      await writeDB(db);
    }

    return res.status(200).json(activeTasks);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to sync telemetry array.' });
  }
}

// POST /api/nexus/tasks
export async function createTaskHandler(req, res) {
  const { description, clearanceRequired } = req.body;

  if (!description || !clearanceRequired) {
    return res.status(400).json({ error: 'Missing mandatory payload variables.' });
  }

  try {
    const db = await readDB();

    const newTask = {
      id: `task-${Date.now()}`,
      description,
      clearanceRequired,
      // Automatically set expirationTimestamp to exactly 10 minutes into the future
      expirationTimestamp: Date.now() + (10 * 60 * 1000) 
    };

    db.tasks.push(newTask);
    await writeDB(db);

    return res.status(201).json(newTask);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to write task execution matrix.' });
  }
}

// DELETE /api/nexus/tasks/:id
export async function deleteTaskHandler(req, res) {
  const { id } = req.params;
  const userClearance = req.session.user.clearance;

  try {
    const db = await readDB();
    const targetTask = db.tasks.find(t => t.id === id);

    if (!targetTask) {
      return res.status(404).json({ error: 'Task not found in the localized data matrix.' });
    }

    // Clearance Guard check for specific targeted item modifications
    if (CLEARANCE_LEVELS[userClearance] < CLEARANCE_LEVELS[targetTask.clearanceRequired]) {
      return res.status(403).json({ error: 'Forbidden. Insufficient task clearance authorization.' });
    }

    // Filter out target item and save atomic change
    db.tasks = db.tasks.filter(t => t.id !== id);
    await writeDB(db);

    return res.status(200).json({ message: 'Task completely wiped from temporal grid.', id });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to purge record from local filesystem.' });
  }
}