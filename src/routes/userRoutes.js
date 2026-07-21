const express = require('express');
const router = express.Router();
const userCtrl = require('../controllers/userController');
const { checkAdmin } = require('../middlewares/authMiddleware')

router.get('/', userCtrl.getNetworking);

module.exports = router;
