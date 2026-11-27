$(function () {
    "use strict";

    // Lightbox gallery popups
    $(".venobox").venobox();

    // Animated counters (e.g. About Us page)
    $(".counter").countUp();

    // Styled select dropdowns (e.g. Appointment Modal)
    $("#select_js3").niceSelect();

    // Scroll-to-top button visibility & action
    $(".scroll_btn").on("click", function () {
        $("html, body").animate({ scrollTop: 0 }, 300);
    });

    $(window).on("scroll", function () {
        if ($(this).scrollTop() > 300) {
            $(".scroll_btn").fadeIn();
        } else {
            $(".scroll_btn").fadeOut();
        }
    });

    // Scroll reveal animations
    new WOW().init();
});
