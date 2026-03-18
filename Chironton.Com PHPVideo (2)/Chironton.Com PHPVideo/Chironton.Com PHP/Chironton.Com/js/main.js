/* 

Vanilla Template

https://templatemo.com/tm-526-vanilla

*/

jQuery(document).ready(function($) {

	'use strict';

    var top_header = $('.parallax-content');
    top_header.css({'background-position':'center center'}); // better use CSS

    $(window).scroll(function () {
    var st = $(this).scrollTop();
    top_header.css({'background-position':'center calc(50% + '+(st*.5)+'px)'});
    });


    $('body').scrollspy({ 
        target: '.fixed-side-navbar',
        offset: 200
    });
      
      // smoothscroll on sidenav click

    $('.tabgroup > div').hide();
        $('.tabgroup > div:first-of-type').show();
        $('.tabs a').click(function(e){
          e.preventDefault();
            var $this = $(this),
            tabgroup = '#'+$this.parents('.tabs').data('tabgroup'),
            others = $this.closest('li').siblings().children('a'),
            target = $this.attr('href');
        others.removeClass('active');
        $this.addClass('active');
        $(tabgroup).children('div').hide();
        $(target).show();
      
    })

    var owl = $("#owl-testimonials");

      owl.owlCarousel({
        
        pagination : true,
        paginationNumbers: false,
        autoPlay: 6000, //Set AutoPlay to 3 seconds
        items : 3, //10 items above 1000px browser width
        itemsDesktop : [1000,3], //5 items between 1000px and 901px
        itemsDesktopSmall : [900,2], // betweem 900px and 601px
        itemsTablet: [600,1], //2 items between 600 and 0
        itemsMobile : false // itemsMobile disabled - inherit from itemsTablet option
        
    });


});
function openPaymentModal() {
    document.getElementById('paymentModal').style.display = 'flex';
}
function closePaymentModal() {
    document.getElementById('paymentModal').style.display = 'none';
}
function startPayment() {
    let amount = document.getElementById('donateAmount').value;
    if(amount < 10) {
        alert("অনুগ্রহ করে কমপক্ষে ১০ টাকা লিখুন।");
        return;
    }
    // এখানে আপনার SSLCommerz এর Backend URL থাকবে
    alert(amount + " টাকা পেমেন্ট করার জন্য আপনাকে SSLCommerz পেজে নিয়ে যাওয়া হচ্ছে...");
}
/* --- ইমপ্যাক্ট কাউন্টার অ্যানিমেশন কোড --- */
(function ($) {
    $.fn.countTo = function (options) {
        options = options || {};
        return $(this).each(function () {
            var settings = $.extend({}, $.fn.countTo.defaults, {
                from: $(this).data('from'),
                to: $(this).data('to'),
                speed: $(this).data('speed'),
                refreshInterval: $(this).data('refresh-interval'),
                decimals: $(this).data('decimals')
            }, options);
            
            var loops = Math.ceil(settings.speed / settings.refreshInterval),
                increment = (settings.to - settings.from) / loops;
            
            var self = this, $self = $(this), loopCount = 0, value = settings.from,
                data = $self.data('countTo') || {};
            
            $self.data('countTo', data);
            if (data.interval) { clearInterval(data.interval); }
            data.interval = setInterval(updateTimer, settings.refreshInterval);
            render(value);
            
            function updateTimer() {
                value += increment;
                loopCount++;
                render(value);
                if (loopCount >= loops) {
                    $self.removeData('countTo');
                    clearInterval(data.interval);
                    value = settings.to;
                }
            }
            function render(value) {
                var formattedValue = settings.formatter.call(self, value, settings);
                $self.html(formattedValue);
            }
        });
    };
    $.fn.countTo.defaults = {
        from: 0, to: 0, speed: 1000, refreshInterval: 100, decimals: 0,
        formatter: function (value, settings) { return value.toFixed(settings.decimals); }
    };
}(jQuery));

// যখন স্ক্রিন কাউন্টার সেকশনে পৌঁছাবে তখন অ্যানিমেশন শুরু হবে
jQuery(function ($) {
    var observer = new IntersectionObserver(function(entries) {
        if(entries[0].isIntersecting) {
            $('.count-number').each(function() {
                $(this).countTo();
            });
            observer.disconnect(); 
        }
    }, { threshold: 0.5 });

    var target = document.querySelector('#impact-stats');
    if(target) {
        observer.observe(target);
    }
});

