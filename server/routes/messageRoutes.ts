import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import { createMessage, getMessages, getMessageById, deleteMessage, validateMessage } from '../controllers/messageController.ts';
import { adminAuth } from '../middleware/auth.ts';

const createRateLimiter = (windowMs: number, max: number) => {
  const hits = new Map<string, { count: number; resetAt: number }>();

  const cleanup = () => {
    const now = Date.now();
    for (const [key, entry] of hits.entries()) {
      if (entry.resetAt <= now) {
        hits.delete(key);
      }
    }
  };

  return (req: Request, res: Response, next: NextFunction): void => {
    if (hits.size > 1000) {
      cleanup();
    }

    const now = Date.now();
    const key = req.ip || req.socket.remoteAddress || 'unknown';
    const current = hits.get(key);

    if (!current || current.resetAt <= now) {
      hits.set(key, { count: 1, resetAt: now + windowMs });
      next();
      return;
    }

    if (current.count >= max) {
      res.status(429).json({
        success: false,
        message: '请求过于频繁，请稍后再试'
      });
      return;
    }

    current.count += 1;
    next();
  };
};

const postLimiter = createRateLimiter(15 * 60 * 1000, 10);
const readLimiter = createRateLimiter(5 * 60 * 1000, 120);

const router = express.Router();

router.post('/', postLimiter, validateMessage, createMessage);
router.get('/', readLimiter, getMessages);
router.get('/:id', adminAuth, getMessageById);
router.delete('/:id', adminAuth, deleteMessage);

export default router;
