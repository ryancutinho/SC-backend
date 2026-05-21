import express from 'express'
import { registeruser, loginuser } from '../controller/authController.js'

const router = express.Router()

router.post("/register", registeruser)
router.post("/login", loginuser)

export default router;