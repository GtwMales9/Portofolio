// /app/dashboard/api/login/route.js

import { NextResponse } from 'next/server';
import { cookies } from 'next/headers'; // <--- PERUBAHAN UTAMA: Menggunakan fungsi cookies() native
import jwt from 'jsonwebtoken';

// Ambil variabel dari .env.local (yang sudah Anda setting di Vercel)
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD; 
const JWT_SECRET = process.env.JWT_SECRET;
const COOKIE_NAME = 'admin_auth_token'; 

export async function POST(req) {
    const { password } = await req.json(); 

    // Verifikasi password (menggunakan ADMIN_PASSWORD="Fahil ganteng" dari Vercel)
    if (password === ADMIN_PASSWORD) {
        // Buat token JWT
        const token = jwt.sign({ isAdmin: true, username: 'Fahil' }, JWT_SECRET, {
            expiresIn: '30d', 
        });

        // 1. Ambil instance cookies dari next/headers
        const cookieStore = cookies(); 
        
        // 2. Set cookie menggunakan fungsi native cookies().set()
        // Ini menggantikan penggunaan 'cookie.serialize'
        cookieStore.set(COOKIE_NAME, token, {
            httpOnly: true,
            secure: process.env.NODE_ENV !== 'development', // Wajib TRUE di Vercel (Production)
            maxAge: 60 * 60 * 24 * 30, // 30 hari
            path: '/',
        });

        // Tidak perlu Set-Cookie di header NextResponse karena cookies() sudah mengurusnya
        return NextResponse.json({ message: 'Login berhasil' }, {
            status: 200,
        });
    }

    // Jika password salah
    return NextResponse.json({ message: 'Password salah' }, { status: 401 });
}
