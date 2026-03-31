import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const alt = 'Web Developer Rates 2026: What to Charge (Complete Pricing Guide)';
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
                    background: 'linear-gradient(to bottom right, #0f172a, #020617)',
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '80px',
                    position: 'relative',
                    overflow: 'hidden',
                }}
            >
                <div
                    style={{
                        position: 'absolute',
                        top: '-10%',
                        right: '-5%',
                        width: '600px',
                        height: '600px',
                        background: 'radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, rgba(99, 102, 241, 0) 70%)',
                        borderRadius: '50%',
                    }}
                />
                <div
                    style={{
                        position: 'absolute',
                        bottom: '-20%',
                        left: '-10%',
                        width: '800px',
                        height: '800px',
                        background: 'radial-gradient(circle, rgba(16, 185, 129, 0.1) 0%, rgba(16, 185, 129, 0) 70%)',
                        borderRadius: '50%',
                    }}
                />

                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '20px',
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        padding: '16px 32px',
                        borderRadius: '100px',
                        marginBottom: '40px',
                        boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
                    }}
                >
                    <span style={{ fontSize: 32, fontWeight: 700, color: '#818cf8', letterSpacing: '2px' }}>SIDESTACKERS</span>
                    <div style={{ width: '8px', height: '8px', background: '#818cf8', borderRadius: '50%' }} />
                    <span style={{ fontSize: 24, fontWeight: 500, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '4px' }}>Pricing Guide</span>
                </div>

                <h1
                    style={{
                        fontSize: 76,
                        fontWeight: 800,
                        color: 'white',
                        textAlign: 'center',
                        lineHeight: 1.1,
                        marginBottom: '24px',
                        maxWidth: '960px',
                        letterSpacing: '-1px',
                    }}
                >
                    Web Developer Rates 2026
                </h1>

                <p
                    style={{
                        fontSize: 34,
                        fontWeight: 400,
                        color: '#cbd5e1',
                        textAlign: 'center',
                        maxWidth: '800px',
                        lineHeight: 1.4,
                    }}
                >
                    React, WordPress, full-stack, and custom web app pricing. By tech stack, experience, and project type.
                </p>

                <div
                    style={{
                        position: 'absolute',
                        bottom: '80px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '40px',
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', background: 'rgba(255,255,255,0.1)', padding: '16px 24px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.15)' }}>
                            <span style={{ color: '#94a3b8', fontSize: 18, textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '4px' }}>JUNIOR</span>
                            <span style={{ color: '#fff', fontSize: 36, fontWeight: 'bold' }}>$40-65<span style={{ color: '#64748b', fontSize: 24 }}>/hr</span></span>
                        </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', background: 'rgba(99, 102, 241, 0.1)', padding: '16px 24px', borderRadius: '16px', border: '1px solid rgba(99, 102, 241, 0.3)' }}>
                            <span style={{ color: '#818cf8', fontSize: 18, textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '4px' }}>SENIOR</span>
                            <span style={{ color: '#fff', fontSize: 36, fontWeight: 'bold' }}>$100-140<span style={{ color: '#64748b', fontSize: 24 }}>/hr</span></span>
                        </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', background: 'rgba(16, 185, 129, 0.1)', padding: '16px 24px', borderRadius: '16px', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
                            <span style={{ color: '#10b981', fontSize: 18, textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '4px' }}>SPECIALIST</span>
                            <span style={{ color: '#fff', fontSize: 36, fontWeight: 'bold' }}>$125-200<span style={{ color: '#64748b', fontSize: 24 }}>/hr</span></span>
                        </div>
                    </div>
                </div>
            </div>
        ),
        {
            ...size,
        }
    );
}
