const authFunc = (req, res, next) => {
    const token = req.body.token;
    if (token === 'good') {
        console.log('user valid')
        next();
    } else {
        res.send('user not valid');
    }
}

module.exports = {
    authFunc
}