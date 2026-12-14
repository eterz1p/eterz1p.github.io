if (location.protocol.startsWith("http") && location.pathname.endsWith("/index.html"))
{
    history.replaceState(null, "", "./");
}

document.querySelectorAll(".swap").forEach((image) => {

    const basic = image.getAttribute("src");
    const alt = image.dataset.swap || image.getAttribute("src_alt");

    let showingAlt = false;

    const toggle = () => {
        if (!alt)
        {
            return;
        }

        showingAlt = !showingAlt;
        image.setAttribute("src", showingAlt ? alt : basic);
        image.setAttribute("aria-pressed", showingAlt ? "true" : "false");
    };

    // image.addEventListener("click", toggle);
    image.addEventListener("click", () => {
        toggle();    
    });

    image.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ")
        {
            event.preventDefault();
            toggle();
        }
    });

});
