# Patient Portal Setup

The patient portal is served from `/patient.html`. It uses the existing Supabase Auth project and the existing patient, order, result, and report tables.

## Link a patient to a portal login

Patient accounts must be linked by an authorised laboratory owner or admin after checking the patient's identity. Do not let patients claim records using only a patient code and phone number.

1. In Supabase Dashboard, open Authentication, then Users.
2. Create the patient's login with the verified email address and a temporary password. Ask the patient to change the password after first sign-in.
3. Copy the new Auth user's UUID.
4. Open Table Editor, then `public.patients`, and copy the matching patient record UUID.
5. In the LIS, open Patient Portal Accounts. Add the Auth User ID and Patient Record ID. The logged-in owner/admin is recorded as the creator.
6. Give the patient the portal URL: `https://al-noor-health.pages.dev/patient.html`.

A patient login can link to one patient record. A patient can see only their own profile, bookings, invoices, and test results for released orders. A report PDF can be opened only after the laboratory releases the order.

## Staff roles

- Owner/Admin: full LIS access, user/profile administration, and patient portal account linking.
- Receptionist: patient registration, booking, enquiries, invoices, and payments.
- Technician: sample and result entry, inventory, equipment, QC, maintenance, and referrals.
- Pathologist: read-only patient/order worklist and result verification.

Assign staff roles only to verified staff accounts in `public.profiles`. Never assign a patient account a staff role.

## Deployment

The application changes are on the development branch `feature/patient-app-lis`. Review and merge the pull request before publishing the branch to Cloudflare Pages. The existing Supabase project and data are retained.
