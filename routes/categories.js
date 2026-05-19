import express from 'express';
const router = express.Router();
import * as catCtrl from '../controllers/categoryController.js';
import { verifyToken, requireRole } from '../middleware/auth.js';

router.get('/', verifyToken, catCtrl.getCategories);
router.post('/', verifyToken, requireRole(['admin']), catCtrl.createCategory);
router.put('/:id', verifyToken, requireRole(['admin']), catCtrl.updateCategory);
router.delete('/:id', verifyToken, requireRole(['admin']), catCtrl.deleteCategory);

export default router;
