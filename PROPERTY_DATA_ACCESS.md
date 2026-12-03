# FieldTrack — Nova Scotia property-data access decision

**Research checked:** 2026-12-02  
**Applies to:** Nova Scotia parcel boundaries, parcel IDs, ownership attribution and Crown Land context.

## Decision

Do not claim that FieldTrack can identify private property owners yet. The existing app can display the official Crown Land overlay and user-supplied GeoJSON, but it has no licensed Nova Scotia parcel/owner service connected. User-drawn outlines and map graphics must remain clearly labelled as reference-only, not surveyed legal boundaries or proof of access.

## Verified official sources

1. **Nova Scotia Property Records Database (NSPRD):** GeoNOVA describes the property records database as containing parcel graphics plus assessment, ownership and value attribution. Digital data is distributed under a restricted-use licence. The free-of-charge web map service is for graphical property-line representation (with or without PID labels) and is also under a restricted licence. The official product sheet lists provincial standard coverage at $8,786.42 + tax, custom PID extracts at $0.20 per PID plus a $34.30 processing fee + tax, and monthly provincial update products at $731.92/month + tax (standard) or $784.90/month + tax (extended). These are published figures and must be reconfirmed before any purchase or budget decision.
   - Product and accuracy sheet: https://geonova.novascotia.ca/sites/default/files/resource-library/GeoData_NSPRD.pdf
   - Parcel product listing: https://geonova.novascotia.ca/nova-scotia-property-records-parcels
   - GeoNova DataLocator property-records description: https://nsgi.novascotia.ca/datalocator/indexing/

2. **Restricted NSPRD map-service licence:** The licence requires source attribution and a disclaimer before the service is enabled in an application, requires a link to the licence, and explicitly excludes Personal Information. It also says parcel graphics are not conclusive evidence of property location/size and cannot be relied on for legal descriptions. The public map service therefore must not be treated as permission to display private owner names.
   - Licence: https://nsgiwa.novascotia.ca/documents/licenses/MapService/RestrictedMapServicesLicenseNSPRD.pdf

3. **Property Online:** The province says land-ownership information is available to subscribers under a user agreement. The current public page lists a base monthly fee of $99.65 + tax for five hours of search time, with extra search time at $19.93/hour + tax. This is a separate subscriber product, not an app API or permission to republish owner data.
   - Official access page: https://www.novascotia.ca/sign-property-online
   - Official subscription/pricing page: https://www.novascotia.ca/subscribe-property-online

4. **Crown Land:** Nova Scotia publishes a spatial Crown Land dataset under the Open Government Licence – Nova Scotia, with GeoJSON download and a map-service view. The dataset is updated monthly according to the Open Government Portal metadata. This supports the existing Crown Land overlay, but Crown Land status is not itself proof that a specific route or parcel is open to hunting or public access.
   - Dataset: https://data.novascotia.ca/d/sqec-gjbw
   - Open Government Portal record: https://open.canada.ca/data/dataset/faef7b10-6357-8918-ad93-26d64ad82c83

## Safe implementation path

- Keep the public Crown Land layer separate from private parcel ownership.
- A parcel-outline/PID layer may be evaluated only after GeoNOVA confirms the permitted application use, attribution, disclaimer, refresh rules and endpoint in writing.
- Displaying a private owner's name requires a separate legal basis and explicit permission for FieldTrack's intended use. Do not scrape Property Online or infer a person's name from third-party data.
- If an authorized service is supplied, implement map-click identify with a small allowlist of permitted attributes, visible data-source/update metadata, request throttling, and a clear non-survey disclaimer.
- Keep user-drawn boundaries visually distinct from official parcel graphics.

## Smallest unblocker

The app developer/user must obtain written guidance from GeoNOVA (`geoinfo@novascotia.ca`) on: (a) a supported parcel map/feature-service endpoint for third-party apps, (b) whether PID and owner attribution may be displayed in a public free hunting app, (c) the licence and required user-acceptance disclaimer, (d) one-time and ongoing fees, and (e) update frequency. A prefilled enquiry link is now available in FieldTrack's Land tab. Until written permission and a supported endpoint exist, owner-name lookup remains intentionally inactive.

## No-subscription goal

The published NSPRD provincial data and update prices are substantial, while Property Online is monthly subscription-based. A no-monthly-subscription FieldTrack plan is not yet validated. A limited one-time parcel extract may avoid a monthly data charge but would become stale unless updates are separately arranged. Map hosting, satellite imagery, weather and offline tile rights also need their own terms/cost review.
