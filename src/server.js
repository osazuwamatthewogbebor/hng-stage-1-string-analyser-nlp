import express from 'express';
import dotenv from 'dotenv';
import { stringRoutes } from './routes/stringRoutes.js';
import helmet from 'helmet';
import morgan from 'morgan';
import cors from 'cors';
import rateLimit from 'express-rate-limit';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(helmet());
app.use(morgan('tiny'));
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE']
}));

app.use(rateLimit({ 
    windowMs: 15 * 60 * 1000, 
    max: 100, 
    message: "Too many requests fron this IP, please try again later!"
}));

app.use(express.json());

app.use('/strings', stringRoutes);

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).josn({ error: "Internal Server Error"});
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});