import express from 'express';
import authRoutes from './routes/auth.routes.js'

const app = express();
const PORT = 3000;

app.use(express.json())

app.get('/', (req, res) => {
    res.send('Welcome API v0.1.0')
})

app.use('/auth', authRoutes);

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
})