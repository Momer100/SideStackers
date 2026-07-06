import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const alt = 'Free Invoice Generator for Freelancers — No Signup | SideStackers';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
    return new ImageResponse(
        (
            <div style={{ background: 'linear-gradient(135deg, #0f172a 0%, #064e3b 100%)', width: '100%', height: '100%', display: 'flex', flexDirection: 'column', padding: '80px', fontFamily: 'sans-serif' }}>
                <div style={{ position: 'absolute', top: -100, right: -100, width: 400, height: 400, background: 'rgba(16, 185, 129, 0.25)', borderRadius: '50%', filter: 'blur(40px)', display: 'flex' }} />
                <div style={{ position: 'absolute', bottom: -100, left: -100, width: 400, height: 400, background: 'rgba(14, 165, 233, 0.2)', borderRadius: '50%', filter: 'blur(40px)', display: 'flex' }} />

                <div style={{ display: 'flex', gap: '12px', marginBottom: '40px' }}>
                    <div style={{ background: '#059669', color: '#d1fae5', padding: '8px 24px', borderRadius: '100px', fontSize: 24, fontWeight: 600, display: 'flex' }}>Free Tool</div>
                    <div style={{ background: '#334155', color: '#e2e8f0', padding: '8px 24px', borderRadius: '100px', fontSize: 24, fontWeight: 600, display: 'flex' }}>No Signup</div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', flex: 1 }}>
                    <h1 style={{ fontSize: 72, fontWeight: 900, color: '#ffffff', lineHeight: 1.1, margin: 0, letterSpacing: '-0.02em', maxWidth: '1000px' }}>Free Invoice Generator</h1>
                    <p style={{ fontSize: 36, color: '#94a3b8', margin: 0, lineHeight: 1.4, maxWidth: '850px', fontWeight: 500 }}>Professional PDF invoices in 60 seconds. No watermark.</p>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto', borderTop: '2px solid rgba(255, 255, 255, 0.1)', paddingTop: '40px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <div style={{ width: 64, height: 64, background: '#059669', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6" /><path d="M16 13H8" /><path d="M16 17H8" /><path d="M10 9H8" /></svg>
                        </div>
                        <span style={{ fontSize: 36, fontWeight: 800, color: '#ffffff', letterSpacing: '-0.02em' }}>SideStackers</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#10b981', display: 'flex' }} />
                        <span style={{ fontSize: 28, color: '#94a3b8', fontWeight: 600 }}>Free Freelancer Tools</span>
                    </div>
                </div>
            </div>
        ),
        { ...size }
    );
}
