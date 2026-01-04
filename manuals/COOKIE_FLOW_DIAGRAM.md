# Cookie Consent Flow Diagram

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER VISITS SITE                         │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
                    ┌────────────────┐
                    │  app/layout.tsx │
                    │  (Server Side)  │
                    └────────┬───────┘
                             │
                ┌────────────┴────────────┐
                │                         │
                ▼                         ▼
    ┌──────────────────────┐   ┌──────────────────────┐
    │ Fetch Cookie         │   │ Fetch Locations      │
    │ Settings from Sanity │   │ from Sanity          │
    └──────────┬───────────┘   └──────────────────────┘
               │
               ▼
    ┌──────────────────────┐
    │ Render Page with:    │
    │ - CookieBanner       │
    │ - GoogleAnalytics    │
    └──────────┬───────────┘
               │
               └─────────────────────────┐
                                         │
                                         ▼
                            ┌────────────────────────┐
                            │   Browser (Client)     │
                            └────────┬───────────────┘
                                     │
                    ┌────────────────┴────────────────┐
                    │                                 │
                    ▼                                 ▼
         ┌──────────────────┐            ┌──────────────────────┐
         │  CookieBanner    │            │  GoogleAnalytics     │
         │  (Client)        │            │  (Client)            │
         └─────────┬────────┘            └────────┬─────────────┘
                   │                              │
                   ▼                              │
         Check localStorage:                      │
         rookie_cookie_consent                    │
                   │                              │
         ┌─────────┴─────────┐                   │
         │                   │                   │
    ┌────▼────┐      ┌──────▼──────┐           │
    │ Pending │      │   Accepted   │           │
    │         │      │  or Rejected │           │
    └────┬────┘      └──────┬───────┘           │
         │                  │                    │
         ▼                  └────────┐           │
    Show Banner                      │           │
         │                           │           │
         ▼                           │           ▼
    User Interacts                   │      Check Consent
         │                           │           │
    ┌────┴────┐                     │      ┌────┴─────┐
    │         │                     │      │          │
    ▼         ▼                     │      ▼          ▼
Accept    Reject                    │   Denied     Granted
  All    Necessary                  │      │          │
    │         │                     │      │          │
    └────┬────┘                     │      │          │
         │                          │      │          ▼
         ▼                          │      │    Load GA Script
    Save to localStorage            │      │    Initialize GA4
    - rookie_cookie_consent         │      │    Track Pageviews
    - rookie_cookie_preferences     │      │
         │                          │      │
         └──────────────────────────┼──────┘
                                    │
                                    ▼
                            Dispatch Event:
                         "cookieConsentChange"
                                    │
                                    │
         ┌──────────────────────────┴──────────────────────────┐
         │                                                       │
         ▼                                                       ▼
    GoogleAnalytics                                        Other Listeners
    reacts to consent                                      (if needed)
```

## Data Flow

### 1. Server Side (SSR)

```
Sanity CMS
    │
    ├─ siteMetadata (singleton)
    ├─ cookieConsent (singleton)
    └─ locations (collection)
    │
    ▼
app/layout.tsx
    │
    ├─ generateMetadata() → Meta tags
    └─ RootLayout()
        │
        ├─ Fetch cookieSettings
        ├─ Fetch locations
        │
        └─ Render:
            ├─ <Header />
            ├─ {children}
            ├─ <Footer />
            ├─ <CookieBanner settings={...} />
            └─ <GoogleAnalytics measurementId={...} />
```

### 2. Client Side (CSR)

#### Initial Mount

```
CookieBanner.tsx
    │
    ├─ useEffect()
    │   ├─ getConsentStatus()
    │   │   └─ Check localStorage
    │   │
    │   └─ If "pending" → setIsVisible(true)
    │
    └─ User Actions
        │
        ├─ acceptAllCookies()
        │   └─ saveConsent("accepted", { necessary: true, analytics: true })
        │       └─ localStorage.setItem(...)
        │       └─ dispatchEvent("cookieConsentChange")
        │
        └─ acceptNecessaryCookies()
            └─ saveConsent("rejected", { necessary: true, analytics: false })
                └─ localStorage.setItem(...)
                └─ dispatchEvent("cookieConsentChange")
```

#### Google Analytics Loading

```
GoogleAnalytics.tsx
    │
    ├─ useEffect()
    │   │
    │   ├─ getConsentStatus() → "accepted"?
    │   ├─ isAnalyticsAllowed() → true?
    │   │   └─ setShouldLoad(true)
    │   │
    │   └─ addEventListener("cookieConsentChange")
    │       │
    │       ├─ If granted → Reload to init GA
    │       └─ If revoked → Clear GA cookies
    │
    └─ Render (if shouldLoad && measurementId)
        │
        ├─ <Script src="gtag/js" />
        └─ <Script id="google-analytics">
            └─ gtag('config', measurementId, {
                anonymize_ip: true,
                allow_google_signals: false,
                allow_ad_personalization_signals: false
               })
```

### 3. Settings Page

```
/cookie-einstellungen/page.tsx
    │
    ├─ Server Side: Fetch cookieSettings
    │
    └─ Client Side:
        │
        CookiePreferences.tsx
            │
            ├─ Show current preferences
            ├─ Allow toggles
            ├─ Save button → saveConsent()
            └─ Reset button → resetConsent()
```

## LocalStorage Schema

```javascript
// rookie_cookie_consent
"accepted"   // User accepted analytics
"rejected"   // User rejected analytics
null         // No decision yet (pending)

// rookie_cookie_preferences
{
  "necessary": true,   // Always true
  "analytics": true    // Based on user choice
}
```

## Event System

```javascript
// Custom Event: "cookieConsentChange"
{
  detail: {
    status: "accepted" | "rejected" | "pending",
    preferences: {
      necessary: boolean,
      analytics: boolean
    }
  }
}

// Listeners:
// - GoogleAnalytics component
// - Future components (e.g., Marketing scripts)
```

## Cookie Lifecycle

```
First Visit
    │
    ├─ No localStorage → status = "pending"
    └─ Banner shows
        │
        ├─ User accepts → Save "accepted" + analytics:true
        │   └─ GA loads on this visit
        │
        └─ User rejects → Save "rejected" + analytics:false
            └─ GA never loads

Subsequent Visits
    │
    ├─ localStorage exists → Read status
    │
    ├─ If "accepted" → Banner hidden, GA loads
    └─ If "rejected" → Banner hidden, GA blocked

User Changes Mind
    │
    └─ Visit /cookie-einstellungen
        │
        ├─ Toggle analytics
        ├─ Save → Update localStorage
        └─ Trigger "cookieConsentChange" event
            └─ GA loads/unloads accordingly
```

## Component Communication

```
┌────────────────────────────────────────────────────┐
│                    app/layout.tsx                   │
│  (Renders both components with shared data)         │
└────────────┬──────────────────────────┬────────────┘
             │                          │
             ▼                          ▼
    ┌─────────────────┐      ┌──────────────────┐
    │  CookieBanner   │      │ GoogleAnalytics  │
    │   (Client)      │      │    (Client)      │
    └────────┬────────┘      └─────────┬────────┘
             │                         │
             └─────────┬───────────────┘
                       │
                  localStorage
                       │
             ┌─────────┴─────────┐
             │                   │
    rookie_cookie_consent   rookie_cookie_preferences
             │                   │
             └─────────┬─────────┘
                       │
                  CustomEvent
              "cookieConsentChange"
                       │
            ┌──────────┴──────────┐
            │                     │
    Triggers GA load      Future components
```

## Sanity CMS Content Flow

```
Sanity Studio
    │
    ├─ Content → Cookie Einstellungen
    │   │
    │   ├─ title: "Cookie Einstellungen"
    │   ├─ googleAnalyticsId: "G-XXXXXXXXXX"
    │   ├─ bannerTitle: "..."
    │   ├─ bannerText: "..."
    │   ├─ necessaryCookiesTitle: "..."
    │   ├─ analyticsCookiesTitle: "..."
    │   └─ ...all texts...
    │
    └─ Publish
        │
        ▼
    Sanity API
        │
        ▼
    GET_COOKIE_CONSENT_QUERY
        │
        ▼
    app/layout.tsx
        │
        ├─ Props to CookieBanner
        └─ measurementId to GoogleAnalytics
```

## Privacy Features

```
Google Analytics Configuration
    │
    ├─ anonymize_ip: true
    │   └─ Last octet removed (e.g., 192.168.1.xxx)
    │
    ├─ allow_google_signals: false
    │   └─ No cross-device tracking
    │
    ├─ allow_ad_personalization_signals: false
    │   └─ No ad personalization
    │
    └─ Consent-based loading
        └─ Script only loads after explicit consent
```

---

This flow ensures:

- ✅ No tracking before consent (GDPR/TTDSG compliant)
- ✅ User choice persists across sessions
- ✅ Can change mind anytime
- ✅ Privacy-friendly GA configuration
- ✅ All texts editable in CMS
