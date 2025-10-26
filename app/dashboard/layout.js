// app/dashboard/layout.js
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { isAuthenticated } from '../../lib/auth'; // Path Relatif

export default function DashboardLayout({ children }) {
    const headersList = headers();
    const isAdminAuthenticated = isAuthenticated({ headers: headersList });

    if (!isAdminAuthenticated) {
        redirect('/dashboard/login'); 
    }

    return (
        <div style={{ padding: '30px', fontFamily: 'sans-serif' }}>
            <h1 style={{ color: '#007bff' }}>Selamat Datang, Admin Fahil!</h1>
            <nav style={{ marginBottom: '20px', borderBottom: '1px solid #ccc', paddingBottom: '10px' }}>
                <a href="/dashboard" style={{ marginRight: '15px', textDecoration: 'none' }}>Dashboard Utama</a>
                <a href="/dashboard/settings" style={{ marginRight: '15px', textDecoration: 'none' }}>Pengaturan</a>
                <a href="/dashboard/links" style={{ textDecoration: 'none' }}>Kelola Link</a>
            </nav>
            {children}
            <button 
                onClick={() => {
                    // Ini memerlukan interaksi sisi klien, Anda harus memindahkannya ke Client Component atau menggunakan form action.
                    // Untuk saat ini, asumsikan ada logika logout di klien yang menghapus cookie.
                    console.log("Logout action triggered. Implement client-side cookie removal here.");
                }}
                style={{ marginTop: '20px', padding: '10px 15px', backgroundColor: '#e74c3c', color: 'white', border: 'none', cursor: 'pointer' }}
            >
                Logout
            </button>
        </div>
    );
}