// The published site's host sets no headers, so this service worker adds those that isolate the file viewer's
// page, which shared memory and with it Gaussian's threads require. Other pages are left as they are.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (event) => {
	const { request } = event;
	const url = new URL(request.url);
	if (url.origin !== self.location.origin) return;
	const page = request.mode === 'navigate' && /\/viewer(\.html)?\/?$/.test(url.pathname);
	// Workers started by an isolated page must carry the embedder policy themselves.
	const script = request.destination === 'worker' || request.destination === 'script';
	if (!page && !script) return;
	event.respondWith(
		fetch(request).then((response) => {
			const headers = new Headers(response.headers);
			headers.set('Cross-Origin-Embedder-Policy', 'require-corp');
			if (page) headers.set('Cross-Origin-Opener-Policy', 'same-origin');
			return new Response(response.body, {
				status: response.status,
				statusText: response.statusText,
				headers
			});
		})
	);
});
