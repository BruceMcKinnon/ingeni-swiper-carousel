//
// Support gallery lightbox
//
document.addEventListener('DOMContentLoaded', () => {

	// Move the ligthbox HTML to the very end of the <body>
	const lightboxHtml = document.getElementById('galleryLightbox');
	if ( lightboxHtml ) {
		document.body.appendChild(lightboxHtml);
	}


	// Image linking to the lightbox
	var lightboxLinks = document.querySelectorAll('.swiper-template-wrap.gallery-preview a.lightbox-link');

	if ( lightboxLinks.length == 0 ) {
		var lightboxLinks = document.querySelectorAll('.ingeni_swiper > .swiper-wrapper > .swiper-slide');
	}
	const lightbox = document.getElementById('galleryLightbox');
	const lightboxImg = document.getElementById('galleryLightboxImg');
	const lightboxTitle = document.getElementById('galleryLightboxTitle');

	if ( lightboxLinks.length > 0 ) {
		lightboxLinks.forEach(link => {

		link.addEventListener('click', event => {
			event.preventDefault();

			const img = link.querySelector('img.default_image');
			if (img) {
				// Async load the image
				processImage(lightboxImg, img.src);
				// Show the lightbox
				lightbox.classList.add('show');
				// Set the title of the image
				lightbox.style.setProperty('--after-content', '"'+img.getAttribute('alt')+'"');
				}
			});
		});

		// Close lightbox when clicking on overlay or image
		if ( lightbox ) {
			lightbox.addEventListener('click', () => {
				lightbox.classList.remove('show');
			});
		}

		// Async image loader for the lightbox
		function loadImage(imgElement) {
			return new Promise(resolve => {
				imgElement.onload = resolve;
				// Handle error case if needed: imgElement.onerror = reject;
			});
		}

		// Once lightbox image is loaded, move the title block to the correct position
		async function processImage(imgElement, imgSource) {
			imgElement.src = imgSource;

			await loadImage(imgElement);

			const rect = imgElement.getBoundingClientRect();
			//console.log('Image width:', rect.width, 'Image height:', rect.height);

			var titleCss = 'width:'+(rect.width)+'px;left:'+rect.left+'px;top:'+(rect.bottom)+'px;';
			lightboxTitle.setAttribute('style',titleCss);
		}
	}
});