import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const alt = 'How to Make Money as a College Student in 2026: 15 Realistic Ways';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
    return new ImageResponse(
        (
            <div style={{ background: 'linear-gradient(135deg, #0f172a 0%, #064e3b 100%)', width: '100%', height: '100%', display: 'flex', flexDirection: 'column', padding: '80px', fontFamily: 'sans-serif' }}>
                <div style={{ position: 'absolute', top: -100, right: -100, width: 400, height: 400, background: 'rgba(16, 185, 129, 0.25)', borderRadius: '50%', filter: 'blur(40px)', display: 'flex' }} />
                <div style={{ position: 'absolute', bottom: -100, left: -100, width: 400, height: 400, background: 'rgba(56, 189, 248, 0.2)', borderRadius: '50%', filter: 'blur(40px)', display: 'flex' }} />

                <div style={{ display: 'flex', gap: '12px', marginBottom: '40px' }}>
                    <div style={{ background: '#059669', color: '#d1fae5', padding: '8px 24px', borderRadius: '100px', fontSize: 24, fontWeight: 600, display: 'flex' }}>Make Money Online</div>
                    <div style={{ background: '#334155', color: '#e2e8f0', padding: '8px 24px', borderRadius: '100px', fontSize: 24, fontWeight: 600, display: 'flex' }}>15 Realistic Ways</div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', flex: 1 }}>
                    <h1 style={{ fontSize: 64, fontWeight: 900, color: '#ffffff', lineHeight: 1.1, margin: 0, letterSpacing: '-0.02em', maxWidth: '1000px' }}>How to Make Money as a College Student</h1>
                    <p style={{ fontSize: 34, color: '#94a3b8', margin: 0, lineHeight: 1.4, maxWidth: '900px', fontWeight: 500 }}>15 realistic ways, honest earnings — plus the aid &amp; tax rules most guides skip.</p>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto', borderTop: '2px solid rgba(255, 255, 255, 0.1)', paddingTop: '40px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <div style={{ width: 64, height: 64, background: '#059669', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>
                        </div>
                        <span style={{ fontSize: 36, fontWeight: 800, color: '#ffffff', letterSpacing: '-0.02em' }}>SideStackers</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#10b981', display: 'flex' }} />
                        <span style={{ fontSize: 28, color: '#94a3b8', fontWeight: 600 }}>Finance</span>
                    </div>
                </div>
            </div>
        ),
        { ...size }
    );
}
