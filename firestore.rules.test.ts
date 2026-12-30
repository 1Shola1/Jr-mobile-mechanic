// Security rules verification spec covering the Dirty Dozen payloads from security_spec.md.
// Run with @firebase/rules-unit-testing against the Firestore emulator in CI.

export const DIRTY_DOZEN_CASES = [
  {
    name: '1. Pre-confirmed booking creation',
    collection: 'serviceRequests/req_001',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    reason: 'status must strictly equal pending_confirmation on create',
  },
  {
    name: '2. Shadow field injection on create',
    collection: 'serviceRequests/req_002',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    reason: 'createAllowedKeys rejects extra fields like isAdmin or verified',
  },
  {
    name: '3. Client-forged timestamp',
    collection: 'serviceRequests/req_003',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    reason: 'createdAt and updatedAt must strictly equal request.time',
  },
  {
    name: '4. ID poisoning attack',
    collection: `serviceRequests/${'a'.repeat(140)}`,
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    reason: 'isValidId enforces <= 128 chars and safe character pattern',
  },
  {
    name: '5. Public PII read',
    collection: 'serviceRequests/req_001',
    operation: 'get',
    expected: 'PERMISSION_DENIED',
    reason: 'get requires isAdmin()',
  },
  {
    name: '6. Public collection scrape',
    collection: 'serviceRequests',
    operation: 'list',
    expected: 'PERMISSION_DENIED',
    reason: 'list requires isAdmin()',
  },
  {
    name: '7. Non-owner authenticated read',
    collection: 'serviceRequests/req_001',
    operation: 'get',
    expected: 'PERMISSION_DENIED',
    reason: 'random authenticated user fails isAdmin()',
  },
  {
    name: '8. Spoofed unverified admin email',
    collection: 'serviceRequests',
    operation: 'list',
    expected: 'PERMISSION_DENIED',
    reason: 'isAdmin() enforces request.auth.token.email_verified == true',
  },
  {
    name: '9. Oversized problemDescription',
    collection: 'serviceRequests/req_009',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    reason: 'problemDescription.size() <= 1000',
  },
  {
    name: '10. Invalid vehicle year',
    collection: 'serviceRequests/req_010',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    reason: 'vehicleYear must match ^(19|20)[0-9]{2}$',
  },
  {
    name: '11. Self-assigned admin document',
    collection: 'admins/attackerUid',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    reason: '/admins/{uid} denies all client writes',
  },
  {
    name: '12. Public settings overwrite',
    collection: 'ownerSettings/public',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    reason: 'ownerSettings writes require isAdmin()',
  },
];
