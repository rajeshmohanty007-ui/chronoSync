import express from 'express';
import cors from 'cors';
import session from 'express-session';
import authRoutes from './routes/authRoutes.js';
import taskRoutes from './routes/taskRoutes.js';

const app = express();
const PORT = 5000; 


app.use(cors({
  origin: 'http://localhost:5173', 
  credentials: true,               
  methods: ['GET', 'POST', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 1. Configure Stateful Security Server Sessions
app.use(session({
  name: 'connect.sid',             
  secret: 'chrono-sync-nexus-v4-super-secret-key', 
  resave: true,                   
  saveUninitialized: false,        
  cookie: {
    httpOnly: true,                
    sameSite: 'lax',               
    secure: false,                
    maxAge: 24 * 60 * 60 * 1000    // Session expiration timeline: 24 Hours
  }
}));

// 2. Mount Decoupled Traffic Routers
app.use('/api/auth', authRoutes);
app.use('/api/nexus', taskRoutes);

// 3. Global Error Interceptor
app.use((err, req, res, next) => {
  console.error('[SERVER_EXCEPTION]', err.stack);
  res.status(500).json({ error: 'Critical system routing breakdown.' });
});

// 4. Bootstrap Server Socket Loop
app.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(`🛰️  CHRONOSYNC NEXUS SERVER INITIALIZED OPERATIONAL`);
  console.log(`🔗 Target Link: http://localhost:${PORT}`);
  console.log(`====================================================`);
});