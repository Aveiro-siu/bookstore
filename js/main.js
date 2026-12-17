/* 首页实时日期和时间（教材 17.8.3） */
(function () {
    var dateTimeBox = document.getElementById('date-time');
    if (!dateTimeBox) {
        return;
    }

    // 把一位数补成两位数，例如 9 变成 09
    function pad(number) {
        return number < 10 ? '0' + number : '' + number;
    }

    function showTime() {
        var now = new Date();
        var week = now.getDay(); // 0 表示星期日
        var weekText = '';

        switch (week) {
            case 0: weekText = '星期日'; break;
            case 1: weekText = '星期一'; break;
            case 2: weekText = '星期二'; break;
            case 3: weekText = '星期三'; break;
            case 4: weekText = '星期四'; break;
            case 5: weekText = '星期五'; break;
            case 6: weekText = '星期六'; break;
        }

        var date = now.getFullYear() + '年' + (now.getMonth() + 1) + '月' +
                   now.getDate() + '日 ' + weekText;
        var time = pad(now.getHours()) + ':' + pad(now.getMinutes()) +
                   ':' + pad(now.getSeconds());

        dateTimeBox.innerHTML = date + ' ' + time;
    }

    showTime();                       // 页面加载后先显示一次
    window.setInterval(showTime, 1000); // 每秒刷新，时间动态走动
})();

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
