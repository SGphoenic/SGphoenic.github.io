/*jshint esversion: 6 */
function openTab(evt, tabName)
{
    var i, tabcontent, tabBtn;
    tabcontent = document.getElementsByClassName("tabContent");
    for (i = 0; i < tabcontent.length; i++)
    {
        tabcontent[i].style.display = "none";
    }
    tabBtn = document.getElementsByClassName("tabBtn");
    for (i = 0; i < tabBtn.length; i++)
    {
        tabBtn[i].className = tabBtn[i].className.replace(" active", "");
    }
    document.getElementById(tabName).style.display = "block";
    evt.currentTarget.className += " active";
}
document.getElementById("defaultOpen").click();

function toggleNav()
{
    var navOptions = document.getElementsByClassName("tabBtn");
    for (var i = 0; i < navOptions.length; i++)
    {
        if (navOptions[i].style.display == "none")
        {
            navOptions[i].style.display = "";
        }
        else
        {
            if (navOptions[i].className.includes("active") == false)
            {
                navOptions[i].style.display = "none";
            }
        }
    }
    var tabNav = document.querySelector(".tabNav");
    var collapsed = false;
    for (var j = 0; j < navOptions.length; j++)
    {
        if (navOptions[j].style.display == "none") { collapsed = true; }
    }
    if (tabNav) { tabNav.classList.toggle("collapsed", collapsed); }
}
if (window.innerWidth <= 540) { toggleNav(); }

// Library filter chips (All / Games / Web)
var chips = document.querySelectorAll(".chip");
for (var c = 0; c < chips.length; c++)
{
    chips[c].addEventListener("click", function ()
    {
        var filter = this.getAttribute("data-filter");
        for (var k = 0; k < chips.length; k++) { chips[k].classList.toggle("active", chips[k] === this); }
        var rows = document.getElementsByClassName("tabBtn");
        for (var r = 0; r < rows.length; r++)
        {
            var show = filter === "all" || rows[r].getAttribute("data-kind") === filter;
            rows[r].classList.toggle("filtered-out", !show);
        }
    });
}