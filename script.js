// JavaScript: print action, current year and theme handling.
document.addEventListener("DOMContentLoaded", function () {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const printButton = document.getElementById("printResume");
  if (printButton) {
    printButton.addEventListener("click", function () {
      window.print();
    });
  }

  const themeButtons = document.querySelectorAll(".theme-toggle");
  themeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      document.body.classList.toggle("dark");
      localStorage.setItem("resumeTheme", document.body.classList.contains("dark") ? "dark" : "light");
    });
  });

  if (localStorage.getItem("resumeTheme") === "dark") {
    document.body.classList.add("dark");
  }
});

// jQuery: mobile navigation and bio-data show/hide interaction.
$(document).ready(function () {
  $(".menu-toggle").on("click", function () {
    $(".nav-links").toggleClass("open");
    const expanded = $(".nav-links").hasClass("open");
    $(this).attr("aria-expanded", expanded);
  });

  $("#toggleDetails").on("click", function () {
    $("#personalDetails").slideToggle(250);
    const isVisible = $("#personalDetails").is(":visible");
    $(this).text(isVisible ? "Hide details" : "Show details");
  });
});
