import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import multer from 'multer';
import { v2 as cloudinary } from 'cloudinary';
import Project from '../models/Project.js';
import { requireAdmin } from '../middleware/auth.js';
const router = Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 }, fileFilter: (req, file, cb) => cb(null, /^image\/(jpeg|png|webp)$/.test(file.mimetype)) });
cloudinary.config({ cloud_name: process.env.CLOUDINARY_CLOUD_NAME, api_key: process.env.CLOUDINARY_API_KEY, api_secret: process.env.CLOUDINARY_API_SECRET });
const rules = [body('title').trim().notEmpty(), body('slug').trim().matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/), body('tagline').trim().notEmpty(), body('description').notEmpty(), body('category').isIn(['Full-Stack','AI & ML','Backend Systems','Mobile']), body('techStack').custom(v => Array.isArray(v) && v.length > 0), body('githubUrl').isURL()];
async function imageUrl(req) {
  if (!req.file) return req.body.imageUrl;
  if (!process.env.CLOUDINARY_CLOUD_NAME) throw Object.assign(new Error('Cloudinary is not configured; provide imageUrl or configure Cloudinary'), { status: 400 });
  return await new Promise((resolve, reject) => { const stream = cloudinary.uploader.upload_stream({ folder: 'anurag-portfolio/projects', resource_type: 'image' }, (err, result) => err ? reject(err) : resolve(result.secure_url)); stream.end(req.file.buffer); });
}
router.get('/', async (req, res, next) => { try { const filter = {}; if (req.query.category) filter.category = req.query.category; if (req.query.featured !== undefined) filter.featured = req.query.featured === 'true'; res.json(await Project.find(filter).sort({ featured: -1, order: 1, createdAt: -1 })); } catch(e) { next(e); } });
router.get('/:slug', async (req, res, next) => { try { const p = await Project.findOne({ slug: req.params.slug }); if (!p) return res.status(404).json({ message: 'Project not found' }); res.json(p); } catch(e) { next(e); } });
router.post('/', requireAdmin, upload.single('image'), rules, async (req, res, next) => { try { const errors = validationResult(req); if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() }); const p = await Project.create({ ...req.body, techStack: typeof req.body.techStack === 'string' ? JSON.parse(req.body.techStack) : req.body.techStack, metrics: typeof req.body.metrics === 'string' ? JSON.parse(req.body.metrics || '[]') : req.body.metrics, imageUrl: await imageUrl(req), featured: req.body.featured === 'true' || req.body.featured === true }); res.status(201).json(p); } catch(e) { next(e); } });
router.put('/:id', requireAdmin, upload.single('image'), async (req, res, next) => { try { const payload = { ...req.body }; if (typeof payload.techStack === 'string') payload.techStack = JSON.parse(payload.techStack); if (typeof payload.metrics === 'string') payload.metrics = JSON.parse(payload.metrics || '[]'); if (req.file || payload.imageUrl) payload.imageUrl = await imageUrl(req); if (payload.featured !== undefined) payload.featured = payload.featured === 'true' || payload.featured === true; const p = await Project.findByIdAndUpdate(req.params.id, payload, { new: true, runValidators: true }); if (!p) return res.status(404).json({ message: 'Project not found' }); res.json(p); } catch(e) { next(e); } });
router.delete('/:id', requireAdmin, async (req, res, next) => { try { const p = await Project.findByIdAndDelete(req.params.id); if (!p) return res.status(404).json({ message: 'Project not found' }); res.json({ message: 'Project deleted' }); } catch(e) { next(e); } });
export default router;
