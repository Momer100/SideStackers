import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Beehiiv Alternatives 2026: 7 Options Compared';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
    return new ImageResponse(
        (
            <div
                style={{
                    background: 'linear-gradient(135deg, #020617 0%, #0f172a 100%)',
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    justifyContent: 'center',
                    fontFamily: 'sans-serif',
                    padding: '80px',
                    position: 'relative',
                }}
            >
                <div style={{ position: 'absolute', top: '60px', left: '80px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'white', borderRadius: '12px', padding: '8px', width: '40px', height: '40px' }}>
                        <div style={{ display: 'flex', fontSize: '24px', fontWeight: 'bold', color: '#0f172a' }}>S</div>
                    </div>
                    <span style={{ fontSize: '24px', color: '#cbd5e1', fontWeight: 600 }}>SideStackers</span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', zIndex: 10, width: '100%' }}>
                    <div style={{ color: '#f59e0b', fontSize: '28px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Email Marketing</div>
                    <h1 style={{ fontSize: '68px', fontWeight: 800, color: 'white', lineHeight: 1.1, margin: 0, maxWidth: '900px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <span>Beehiiv Alternatives</span>
                        <span style={{ color: '#94a3b8', fontSize: '46px' }}>7 Options Compared (2026)</span>
                    </h1>
                    <div style={{ display: 'flex', gap: '12px', marginTop: '24px', flexWrap: 'wrap' }}>
                        {['Substack', 'ConvertKit', 'Ghost', 'MailerLite', 'Buttondown'].map((name) => (
                            <div key={name} style={{ display: 'flex', background: '#1e293b', padding: '8px 18px', borderRadius: '30px', border: '1px solid #334155' }}>
                                <span style={{ color: '#e2e8f0', fontSize: '20px', fontWeight: 500 }}>{name}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div style={{ position: 'absolute', right: '-10%', top: '-20%', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(251,191,36,0.12) 0%, rgba(15,23,42,0) 70%)', filter: 'blur(40px)' }} />
            </div>
        ),
        { ...size }
    );
}
