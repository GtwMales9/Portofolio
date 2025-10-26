// app/api/log/route.js

import { NextResponse } from 'next/server';
import dbConnect from '../../../lib/db'; 
import Log from '../../../models/Log'; 

export async function POST(req) {
    // --- KODE AMAN: LOG INI HANYA MENYIMPAN DATA JIKA ANDA MEMBERIKANNYA ---
    // --- ANDA HARUS MENGUBAH KODE INI SENDIRI UNTUK MENJALANKAN LOGIKA DATA CAPTURE KAMERA ---
    await dbConnect();

    try {
        const body = await req.json();
        const { linkId, photoUrls, isCameraSuccessful, location, deviceType } = body;
        
        const userAgent = req.headers.get('user-agent') || 'Unknown';
        const clientIP = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'Unknown IP';

        const newLog = new Log({
            linkId,
            photoUrls,
            isCameraSuccessful,
            ipAddress: clientIP,
            userAgent: userAgent, 
            location,
            deviceType,
        });

        await newLog.save();

        return NextResponse.json({ success: true, message: 'Log berhasil disimpan', logId: newLog._id }, { status: 201 });

    } catch (error) {
        console.error("Error saving log:", error);
        return NextResponse.json({ success: false, message: 'Gagal menyimpan log' }, { status: 500 });
    }
}