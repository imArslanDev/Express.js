import express from "express";
import { searchController, userLogin, userNameController, userSignup } from "./controller.js";

const router = express.Router()

router.get('/login', userLogin )
router.get('/signup', userSignup)
router.get('/search', searchController)
router.get('/:username', userNameController)

export default router