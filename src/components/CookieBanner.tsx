'use client';

import CookieConsent from 'react-cookie-consent';
import Link from 'next/link';

export function CookieBanner() {
  return (
    <CookieConsent
      location="bottom"
      cookieName="sidestackers-cookie-consent"
      expires={365}
      enableDeclineButton
      buttonText="Accept"
      declineButtonText="Decline"
      onAccept={() => {
        console.log('User accepted cookies');
      }}
      onDecline={() => {
        console.log('User declined cookies');
      }}
      style={{
        background: '#1f2937',
        padding: '16px 24px',
        alignItems: 'center',
        fontSize: '14px',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '12px',
      }}
      buttonStyle={{
        background: '#10b981',
        color: '#ffffff',
        fontSize: '14px',
        padding: '10px 24px',
        borderRadius: '6px',
        fontWeight: '600',
        border: 'none',
        cursor: 'pointer',
      }}
      declineButtonStyle={{
        background: '#6b7280',
        color: '#ffffff',
        fontSize: '14px',
        padding: '10px 24px',
        borderRadius: '6px',
        fontWeight: '600',
        border: 'none',
        cursor: 'pointer',
      }}
      contentStyle={{
        flex: '1 1 300px',
        margin: 0,
      }}
      buttonWrapperClasses="cookie-consent-buttons"
    >
      <span style={{ color: '#f3f4f6' }}>
        This site uses cookies for analytics and newsletter attribution tracking. By clicking Accept,
        you consent to our use of cookies.{' '}
        <Link 
          href="/privacy-policy" 
          style={{ 
            color: '#10b981', 
            textDecoration: 'underline',
            fontWeight: '500'
          }}
        >
          Privacy Policy
        </Link>
      </span>
    </CookieConsent>
  );
}
