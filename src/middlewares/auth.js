const jwt = require("jsonwebtoken");
const User = require('../models/user')
const { model } = require("mongoose");


const authMiddleware
    = async (req, res, next) => {

        try {
            const { token } = req.cookies;
            if (!token) {
                throw new Error('Token required')
            }
            const decode = await jwt.verify(token, "Secret@123");
            console.log('decodevalue ', decode);
            if (!decode) {
                throw new Error('Token expired')
            }
            const user = await User.findOne({ _id: decode._id });
            console.log('user ', user);
            if (!user) {
                throw new Error('User not available')
            }
            req.user = user;
            next();
        } catch (e) {
            res.status(400).send('Error' + e.message)
        }

    }

module.exports = {
    authMiddleware
}