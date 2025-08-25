import express from "express"
import {
  login,
  logout,
  register,
  verifyEmail
} from "../controllers/auth.controller.js"

const router = express.Router()

router.post("/signup", register)
router.post("/logout", login)
router.post("/login", logout)
router.post("/verify-email", verifyEmail)

export default router
