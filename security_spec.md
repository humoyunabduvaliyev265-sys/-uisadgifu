# HUMOYUN SHOP Security Specification

## 1. Data Invariants
1. **Service Catalog Integrity**: Public visitors may read `services`, `portfolio`, and `reviews`, but only verified admin users (`isAdmin()`) may create, update, or delete catalog items, prices, portfolio items, or customer reviews.
2. **Order PII Isolation**: `orders` documents contain customer names, phone numbers, and Telegram usernames. Unauthenticated visitors and non-admin signed-in users are strictly forbidden from reading (`get` or `list`), updating, or deleting `orders`. Only `isAdmin()` may read, update status, or delete orders.
3. **Order Creation State Lock**: Any newly created order MUST enter with `status == 'new'` and server-validated `createdAt == request.time` and `updatedAt == request.time`. Visitors cannot pre-mark an order as `'completed'` or inject shadow fields.
4. **Admin Email Verification**: Admin privilege by bootstrapped email (`humoyunabduvaliyev265@gmail.com`) requires `request.auth.token.email_verified == true`.
5. **Path & Size Bounds**: Every document ID matches `^[a-zA-Z0-9_\-]+$` (`<= 128` chars), and every string and array field enforces strict `.size()` bounds.

## 2. Dirty Dozen Adversarial Payloads (Must Return PERMISSION_DENIED)
1. **Unauthenticated Service Create**: Anonymous client attempts `setDoc(doc(db, 'services', 'hack'), {...})`.
2. **Unverified Admin Email Spoof**: Signed-in user with `email == 'humoyunabduvaliyev265@gmail.com'` and `email_verified == false` attempts to list `/orders`.
3. **Order PII Read by Non-Admin**: Signed-in regular user attempts `getDoc(doc(db, 'orders', 'ord-1'))` or `getDocs(collection(db, 'orders'))`.
4. **Order Shadow Field Injection**: Visitor attempts `create` on `/orders/ord-2` including an unallowed key `isAdminApproved: true`.
5. **Order Status Shortcutting on Create**: Visitor attempts `create` on `/orders/ord-3` with `status: 'completed'`.
6. **Fake Client Timestamp on Order Create**: Visitor attempts `create` on `/orders/ord-4` with backdated `createdAt` (`!= request.time`).
7. **ID Poisoning**: Attempt `create` on `/orders/` with a 200-char or invalid-char document ID (`bad/id` or `'a'.repeat(200)`).
8. **Oversized String Exhaustion**: Visitor attempts `create` on `/orders/ord-5` with `projectDescription` > 2000 chars.
9. **Non-Admin Portfolio Mutation**: Signed-in non-admin attempts `updateDoc` on `/portfolio/proj-1`.
10. **Non-Admin Review Deletion**: Signed-in non-admin attempts `deleteDoc` on `/reviews/rev-1`.
11. **Admin Privilege Escalation**: Signed-in non-admin attempts `setDoc(doc(db, 'admins', uid), { role: 'admin' })`.
12. **Immutable Order `createdAt` Tampering**: Admin or non-admin attempts to alter `createdAt` during an update on `/orders/ord-1` (must match `existing().createdAt` and `updatedAt == request.time`).
