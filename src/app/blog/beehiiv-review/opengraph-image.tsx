import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const alt = 'Beehiiv Review 2026: Is It Worth It?';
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
                    background: 'linear-gradient(to bottom right, #0f172a, #f59e0b, #0f172a)',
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
                        opacity: 0.12,
                        backgroundImage: 'radial-gradient(circle at 100% 0%, #fbbf24 0%, transparent 50%), radial-gradient(circle at 0% 100%, #f59e0b 0%, transparent 50%)',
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
                    <div style={{ width: 32, height: 32, background: '#fbbf24', borderRadius: 8 }} />
                    <span style={{ fontSize: 24, fontWeight: 700, color: '#fef3c7' }}>SideStackers</span>
                </div>

                <div
                    style={{
                        background: 'rgba(251, 191, 36, 0.15)',
                        border: '1px solid rgba(251, 191, 36, 0.3)',
                        padding: '10px 24px',
                        borderRadius: '50px',
                        fontSize: 22,
                        fontWeight: 600,
                        color: '#fef3c7',
                        marginBottom: '28px',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                    }}
                >
                    Email Marketing · 8-Month Review
                </div>

                <h1
                    style={{
                        fontSize: 76,
                        fontWeight: 900,
                        textAlign: 'center',
                        lineHeight: 1.1,
                        marginBottom: '40px',
                        maxWidth: '960px',
                        backgroundImage: 'linear-gradient(to right, #ffffff, #fef3c7)',
                        backgroundClip: 'text',
                        color: 'transparent',
                    }}
                >
                    Beehiiv Review 2026
                </h1>

                <div style={{ display: 'flex', gap: '24px', marginTop: '8px' }}>
                    <div
                        style={{
                            background: 'rgba(15, 23, 42, 0.6)',
                            border: '1px solid rgba(251, 191, 36, 0.4)',
                            padding: '18px 28px',
                            borderRadius: '16px',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                        }}
                    >
                        <span style={{ fontSize: 16, color: '#fbbf24', marginBottom: '6px' }}>Subscribers</span>
                        <span style={{ fontSize: 30, fontWeight: 800 }}>3.2K → 8.4K</span>
                    </div>
                    <div
                        style={{
                            background: 'rgba(15, 23, 42, 0.6)',
                            border: '1px solid rgba(52, 211, 153, 0.4)',
                            padding: '18px 28px',
                            borderRadius: '16px',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                        }}
                    >
                        <span style={{ fontSize: 16, color: '#34d399', marginBottom: '6px' }}>Earned</span>
                        <span style={{ fontSize: 30, fontWeight: 800 }}>$6,652</span>
                    </div>
                    <div
                        style={{
                            background: 'rgba(15, 23, 42, 0.6)',
                            border: '1px solid rgba(99, 102, 241, 0.4)',
                            padding: '18px 28px',
                            borderRadius: '16px',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                        }}
                    >
                        <span style={{ fontSize: 16, color: '#818cf8', marginBottom: '6px' }}>ROI</span>
                        <span style={{ fontSize: 30, fontWeight: 800 }}>1,597%</span>
                    </div>
                </div>
            </div>
        ),
        { ...size }
    );
}
