import { ImageResponse } from 'next/og';
import { Camera } from 'lucide-react';

export const runtime = 'edge';
export const alt = 'Photographer Rates 2026: What to Charge';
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
                    background: 'linear-gradient(to bottom right, #0f172a, #1e1b4b)',
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '80px',
                    fontFamily: 'system-ui, sans-serif',
                    position: 'relative',
                }}
            >
                {/* Decorative Grid Background */}
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundImage: 'linear-gradient(#1e293b 1px, transparent 1px), linear-gradient(90deg, #1e293b 1px, transparent 1px)',
                    backgroundSize: '40px 40px',
                    opacity: 0.2,
                }} />

                {/* Floating geometric elements for photography aesthetic */}
                <div style={{
                    position: 'absolute',
                    top: -100,
                    right: -100,
                    width: 400,
                    height: 400,
                    background: 'radial-gradient(circle, rgba(56, 189, 248, 0.2) 0%, rgba(0,0,0,0) 70%)',
                    borderRadius: '50%',
                }} />
                <div style={{
                    position: 'absolute',
                    bottom: -100,
                    left: -100,
                    width: 500,
                    height: 500,
                    background: 'radial-gradient(circle, rgba(16, 185, 129, 0.15) 0%, rgba(0,0,0,0) 70%)',
                    borderRadius: '50%',
                }} />

                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        marginBottom: '40px',
                        backgroundColor: 'rgba(15, 23, 42, 0.6)',
                        padding: '12px 24px',
                        borderRadius: '999px',
                        border: '1px solid rgba(56, 189, 248, 0.3)',
                        boxShadow: '0 0 20px rgba(56, 189, 248, 0.1)',
                        zIndex: 10,
                    }}
                >
                    {/* We'll use a simple icon representation since Lucide might not render directly in edge sometimes, but we imported it */}
                    <div style={{ display: 'flex', color: '#38bdf8', marginRight: '12px' }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" /><circle cx="12" cy="13" r="3" /></svg>
                    </div>
                    <span style={{ fontSize: 24, fontWeight: 700, color: '#e2e8f0', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                        Pricing Guide 2026
                    </span>
                </div>

                <h1
                    style={{
                        fontSize: 76,
                        fontWeight: 800,
                        color: '#ffffff',
                        textAlign: 'center',
                        lineHeight: 1.1,
                        marginBottom: '30px',
                        textShadow: '0 4px 12px rgba(0,0,0,0.5)',
                        zIndex: 10,
                    }}
                >
                    Photographer Rates:<br />
                    <span style={{
                        color: '#38bdf8',
                        background: 'linear-gradient(to right, #38bdf8, #818cf8)',
                        backgroundClip: 'text',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                    }}>What to Charge</span>
                </h1>

                <p
                    style={{
                        fontSize: 32,
                        color: '#94a3b8',
                        textAlign: 'center',
                        maxWidth: '900px',
                        lineHeight: 1.4,
                        marginBottom: '60px',
                        zIndex: 10,
                    }}
                >
                    Complete revenue breakdowns for Wedding, Portrait, Commercial, and Real Estate photography.
                </p>

                <div style={{
                    display: 'flex',
                    gap: '24px',
                    marginTop: '10px',
                    zIndex: 10,
                }}>
                    {[
                        { label: 'Portraits', price: '$200-700' },
                        { label: 'Weddings', price: '$2.5K-12K' },
                        { label: 'Commercial ', price: '$1K-5K/day' },
                    ].map((stat, i) => (
                        <div key={i} style={{
                            display: 'flex',
                            flexDirection: 'column',
                            backgroundColor: 'rgba(30, 41, 59, 0.8)',
                            padding: '20px 32px',
                            borderRadius: '16px',
                            border: '1px solid rgba(56, 189, 248, 0.2)',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
                        }}>
                            <span style={{ fontSize: 20, color: '#94a3b8', marginBottom: '8px', fontWeight: 600 }}>{stat.label}</span>
                            <span style={{ fontSize: 32, color: '#fff', fontWeight: 800 }}>{stat.price}</span>
                        </div>
                    ))}
                </div>

                {/* Brand signature */}
                <div style={{
                    position: 'absolute',
                    bottom: 40,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: '#38bdf8', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0f172a', fontWeight: 'bold', fontSize: '20px' }}>
                        S
                    </div>
                    <span style={{ color: '#64748b', fontSize: 24, fontWeight: 600 }}>SideStackers</span>
                </div>
            </div>
        ),
        {
            ...size,
        }
    );
}
