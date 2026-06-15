import jwt from 'jsonwebtoken';
import { z } from 'zod';

const schema = z.object({
  authorization: z.string().min(1)
});

export function requireAuth(req, res, next) {
  const auth = req.headers.authorization;
  try {
    schema.parse({ authorization: auth || '' });
  } catch {
    return res.status(401).json({ message: 'Missing Authorization header' });
  }

  const token = auth.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Missing token' });

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = payload;
    return next();
  } catch {
    return res.status(401).json({ message: 'Invalid/expired token' });
  }
}

