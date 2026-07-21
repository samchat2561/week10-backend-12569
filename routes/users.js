const express = require('express')
const router = express.Router();

// Define Router Routes
// http://localhost:3000/api
router.get('/', (req, res) => {
    // นำตัวแปร users มาส่งออกเป็น JSON หรือจะส่งแค่ข้อความก็ได้
    res.status(200).json({message:"User List"});
});

//http://localhost:3000/users/101
router.get('/:id', (req, res) => {
    const user = users.find((u) => u.id === parseInt(req.params.id)); 
    if (!user) {
        return res.status(404).json({message:'User not found.'});
    }
    return res.status(200).json(user);
})

module.exports = router;
