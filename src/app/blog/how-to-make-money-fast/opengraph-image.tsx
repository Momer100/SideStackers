import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'How to Make Money Fast in 2026: 12 Proven Methods';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
    return new ImageResponse(
        (
            <div
                style={{
                    background: 'linear-gradient(135deg, #065f46 0%, #047857 50%, #059669 100%)',
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    justifyContent: 'center',
                    padding: '72px 80px',
                    fontFamily: 'system-ui, sans-serif',
                }}
            >
                <div
                    style={{
                        background: 'rgba(255,255,255,0.12)',
                        borderRadius: '12px',
                        padding: '10px 20px',
                        fontSize: '16px',
                        color: '#a7f3d0',
                        fontWeight: 600,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        marginBottom: '24px',
                    }}
                >
                    Finance · SideStackers
                </div>

                <div
                    style={{
                        fontSize: '58px',
                        fontWeight: 800,
                        color: '#ffffff',
                        lineHeight: 1.1,
                        maxWidth: '900px',
                        marginBottom: '28px',
                    }}
                >
                    How to Make Money Fast in 2026
                </div>

                <div
                    style={{
                        fontSize: '26px',
                        color: '#d1fae5',
                        maxWidth: '800px',
                        lineHeight: 1.4,
                        marginBottom: '40px',
                    }}
                >
                    12 proven methods — online &amp; offline. Realistic earnings and step-by-step guides.
                </div>

                <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                    {['Freelancing', 'Rideshare', 'Dog Walking', 'Affiliate Marketing', 'Surveys'].map((tag) => (
                        <div
                            key={tag}
                            style={{
                                background: 'rgba(255,255,255,0.2)',
                                borderRadius: '8px',
                                padding: '8px 18px',
                                fontSize: '18px',
                                color: '#ecfdf5',
                                fontWeight: 600,
                            }}
                        >
                            {tag}
                        </div>
                    ))}
                </div>
            </div>
        ),
        { ...size }
    );
}
