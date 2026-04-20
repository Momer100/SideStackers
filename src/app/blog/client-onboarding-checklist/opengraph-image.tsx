import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Client Onboarding Checklist: Free Template + Process (2026)';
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
                {/* Brand Badge */}
                <div
                    style={{
                        position: 'absolute',
                        top: '60px',
                        left: '80px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                    }}
                >
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background: 'white',
                            borderRadius: '12px',
                            padding: '8px',
                            width: '40px',
                            height: '40px',
                        }}
                    >
                        <div style={{ display: 'flex', fontSize: '24px', fontWeight: 'bold', color: '#0f172a' }}>
                            S
                        </div>
                    </div>
                    <span style={{ fontSize: '24px', color: '#cbd5e1', fontWeight: 600 }}>
                        SideStackers
                    </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', zIndex: 10, width: '100%' }}>

                    <div style={{
                        color: '#34d399',
                        fontSize: '32px',
                        fontWeight: 700,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        marginBottom: '10px'
                    }}>
                        Freelance Guide
                    </div>

                    <h1
                        style={{
                            fontSize: '72px',
                            fontWeight: 800,
                            color: 'white',
                            lineHeight: 1.1,
                            margin: 0,
                            maxWidth: '900px',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '12px'
                        }}
                    >
                        <span>Client Onboarding</span>
                        <span style={{ color: '#94a3b8', fontSize: '52px' }}>Checklist + Free Template</span>
                    </h1>

                    <div style={{ display: 'flex', gap: '16px', marginTop: '30px' }}>
                        {['Discovery', 'Proposal', 'Contract', 'Kickoff'].map((step) => (
                            <div key={step} style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                background: '#1e293b',
                                padding: '8px 20px',
                                borderRadius: '30px',
                                border: '1px solid #334155'
                            }}>
                                <span style={{ color: '#10b981', fontSize: '24px' }}>✓</span>
                                <span style={{ color: '#e2e8f0', fontSize: '22px', fontWeight: 500 }}>{step}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Decorative gradient */}
                <div
                    style={{
                        position: 'absolute',
                        right: '-10%',
                        top: '-20%',
                        width: '600px',
                        height: '600px',
                        background: 'radial-gradient(circle, rgba(52,211,153,0.15) 0%, rgba(15,23,42,0) 70%)',
                        filter: 'blur(40px)',
                    }}
                />
            </div>
        ),
        { ...size }
    );
}
