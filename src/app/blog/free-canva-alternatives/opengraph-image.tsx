import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const alt = 'Free Canva Alternatives';
export const size = {
    width: 1200,
    height: 630,
};
export const contentType = 'image/png';

export default async function Image() {
    return new ImageResponse(
        (
            <div
                style={{
                    background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '80px',
                    fontFamily: 'sans-serif',
                }}
            >
                {/* Decorative background elements */}
                <div style={{ position: 'absolute', top: -100, right: -100, width: 400, height: 400, background: 'rgba(56, 189, 248, 0.15)', borderRadius: '50%', filter: 'blur(40px)' }} />
                <div style={{ position: 'absolute', bottom: -100, left: -100, width: 400, height: 400, background: 'rgba(129, 140, 248, 0.15)', borderRadius: '50%', filter: 'blur(40px)' }} />

                {/* Badge area */}
                <div style={{ display: 'flex', gap: '12px', marginBottom: '40px' }}>
                    <div style={{ background: '#e0f2fe', color: '#0369a1', padding: '8px 24px', borderRadius: '100px', fontSize: 24, fontWeight: 600 }}>
                        Design Tools
                    </div>
                    <div style={{ background: '#f1f5f9', color: '#475569', padding: '8px 24px', borderRadius: '100px', fontSize: 24, fontWeight: 500 }}>
                        2026 Guide
                    </div>
                </div>

                {/* Main Content */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', flex: 1 }}>
                    <h1 style={{ fontSize: 84, fontWeight: 900, color: '#0f172a', lineHeight: 1.1, margin: 0, letterSpacing: '-0.02em', maxWidth: '900px' }}>
                        Free Canva Alternatives
                    </h1>
                    <p style={{ fontSize: 42, color: '#475569', margin: 0, lineHeight: 1.4, maxWidth: '850px', fontWeight: 500 }}>
                        7 powerful design tools (100% free) that rival Canva for freelancers and marketers.
                    </p>
                </div>

                {/* Bottom area with logo info */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto', borderTop: '2px solid rgba(148, 163, 184, 0.2)', paddingTop: '40px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <div style={{ width: 64, height: 64, background: '#0f172a', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                            </svg>
                        </div>
                        <span style={{ fontSize: 36, fontWeight: 800, color: '#0f172a', letterSpacing: '-0.02em' }}>
                            SideStackers
                        </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#38bdf8' }} />
                        <span style={{ fontSize: 28, color: '#64748b', fontWeight: 600 }}>Tools For Freelancers</span>
                    </div>
                </div>
            </div>
        ),
        {
            ...size,
        }
    );
}
