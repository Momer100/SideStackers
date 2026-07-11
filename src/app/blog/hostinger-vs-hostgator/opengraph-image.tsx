import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const alt = 'Hostinger vs HostGator 2026: Which Is Better? (Test Data)';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
    return new ImageResponse(
        (
            <div style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)', width: '100%', height: '100%', display: 'flex', flexDirection: 'column', padding: '80px', fontFamily: 'sans-serif' }}>
                <div style={{ position: 'absolute', top: -100, right: -100, width: 400, height: 400, background: 'rgba(99, 102, 241, 0.25)', borderRadius: '50%', filter: 'blur(40px)', display: 'flex' }} />
                <div style={{ position: 'absolute', bottom: -100, left: -100, width: 400, height: 400, background: 'rgba(249, 115, 22, 0.2)', borderRadius: '50%', filter: 'blur(40px)', display: 'flex' }} />

                <div style={{ display: 'flex', gap: '12px', marginBottom: '40px' }}>
                    <div style={{ background: '#4338ca', color: '#e0e7ff', padding: '8px 24px', borderRadius: '100px', fontSize: 24, fontWeight: 600, display: 'flex' }}>Web Hosting</div>
                    <div style={{ background: '#065f46', color: '#d1fae5', padding: '8px 24px', borderRadius: '100px', fontSize: 24, fontWeight: 600, display: 'flex' }}>Independent Test Data</div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', flex: 1 }}>
                    <h1 style={{ fontSize: 72, fontWeight: 900, color: '#ffffff', lineHeight: 1.1, margin: 0, letterSpacing: '-0.02em', maxWidth: '1000px' }}>Hostinger vs HostGator</h1>
                    <p style={{ fontSize: 36, color: '#94a3b8', margin: 0, lineHeight: 1.4, maxWidth: '850px', fontWeight: 500 }}>Which Is Better in 2026? 271ms vs 545ms. The Data Decides.</p>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto', borderTop: '2px solid rgba(255, 255, 255, 0.1)', paddingTop: '40px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <div style={{ width: 64, height: 64, background: '#4f46e5', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></svg>
                        </div>
                        <span style={{ fontSize: 36, fontWeight: 800, color: '#ffffff', letterSpacing: '-0.02em' }}>SideStackers</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#6366f1', display: 'flex' }} />
                        <span style={{ fontSize: 28, color: '#94a3b8', fontWeight: 600 }}>Tools &amp; Tech</span>
                    </div>
                </div>
            </div>
        ),
        { ...size }
    );
}
