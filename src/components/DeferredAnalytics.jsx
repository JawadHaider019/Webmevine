"use client";

import { useEffect } from "react";
import Script from "next/script";
import { captureAttribution } from "@/utils/analytics";
import { useCookieConsent } from "@/components/CookieConsentProvider";

// Loads Google Analytics / Tag Manager, Microsoft Clarity, and Meta Pixel ONLY
// after the visitor grants explicit consent via the cookie banner/settings.
export default function DeferredAnalytics() {
  const { consent, hydrated } = useCookieConsent();

  useEffect(() => {
    captureAttribution();
  }, []);

  if (!hydrated || !consent) return null;

  const allowAnalytics = Boolean(consent.analytics);
  const allowMarketing = Boolean(consent.marketing);

  if (!allowAnalytics && !allowMarketing) return null;

  return (
    <>
      {allowAnalytics && (
        <>
          {/* Google Analytics / Tag Manager */}
          <Script
            src="https://www.googletagmanager.com/gtag/js?id=G-NB5ZFSMPG5"
            strategy="afterInteractive"
          />
          <Script
            id="google-analytics"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', 'G-NB5ZFSMPG5');
              `,
            }}
          />

          {/* Microsoft Clarity */}
          <Script
            id="clarity-script"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                (function(c,l,a,r,i,t,y){
                    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
                })(window, document, "clarity", "script", "xctd5nmdo6");
              `,
            }}
          />
        </>
      )}

      {allowMarketing && (
        /* Meta Pixel */
        <Script
          id="meta-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s) {
                if(f.fbq)return;
                n=f.fbq=function(){
                  n.callMethod ? n.callMethod.apply(n,arguments) : n.queue.push(arguments)
                };
                if(!f._fbq)f._fbq=n;
                n.push=n;
                n.loaded=!0;
                n.version='2.0';
                n.queue=[];
                t=b.createElement(e);
                t.async=!0;
                t.src=v;
                s=b.getElementsByTagName(e)[0];
                s.parentNode.insertBefore(t,s)
              }(window, document,'script','https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '2948429372170086');
              fbq('track', 'PageView');
            `,
          }}
        />
      )}
    </>
  );
}
