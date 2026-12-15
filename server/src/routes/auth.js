import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';
import { requireAdmin } from '../middleware/auth.js';
const router = Router();
router.post('/login', [body('email').isEmail().normalizeEmail(), body('password').isString().isLength({ min: 8 })], async (req, res, next) => {
  try {
    const errors = validationResult(req); if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const admin = await Admin.findOne({ email: req.body.email });
    if (!admin || !(await bcrypt.compare(req.body.password, admin.passwordHash))) return res.status(401).json({ message: 'Invalid credentials' });
    const token = jwt.sign({ sub: admin.id, email: admin.email, role: 'admin' }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '1d' });
    res.cookie('adminToken', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', maxAge: 24 * 60 * 60 * 1000 });
    res.json({ token, admin: { email: admin.email } });
  } catch (e) { next(e); }
});
router.get('/me', requireAdmin, (req, res) => res.json({ admin: { email: req.admin.email } }));
router.post('/logout', (req, res) => { res.clearCookie('adminToken', { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict' }); res.json({ message: 'Logged out' }); });
export default router;
