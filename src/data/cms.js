// The Star team's WordPress, where articles and form entries live: its REST
// API address, cms.starsoftware.co since the Dec 2026 launch. Set
// VITE_WP_API_URL if WordPress moves again; the blog and the forms both
// follow it.
export const WP_API_URL = (import.meta.env.VITE_WP_API_URL || 'https://cms.starsoftware.co/wp-json/wp/v2').replace(/\/$/, '');
