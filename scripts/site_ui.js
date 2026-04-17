$(document).ready(function () {
    //Header-메뉴
    $('nav ul li.has_depth').hover(function () {
        $('nav').stop().animate({ 'height': '138px' });
        $('nav ol').hide();
        $(this).find('ol').show();
    }, function () {
        $('nav').stop().animate({ 'height': '68px' });
        $('nav ol').hide();
    });
    $('nav ol').hover(function () {
        $('nav .has_depth > a').removeClass('on');
        $(this).prev('a').addClass('on');
    }, function () {
        $('nav .has_depth > a').removeClass('on');
    });
    //Index
    $('.idx .big').flexslider({
        animation: "",
        direction: "horizontal",
        directionNav: true,
        animationLoop: true,
        controlNav: true,
        controlsContainer: ".count"
    });
    $('.idx .small').flexslider({
        animation: "",
        direction: "horizontal",
        directionNav: false,
        animationLoop: true,
        controlNav: true,
        controlsContainer: ".count2 .paging",
        after: function (slider) {
            var curSlide = slider.find("li:nth-of-type(" + (slider.currentSlide + 1) + ")")[0];
            var text = $(curSlide).text().trim();
            $('.idx .visual .small .count2 div .first').html(text);
            $('.idx .visual .small .count2 .num').html(text);
        }
    });
    var num = $('.idx .visual .big .flex-control-nav li').length;
    $('.idx .visual .big .count div .total').html(num);
    var num2 = $('.idx .visual .small .flex-control-nav li').length;
    $('.idx .visual .small .count2 div .total').html(num2);
    var mt = $('.idx .visual .small .count2').height() / 2;
    $('.idx .visual .small .count2').css('margin-top', -mt);
    $('.idx .ref_ro').flexslider({
        animation: "",
        direction: "horizontal",
        directionNav: true,
        controlNav: false,
        animationLoop: true,
        slideshow: false
    });
    //Family Site
    $('.family article').flexslider({
        animation: "",
        direction: "horizontal",
        directionNav: true,
        controlNav: false,
        animationLoop: true,
        itemWidth: 160,
        itemMargin: 5,
        move: 0,
        slideshow: false
    });
    //Sub Contents Min-Height
    $('.sub_contents').css({ 'min-height': $(window).height() - 302 });
    //Radio Button
    $('.radio_btn').click(function () {
        $(this).parent().find('.radio_btn').removeClass('on');
        $(this).parent().find('.radio_btn').find('input').removeAttr('checked', '');
        $(this).addClass('on');
        $(this).find('input').attr('checked', 'checkd');
    });
    //Sub Certification tab common
    $('.crft .tab a').click(function () {
        $(this).parents('ul').find('a').removeClass('on');
        $(this).addClass('on');
        $('.crft .cnt').hide();
        $($(this).attr("href")).show();
        return false;
    });
    //Sub examination
    $('.exam .area .btn_area a').click(function () {
        $('.exam .area').hide(); 
        $('html').scrollTop(0);
        $($(this).attr("href")).show();
        return false;
    });
    $('.exam .tab a').click(function () {
        $('.exam .area').hide();
        $('html').scrollTop(0);
        $($(this).attr("href")).show();
        return false;
    });
    //FAQ
    $('.faq .question td').click(function () {
        $(this).toggleClass('open');
        $(this).parents('.question').next('.answer').find('.data').slideToggle();
    })
    //Member Common-Check box
    jQuery.fn.toggleAttr = function (attribute, value) {
        value = value || attribute;
        return this.each(function () {
            var attr = jQuery(this).attr(attribute);
            if (typeof attr !== typeof undefined && attr !== false) {
                jQuery(this).removeAttr(attribute);
            }
            else {
                jQuery(this).attr(attribute, value);
            }
        });
    };
    $(".chk_box").click(function () {
        $(this).find("input").toggleAttr("checked", "checked");
        $(this).toggleClass('on');
        return false;
    });
    //Exam Schedule Popup
    $(".sch a.view").click(function () {
        $('.popup_area').show();
        $($(this).attr("href")).show();
    });
    $(".popup_area span.close").click(function () {
        $('.popup_area').hide();
        $('.popup').hide();
    });
    //1:1 contact file input
    $(".one_to_one .add_file input[type=file]").change(function () {
        var txt = $('.one_to_one .add_file input[type=file]').val();
        $('.one_to_one .add_file input.file_name').val(txt);
    });
});