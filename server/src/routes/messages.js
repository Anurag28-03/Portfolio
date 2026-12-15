import { Router } from 'express';
import Message from '../models/Message.js';
import { requireAdmin } from '../middleware/auth.js';
const router = Router();
router.use(requireAdmin);
router.get('/', async (req, res, next) => { try { res.json(await Message.find().sort({ createdAt: -1 }).limit(200)); } catch(e) { next(e); } });
router.patch('/:id/read', async (req, res, next) => { try { const m = await Message.findByIdAndUpdate(req.params.id, { isRead: true }, { new: true }); if (!m) return res.status(404).json({ message: 'Message not found' }); res.json(m); } catch(e) { next(e); } });
export default router;
