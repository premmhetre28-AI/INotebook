const express = require('express')
const router = express.Router()
const User = require('../models/User');
const { body, validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const fetchuser = require('../middleware/fetchuser');
const JWT_SECRET = "p28062006";
// ROUTE 1 : Authenticate a user using:Post "/api/auth"
router.post('/',[body('email', 'Enter a valid email').isEmail(),
        body('name', 'Name cannot be empty').notEmpty(),body('password').isLength({ min: 5 })],
        async (req, res) => {
    
    try {
      const salt = await bcrypt.genSalt(10);
      const securePassword = await bcrypt.hash(req.body.password,salt)
      const errors = validationResult(req);

      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const user = await User.create({
        name: req.body.name,
        email: req.body.email,
        password: securePassword
      });
      const data = {
        user: {
            id: user.id
        }
      };
      const auth_token=jwt.sign(data,JWT_SECRET)
      res.json({
        success:true,
        user:user,
        auth_token:auth_token
      });
      
    }catch (error) {
      if (error.code === 11000) {
        return res.status(400).json({
          error: 'Email already exists'
        });
      }

      console.error(error);
      res.status(500).send('Server Error');
    } 
});
// ROUTE 2 : Authenticate a user using:Post "/api/auth/login"
router.post('/login',[body('email', 'Enter a valid email').isEmail(),
        body('password','password can not be blank').notEmpty()],
        async (req, res) => {
          try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
              return res.status(400).json({ errors: errors.array() });
            }
            const {email,password}=req.body;
            let user= await User.findOne({email})
            if(!user){
              return res.status(400).json({error:"Sorry user does not exist"})
            }
            const passwordCompare= await bcrypt.compare(password,user.password)
            if(!passwordCompare){
              return res.status(400).json({error: "Invalid credentials"});
            }
            const data = {
                user: {
                    id: user.id
                }
            };
              
            const auth_token=jwt.sign(data,JWT_SECRET)
            res.json({
            success: true,
            message: "Login successful",
            auth_token: auth_token
          });
          } catch (error) {
              console.error(error);
              res.status(500).send("Internal Server Error");
          }
})
// ROUTE 3 : Authenticate a user using:Post "/api/auth/getuser" login required
router.post('/getuser',fetchuser,
        async (req, res) => {
          try {
            let user_id=req.user.id
            let data = await User.findById(user_id).select("-password")
            res.send(data) 
          } catch (error) {
              console.error(error);
              res.status(500).send("Internal Server Error");
          }
})
module.exports = router