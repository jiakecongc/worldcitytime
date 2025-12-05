// 导航栏效果的JavaScript实现

document.addEventListener('DOMContentLoaded', function() {
    // 获取导航栏元素
    const nav = document.querySelector('.main-nav');
    const navLogo = document.querySelector('#nav-logo-img');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    // 滚动效果
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });
    
    // Logo点击动画效果
    if (navLogo) {
        navLogo.addEventListener('click', function(e) {
            navLogo.classList.add('rotate');
            setTimeout(() => {
                navLogo.classList.remove('rotate');
            }, 1000);
        });
    }
});