import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import axios from 'axios';


// generate token
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '7d'
    })
};

export const register = async(req, res) => {
    try {
        const {name, email, password} = req.body;
        const userExists = await User.findOne({email});

        if(userExists) {
            return res.status(400).json({message: 'User already exists'});
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({
            name, email, password: hashedPassword
        });

        res.status(201).json({ user: {
            id: user._id,
            name: user.name,
            email: user.email,
            token: generateToken(user._id)
        }});

    } catch (error) {
        res.status(500).json({message: 'Server error', error: error.message});
    }
};

export const login = async(req, res) => {
    try {
        const {email, password} = req.body;
        const user = await User.findOne({email});

        if(!user) {
            return res.status(400).json({message: 'Invalid email or password'});
        }

        // CASE 1: Google user only
        if (user.providers.includes('google') && !user.providers.includes('local')) {
            return res.status(400).json({ message: 'Please login with Google' });
        }

        // CASE 2: Password login
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }

        res.status(200).json({
            message: 'Login successful',
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                avatar: user.avatar,
                token: generateToken(user._id)
            }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

export const googleLogin = async (req, res) => {
    try {
        const { access_token } = req.body;

        if (!access_token) {
            return res.status(400).json({ message: "Access token is required" });
        }

        const googleRes = await axios.get(
            "https://www.googleapis.com/oauth2/v3/userinfo",
            {
                headers: {
                    Authorization: `Bearer ${access_token}`,
                },
            }
        );

        const { email, name, picture, sub: googleId } = googleRes.data;

        if (!email) {
            return res.status(400).json({ message: "Google account email not found" });
        }

        // 🔥 Find existing user
        let user = await User.findOne({ email });

        if (user) {
            // 🔥 LINK GOOGLE ACCOUNT (merge)
            if (!user.googleId) {
                user.googleId = googleId;
            }

            // 🔥 Ensure providers array exists
            if (!user.providers) {
                user.providers = ["local"];
            }

            // 🔥 Add provider if not present
            if (!user.providers.includes("google")) {
                user.providers.push("google");
            }

            // 🔥 Update avatar if empty
            if (!user.avatar) {
                user.avatar = picture;
            }

            await user.save();
        } else {
            // 🔥 NEW USER
            user = await User.create({
                name,
                email,
                avatar: picture,
                googleId,
                providers: ["google"], // 🔥 multi-provider system
            });
        }

        const token = generateToken(user._id);

        res.json({
            message: "Login successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                avatar: user.avatar,
                token
            }
        });

    } catch (error) {
        console.error("Google Login Error:", error.response?.data || error.message);
        res.status(500).json({ message: "Google authentication failed" });
    }
};

