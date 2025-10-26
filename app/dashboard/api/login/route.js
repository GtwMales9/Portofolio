// app/dashboard/api/login/route.js

import { NextResponse } from 'next/server';
import { cookies } from 'next/headers'; // <-- IMPORT BARU DAN PENTING
import jwt from 'jsonwebtoken';

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
const JWT_SECRET = process.env.JWT_SECRET;
const COOKIE_NAME = 'admin_auth_token'; 

export async function POST(req) {
    // Menghapus import 'cookie' dari sini
    
    const { password } = await req.json(); 

    // Verifikasi password yang diminta user: "Fahil ganteng"
    if (password === ADMIN_PASSWORD) {
        const token = jwt.sign({ isAdmin: true, username: 'Fahil' }, JWT_SECRET, {
            expiresIn: '30d', 
        });

        // 1. Ambil instance cookies dari next/headers
        const cookieStore = cookies(); 
        
        // 2. Set cookie menggunakan fungsi native cookies().set()
        cookieStore.set(COOKIE_NAME, token, {
            httpOnly: true,
            secure: process.env.NODE_ENV !== 'development', // Gunakan true di Vercel (Production)
            maxAge: 60 * 60 * 24 * 30, // 30 hari
            path: '/',
        });

        // Tidak perlu Set-Cookie di header NextResponse karena cookies() sudah mengurusnya
        return NextResponse.json({ message: 'Login berhasil' }, {
            status: 200,
        });
    }

    return NextResponse.json({ message: 'Password salah' }, { status: 401 });
}
