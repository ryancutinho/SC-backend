import User from '../models/User.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import sendEmail from '../services/emailSet.js';

export const registeruser = async(req, res) =>{
    try {
        const {name, email, phone, password} = req.body;
        
        const userexist = await User.findOne({email});
        if(userexist){
            return res.status(400).json({
                success: false,
                message:" User already exist!"
            })
        }

        const hashedPassword= await bcrypt.hash(password, 10);
        const userData = await User.create({
            name,
            email,
            phone,
            password: hashedPassword
        })

        await sendEmail(email, 'welcome to SocialConnect',
            `<div>Welcome to SocialConnect ${name}</div>`
        )
        
        res.status(201).json({
            success: true,
            message: " Data added successfully!",
            data: userData
        })

    } catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            message: "internal server error!"
        })
    }
}

export const loginuser = async(req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required!"
            });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password!"
            });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password!"
            });
        }

        const token = jwt.sign(
            { id: user._id, email: user.email },
            process.env.SECRETKEY,
            { expiresIn: '7d' }
        );

        res.status(200).json({
            success: true,
            message: "Login successful!",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone
            }
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Internal server error!"
        });
    }
}