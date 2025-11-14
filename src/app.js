const express = require("express");
const bcrypt = require("bcrypt");
const cookie = require("cookie-parser");
const jwt = require("jsonwebtoken");
const { authFunc } = require("./auth-middleware")
const app = express();
const connectDB = require('./database');
const User = require('./models/user')
const { authMiddleware } = require('./middlewares/auth')

// Middleware to parse JSON request bodies
app.use(express.json());
app.use(cookie())

// Middleware to parse URL-encoded request bodies
// app.use(express.urlencoded({ extended: true }));

app.post('/signUp', async (req, res) => {
    try {
        const { password } = req.body;
        const encryptedPass = await bcrypt.hash(password, 10);
        req.body.password = encryptedPass;
        console.log('encryptedPass ', encryptedPass);
        // console.log(req.body);
        const user = new User(req.body)

        await user.save();
        res.send('user saved')
    } catch (e) {
        res.status(400).send('Error' + e.message)
    }
})

app.post('/login', async (req, res) => {
    try {
        const { emailId, password } = req.body;
        const userObj = await User.findOne({ emailId });
        if (!userObj) {
            throw new Error("Invalid Credentials");
        } else {
            const isValidPass = await bcrypt.compare(password, userObj.password);
            if (!isValidPass) {
                throw new Error("Invalid Credentials");
            } else {

                const token = jwt.sign({ _id: userObj._id }, "Secret@123", { expiresIn: '1d' });
                console.log('token', token);

                // res.cookie("token", token, { expires: new Date(Date.now() + 1 * 600000) });
                res.cookie("token", token, { maxAge: 60000 }); // 1 minute in milliseconds
                res.send("Login Sucess")
            }
        }
    } catch (e) {
        res.status(400).send('Error' + e.message)
    }
})

app.get('/profile', authMiddleware, async (req, res) => {

    try {
        const { user } = req;
        if (!user) {
            res.status(404).send('User not found');
        }

        res.send(user);
    }
    catch (e) {
        res.status(400).send('Error' + e.message)
    }

})

app.post('/sendconnection-request', authMiddleware, async (req, res, next) => {

    res.send('connection success for ' + req.user.firstName);

})

app.get('/user', async (req, res) => {
    const emailId = req.body.emailId;
    try {
        const user = await User.findOne({ emailId: emailId });
        if (!user) {
            res.status(404).send("User not found");
        } else {
            res.send(user);;
        }
    } catch (err) {
        res.status(400).send('Error' + err.message)
    }
});

app.delete('/user', async (req, res) => {
    const userId = req.body.userId;
    try {
        const user = await User.findByIdAndDelete(userId); // same as {_id: userId}
        console.log('user', user);
        if (!user) {
            res.status(404).send("User not deleted");
        } else {
            res.send("user deleted sucessfully");;
        }
    }
    catch (err) {
        res.status(400).send('Error' + err.message)
    }
});

app.patch('/user/:userId', async (req, res) => {
    const userId = req.params.userId;
    const updatedData = req.body;
    const UPDATED_FIELDS = ['phone', 'gender', 'skills', 'password', 'photoUrl', 'age']
    try {

        if (!Object.keys(updatedData).every(a => UPDATED_FIELDS.includes(a))) {
            throw new Error("Field update not allowed");
        }

        const user = await User.findByIdAndUpdate(userId, updatedData, { runValidators: true });
        //user above is the one before updated one

        if (!user) {
            res.status(404).send("User not updated");
        } else {
            res.send("user updated sucessfully");;
        }
    }
    catch (err) {
        res.status(400).send('Error' + err.message)
    }
})

app.get('/feed', async (req, res) => {
    try {
        const users = await User.find({});
        if (users.length > 0) {
            res.send(users);
        } else {
            res.status(404).send('Users not found')
        }
    } catch (err) {
        res.status(400).send('Error' + err.message)
    }
})

connectDB().then(() => {
    console.log('db connected');
    app.listen(4000, () => {
        console.log('Server Started')
    });
}).catch(() => {
    console.log('db failed to connect');
})


app.use('/user-detail', authFunc)

app.get('/user-detail/get-data', authFunc, (req, res) => {
    console.log('user data fetched');
    throw new Error('random error');
    res.send('user data fetched');
})

app.delete('/user-detail/delete-data', (req, res) => {
    console.log('user deleted');
    res.send('user deleted');
})

//Route handler
// app.use('/user', rh1, rh2 [rh3, rh4])
app.use('/usersss',
    // Route handler 1
    (req, res, next) => {
        console.log('handler 1');
        // res.send("handler 1")
        next();
    },
    // route handler 2
    (req, res, next) => {
        console.log('handler 2');
        next();
        // res.send("handler 2");
    },
    (req, res, next) => {
        console.log('handler 3');
        res.send("handler 3");
        console.log('handler 3.1');
        next();
    }
)

// Another way to write
app.use('/detail', (req, res, next) => {
    console.log('router1');
    next();
})

app.use('/detail', (req, res, next) => {
    console.log('router1');
    res.send('detail called')
})

// handles error here if any route causes error
// write try catch but suppose someone fails to write it can be handled here
app.use('/', (err, req, res, next) => {
    if (err) {
        console.log(err)
        res.send('Some error occurred');
    }
})

