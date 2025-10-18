import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { connectDB } from './Config/db.config.js';
import { userRoutes } from './Routes/user.routes.js';

dotenv.config();


const PORT = process.env.PORT || 5030
const app = express();

//Middleware
app.use(express.json());
app.use(cors());

//Mount routes
app.use('/api/users', userRoutes);

//Connect database
await connectDB();


app.listen(PORT, () => {
        console.log(`Server is running at http://localhost:${PORT}`);
});

