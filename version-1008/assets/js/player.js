import { H as Hls } from "./hls-dru42stk.js";

const players = document.querySelectorAll(".video-shell");

players.forEach((shell) => {
    const video = shell.querySelector("video");
    const button = shell.querySelector(".player-overlay");

    if (!video || !button) {
        return;
    }

    const src = video.getAttribute("data-hls");

    if (src) {
        if (video.canPlayType("application/vnd.apple.mpegurl")) {
            video.src = src;
        } else if (Hls.isSupported()) {
            const hls = new Hls({
                enableWorker: true,
                lowLatencyMode: true
            });

            hls.loadSource(src);
            hls.attachMedia(video);
        }
    }

    const begin = () => {
        shell.classList.add("is-playing");
        const result = video.play();

        if (result && typeof result.catch === "function") {
            result.catch(() => {
                shell.classList.remove("is-playing");
            });
        }
    };

    button.addEventListener("click", begin);

    video.addEventListener("click", () => {
        if (video.paused) {
            begin();
        }
    });

    video.addEventListener("play", () => {
        shell.classList.add("is-playing");
    });

    video.addEventListener("pause", () => {
        if (!video.ended) {
            shell.classList.remove("is-playing");
        }
    });

    video.addEventListener("ended", () => {
        shell.classList.remove("is-playing");
    });
});
