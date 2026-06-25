import { Router } from 'express';
import { getTasksHandler, createTaskHandler, deleteTaskHandler } from '../handlers/taskHandler.js';
import { clearanceGuard } from '../middleware/middleware.js';
const router = Router();
router.get('/tasks', getTasksHandler);                         // GET /api/nexus/tasks 
router.post('/tasks', clearanceGuard, createTaskHandler);       // POST /api/nexus/tasks [cite: 51, 53]
router.delete('/tasks/:id', clearanceGuard, deleteTaskHandler); // DELETE /api/nexus/tasks/:id [cite: 55, 56]
export default router;