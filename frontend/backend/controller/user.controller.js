const UserModel = require("../models/user.models");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


module.exports.userRegister = async (req, res) => {
  try {
    const existUser = await UserModel.findOne({ email: req.body.email });

    if (!existUser) {
      if (req.body.password == req.body.confirm_password) {
        
        req.body.password = await bcrypt.hash(req.body.password, 10);
       
        const newAdmin = await UserModel.create(req.body);

        return res.status(200).json({ message: "new admin created successfully!", data: newAdmin });
      } else {
        return res.status(200).json({ message: "Password not same!" });
      }
    } else {
      return res.status(200).json({ message: "User already Register" });
    }
  } catch (err) {
    console.log(err);
    return res.status(400).json({ message: "Internal server error..." });
  }
};

module.exports.userLogin = async (req, res) => {
  try {
    console.log(req.body);
    const existUser = await UserModel.findOne({ email: req.body.email });

    if (!existUser) {
      return res.status(200).json({ message: "User does not exist please register..." });
    } else {
      if (await bcrypt.compare(req.body.password, existUser.password)) {
        const token = jwt.sign(
          {
            admindata: existUser,
          },
          "secret",
          { expiresIn: "1h" }
        );

        return res.status(200).json({ message: "Login Successfully!", data: token });
      } else {
        return res.status(200).json({ message: "Password Incorrect!" });
      }
    }
  } catch (err) {
    console.log(err);
    return res.status(400).json({ message: "Internal server error..." });
  }
};






