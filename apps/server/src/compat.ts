/**
 * Compatibility values (D-3 in docs/ecosystem/DEFERRED-DECISIONS.md). AORMS-Mobile releases before the suite rename accept a server
 * only when `service` carries the earlier wire value, so for one release the server answers with it and adds `product`, which newer
 * clients check. Remove this file, and answer `service: PRODUCT_ID`, once the minimum supported AORMS-Mobile build reads `product`.
 * Listed in docs/LEGACY-NAMES.md.
 */
export const PRODUCT_ID = "aorms-server" as const;
export const LEGACY_SERVICE_ID = "myna-api" as const;
