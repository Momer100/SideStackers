import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const alt = 'UX Designer Rates 2026';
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
                    background: 'linear-gradient(to bottom right, #0f172a, #0284c7, #0f172a)',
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
                {/* Decorative wireframe/tech grid background element */}
                <div
                    style={{
                        position: 'absolute',
                        inset: 0,
                        opacity: 0.1,
                        backgroundImage: 'radial-gradient(circle at 100% 0%, #38bdf8 0%, transparent 50%), radial-gradient(circle at 0% 100%, #10b981 0%, transparent 50%)',
                    }}
                />

                {/* Logo / Brand */}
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

                {/* Subtitle / Category pill */}
                <div
                    style={{
                        background: 'rgba(56, 189, 248, 0.15)',
                        border: '1px solid rgba(56, 189, 248, 0.3)',
                        padding: '12px 24px',
                        borderRadius: '50px',
                        fontSize: 24,
                        fontWeight: 600,
                        color: '#bae6fd',
                        marginBottom: '30px',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                    }}
                >
                    2026 Pricing Data
                </div>

                {/* Main Headline */}
                <h1
                    style={{
                        fontSize: 84,
                        fontWeight: 900,
                        textAlign: 'center',
                        lineHeight: 1.1,
                        marginBottom: '40px',
                        maxWidth: '900px',
                        backgroundImage: 'linear-gradient(to right, #ffffff, #bae6fd)',
                        backgroundClip: 'text',
                        color: 'transparent',
                    }}
                >
                    UX Designer Rates
                </h1>

                {/* Info Cards / Pricing Tiers */}
                <div
                    style={{
                        display: 'flex',
                        gap: '24px',
                        marginTop: '20px',
                    }}
                >
                    <div
                        style={{
                            background: 'rgba(15, 23, 42, 0.6)',
                            border: '1px solid rgba(56, 189, 248, 0.2)',
                            padding: '24px 32px',
                            borderRadius: '16px',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                        }}
                    >
                        <span style={{ fontSize: 20, color: '#94a3b8', marginBottom: '8px' }}>Junior</span>
                        <span style={{ fontSize: 36, fontWeight: 800, color: '#f8fafc' }}>$60-90<span style={{ fontSize: 20, color: '#64748b' }}>/hr</span></span>
                    </div>

                    <div
                        style={{
                            background: 'rgba(15, 23, 42, 0.6)',
                            border: '1px solid rgba(56, 189, 248, 0.4)',
                            padding: '24px 32px',
                            borderRadius: '16px',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            boxShadow: '0 0 40px rgba(56, 189, 248, 0.1)',
                        }}
                    >
                        <span style={{ fontSize: 20, color: '#38bdf8', marginBottom: '8px' }}>Senior</span>
                        <span style={{ fontSize: 44, fontWeight: 900, color: '#ffffff' }}>$130-180<span style={{ fontSize: 24, color: '#94a3b8' }}>/hr</span></span>
                    </div>

                    <div
                        style={{
                            background: 'rgba(15, 23, 42, 0.6)',
                            border: '1px solid rgba(16, 185, 129, 0.2)',
                            padding: '24px 32px',
                            borderRadius: '16px',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                        }}
                    >
                        <span style={{ fontSize: 20, color: '#94a3b8', marginBottom: '8px' }}>Specialist</span>
                        <span style={{ fontSize: 36, fontWeight: 800, color: '#f8fafc' }}>$150-200+<span style={{ fontSize: 20, color: '#64748b' }}>/hr</span></span>
                    </div>
                </div>
            </div>
        ),
        {
            ...size,
        }
    );
}
