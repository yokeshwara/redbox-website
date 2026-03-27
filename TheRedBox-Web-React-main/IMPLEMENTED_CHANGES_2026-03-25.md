# Implemented Changes

Dates: 2026-03-25 to 2026-03-26  
Projects:
- `TheRedBox-Web-React`
- `TheRedBox-Admin-React`
- `TheRedBox-Admin-Python`

## Public website changes

- Removed the remaining franchise CTA from the site header in `TheRedBox-Web-React/components/header.tsx`.
- Replaced placeholder top-bar contact details with:
  - `+91 89394 44411`
  - `contact@theredbox.in`
- Replaced the old fake multi-city fallback branch dataset with Redbox-specific fallback data in `TheRedBox-Web-React/lib/branches-data.ts`.
- Added shared branch normalization and mapping helpers in:
  - `TheRedBox-Web-React/lib/branch-utils.ts`
  - `TheRedBox-Web-React/lib/branches-api.ts`
- Updated branch API mapping to:
  - dedupe duplicate rows
  - parse backend `maps_iframe`
  - normalize delivery links
  - normalize map URLs
  - request more than the backend default page size so all branches load
- Updated the branch cards, branch details page, branches page, and contact page to use:
  - branch-specific Swiggy/Zomato/WhatsApp links
  - Google Maps location links
  - `Food Delivery Partners` wording
  - backend-first branch data

## Map and location changes

- Replaced the earlier map approach with Leaflet/OpenStreetMap in:
  - `TheRedBox-Web-React/components/branch-locations-map.tsx`
  - `TheRedBox-Web-React/components/branch-locations-map-inner.tsx`
- Imported Leaflet CSS in `TheRedBox-Web-React/app/layout.tsx`.
- Added interactive multi-branch map behavior for:
  - `TheRedBox-Web-React/app/branches/page.tsx`
  - `TheRedBox-Web-React/app/contact/page.tsx`
- Switched the marker to the provided Redbox icon asset:
  - `TheRedBox-Web-React/public/redbox-map-marker.png`
- Removed the `Leaflet` branding prefix while keeping the required OpenStreetMap attribution.
- Adjusted the contact-page map behavior so it opens on an India-wide fit instead of forcing the first branch immediately.

## Branch page selector changes

- Updated the homepage branches section in `TheRedBox-Web-React/components/sections/branches.tsx` to show cities in the dropdown and filter branch cards by the selected city.
- Kept the dedicated branches page in `TheRedBox-Web-React/app/branches/page.tsx` on a full branch dropdown after reverting that page to show all branches in the selector.

## Content and history changes

- Rewrote the homepage history section copy in `TheRedBox-Web-React/components/sections/history.tsx`.
- Rewrote the full story page copy in `TheRedBox-Web-React/app/our-story/page.tsx`.
- Fixed the malformed JSX comment in `TheRedBox-Web-React/components/sections/get-in-touch.tsx`.
- Fixed footer import/file casing by aligning to `TheRedBox-Web-React/components/footer.tsx`.

## Website API/env changes

- Added env-backed API config in:
  - `TheRedBox-Web-React/lib/api-config.ts`
  - `TheRedBox-Web-React/.env.example`
- Switched active website API callers to use `NEXT_PUBLIC_API_BASE_URL`.

## Website CMS integration

- Added website CMS fetch layer in `TheRedBox-Web-React/lib/cms-api.ts`.
- Updated the homepage in `TheRedBox-Web-React/app/page.tsx` to read CMS-managed content from the backend.
- Wired CMS-managed data into:
  - `TheRedBox-Web-React/components/sections/hero.tsx`
  - `TheRedBox-Web-React/components/sections/specialties-menu.tsx`
  - `TheRedBox-Web-React/components/sections/testimonials.tsx`

## Backend CMS changes

- Updated `TheRedBox-Admin-Python/cms/views.py` so public website requests can read:
  - active banners
  - featured dishes
  - approved homepage testimonials
  - visible homepage sections
- Added backend ordering/filtering improvements for banner, featured dish, testimonial, and homepage section list responses.

## Backend/admin API fixes

- Fixed `BranchDetailAPIView` prefetching in `TheRedBox-Admin-Python/branches/views.py`.
- Fixed delivery platform creation in `TheRedBox-Admin-Python/branches/views.py` to use `DeliveryPlatformSerializer` instead of `BranchSerializer`.
- Added backend delivery platform detail/update/delete routes in:
  - `TheRedBox-Admin-Python/branches/views.py`
  - `TheRedBox-Admin-Python/branches/urls.py`
- Added backend single GET handlers and routes for:
  - users
  - roles
  - permissions
  - SEO pages
- Removed the duplicate `PermissionUpdateAPIView` definition in `TheRedBox-Admin-Python/accounts/views.py`.

## Admin frontend changes

- Removed Gallery Manager from the admin sidebar in `TheRedBox-Admin-React/components/admin/sidebar.tsx`.
- Fixed franchise token handling in `TheRedBox-Admin-React/lib/api/franchises.ts` to use the shared `authToken`.
- Updated settings API methods in `TheRedBox-Admin-React/lib/api/settings.ts` to use `PUT`.
- Updated roles, permissions, and users update methods to use `PUT` in:
  - `TheRedBox-Admin-React/lib/api/roles.ts`
  - `TheRedBox-Admin-React/lib/api/permissions.ts`
  - `TheRedBox-Admin-React/lib/api/users.ts`
- Fixed branch create/update requests in `TheRedBox-Admin-React/lib/api/branches.ts` so `FormData` is sent correctly.
- Updated admin API config path mismatches in `TheRedBox-Admin-React/lib/api/config.ts` for:
  - SEO
  - roles
  - permissions
  - role permission assignment
  - delivery platform create
- Removed unsupported `icon` upload submission from `TheRedBox-Admin-React/lib/api/delivery-platforms.ts`.
- Updated branch delivery-link submit behavior in `TheRedBox-Admin-React/components/admin/branch-form-modal.tsx` so the third partner slot now maps to WhatsApp instead of Dunzo.
- Added env-backed backend URL support in:
  - `TheRedBox-Admin-React/lib/api/config.ts`
  - `TheRedBox-Admin-React/.env.example`

## Admin dev/runtime changes

- Changed the admin dev script in `TheRedBox-Admin-React/package.json` from `next dev --turbo` to `next dev`.
- Added a separate `dev:turbo` script for optional Turbopack use.
- Cleared the admin `.next` cache during troubleshooting of the Turbopack panic.

## Verification completed

- `TheRedBox-Web-React` production build passes.
- Modified backend Python files compile successfully with `py_compile`.
- The admin app still needs a full runtime verification pass after dependency/runtime setup on the local machine.

## Not completed in these passes

- Full end-to-end verification of admin screens after all route fixes
- Final cleanup of all remaining admin UI labels related to legacy Dunzo wording
- Full backend verification/fixes for:
  - branch facilities
  - branch reviews
  - event catering admin workflows
  - all remaining settings/admin modules under actual runtime testing
- Removal of separate public routes such as `/gallery`, `/offers`, `/reviews`, `/blog`, `/reservation`, and `/franchise`
