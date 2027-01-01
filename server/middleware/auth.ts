import crypto from 'node:crypto';
import type { Request, Response, NextFunction } from 'express';

const safeEqual = (a: string, b: string): boolean => {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) {
    return false;
  }
  return crypto.timingSafeEqual(bufA, bufB);
};

export const adminAuth = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({
      success: false,
      message: '未提供管理员认证令牌'
    });
    return;
  }

  const token = authHeader.slice(7).trim();
  const adminSecret = process.env.ADMIN_SECRET_KEY;

  if (!adminSecret || !safeEqual(token, adminSecret)) {
    res.status(403).json({
      success: false,
      message: '无效的管理员认证令牌'
    });
    return;
  }

  next();
};
