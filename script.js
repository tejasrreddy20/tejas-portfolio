$(document).ready(function () {
  // Persistent theme across pages
  if (localStorage.getItem("theme") === "dark") {
    $("body").addClass("dark-mode");
    $("#theme-toggle").text("Light Mode");
  }

  $("#theme-toggle").on("click", function () {
    $("body").toggleClass("dark-mode");
    const isDark = $("body").hasClass("dark-mode");
    $(this).text(isDark ? "Light Mode" : "Dark Mode");
    localStorage.setItem("theme", isDark ? "dark" : "light");
  });

  // Staggered reveal
  $(".reveal").each(function (i) {
    $(this).delay(110 * i).fadeIn(460, function () {
      // Animate skill meters once visible
      $(this).find(".meter-fill").each(function () {
        const target = $(this).data("level");
        $(this).css("width", target + "%");
      });
    });
  });

  // Scroll progress bar
  $(window).on("scroll", function () {
    const scrollTop = $(window).scrollTop();
    const docHeight = $(document).height() - $(window).height();
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    $(".progress-fill").css("width", pct + "%");
  });

  // Project accordion
  $(".project-card").on("click", function () {
    const body = $(this).find(".project-body");
    const sign = $(this).find(".toggle-sign");
    body.stop(true, true).slideToggle(240);
    sign.text(sign.text() === "+" ? "−" : "+");
  });

  // Filter chips
  $(".filter-chip").on("click", function (e) {
    e.stopPropagation();
    const cat = $(this).data("filter");
    $(".filter-chip").removeClass("active");
    $(this).addClass("active");
    if (cat === "all") {
      $(".project-card").fadeIn(220);
    } else {
      $(".project-card").hide();
      $('.project-card[data-category="' + cat + '"]').fadeIn(220);
    }
  });

  // Copy contact helper with toast feedback
  $(".copy-btn").on("click", function () {
    const text = $(this).data("copy");
    navigator.clipboard?.writeText(text);
    $(".toast").text("Copied: " + text).stop(true, true).fadeIn(200).delay(1600).fadeOut(300);
  });
});
