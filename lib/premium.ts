/**
 * RevenueCat config + dev flags.
 *
 * To go live:
 *   1. Replace the RC_API_KEY_* placeholders with your real keys from
 *      app.revenuecat.com → Project → API Keys
 *   2. Confirm RC_ENTITLEMENT_ID matches what you created in RevenueCat
 *   3. Set DEV_PREMIUM_PREVIEW = false before submitting to stores
 *
 * To add products later:
 *   - Create offerings/packages in the RevenueCat dashboard
 *   - The purchase() function in PremiumContext.tsx fetches `offerings.current`
 *     and looks for the `annual` package — match your package identifier there
 */

// ─── RevenueCat API keys ────────────────────────────────────────────────────
export const RC_API_KEY_IOS = 'appl_aQYYaFHIjyttsnpqKaJEmxEGToa';
export const RC_API_KEY_ANDROID = 'goog_FPSDUFnQxTMUvjJjUwzzhLAgASV';

// Must match the entitlement identifier in your RevenueCat dashboard
export const RC_ENTITLEMENT_ID = 'premium_access';

// ─── Dev preview ────────────────────────────────────────────────────────────
/**
 * Set to true to bypass the paywall and preview premium packs during development.
 * Premium cards still appear locked in the UI.
 * Set back to false before shipping.
 */
export const DEV_PREMIUM_PREVIEW = false;