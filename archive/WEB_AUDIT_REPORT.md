# WEB PROJECT AUDIT REPORT — OyoConnect → DAMYRA

## Project Overview
- **Path**: `C:\Users\USER\OneDrive\Desktop\OyoConnect`
- **Stack**: React 18 + TypeScript + Vite + React Router
- **Current Brand**: Mixed — siteConfig says "DAMYRA" but UI shows "OyoConnect" and "Oyo State"
- **Target Brand**: DAMYRA — Nigeria, Connected.

---

## 1. Homepage & Dashboard

### Home Page (`src/pages/Home.tsx`)
- **Hero**: Shows "Together for a better Nigeria" (good) but has promo card with "A better Oyo is possible" and Oyo hero image
- **Sidebar**: Brand shows "OyoConnect" (line 226), should be "DAMYRA"
- **Footer**: Shows "Nigeria, Connected" (good)
- **Location Selector**: Uses `LocationSelector` component fetching from `getNigeriaStates()` API
- **Search**: Placeholder says "Search across Nigeria..." (good)

### Dashboard Page (`src/pages/DashboardPage.tsx`)
- **Hero**: Shows "OYO STATE, NIGERIA" and "Together for a better Oyo" with oyo-hero.jpg
- **Promo**: "A better Oyo is possible"

---

## 2. Header, Navigation & Footer

### Logo (`src/components/layout/Logo.tsx`)
- Uses `siteConfig.name` = "DAMYRA" (good)
- Subtitle uses `siteConfig.state` = "Built for Nigeria" (good)

### Footer (`src/components/layout/Footer.tsx`)
- Line 18: `<MapPin /> {siteConfig.state}` — shows "Built for Nigeria"
- Line 54-58: Lists Oyo LGAs from `locations` data (Oyo-only)
- Tagline: "Your world. One connection." — should be "Nigeria, Connected."

### Site Config (`src/config/site.ts`)
- `name`: "DAMYRA" ✓
- `tagline`: "Your world. One connection." → should be "Nigeria, Connected."
- `state`: "Built for Nigeria" → used in footer
- `email`: "oyoconnect5@gmail.com" → should be DAMYRA email
- `url`: "https://oyoconnect.ng" → should be DAMYRA domain

---

## 3. Login & Registration

### Login Page (`src/pages/Login.tsx`)
- Line 71: "OYO STATE, NIGERIA"
- Line 72: "Together for a better Oyo"

### Signup Page (`src/pages/Signup.tsx`)
- Line 216: "OYO STATE, NIGERIA"
- Line 217: "Together for a better Oyo"
- Line 231: "One account for everything in Oyo State"
- Line 209: Uses `/images/oyo-hero.jpg`

### ForgotPassword (`src/pages/ForgotPassword.tsx`)
- Line 100-101: "OYO STATE, NIGERIA" / "Together for a better Oyo"

### ResetPassword (`src/pages/ResetPassword.tsx`)
- Line 46-47: "OYO STATE, NIGERIA" / "Together for a better Oyo"

---

## 4. User Profiles & Location Settings

### SettingsLocation (`src/pages/SettingsLocation.tsx`)
- Uses `NigeriaLocationFields` component (good — nationwide)

### Location Selector (`src/components/search/LocationSelector.tsx`)
- Fetches states from `getNigeriaStates()` API (good)
- Placeholder: "All Nigeria" (good)

---

## 5. Business Registration & Listings

### BusinessRegistration (`src/pages/BusinessRegistration.tsx`)
- Line 87: Default state: 'Oyo'
- Line 480: "Select from the Oyo State locations already on DAMYRA."
- Line 484: State dropdown only has "Oyo" option

### BusinessProfile (`src/pages/BusinessProfile.tsx`)
- Line 218: Subtitle ends with "Oyo State"
- Line 416: "More {category} in Oyo State"

### BusinessesPage (`src/pages/businesses/BusinessesPage.tsx`)
- Line 127: "LOCAL DIRECTORY · OYO STATE"
- Line 128: "Find trusted businesses in Oyo"
- Line 150: Option "All Oyo State"
- Line 265: "listed in Oyo State"
- Line 377: "Help more people in Oyo discover your business."
- CSS: Uses oyo-hero.jpg

### Categories (`src/pages/Categories.tsx`)
- Line 72: "across Oyo State"

---

## 6. Jobs & Opportunities

### JobsHero (`src/components/jobs/JobsHero.tsx`)
- Line 11: "Oyo State."

### JobsListing (`src/pages/jobs/JobsListing.tsx`)
- Line 201: "OYO STATE, NIGERIA"
- Line 231-232: "Jobs in Oyo State" / "Showing X jobs in Oyo State"
- Line 241: "Jobs in Oyo State"
- Line 265: "Hiring in Oyo State?"

### JobsSearchRow (`src/components/jobs/JobsSearchRow.tsx`)
- Line 12: Option "All Oyo State"

### PostJob (`src/pages/jobs/PostJob.tsx`)
- Line 112: "across Oyo State"
- Line 178: "across Oyo State"

### JobSeekerDashboard (`src/pages/job-seeker/JobSeekerDashboard.tsx`)
- Line 256: Uses oyo-hero.jpg
- Line 259: "OYO STATE, NIGERIA"
- Line 265: LocationSelector placeholder "All Oyo State"

### CreateOpportunityCard (`src/components/jobs/CreateOpportunityCard.tsx`)
- Line 10: "across Oyo State"

---

## 7. Marketplace

### ServiceDiscovery (`src/pages/services/ServiceDiscovery.tsx`)
- Line 103: "across Oyo State"
- Line 249: "in Oyo State"

### SearchResults (`src/pages/SearchResults.tsx`)
- Line 211: "Be the first to add a business in Oyo State."

---

## 8. Community & Reports

### CommunityHome (`src/pages/community/CommunityHome.tsx`)
- Line 106: "YOUR COMMUNITY · OYO STATE"
- Line 107: "Together for a better Oyo"

### CommunityReportForm (`src/pages/community/CommunityReportForm.tsx`)
- Line 540: Address format ends with "Oyo State"

### CommunityHero (`src/components/community/CommunityHero.tsx`)
- Line 16: "across Oyo State"

### AdminCommunity (`src/pages/admin/AdminCommunity.tsx`)
- Line 10: "across Oyo State"

### AdminCommunityModeration (`src/pages/admin/AdminCommunityModeration.tsx`)
- Line 75: "across Oyo State"

---

## 9. Events & Notifications

### HomeBrowsePages (`src/pages/HomeBrowsePages.tsx`)
- Multiple references to "Oyo State", "Ibadan", "Oyo"
- Uses oyo-hero.jpg

### HelpLandingPage (`src/pages/help/HelpLandingPage.tsx`)
- Line 143: "across Oyo State"

### HelpRequestsPage (`src/pages/help/HelpRequestsPage.tsx`)
- Line 193: "in Oyo State"
- Line 212: "across Oyo State"

---

## 10. Search & Filtering

### HomeSearchResults (`src/pages/HomeSearchResults.tsx`)
- Line 15: Default location: 'Oyo State'
- Line 18: Filter logic for Oyo State
- Line 33: Options only for Oyo locations
- Line 35: Results show "Oyo State"

### Hero (`src/components/Hero.tsx`)
- Line 45: "OYO STATE, NIGERIA"
- Line 48: "Together for a better Oyo"
- Line 81: Option "All Oyo State"
- Uses `locations` from Oyo-only data

### HeroInline (`src/components/HeroInline.tsx`)
- Line 66: "📍 OYO STATE, NIGERIA"
- Line 68: "Together for a better Oyo"
- Line 103: Option "Oyo State"

---

## 11. Location Selectors & Services

### NigeriaLocationFields (`src/components/location/NigeriaLocationFields.tsx`)
- Uses `getNigeriaStates()` and `getLocationChildren()` from professionalServices (good — nationwide API)

### Professional Services (`src/services/professionalServices.ts`)
- `getNigeriaStates()` → calls `getGeographyStates()` from geographyClient
- `getLocationChildren()` → calls `getGeographyChildren()` from geographyClient

### Geography Client (`src/services/geographyClient.ts`)
- Needs inspection — likely calls backend API for nationwide data

---

## 12. Google Maps Integration

### GoogleLocationPicker (`src/components/maps/GoogleLocationPicker.tsx`)
- **DEFAULT_CENTER**: `{ lat: 9.0820, lng: 8.6753 }` — This is Nigeria center (good)
- **DEFAULT_ZOOM**: 6 (good for Nigeria)
- Uses `VITE_GOOGLE_MAPS_API_KEY` from env
- Supports reverse geocoding, static map fallback, current location
- No Oyo-only boundaries detected

### Maps Service (`src/services/mapsService.ts`)
- Standard Google Maps JS API integration
- Static map fallback for demo mode

---

## 13. Images & Branding Assets

### Public Images (`public/images/`)
- `oyo-hero.jpg` (159KB) — Oyo State monument/landscape
- `oyo-state-hero.png` (159KB) — Duplicate
- `mock-user-avatar.svg`

### References to oyo-hero.jpg:
- Home.tsx (line 323)
- DashboardPage.tsx (lines 117, 139)
- BusinessesPage.css (line 47)
- HomeBrowsePages.tsx (lines 63, 77)
- Signup.tsx (line 209)
- JobSeekerDashboard.tsx (line 256)
- ProviderDashboard.tsx (line 33)
- watch/watch.css (line 34)
- CommunityHome.css (line 6)

---

## 14. SEO & Metadata

### index.html
- Needs inspection for title, description, OG tags

### siteConfig
- `email`: "oyoconnect5@gmail.com"
- `url`: "https://oyoconnect.ng"

---

## 15. Data Files with Oyo-Only Content

### `src/data/locations.ts`
- **33 LGAs** — All Oyo State only
- `townsByLocation` — Towns for Oyo LGAs only
- `busStopsByLocation` — Bus stops for Oyo LGAs only
- `getLocationCenter()` — Coordinates for Oyo LGAs only

### `src/data/homeDashboard.ts`
- Multiple references to "OyoConnect", "Ibadan", "Oyo", "Oyo State"

### `src/data/categories.ts`
- Line 191: "across Oyo State"

### `src/data/jobs.ts`
- Line 12: Default state: 'Oyo'

### `src/data/properties.ts`
- Line 21: Default state: 'Oyo'

### `src/data/electricityProviders.ts`
- Line 11: States: ['Oyo', 'Ogun', 'Kwara', 'Osun', 'Ekiti', 'Kogi']

### `src/types/rental.ts`
- Line 172: Default state: 'Oyo'

### `src/types/oyoNowTypes.ts`
- Interface names: `DailyOyoJob`, `DailyOyoBusiness`, `DailyOyoHelpRequest`, `DailyOyoCommunityReport`, `DailyOyoSummary`, `AskOyoQuery`, `AskOyoResult`

---

## 16. Key Files to Update (Web)

### Priority 1 — Branding & Config
1. `src/config/site.ts` — Update tagline, email, url
2. `src/components/layout/Logo.tsx` — Already uses siteConfig (good)
3. `src/components/layout/Footer.tsx` — Update locations list, tagline
4. `src/pages/Home.tsx` — Sidebar brand "OyoConnect" → "DAMYRA"
5. `index.html` — Update title, meta tags

### Priority 2 — Hero & Landing Pages
6. `src/components/Hero.tsx` — Remove Oyo branding, use nationwide
7. `src/components/HeroInline.tsx` — Remove Oyo branding
8. `src/pages/Login.tsx` — Update hero content
9. `src/pages/Signup.tsx` — Update hero content
10. `src/pages/ForgotPassword.tsx` — Update hero content
11. `src/pages/ResetPassword.tsx` — Update hero content

### Priority 3 — Business & Jobs
12. `src/pages/BusinessRegistration.tsx` — Nationwide state selector
13. `src/pages/BusinessProfile.tsx` — Remove "Oyo State" suffix
14. `src/pages/businesses/BusinessesPage.tsx` — Remove Oyo references
15. `src/pages/Categories.tsx` — Update description
16. `src/components/jobs/JobsHero.tsx` — Update
17. `src/pages/jobs/JobsListing.tsx` — Update
18. `src/components/jobs/JobsSearchRow.tsx` — Update
19. `src/pages/jobs/PostJob.tsx` — Update
20. `src/pages/job-seeker/JobSeekerDashboard.tsx` — Update

### Priority 4 — Community & Other
21. `src/pages/community/CommunityHome.tsx` — Update
22. `src/pages/community/CommunityReportForm.tsx` — Update address format
23. `src/components/community/CommunityHero.tsx` — Update
24. `src/pages/admin/AdminCommunity*.tsx` — Update
25. `src/pages/HomeBrowsePages.tsx` — Update
26. `src/pages/help/*.tsx` — Update
27. `src/pages/SearchResults.tsx` — Update

### Priority 5 — Data & Types
28. `src/data/locations.ts` — **REPLACE** with nationwide data (36 states + FCT + 768 LGAs)
29. `src/data/homeDashboard.ts` — Update mock data
30. `src/data/categories.ts` — Update description
31. `src/data/jobs.ts` — Remove default 'Oyo'
32. `src/data/properties.ts` — Remove default 'Oyo'
33. `src/data/electricityProviders.ts` — Already has multiple states (good)
34. `src/types/rental.ts` — Remove default 'Oyo'
35. `src/types/oyoNowTypes.ts` — Rename interfaces to remove "Oyo"

### Priority 6 — Images
36. Replace `public/images/oyo-hero.jpg` with nationwide hero image
37. Update all references to use new image

---

## 17. API & Backend Considerations

- `geographyClient.ts` — Likely calls backend for states/LGAs
- Backend must support nationwide Nigerian geography
- Laravel backend migration is separate project — do not switch until ready
- Current API contract: `/locations/states?countryCode=NG` and `/locations/children?parentCode=X`

---

## Summary: Web Project Scope

| Area | Oyo References | Nationwide Ready |
|------|---------------|------------------|
| Branding | Heavy | Partial (siteConfig) |
| Location Data | Oyo-only (33 LGAs) | No — needs full Nigeria data |
| Hero/Landing | Oyo-heavy | No |
| Business/Jobs | Oyo-heavy | No |
| Community | Oyo-heavy | No |
| Maps | Good (Nigeria center) | Yes |
| API Contract | Nationwide-ready | Yes (if backend supports) |

---

## Next Steps for Web
1. Create nationwide location data (36 states + FCT, 768 LGAs, 6 Area Councils)
2. Update siteConfig with DAMYRA branding
3. Replace all Oyo branding in UI components
4. Update location selectors to use nationwide data
5. Replace hero image with nationwide image
6. Update data files and types
7. Run TypeScript check, ESLint, production build