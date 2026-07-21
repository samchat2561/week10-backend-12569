const express = require('express');
const app = express();
const morgan = require('morgan');
const cors = require('cors');

app.use(cors())
app.use(morgan('dev'))
app.use(express.json());

const userRouter = require('./routes/users');
const { users } = require('./data/data')

app.get('/', (req, res) => {
    return res.send(`สวัสดียามเช้า`);
});

// 2. Query Route (ลดรูปตัวแปรและใช้ Array Methods บรรทัดเดียว)
// http://localhost:3000/search?keyword=Somchai
app.get('/search', (req, res) => {
    const { keyword = '', limit = 10 } = req.query;
    const result = users.filter(u => u.name.toLowerCase().includes(keyword.toLowerCase()));
    res.json(result.slice(0, Number(limit)));
});

// 1. นำ Router ไปเชื่อมต่อกับ app
// สามารถระบุ Path นำหน้า (Prefix) ได้ เช่น '/api' หรือถ้าใช้ '/' จะเข้าผ่าน /users ได้ตรงๆ
app.use('/users', userRouter);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});