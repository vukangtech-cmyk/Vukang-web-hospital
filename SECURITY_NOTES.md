# Security & compliance notes (prototype)

Status: **prototype. Not production-ready. Do not collect real patient data.**

| Area | Current state | Required before launch |
|---|---|---|
| Appointments | Stored in browser `localStorage`; never reaches the hospital. Client-side validation only. | Backend API + database, server-side validation, rate limiting, CAPTCHA, staff notification, confirmation by SMS/email. |
| Contact form | `localStorage` only; nothing is sent. | Server endpoint, spam protection, privacy notice. |
| Patient portal | "Login" = phone number only. This is **not authentication**. Profiles / health logs in `localStorage`. | Real auth (OTP + session/JWT or hospital SSO), per-user authorization, encrypted DB, audit logs, consent, backups. |
| Medical records | Demo/sample only. | Must never be stored in `localStorage`. Compliance review (Tanzania Personal Data Protection Act, 2022) with the hospital's legal team. |
| Contact data | Placeholders in `src/siteConfig.ts` (`verified: false`). | Hospital-supplied, approved details; then set `verified: true`. |
| Doctors / reviews | Sample data in `src/data.ts`, labelled as sample. | Real, consented profiles and real reviews only. |
| Images | Doctor photos are Unsplash placeholders. | Licensed/consented photographs. |
| Secrets | `@google/genai`, `express`, `dotenv` are unused leftovers from AI Studio; `.env.example` has a placeholder key. | Remove unused deps; never ship API keys to the browser. |
| 3D | Procedural illustrative scenes; no external models/textures. | If real GLB models are added: compress (Draco/KTX2), check licences. |

Fixed in this change: removed the claim that the portal is "100% secure"; removed invented phone numbers, emails and address; added a prototype notice on the booking form.
