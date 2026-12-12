/*jshint esversion: 6 */
(function ()
{
    "use strict";

    var PAGES = ["index.html", "aboutme.html", "showcase.html"];
    var main = document.getElementById("main");
    var playBtn = document.getElementById("playBtn");
    var prevBtn = document.getElementById("prevBtn");
    var nextBtn = document.getElementById("nextBtn");
    var progressFill = document.getElementById("progressFill");
    var npTitle = document.getElementById("np-title");
    var npSub = document.getElementById("np-sub");

    var PLAY_ICON = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg>';
    var PAUSE_ICON = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4v16H6zm8 0h4v16h-4z"/></svg>';

    function currentPage()
    {
        var file = location.pathname.split("/").pop();
        return file === "" ? "index.html" : file;
    }

    /* ---------- Greeting on the home page ---------- */
    var greeting = document.getElementById("greeting");
    if (greeting)
    {
        var hour = new Date().getHours();
        greeting.textContent = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
    }

    /* ---------- Progress bar follows how far you've scrolled ---------- */
    function updateProgress()
    {
        if (!main || !progressFill) { return; }
        var max = main.scrollHeight - main.clientHeight;
        var pct = max > 0 ? (main.scrollTop / max) * 100 : 0;
        progressFill.style.width = pct + "%";
    }
    if (main)
    {
        main.addEventListener("scroll", updateProgress, { passive: true });
        updateProgress();
    }

    /* ---------- Showcase: project cards open a project ---------- */
    var projects = Array.prototype.slice.call(document.querySelectorAll(".project"));
    var currentIndex = -1;

    function setPlayIcon(playing)
    {
        if (!playBtn) { return; }
        playBtn.innerHTML = playing ? PAUSE_ICON : PLAY_ICON;
        playBtn.setAttribute("aria-label", playing ? "Pause" : "Play");
    }

    function activeVideo()
    {
        return currentIndex >= 0 ? projects[currentIndex].querySelector("video") : null;
    }

    function openProject(id, scroll, keepHash)
    {
        var index = -1;
        projects.forEach(function (p, i)
        {
            if (p.id === id) { index = i; }
        });
        if (index < 0) { index = 0; }

        projects.forEach(function (p, i)
        {
            var on = i === index;
            p.classList.toggle("active", on);
            if (!on)
            {
                p.querySelectorAll("video").forEach(function (v) { v.pause(); });
            }
        });
        currentIndex = index;
        var project = projects[index];

        document.querySelectorAll("[data-project]").forEach(function (card)
        {
            card.classList.toggle("is-active", card.getAttribute("data-project") === project.id);
        });
        document.querySelectorAll("[data-project-link]").forEach(function (link)
        {
            link.classList.toggle("is-active", link.getAttribute("data-project-link") === project.id);
        });

        if (npTitle) { npTitle.textContent = project.getAttribute("data-title"); }
        if (npSub) { npSub.textContent = project.getAttribute("data-sub"); }
        setPlayIcon(false);

        if (!keepHash && history.replaceState) { history.replaceState(null, "", "#" + project.id); }
        if (scroll) { project.scrollIntoView({ behavior: "smooth", block: "start" }); }
        updateProgress();
    }

    if (projects.length)
    {
        document.querySelectorAll("[data-project]").forEach(function (card)
        {
            card.addEventListener("click", function (e)
            {
                e.preventDefault();
                openProject(card.getAttribute("data-project"), true);
            });
        });

        // Library links in the sidebar point at showcase.html#id
        document.querySelectorAll("[data-project-link]").forEach(function (link)
        {
            link.addEventListener("click", function (e)
            {
                e.preventDefault();
                openProject(link.getAttribute("data-project-link"), true);
            });
        });

        projects.forEach(function (p)
        {
            p.querySelectorAll("video").forEach(function (v)
            {
                v.addEventListener("play", function () { setPlayIcon(true); });
                v.addEventListener("pause", function () { setPlayIcon(false); });
            });
        });

        var startId = decodeURIComponent(location.hash.slice(1));
        // Leave the URL alone on first load so the browser does not jump to the project
        openProject(startId, startId !== "", true);
    }

    /* ---------- Player bar buttons ---------- */
    if (prevBtn && nextBtn && playBtn)
    {
        if (projects.length)
        {
            prevBtn.addEventListener("click", function ()
            {
                openProject(projects[(currentIndex - 1 + projects.length) % projects.length].id, true);
            });
            nextBtn.addEventListener("click", function ()
            {
                openProject(projects[(currentIndex + 1) % projects.length].id, true);
            });
            playBtn.addEventListener("click", function ()
            {
                var video = activeVideo();
                if (video)
                {
                    if (video.paused) { video.play(); } else { video.pause(); }
                }
                else
                {
                    projects[currentIndex].scrollIntoView({ behavior: "smooth", block: "start" });
                }
            });
        }
        else
        {
            var page = PAGES.indexOf(currentPage());
            if (page < 0) { page = 0; }
            prevBtn.addEventListener("click", function ()
            {
                location.href = PAGES[(page - 1 + PAGES.length) % PAGES.length];
            });
            nextBtn.addEventListener("click", function ()
            {
                location.href = PAGES[(page + 1) % PAGES.length];
            });
            playBtn.addEventListener("click", function ()
            {
                location.href = "showcase.html";
            });
        }
    }

    /* ---------- Click a screenshot to view it full size ---------- */
    document.querySelectorAll(".gallery img").forEach(function (img)
    {
        img.addEventListener("click", function ()
        {
            var box = document.createElement("div");
            box.className = "lightbox";
            var big = document.createElement("img");
            big.src = img.src;
            big.alt = img.alt;
            box.appendChild(big);
            function close()
            {
                box.remove();
                document.removeEventListener("keydown", onKey);
            }
            function onKey(e) { if (e.key === "Escape") { close(); } }
            box.addEventListener("click", close);
            document.addEventListener("keydown", onKey);
            document.body.appendChild(box);
        });
    });
})();
