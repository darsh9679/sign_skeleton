const DEFAULT_SITE_URL = 'https://sign.mt';

function normalizeSiteUrl(value) {
  return (value || DEFAULT_SITE_URL).trim().replace(/\/+$/, '');
}

function getSiteUrl() {
  return normalizeSiteUrl(process.env.SITE_URL || process.env.DEPLOY_PRIME_URL || process.env.URL);
}

module.exports = {
  DEFAULT_SITE_URL,
  getSiteUrl,
};
