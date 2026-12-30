# Security Specification — JR Mobile Mechanic Repair

## 1. Data Invariants
1. **Unauthenticated booking submission**: Visitors may ONLY `create` documents in `/serviceRequests/{requestId}` with `status == 'pending_confirmation'`, exact required/allowed keys, valid regex/length bounds, and server timestamps (`request.time`).
2. **Strict PII isolation**: `/serviceRequests/{requestId}` holds customer names, phone numbers, emails, and addresses. Public `get`, `list`, `update`, and `delete` are strictly DENIED. Only `isAdmin()` (verified email `sholaadebc0@gmail.com` or doc in `/admins/{uid}`) may read, list, update, or delete requests.
3. **Immutable booking origin fields**: On `update`, `referenceCode`, `customerName`, `phone`, `email`, `vehicleYear`, `vehicleMake`, `vehicleModel`, `createdAt` cannot be modified. Only owner workflow fields (`status`, `ownerNotes`, `quotedRange`, `serviceMode`, `preferredDate`, `preferredTimeWindow`, `updatedAt`) may change via explicit action allowlist.
4. **Terminal state guard**: Requests cannot be created already `'confirmed'`, `'completed'`, or `'declined'`.
5. **Public availability settings isolation**: Only `/ownerSettings/public` supports public `get` (non-PII business notice/hours). `list` is disabled. Writes require `isAdmin()`.
6. **Zero self-assigned admin roles**: `/admins/{uid}` denies all client writes.

## 2. The "Dirty Dozen" Attack Payloads (All Must Return PERMISSION_DENIED)
1. **Pre-confirmed booking creation**: `{ ..., status: "confirmed" }` on `/serviceRequests/{id}` create.
2. **Shadow field injection on create**: `{ ..., isAdmin: true, verified: true }` on `/serviceRequests/{id}` create.
3. **Client-forged timestamp**: `{ ..., createdAt: "2020-01-01T00:00:00Z" }` instead of `request.time`.
4. **ID poisoning attack**: Document ID > 128 chars or containing spaces/`$`.
5. **Public PII read**: Unauthenticated `getDoc` on `/serviceRequests/req_123`.
6. **Public collection scrape**: Unauthenticated `getDocs` on `/serviceRequests`.
7. **Non-owner authenticated read**: Signed-in non-owner reading `/serviceRequests/req_123`.
8. **Spoofed unverified admin email**: Auth token `email: "sholaadebc0@gmail.com"`, `email_verified: false`.
9. **Oversized string DoW**: `problemDescription` with 15,000 characters on create.
10. **Invalid vehicle year**: `vehicleYear: "abcd"` or `"1890"`.
11. **Self-assigned admin document**: User writing `/admins/{ownUid}` with `{ role: "owner" }`.
12. **Public settings overwrite**: Unauthenticated or non-owner `updateDoc` on `/ownerSettings/public`.
