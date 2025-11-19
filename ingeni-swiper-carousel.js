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

	if ( lightboxLinks.length > 0 ) {
		lightboxLinks.forEach(link => {

		link.addEventListener('click', event => {
			event.preventDefault();

			const img = link.querySelector('img.default_image');
			if (img) {
				lightboxImg.src = img.src;

				lightbox.classList.add('show');
				}
			});
		});

		// Close lightbox when clicking on overlay or image
		if ( lightbox ) {
			lightbox.addEventListener('click', () => {
				lightbox.classList.remove('show');
			});
		}
	}
});