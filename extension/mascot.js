(() => {
    const lines = [
        "Heya! Ask me anything!",
        "Screenshot a problem & let's solve it!",
        "Got homework? I've got you~",
        "Nyaa~ ready when you are!",
        "Stuck? Throw it at me!"
    ];
    const mascot = document.querySelector(".mascot");
    const bubble = document.getElementById("mascotBubble");
    if (!mascot || !bubble) return;

    const chatBox = document.getElementById("chatBox");
    const title = document.querySelector(".Title");
    const container = document.querySelector(".container");

    const isCovered = () =>
        chatBox && chatBox.scrollHeight > chatBox.clientHeight + 2;

    const applyMode = () => {
        const mini = isCovered();
        if (mini) {
            if (title && mascot.parentElement !== title) {
                title.appendChild(mascot);
            }
            mascot.classList.add("mini");
        } else {
            if (container && chatBox && (mascot.parentElement !== container || mascot.nextSibling !== chatBox)) {
                container.insertBefore(mascot, chatBox);
            }
            mascot.classList.remove("mini");
        }
    };

    applyMode();
    if (chatBox) {
        new MutationObserver(applyMode).observe(chatBox, { childList: true, subtree: true });
        chatBox.addEventListener("scroll", applyMode);
    }

    let i = 0;
    const next = () => {
        bubble.innerText = lines[i % lines.length];
        i++;
        bubble.classList.remove("show");
        void bubble.offsetWidth;
        bubble.classList.add("show");
    };

    setTimeout(next, 700);
    setInterval(next, 5000);
})();
