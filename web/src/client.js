import * as sapper from '@sapper/app';

sapper.start({
	target: document.querySelector('#sapper')
});

if (location.hostname === 'hardroadofhope.com' && !new URLSearchParams(location.search).has('test')) {
	const tracker = document.createElement('script');
	tracker.src = 'https://analytics.sixtom.com/script.js';
	tracker.dataset.websiteId = 'bc250582-e2c5-4fad-b46a-a52e894dd689';
	tracker.dataset.doNotTrack = 'true';
	document.head.appendChild(tracker);
}
