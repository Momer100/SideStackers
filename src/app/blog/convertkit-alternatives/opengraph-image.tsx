import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'ConvertKit Alternatives 2026: 8 Better Options for Email Marketing';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
    return new ImageResponse(
        (
            <div style={{ height: '100%', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0f172a', padding: '60px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
                    <div style={{ fontSize: 28, color: '#34d399', fontWeight: 700, marginBottom: 16, letterSpacing: '0.05em' }}>
                        SIDESTACKERS.COM
                    </div>
                    <div style={{ fontSize: 52, fontWeight: 800, color: 'white', lineHeight: 1.2, marginBottom: 20, maxWidth: 900 }}>
                        ConvertKit Alternatives 2026
                    </div>
                    <div style={{ fontSize: 26, color: '#94a3b8', lineHeight: 1.4, maxWidth: 750 }}>
                        8 Better Options Compared — Pricing, Features & Migration Guides
                    </div>
                    <div style={{ display: 'flex', gap: 12, marginTop: 32 }}>
                        {['Beehiiv', 'MailerLite', 'ActiveCampaign', 'Mailchimp', '+4 More'].map((name) => (
                            <div key={name} style={{ backgroundColor: '#1e293b', color: '#e2e8f0', padding: '8px 16px', borderRadius: 8, fontSize: 18, border: '1px solid #334155' }}>
                                {name}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        ),
        { ...size }
    );
}
