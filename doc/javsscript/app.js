$(document).ready(function(){

    // Smooth scroll
    $(".sidebar a").click(function(e){
        e.preventDefault();
        let target = $(this).attr("href");
        $("html, body").animate({
            scrollTop: $(target).offset().top
        }, 500);
    });

    // Copy button
    $(".copy").click(function(){
        let text = $(this).siblings("pre").text();
        navigator.clipboard.writeText(text);
        $(this).text("Copied!");

        setTimeout(() => {
            $(this).text("Copy");
        }, 1500);
    });

    // Tabs
    $(".tab-btn").click(function(){
        let tab = $(this).data("tab");

        $(".tab-btn").removeClass("active");
        $(this).addClass("active");

        $(".tab-content").removeClass("active");
        $("#" + tab).addClass("active");
    });

    // Dark mode
    $("#toggleTheme").click(function(){
        $("body").toggleClass("dark");
    });

});