const LOCAL_HOSTNAMES = new Set(['localhost', '127.0.0.1', '0.0.0.0']);
const SIGN_MT_HOSTNAME = 'sign.mt';

function getHostname(): string {
  if (!('location' in globalThis)) {
    return SIGN_MT_HOSTNAME;
  }

  return globalThis.location.hostname;
}

export function isLocalHost(): boolean {
  return LOCAL_HOSTNAMES.has(getHostname());
}

export function isPrimaryDeployment(): boolean {
  const hostname = getHostname();
  return hostname === SIGN_MT_HOSTNAME || hostname.endsWith(`.${SIGN_MT_HOSTNAME}`);
}

export function shouldUseHostedProxy(): boolean {
  return !isLocalHost() && !isPrimaryDeployment();
}

export function shouldUseBrowserAppCheck(): boolean {
  return !shouldUseHostedProxy();
}

export function getApiUrl(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return shouldUseHostedProxy() ? normalizedPath : `https://${SIGN_MT_HOSTNAME}${normalizedPath}`;
}
