const express = require("express");
const { authFunc } = require("./auth-middleware")
const app = express();
const connectDB = require('./database');
const User = require('./models/user')

// Middleware to parse JSON request bodies
app.use(express.json());

// Middleware to parse URL-encoded request bodies
// app.use(express.urlencoded({ extended: true }));

app.post('/signUp', async (req, res) => {
    console.log(req.body);
    const user = new User(req.body)

    try {
        await user.save();
        res.send('user saved')
    } catch (e) {
        res.status(400).send('Error' + e.message)
    }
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

app.patch('/user', async (req, res) => {
    const userId = req.body.userId;
    const updatedData = req.body;
    try {
        const user = await User.findByIdAndUpdate(userId, updatedData, { runValidators: true });
        //user above is the one before updated one
        console.log('user', user);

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
app.use('/user',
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

