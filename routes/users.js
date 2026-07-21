const express = require('express')
const router = express.Router();
const { users } = require('../data/data')

// Define Router Routes
// http://localhost:3000/api
router.get('/', (req, res) => {
    // นำตัวแปร users มาส่งออกเป็น JSON หรือจะส่งแค่ข้อความก็ได้
    res.status(200).json({ message: "User List" });
});

// 1. Dynamic Route (สั้นกระชับ ค้นหาแล้วส่งผลลัพธ์ทันที)
// http://localhost:3000/users/101
router.get('/:id', (req, res) => {
    const user = users.find((u) => u.id === parseInt(req.params.id));
    user ? res.status(200).json(user) : res.status(404).json({ error: "Not Found" })
});

module.exports = router;
