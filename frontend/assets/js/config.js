// GitHub Pages serves only the frontend, so it calls the hosted API. Other hosts use the same-origin /api.
const HOSTED_API_URL = 'https://test-drive-api.onrender.com/api';

export const API_BASE_URL = location.hostname.endsWith('github.io') ? HOSTED_API_URL : '/api';
