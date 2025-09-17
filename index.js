const express = require('express');
const connectDB =require('./config/db');
const userRoutes = require('./routes/user');
const dotenv =require ('dotenv');

dotenv.config();

const app = express();
app.use(express.json());

app.use('/users', userRoutes)

app.get('/', (req, res) => res.json({ ok: true, env: process.env.MODE_ENV || 'dev'}));
 if (require.main === module) {
    const PORT = process.env.PORT || 3000;
    connectDB()
    .then(()=> {
        app.listen(PORT, () => console.log('Server running on port ${PORT}'))
    })
    .catch(err => {
        console.error('Failed to connect to DB: ',err.message);
        process.exit(1);
    })
 }
