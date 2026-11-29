const bcrypt = require('bcrypt')

const User = require('../model/user.model')

const register = async(req, res)=>{
    try {
        const {name, email, password} = req.body;

        // basic validation
        if(!name || !email || !password){
            return res.status(400).json({
                message:'All field must need to be filled',
                success:false,
            })
        }

        // checking existing account
        const existingUser = await User.findOne({email:email.toLowerCase()})

        if(existingUser){
            return res.status(409).json({
                message:'user already exits',
                success:false,
            })
        }

        //checking password length
        if(password.length < 6){
            return res.status(400).json({
                message:'Passwrod must be at least 6 character',
                success:false,
            })
        }
        
        // hashing password
        const hashPassword = await bcrypt.hash(password, 10);

        // creating new user
        const user = await User.create({
            name,
            email,
            password:hashPassword,
        })

        return res.status(201).json({
            message:'account created successfully',
            success:true,
        })
    } catch (error) {
        console.log('Registration error:', error.message);
        return res.status(500).json({
            message:'Internal server problem',
            success:false,
        })
    }
}



module.exports ={
    register,
}