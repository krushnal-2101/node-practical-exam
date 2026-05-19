import express from 'express';
const router = express.Router();
import * as authCtrl from '../controllers/authController.js';
import { verifyToken } from '../middleware/auth.js';

router.post('/register', authCtrl.register);
router.post('/login', authCtrl.login);
router.post('/logout', authCtrl.logout);
router.get('/me', verifyToken, authCtrl.me);

export default router;
    