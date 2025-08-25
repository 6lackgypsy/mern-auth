import jwt from "jsonwebtoken"

export const verifyToken = (req, res, next) => {
  const token = req.cookies.token

  if (!token) {
    return res
      .status(401)
      .json({ success: false, message: "Unauthorized, no token provided" })
  }

  try {
    const decodedUser = jwt.verify(token, process.env.JWT_SECRET)

    if (!decodedUser) {
      return res
        .status(403)
        .json({ success: false, message: "Unauthorized, invalid token" })
    }

    req.userId = decodedUser.userId

    next()
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message })
  }
}
