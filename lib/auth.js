// lib/auth.js
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET;
const COOKIE_NAME = 'admin_auth_token'; 

export function isAuthenticated(req) {
    // Ambil token dari cookie di request (untuk Server Component atau API Route)
    const token = req.cookies?.get(COOKIE_NAME)?.value || req.headers?.get('cookie')?.split(';').find(c => c.trim().startsWith(COOKIE_NAME + '='))?.split('=')[1];

    if (!token) {
        return false;
    }

    try {
        // Verifikasi token menggunakan JWT_SECRET
        jwt.verify(token, JWT_SECRET);
        return true;
    } catch (error) {
        return false;
    }
}