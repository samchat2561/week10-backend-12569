const { users } = require('../models/userModel')

//สร้าง middleware
const checkAdmin = (err, req, res, next) => {
    //กรณี route ไม่มี :id (เช่น /users/)
    if (!req.params.id) {
        const err = new Error("ID Parameter is required");
        err.status = 400; //Bad request
        return next(err); //โยนไปให้ error middleware
    }

    const userId = parseInt(req.params.id);
    const user = users.find((u) => u.id === userId);
    if (!user) {
        const err = new Error('User not found');
        err.status = 404; //Not found
        return next(err);
        // return res.status(404).json({ error: "Not Found" })
    }

    if (user.role == "admin") {
        next();
    } else {
        const err = new Error("Access denie. You are not an admin.")
        err.status = 403; //Forbiddent
        return next(err);
        // return res.status(403).json({ message: "Access denie. You are not an admin." })
    }
};

module.exports = { checkAdmin };

