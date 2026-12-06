/** Local SQLite needs a persistent, single-instance Node server. */
export function hasPersistentStorage() {
  return process.env.VERCEL !== '1' && process.env.STORAGE_MODE !== 'disabled';
}

export const STORAGE_UNAVAILABLE_MESSAGE =
  'Online requests and staff access are not configured on this deployment. Please try again after the clinic enables them.';
