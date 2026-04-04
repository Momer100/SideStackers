import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const alt = 'Best Mailchimp Alternatives 2026';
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
                    background: 'linear-gradient(to bottom right, #0f172a, #7c3aed, #0f172a)',
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    padding: '40px',
                    color: 'white',
                    fontFamily: 'sans-serif',
                }}
            >
                <div
                    style={{
                        position: 'absolute',
                        inset: 0,
                        opacity: 0.1,
                        backgroundImage: 'radial-gradient(circle at 100% 0%, #38bdf8 0%, transparent 50%), radial-gradient(circle at 0% 100%, #a855f7 0%, transparent 50%)',
                    }}
                />

                <div
                    style={{
                        position: 'absolute',
                        top: 40,
                        left: 60,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                    }}
                >
                    <div style={{ width: 32, height: 32, background: '#38bdf8', borderRadius: 8 }} />
                    <span style={{ fontSize: 24, fontWeight: 700, color: '#e0f2fe' }}>SideStackers</span>
                </div>

                <div
                    style={{
                        background: 'rgba(168, 85, 247, 0.15)',
                        border: '1px solid rgba(168, 85, 247, 0.3)',
                        padding: '12px 24px',
                        borderRadius: '50px',
                        fontSize: 24,
                        fontWeight: 600,
                        color: '#e9d5ff',
                        marginBottom: '30px',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                    }}
                >
                    9 Better Options · 2026
                </div>

                <h1
                    style={{
                        fontSize: 80,
                        fontWeight: 900,
                        textAlign: 'center',
                        lineHeight: 1.1,
                        marginBottom: '40px',
                        maxWidth: '900px',
                        backgroundImage: 'linear-gradient(to right, #ffffff, #e9d5ff)',
                        backgroundClip: 'text',
                        color: 'transparent',
                    }}
                >
                    Mailchimp Alternatives
                </h1>

                <div
                    style={{
                        display: 'flex',
                        gap: '20px',
                        marginTop: '20px',
                    }}
                >
                    <div
                        style={{
                            background: 'rgba(15, 23, 42, 0.6)',
                            border: '1px solid rgba(56, 189, 248, 0.4)',
                            padding: '20px 28px',
                            borderRadius: '16px',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            boxShadow: '0 0 30px rgba(56, 189, 248, 0.1)',
                        }}
                    >
                        <span style={{ fontSize: 18, color: '#38bdf8', marginBottom: '6px' }}>#1 Beehiiv</span>
                        <span style={{ fontSize: 32, fontWeight: 800 }}>$49<span style={{ fontSize: 18, color: '#94a3b8' }}>/mo</span></span>
                    </div>
                    <div
                        style={{
                            background: 'rgba(15, 23, 42, 0.6)',
                            border: '1px solid rgba(168, 85, 247, 0.3)',
                            padding: '20px 28px',
                            borderRadius: '16px',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                        }}
                    >
                        <span style={{ fontSize: 18, color: '#c084fc', marginBottom: '6px' }}>#2 ConvertKit</span>
                        <span style={{ fontSize: 32, fontWeight: 800 }}>$41<span style={{ fontSize: 18, color: '#94a3b8' }}>/mo</span></span>
                    </div>
                    <div
                        style={{
                            background: 'rgba(15, 23, 42, 0.6)',
                            border: '1px solid rgba(16, 185, 129, 0.3)',
                            padding: '20px 28px',
                            borderRadius: '16px',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                        }}
                    >
                        <span style={{ fontSize: 18, color: '#34d399', marginBottom: '6px' }}>#3 Brevo</span>
                        <span style={{ fontSize: 32, fontWeight: 800 }}>FREE<span style={{ fontSize: 18, color: '#94a3b8' }}></span></span>
                    </div>
                </div>
            </div>
        ),
        { ...size }
    );
}
