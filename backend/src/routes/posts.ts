import { Router } from 'express';
import { cacheMiddleware } from '../middleware/cache';

const router = Router();

// Example in-memory data source — replace with DB calls in your app
const samplePosts = [
  { id: 1, title: 'Welcome', body: 'Welcome to the blog' },
  { id: 2, title: 'Update', body: 'Project updates here' },
];

router.get('/', cacheMiddleware(60), async (req, res) => {
  // In a real app, replace with: const posts = await PostModel.find().sort(...)
  return res.json({ ok: true, data: samplePosts });
});

export default router;
