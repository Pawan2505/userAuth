const express = require('express');
const User = require('../controller/user.controller');

const auth = require('../config/UserAuthentication');

const router = express.Router();

router.post('/userRegister', User.userRegister)
router.post('/userLogin',User.userLogin);


module.exports = router;