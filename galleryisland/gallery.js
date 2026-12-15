
        (function () {
            const museumImage = document.getElementById('museum-wall-image');
            const paintingHotspots = document.getElementById('painting-hotspots');
            const prevButton = document.getElementById('museum-prev');
            const nextButton = document.getElementById('museum-next');
            const paintingModal = document.getElementById('painting-modal');
            const paintingModalImage = document.getElementById('painting-modal-image');
            const paintingModalClose = paintingModal.querySelector('.painting-modal__close');
            const paintingModalStage = paintingModal.querySelector('.painting-modal__stage');
            const galleryJazzAudio = document.getElementById('gallery-jazz-audio');
            const galleryMusicToggle = document.getElementById('gallery-music-toggle');
            const galleryMusicStatus = document.getElementById('gallery-music-status');
            const wallImages = [
                {
                    src: '../Images/Museum Wall One.png',
                    alt: 'Museum Wall One display',
                    paintings: [
                        { label: 'upper-left', left: 17.2, top: 1.6, width: 18, height: 24.3 },
                        { label: 'upper-right', left: 64.8, top: 14.1, width: 18.3, height: 24.3 },
                        { label: 'lower-left', left: 17.8, top: 27.6, width: 17, height: 30.6 },
                        { label: 'center', left: 36.8, top: 21.7, width: 26.7, height: 26.5 }
                    ]
                },
                {
                    src: '../Images/Museum Wall Two.png',
                    alt: 'Museum Wall Two display',
                    paintings: [
                        { label: 'upper-left', left: 17.4, top: 4.3, width: 31, height: 26.4 },
                        { label: 'lower-left', left: 22.5, top: 32.3, width: 19.7, height: 26.4 },
                        { label: 'right', left: 52.5, top: 9.4, width: 30.6, height: 49.8 }
                    ]
                },
                {
                    src: '../Images/Museum Wall Three.png',
                    alt: 'Museum Wall Three display',
                    paintings: [
                        { label: 'center', left: 29, top: 6.3, width: 39.7, height: 53.8 }
                    ]
                }
            ];

            let currentIndex = 0;
            let galleryPageIsActive = true;
            const zoomScale = 2.4;

            function updateArrowVisibility() {
                const isFirstImage = currentIndex === 0;
                const isLastImage = currentIndex === wallImages.length - 1;
                prevButton.style.display = isFirstImage ? 'none' : 'grid';
                nextButton.style.display = isLastImage ? 'none' : 'grid';
            }

            function updateMuseumImage(index) {
                museumImage.src = wallImages[index].src;
                museumImage.alt = wallImages[index].alt;
                updatePaintingHotspots(index);
                updateArrowVisibility();
            }

            function updatePaintingHotspots(index) {
                paintingHotspots.replaceChildren();

                wallImages[index].paintings.forEach((painting) => {
                    const hotspot = document.createElement('button');
                    hotspot.className = 'painting-hotspot';
                    hotspot.type = 'button';
                    hotspot.setAttribute('aria-label', `Zoom in on the ${painting.label} painting`);
                    hotspot.dataset.paintingLabel = painting.label;
                    hotspot.style.left = `${painting.left}%`;
                    hotspot.style.top = `${painting.top}%`;
                    hotspot.style.width = `${painting.width}%`;
                    hotspot.style.height = `${painting.height}%`;
                    hotspot.addEventListener('click', () => openPaintingModal(hotspot));
                    paintingHotspots.append(hotspot);
                });
            }

            function showNextImage() {
                if (currentIndex >= wallImages.length - 1) {
                    return;
                }
                currentIndex += 1;
                updateMuseumImage(currentIndex);
            }

            function showPrevImage() {
                if (currentIndex <= 0) {
                    return;
                }
                currentIndex -= 1;
                updateMuseumImage(currentIndex);
            }

            nextButton.addEventListener('click', showNextImage);
            prevButton.addEventListener('click', showPrevImage);

            document.addEventListener('keydown', function (event) {
                if (paintingModal.open) {
                    return;
                }
                if (event.key === 'ArrowRight') {
                    showNextImage();
                }
                if (event.key === 'ArrowLeft') {
                    showPrevImage();
                }
            });

            function openPaintingModal(hotspot) {
                const imageBounds = museumImage.getBoundingClientRect();
                const hotspotBounds = hotspot.getBoundingClientRect();
                const zoomX = (hotspotBounds.left + hotspotBounds.width / 2 - imageBounds.left) / imageBounds.width;
                const zoomY = (hotspotBounds.top + hotspotBounds.height / 2 - imageBounds.top) / imageBounds.height;

                paintingModalImage.src = museumImage.currentSrc || museumImage.src;
                paintingModalImage.alt = `${museumImage.alt}, zoomed in on the ${hotspot.dataset.paintingLabel} painting`;
                paintingModal.showModal();

                const stageBounds = paintingModalStage.getBoundingClientRect();
                paintingModalImage.style.left = `${stageBounds.width / 2 - zoomX * stageBounds.width * zoomScale}px`;
                paintingModalImage.style.top = `${stageBounds.height / 2 - zoomY * stageBounds.height * zoomScale}px`;
            }

            paintingModalClose.addEventListener('click', function () {
                paintingModal.close();
            });
            paintingModal.addEventListener('click', function (event) {
                if (event.target === paintingModal || event.target === paintingModalStage) {
                    paintingModal.close();
                }
            });
            paintingModal.addEventListener('close', function () {
                museumImage.focus();
            });

            galleryMusicToggle.addEventListener('click', async function () {
                if (!galleryJazzAudio.paused) {
                    galleryJazzAudio.pause();
                    galleryMusicToggle.setAttribute('aria-pressed', 'false');
                    galleryMusicToggle.setAttribute('aria-label', 'Turn jazz music on');
                    galleryMusicStatus.textContent = '';
                    return;
                }

                galleryMusicToggle.disabled = true;
                try {
                    await galleryJazzAudio.play();
                    if (!galleryPageIsActive) {
                        galleryJazzAudio.pause();
                        return;
                    }
                    galleryMusicToggle.setAttribute('aria-pressed', 'true');
                    galleryMusicToggle.setAttribute('aria-label', 'Turn jazz music off');
                    galleryMusicStatus.textContent = '';
                } catch (error) {
                    console.error('Unable to play Gallery Island jazz music.', error);
                    galleryMusicStatus.textContent = 'Music could not be played. Please try again.';
                } finally {
                    galleryMusicToggle.disabled = false;
                }
            });

            window.addEventListener('pagehide', function () {
                galleryPageIsActive = false;
                galleryJazzAudio.pause();
                galleryMusicToggle.setAttribute('aria-pressed', 'false');
                galleryMusicToggle.setAttribute('aria-label', 'Turn jazz music on');
            });
            window.addEventListener('pageshow', function () {
                galleryPageIsActive = true;
            });

            updateMuseumImage(currentIndex);
        })();
