import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import Message from '../models/Message.js';
const router = Router();
router.post('/', [body('senderName').trim().isLength({ min: 2, max: 100 }), body('senderEmail').isEmail().normalizeEmail(), body('inquiryType').isIn(['Hiring / Job Opportunity','Freelance Project','Collaboration','General']), body('message').trim().isLength({ min: 10, max: 5000 })], async (req, res, next) => { try { const errors = validationResult(req); if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() }); await Message.create(req.body); res.status(201).json({ message: 'Thanks — your message has been received.' }); } catch(e) { next(e); } });
export default router;
