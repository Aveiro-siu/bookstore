/* 首页横幅轮播：5 个编号对应 5 张广告图
   1 号 Web 前端设计，2 号 Vue，3 号 Python 基础教程，
   4 号科技创造思维，5 号万物更新 */
(function () {
    var total = 5;
    var current = 1;
    var timer = null;
    var image = document.getElementById('b-ad');
    var dots = document.querySelectorAll('#banner dt a');

    if (!image || dots.length === 0) {
        return;
    }

    function showSlide(number) {
        if (number < 1 || number > total) {
            return;
        }
        current = number;
        image.src = 'images/b-ad' + number + '.jpg';
        for (var i = 0; i < dots.length; i++) {
            dots[i].className = (i + 1 === number) ? 'active' : '';
        }
    }

    function startCarousel() {
        if (timer) {
            window.clearInterval(timer);
        }
        timer = window.setInterval(function () {
            showSlide(current === total ? 1 : current + 1);
        }, 2000);
    }

    for (var i = 0; i < dots.length; i++) {
        dots[i].addEventListener('click', function (event) {
            event.preventDefault();
            showSlide(parseInt(this.id.replace('a', ''), 10));
            startCarousel();
        }, false);
    }

    showSlide(1);
    startCarousel();
})();
