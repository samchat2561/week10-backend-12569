const express = require('express');
const app = express();
const morgan = require('morgan');
const cors = require('cors');
const userCtrl = require('./controllers/userController');
const userRoutes = require('./routes/userRoutes');

app.use(cors())
app.use(morgan('dev'))
app.use(express.json());

app.get('/', userCtrl.getHome);
app.get('/about', userCtrl.getAbout);
app.get('/search', userCtrl.searchUsers);

app.use('/users', userRoutes);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});