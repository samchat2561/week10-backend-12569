const express = require('express');
const app = express();
const router = express.Router();

app.use(express.json());

//Data mockup
const users = [
    { id: '101', name: "Somchai", role: "Admin" },
    { id: '102', name: "Somsri", role: "USer" },
]

app.get('/', (req, res) => {
    return res.send(`สวัสดียามเช้า`);
});

// Define Router Routes
// http://localhost:3000/users
router.get('/users', (req, res) => {
    // นำตัวแปร users มาส่งออกเป็น JSON หรือจะส่งแค่ข้อความก็ได้
    res.status(200).json(users);
});

// 1. Dynamic Route (สั้นกระชับ ค้นหาแล้วส่งผลลัพธ์ทันที)
// http://localhost:3000/users/101
app.get('/users/:id', (req, res) => {
    const user = users.find((u) => u.id === req.params.id);
    user ? res.status(200).json(user) : res.status(404).json({ error: "Not Found" })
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
app.use('/api', router);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});