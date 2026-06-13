(function () {
    window.initMoviePlayer = function (source) {
        var video = document.getElementById('moviePlayer');
        var overlay = document.querySelector('[data-play-overlay]');
        var playButton = document.querySelector('[data-play-button]');
        var started = false;
        var hlsInstance = null;

        if (!video || !source) {
            return;
        }

        function hideOverlay() {
            if (overlay) {
                overlay.classList.add('hidden');
            }
        }

        function attachSource() {
            if (started) {
                return;
            }

            started = true;

            if (video.canPlayType('application/vnd.apple.mpegurl')) {
                video.src = source;
                return;
            }

            if (window.Hls && window.Hls.isSupported()) {
                hlsInstance = new window.Hls({
                    enableWorker: true,
                    lowLatencyMode: true
                });
                hlsInstance.loadSource(source);
                hlsInstance.attachMedia(video);
                return;
            }

            video.src = source;
        }

        function startPlayback() {
            attachSource();
            hideOverlay();

            var playPromise = video.play();

            if (playPromise && typeof playPromise.catch === 'function') {
                playPromise.catch(function () {
                    video.setAttribute('controls', 'controls');
                });
            }
        }

        if (overlay) {
            overlay.addEventListener('click', startPlayback);
        }

        if (playButton) {
            playButton.addEventListener('click', function (event) {
                event.stopPropagation();
                startPlayback();
            });
        }

        video.addEventListener('click', function () {
            if (video.paused) {
                startPlayback();
            }
        });

        video.addEventListener('play', hideOverlay);

        window.addEventListener('beforeunload', function () {
            if (hlsInstance) {
                hlsInstance.destroy();
            }
        });
    };
})();
