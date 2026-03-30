import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const alt = 'Copywriter Rates 2026: What to Charge (Complete Pricing Guide)';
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
                {/* Background decorative elements */}
                <div
                    style={{
                        position: 'absolute',
                        top: '-10%',
                        right: '-5%',
                        width: '600px',
                        height: '600px',
                        background: 'radial-gradient(circle, rgba(14, 165, 233, 0.15) 0%, rgba(14, 165, 233, 0) 70%)',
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
                    <span style={{ fontSize: 32, fontWeight: 700, color: '#38bdf8', letterSpacing: '2px' }}>SIDESTACKERS</span>
                    <div style={{ width: '8px', height: '8px', background: '#38bdf8', borderRadius: '50%' }} />
                    <span style={{ fontSize: 24, fontWeight: 500, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '4px' }}>Pricing Guide</span>
                </div>

                <h1
                    style={{
                        fontSize: 84,
                        fontWeight: 800,
                        color: 'white',
                        textAlign: 'center',
                        lineHeight: 1.1,
                        marginBottom: '24px',
                        maxWidth: '960px',
                        letterSpacing: '-1px',
                    }}
                >
                    Copywriter Rates 2026: What to Charge
                </h1>

                <p
                    style={{
                        fontSize: 36,
                        fontWeight: 400,
                        color: '#cbd5e1',
                        textAlign: 'center',
                        maxWidth: '800px',
                        lineHeight: 1.4,
                    }}
                >
                    Stop charging per word and start earning what your copy is worth. Complete freelance pricing guide.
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
                            <span style={{ color: '#94a3b8', fontSize: 18, textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '4px' }}>BEGINNER</span>
                            <span style={{ color: '#fff', fontSize: 36, fontWeight: 'bold' }}>$30-50<span style={{ color: '#64748b', fontSize: 24 }}>/hr</span></span>
                        </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', background: 'rgba(56, 189, 248, 0.1)', padding: '16px 24px', borderRadius: '16px', border: '1px solid rgba(56, 189, 248, 0.3)' }}>
                            <span style={{ color: '#38bdf8', fontSize: 18, textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '4px' }}>EXPERT</span>
                            <span style={{ color: '#fff', fontSize: 36, fontWeight: 'bold' }}>$90-130<span style={{ color: '#64748b', fontSize: 24 }}>/hr</span></span>
                        </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', background: 'rgba(16, 185, 129, 0.1)', padding: '16px 24px', borderRadius: '16px', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
                            <span style={{ color: '#10b981', fontSize: 18, textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '4px' }}>Landing Page</span>
                            <span style={{ color: '#fff', fontSize: 36, fontWeight: 'bold' }}>$1.5k-4k<span style={{ color: '#64748b', fontSize: 24 }}> flat</span></span>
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
