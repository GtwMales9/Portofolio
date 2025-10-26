// app/dashboard/api/login/route.js

import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { serialize } from 'cookie';

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
const JWT_SECRET = process.env.JWT_SECRET;
const COOKIE_NAME = 'admin_auth_token'; 

export async function POST(req) {
    const { password } = await req.json(); 

    // Verifikasi password yang diminta user: "Fahil ganteng"
    if (password === ADMIN_PASSWORD) {
        const token = jwt.sign({ isAdmin: true, username: 'Fahil' }, JWT_SECRET, {
            expiresIn: '30d', 
        });

        const cookie = serialize(COOKIE_NAME, token, {
            httpOnly: true,
            secure: process.env.NODE_ENV !== 'development',
            maxAge: 60 * 60 * 24 * 30, // 30 hari
            path: '/',
        });

        return NextResponse.json({ message: 'Login berhasil' }, {
            status: 200,
            headers: { 'Set-Cookie': cookie },
        });
    }

    return NextResponse.json({ message: 'Password salah' }, { status: 401 });
}