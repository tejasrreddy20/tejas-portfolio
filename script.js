$(document).ready(function () {
  // 1. Load saved theme preference across pages
  if (localStorage.getItem("theme") === "dark") {
    $("body").addClass("dark-mode");
    $("#theme-toggle").text("Light Mode");
  }

  // Toggle dark/light mode
  $("#theme-toggle").on("click", function () {
    $("body").toggleClass("dark-mode");
    const isDark = $("body").hasClass("dark-mode");
    $(this).text(isDark ? "Light Mode" : "Dark Mode");
    localStorage.setItem("theme", isDark ? "dark" : "light");
  });

  // 2. Staggered fade-in animation for page sections
  $(".reveal").each(function (index) {
    $(this).delay(120 * index).fadeIn(500);
  });

  // 3. Accordion slideToggle for project cards on resume.html
  $(".project-card").on("click", function () {
    const details = $(this).find(".project-details");
    const icon = $(this).find(".toggle-icon");
    details.stop(true, true).slideToggle(250);
    icon.text(icon.text() === "+" ? "−" : "+");
  });

  // Expand all / Collapse all projects button
  $("#expand-all").on("click", function () {
    const shouldExpand = $(this).text() === "Expand All Projects";
    if (shouldExpand) {
      $(".project-details").slideDown(250);
      $(".toggle-icon").text("−");
      $(this).text("Collapse All Projects");
    } else {
      $(".project-details").slideUp(250);
      $(".toggle-icon").text("+");
      $(this).text("Expand All Projects");
    }
  });

  // 4. Filter projects by category on resume.html
  $(".filter-btn").on("click", function () {
    const filter = $(this).data("filter");
    $(".filter-btn").removeClass("active");
    $(this).addClass("active");

    if (filter === "all") {
      $(".project-card").fadeIn(250);
    } else {
      $(".project-card").hide();
      $('.project-card[data-category="' + filter + '"]').fadeIn(250);
    }
  });
});
