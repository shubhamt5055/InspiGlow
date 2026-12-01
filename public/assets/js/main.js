$(function () {
    "use strict";

    // Lightbox gallery popups
    $(".venobox").venobox();

    // Animated counters (e.g. About Us page)
    $(".counter").countUp();

    // Styled select dropdowns (e.g. Appointment Modal)
    $("#select_js3").niceSelect();

    // Scroll reveal animations
    new WOW().init();
});
