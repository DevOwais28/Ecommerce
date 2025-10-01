import express from 'express';
import { createUser, getAllUsers, signinUser } from '../controllers/user.js';


const router = express.Router();

router.post('/signup',createUser);
router.post('/signin',signinUser);
router.get('/getAllUsers',getAllUsers);

export default router;