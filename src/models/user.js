const mongoose = require('mongoose');
// const {Schema} = mongoose;
const validator = require('validator');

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
        validate(email) {
            if (!validator.isEmail(email)) {
                throw new Error("Email invalid")
            }
        }
    },
    password: {
        type: String,
        required: true,
        validate(pass) {
            if (!validator.isStrongPassword(pass)) {
                throw new Error("Enter Strong Password")
            }
        }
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
        validate(url) {
            if (!validator.isURL(url)) {
                throw new Error("URL invalid")
            }
        }
    },
    skills: {
        type: [String],
        validate: {
            // runs for save
            //runs for update only when we add runsValidator true in api express call
            validator: function (v) {
                console.log('skills validates ', this);
                const removeDuplicate = new Set([...v.map(v => v.trim())]);
                return removeDuplicate.size === v.length;
            },
            message: "Duplicate Skills detected"
        }

    }
},
    {
        timestamps: true
    }
);

userSchema.pre(['findOneAndUpdate', 'save'], function (next) {
    let preUpdateData;
    console.log('pre called')
    if (this.isNew) {
        //save  here this refers to currentData
        preUpdateData = this;
    } else {
        //update here this refres to query
        preUpdateData = this.getUpdate();
    }
    if (preUpdateData.skills) {
        preUpdateData.skills = [...new Set(preUpdateData.skills.map(s => s.trim()))]
    }

    next();
})

const User = mongoose.model('User', userSchema)

module.exports = User;