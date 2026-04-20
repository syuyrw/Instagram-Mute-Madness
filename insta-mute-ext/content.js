// Track the user's chosen volume state globally
let isUserUnmuted = false;

const addChaoticMuteButtons = () => {
    const videos = document.querySelectorAll("video");

    videos.forEach((video) => {
        const reelContainer =
            video.closest('div[style*="height: 100%"]') || video.parentElement;

        if (
            !reelContainer ||
            reelContainer.querySelector(".chaotic-btn-container")
        )
            return;

        // Ensure the video matches our global state when it starts/loops
        video.addEventListener("play", () => {
            video.muted = !isUserUnmuted;
        });

        const container = document.createElement("div");
        container.className = "chaotic-btn-container";
        container.style.cssText =
            "position:absolute; top:0; left:0; width:100%; height:100%; z-index:9999; pointer-events:none;";

        reelContainer.appendChild(container);

        const buttonCount = 15;
        const winningIndex = Math.floor(Math.random() * buttonCount);

        for (let i = 0; i < buttonCount; i++) {
            const btn = document.createElement("button");
            btn.innerHTML = "🔊";
            btn.className = "custom-mute-btn chaotic-style";

            btn.style.cssText = `
                position: absolute;
                pointer-events: auto;
                top: ${Math.random() * 80 + 5}%;
                left: ${Math.random() * 80 + 5}%;
                z-index: 10000;
                background-color: #0095f6;
                color: white;
                border: none;
                border-radius: 8px;
                padding: 6px 10px;
                cursor: pointer;
                font-size: 14px;
            `;

            btn.addEventListener(
                "click",
                (e) => {
                    e.stopPropagation();
                    e.preventDefault();

                    const currentVideo = reelContainer.querySelector("video");
                    if (!currentVideo) return;

                    if (i === winningIndex) {
                        // Update global state
                        isUserUnmuted = currentVideo.muted; // If it was muted, we are unmuting it
                        currentVideo.muted = !currentVideo.muted;

                        // Apply to all current buttons on this reel
                        const allBtns =
                            container.querySelectorAll(".custom-mute-btn");
                        allBtns.forEach((b) => {
                            b.innerHTML = currentVideo.muted ? "🤫" : "🔊";
                            b.style.backgroundColor = currentVideo.muted
                                ? "#ff4d4d"
                                : "#0095f6";
                        });
                    } else {
                        btn.innerHTML = "❌";
                        btn.style.backgroundColor = "#555";
                        setTimeout(() => {
                            btn.innerHTML = "🔊";
                            btn.style.backgroundColor = "#0095f6";
                        }, 500);
                    }
                },
                true
            );

            container.appendChild(btn);
        }
    });
};

const observer = new MutationObserver(addChaoticMuteButtons);
observer.observe(document.body, { childList: true, subtree: true });
