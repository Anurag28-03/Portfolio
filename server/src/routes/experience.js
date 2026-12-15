import { Router } from 'express';
import Experience from '../models/Experience.js';
const router = Router();
router.get('/', async (req, res, next) => { try { res.json(await Experience.find().sort({ createdAt: -1 })); } catch(e) { next(e); } });
export default router;
