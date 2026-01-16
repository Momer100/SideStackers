import { ImageResponse } from 'next/og';

type OgOptions = {
  title: string;
  subtitle?: string;
  kicker?: string;
};

const size = { width: 1200, height: 630 };

export function createOgImage({ title, subtitle, kicker }: OgOptions) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px',
          background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
          color: '#0f172a',
          fontFamily: 'Arial, sans-serif',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {kicker ? (
            <div
              style={{
                alignSelf: 'flex-start',
                padding: '8px 18px',
                borderRadius: '999px',
                backgroundColor: '#10b981',
                color: '#ffffff',
                fontSize: '24px',
                fontWeight: 700,
                letterSpacing: '0.5px',
              }}
            >
              {kicker}
            </div>
          ) : null}
          <div style={{ fontSize: '64px', fontWeight: 700, lineHeight: 1.1 }}>
            {title}
          </div>
          {subtitle ? (
            <div style={{ fontSize: '30px', color: '#334155', maxWidth: '980px' }}>
              {subtitle}
            </div>
          ) : null}
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '24px',
            color: '#0f172a',
            fontWeight: 600,
          }}
        >
          <span>SideStackers</span>
          <span style={{ fontSize: '20px', color: '#64748b' }}>sidestackers.com</span>
        </div>
      </div>
    ),
    size
  );
}
