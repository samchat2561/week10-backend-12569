const { get } = require('../../routes/users');
const User = require('../models/userModel')

const getHome = (req, res) => {
    return res.status(200).json({ message: 'Hello, World!' });
}

const getAbout = (req, res) => {
    return res.status(200).json({ message: 'This is the about page!' });
}

const getNetworking = (req, res) => {
    return res.status(200).json({ message: 'User route is working!' });
}

const getUserById = (req, res) => {
    const user = users.findById(req.params.id);
    user ? res.status(200).json(users) : res.status(404).json({ message: "User not found" });
}

const searchUsers = (req,res) => {
    const { keyword = '', limit = 10 } = req.query;
    const result = User.filterByName(keyword).slice(0, Number(limit));
    res.status(200).json(result);
}

module.exports = { getHome, getAbout, getNetworking, getUserById, searchUsers }