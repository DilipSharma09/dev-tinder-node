const mongoose = require('mongoose');

const connectDB = async () => {
    await mongoose.connect('mongodb+srv://diliptest:Dilipmongo09@cluster0.dztnm4q.mongodb.net/devTinder?retryWrites=true&w=majority&appName=Cluster0')
};

module.exports = connectDB
