import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import User from '../models/User.js';
import sendEmail from '../utils/sendEmail.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'supersecretgoldilockskey123', {
    expiresIn: '30d'
  });
};




router.post('/register', async (req, res) => {
  const { name, email, password, role } = req.body;

  try {
    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ message: 'User already exists with this email' });
    }

    
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    
    const finalRole = role || 'customer';

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: finalRole
    });

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id)
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error during registration', error: error.message });
  }
});




router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (user && (await bcrypt.compare(password, user.password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id)
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error during login', error: error.message });
  }
});




router.post('/forgot-password', async (req, res) => {
  const { email } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: 'No user registered with this email address' });
    }

    
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const resetTokenExpires = Date.now() + 3600000; 

    
    await User.findByIdAndUpdate(user._id, {
      $set: {
        passwordResetToken: otp,
        passwordResetExpires: new Date(resetTokenExpires)
      }
    });

    const textMessage = `You are receiving this email because you (or someone else) have requested the reset of a password.
Please enter the following 6-digit Verification Code (OTP) on the website:

${otp}

If you did not request this, please ignore this email and your password will remain unchanged.`;

    const htmlMessage = `
      <div style="background-color: #F4EFEA; padding: 40px 10px; font-family: 'Montserrat', 'Helvetica Neue', Helvetica, Arial, sans-serif; color: #1E1E22; text-align: center; min-height: 100%;">
        <table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 480px; background-color: #ffffff; border: 4px solid #1E1E22; box-shadow: 8px 8px 0px #1E1E22; border-radius: 16px; margin: 0 auto; text-align: center; border-collapse: separate; overflow: hidden;">
          <tr>
            <td style="background-color: #1E1E22; padding: 25px 20px; text-align: center; border-bottom: 4px solid #1E1E22;">
              <span style="font-size: 26px; font-weight: 900; letter-spacing: 2px; text-transform: uppercase; color: #F4EFEA; font-family: 'Outfit', 'Montserrat', Arial, sans-serif;">
                GOLDILOCKS<span style="color: #D84B20;">.</span>
              </span>
            </td>
          </tr>
          <tr>
            <td style="padding: 40px 30px; text-align: center;">
              <h2 style="font-size: 24px; font-weight: 900; text-transform: uppercase; margin: 0 0 20px 0; letter-spacing: -0.5px; color: #1E1E22; font-family: 'Outfit', 'Montserrat', Arial, sans-serif; line-height: 1.2;">
                Reset Verification Code
              </h2>
              
              <p style="font-size: 13px; font-weight: 500; line-height: 1.6; color: #4A4A4A; margin: 0 0 30px 0; font-family: Arial, sans-serif;">
                You requested a password reset code for your account. Please enter the 6-digit verification code below on the recovery screen:
              </p>

              <table align="center" border="0" cellpadding="0" cellspacing="0" style="margin: 0 auto 30px auto;">
                <tr>
                  <td style="background-color: #D84B20; padding: 3px; border: 3px solid #1E1E22; box-shadow: 4px 4px 0px #1E1E22; border-radius: 8px;">
                    <table border="0" cellpadding="0" cellspacing="0" style="background-color: #F4EFEA; border-radius: 5px;">
                      <tr>
                        <td style="padding: 15px 35px; font-family: monospace; font-size: 38px; font-weight: 900; letter-spacing: 8px; color: #1E1E22; text-align: center;">
                          ${otp}
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <div style="border-top: 2px dashed #E2DDD5; padding-top: 25px; margin-top: 10px; font-size: 11px; color: #777777; line-height: 1.5; font-family: Arial, sans-serif; text-align: center;">
                <p style="margin: 0 0 8px 0; font-weight: bold; color: #D84B20;">⏱️ Valid for 1 hour only.</p>
                <p style="margin: 0;">If you didn't request this code, you can safely delete this message.</p>
              </div>
            </td>
          </tr>
        </table>
        
        <div style="margin-top: 30px; font-size: 10px; font-weight: bold; text-transform: uppercase; color: #888888; letter-spacing: 1px; font-family: Arial, sans-serif; text-align: center;">
          &copy; ${new Date().getFullYear()} Goldilocks Cocktails. All Rights Reserved.
        </div>
      </div>
    `;

    await sendEmail({
      email: user.email,
      subject: 'Goldilocks Account - Password Reset Verification Code',
      text: textMessage,
      html: htmlMessage
    });

    res.json({ 
      message: 'Reset verification code dispatched',
      otp: process.env.NODE_ENV === 'development' || !process.env.MONGO_URI ? otp : undefined
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error during forgot password processing', error: error.message });
  }
});




router.post('/reset-password', async (req, res) => {
  const { email, otp, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: 'No user registered with this email address' });
    }

    if (!user.passwordResetToken || user.passwordResetToken !== otp) {
      return res.status(400).json({ message: 'Invalid or incorrect verification code' });
    }

    const expiryTime = new Date(user.passwordResetExpires).getTime();
    if (Date.now() > expiryTime) {
      return res.status(400).json({ message: 'Verification code has expired' });
    }

    
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    
    await User.findByIdAndUpdate(user._id, {
      $set: {
        password: hashedPassword,
        passwordResetToken: null,
        passwordResetExpires: null
      }
    });

    res.json({ message: 'Password successfully updated' });
  } catch (error) {
    res.status(500).json({ message: 'Server error during password update', error: error.message });
  }
});




router.get('/me', protect, async (req, res) => {
  res.json({
    _id: req.user._id,
    name: req.user.name,
    email: req.user.email,
    role: req.user.role
  });
});

export default router;
