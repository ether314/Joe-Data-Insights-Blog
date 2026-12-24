/** Ad and analytics hosts, so test browsers never count as impressions or visits. */
const AD_HOSTS =
  /(^|\.)(googlesyndication\.com|doubleclick\.net|googletagmanager\.com|google-analytics\.com|adtrafficquality\.google|fundingchoicesmessages\.google\.com)$/i;

/** Takes a Playwright page or browser context. */
export function blockAds(target) {
  return target.route(
    (url) => AD_HOSTS.test(url.hostname),
    (route) => route.abort(),
  );
}
