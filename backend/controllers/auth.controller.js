import bcrypt from "bcryptjs"
import { sendVerificationEmail, sendWelcomeEmail } from "../mailtrap/emails.js"
import User from "../models/user.model.js"
import { generateTokenAndSetCookie } from "../utils/generateTokenAndSetCookie.js"

export const register = async (req, res) => {
  const { name, email, password } = req.body

  try {
    if (!(name && email && password)) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" })
    }

    const existingUser = await User.findOne({ email })

    if (existingUser) {
      return res
        .status(400)
        .json({ success: false, message: "User already exists" })
    }

    const passwordHash = await bcrypt.hash(password, 10)
    const verificationToken = Math.floor(
      100000 + Math.random() * 900000
    ).toString()

    const user = new User({
      name,
      email,
      password: passwordHash,
      verificationToken,
      verificationTokenExpiresAt: Date.now() + 24 * 60 * 60 * 1000
    })

    await user.save()

    generateTokenAndSetCookie(res, user._id)
    await sendVerificationEmail(user.email, verificationToken)

    res.status(201).json({
      success: true,
      message: "User created successfully",
      user: { ...user._doc, password: null }
    })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

export const verifyEmail = async (req, res) => {
  const { code } = req.body

  try {
    const user = await User.findOne({
      verificationToken: code,
      verificationTokenExpiresAt: { $gt: Date.now() }
    })

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired verification code"
      })
    }

    user.isVerified = true
    user.verificationToken = null
    user.verificationTokenExpiresAt = null

    await user.save()

    await sendWelcomeEmail(user.email, user.name)

    res.status(200).json({
      success: true,
      message: "Email verified successfully",
      user: { ...user._doc, password: undefined }
    })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

export const login = async () => {}

export const logout = async () => {}
