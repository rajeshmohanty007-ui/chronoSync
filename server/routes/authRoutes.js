import { Router } from 'express';
import { loginHandler, logoutHandler, sessionHandler } from '../handlers/auth.js';
import { registerHandler } from '../handlers/registerHandler.js';
const router = Router();
router.post('/login', loginHandler);   
router.post('/logout', logoutHandler); 
router.post("/register", registerHandler);
router.get('/me',sessionHandler);
export default router;