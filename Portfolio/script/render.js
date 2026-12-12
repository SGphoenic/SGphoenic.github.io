/*jshint esversion: 6 */
/* Builds the About Me and Showcase pages from script/data.js.
   You shouldn't need to edit this file: change data.js instead. */
(function ()
{
    "use strict";

    function esc(text)
    {
        return String(text)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    // Plain text with \n turned into line breaks
    function lines(text)
    {
        return esc(text).replace(/\n/g, "<br />");
    }

    function cover(project, cls)
    {
        var c = project.cover;
        if (c && typeof c === "object")
        {
            return '<span class="' + cls + ' tile" style="background-color: ' + esc(c.color || "#333") + '">' + esc(c.text || "") + "</span>";
        }
        if (c)
        {
            return '<span class="' + cls + '"><img src="' + esc(c) + '" alt=""></span>';
        }
        return '<span class="' + cls + ' tile">' + esc((project.title || "?").charAt(0)) + "</span>";
    }

    function categoryLabel(category)
    {
        if (!category) { return ""; }
        return category.charAt(0).toUpperCase() + category.slice(1);
    }

    function subtitle(project)
    {
        return [categoryLabel(project.category), project.team].filter(Boolean).map(esc).join(" &middot; ");
    }

    function listItems(items)
    {
        return (items || []).map(function (item)
        {
            if (typeof item === "string") { return "<li>" + esc(item) + "</li>"; }
            return "<li>" + esc(item.text) + (item.items ? "<ul>" + listItems(item.items) + "</ul>" : "") + "</li>";
        }).join("");
    }

    function media(m)
    {
        if (m.image)
        {
            return '<img src="' + esc(m.image) + '" alt="' + esc(m.alt || "screenshot") + '">';
        }
        if (m.video)
        {
            return '<video width="560" height="315" controls><source src="' + esc(m.video) + '" type="video/mp4"></video>';
        }
        if (m.youtube)
        {
            return '<iframe width="560" height="315" src="' + esc(m.youtube) + '" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>';
        }
        return "";
    }

    /* ---------- About Me ---------- */
    var skills = document.getElementById("Skills");
    var info = document.getElementById("Info");
    if (typeof ABOUT !== "undefined" && skills && info)
    {
        skills.innerHTML = "<h2>Skills</h2>" + (ABOUT.skills || []).map(function (group)
        {
            return "<h4>" + esc(group.title) + "</h4><ul>" + listItems(group.items) + "</ul>";
        }).join("");

        info.innerHTML = "<h2>About me</h2>" + (ABOUT.intro || []).map(function (p)
        {
            return "<p>" + lines(p) + "</p>";
        }).join("");
    }

    /* ---------- Showcase ---------- */
    var list = document.getElementById("projectList");
    var pages = document.getElementById("projectPages");
    if (typeof PROJECTS !== "undefined" && list && pages)
    {
        list.innerHTML = PROJECTS.map(function (p, i)
        {
            return '<button class="tabBtn" data-project="' + esc(p.id) + '" data-kind="' + esc(p.category || "") + '"' + (i === 0 ? ' id="defaultOpen"' : "") + ">" +
                cover(p, "lib-cover") +
                '<span class="lib-text"><span class="lib-title">' + esc(p.title) + '</span><span class="lib-sub">' + subtitle(p) + "</span></span>" +
                "</button>";
        }).join("");

        pages.innerHTML = PROJECTS.map(function (p)
        {
            return '<div id="' + esc(p.id) + '" class="tabContent">' +
                '<header class="projHead">' + cover(p, "proj-cover") +
                '<div><span class="eyebrow">' + subtitle(p) + "</span><h2>" + esc(p.heading || p.title) + "</h2></div></header>" +
                (p.media || []).map(media).join("") +
                (p.description || []).map(function (d) { return "<p>" + lines(d) + "</p>"; }).join("") +
                (p.sections || []).map(function (s)
                {
                    return "<h3>" + esc(s.title) + "</h3><ul>" + listItems(s.items) + "</ul>";
                }).join("") +
                "</div>";
        }).join("");

        // Hook up each library row to open its project
        var rows = list.querySelectorAll(".tabBtn");
        for (var r = 0; r < rows.length; r++)
        {
            rows[r].addEventListener("click", function (evt)
            {
                openTab(evt, this.getAttribute("data-project"));
            });
        }
    }
})();
