const mongoose = require('mongoose');
// const {Schema} = mongoose;

const userSchema = mongoose.Schema({
    firstName: {
        type: String,
        required: [true, 'FirstName is required.']
    },
    lastName: {
        type: String
    },
    phone: {
        type: String,
        required: true,
        // validate: function(v){
        //     if (!v.toString().startsWith('+91')){
        //         throw new Error("Wrong Phone format")
        //     }
        // },
        validate: {
            validator: function (v) {
                console.log(v)
                return v && v.startsWith('+91');
            },
            message: 'Phone number must start with +91'
        }
    },
    emailId: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },
    password: {
        type: String,
        required: true,
    },
    age: {
        type: Number,
        min: 18
    },
    gender: {
        type: String,
        enum: ['Male', 'Female', 'Others']
    },
    photoUrl: {
        type: String,
        default: "https://www.vecteezy.com/free-vector/default-picture",
    }
},
    {
        timestamps: true
    }
);

const User = mongoose.model('User', userSchema)

module.exports = User;