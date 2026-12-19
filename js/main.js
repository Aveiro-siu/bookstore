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

/* 首页图片轮播广告（教材 19.9） */
(function () {
    const image = document.getElementById('b-ad');
    const dots = document.querySelectorAll('#banner dt a');
    if (!image || dots.length < 2) {
        return;
    }

    // 首页已显示第 1 张，下一次从第 2 张开始。
    let count = 2;
    let carouselID = window.setInterval(carousel, 2000);

    function carousel() {
        changebgcolor(count);
        count = count === dots.length ? 1 : count + 1;
    }

    // 自动轮播和点击编号共用同一套图片、背景色切换逻辑。
    function changebgcolor(num) {
        image.src = `images/b-ad${num}.jpg`;
        image.alt = dots[num - 1].title;
        for (let i = 0; i < dots.length; i++) {
            const active = i + 1 === num;
            dots[i].classList.toggle('active', active);
            dots[i].setAttribute('aria-current', String(active));
        }
    }

    for (let i = 0; i < dots.length; i++) {
        dots[i].addEventListener('click', function (event) {
            event.preventDefault();
            count = i + 1;
            carousel();
            // 手动选择后完整展示 2 秒，再继续轮播。
            window.clearInterval(carouselID);
            carouselID = window.setInterval(carousel, 2000);
        });
    }
})();
