/**
 * 性能优化脚本
 * 用于提高页面加载速度和性能
 */

// 在DOMContentLoaded事件后执行
document.addEventListener('DOMContentLoaded', function() {
    // 延迟加载非关键JavaScript
    delayLoadNonCriticalScripts();
    
    // 延迟加载图片
    lazyLoadImages();
});

/**
 * 延迟加载非关键JavaScript文件
 */
function delayLoadNonCriticalScripts() {
    // 延迟加载Google Analytics
    setTimeout(function() {
        // 获取Google Analytics ID
        const gaId = window.GA_ID || 'G-XXXXXXXXXX';
        
        // 创建Google Analytics脚本
        const gaScript = document.createElement('script');
        gaScript.async = true;
        gaScript.src = 'https://www.googletagmanager.com/gtag/js?id=' + gaId;
        document.head.appendChild(gaScript);
        
        // 初始化Google Analytics
        window.dataLayer = window.dataLayer || [];
        function gtag() { dataLayer.push(arguments); }
        gtag('js', new Date());
        gtag('config', gaId);
    }, 2000); // 延迟2秒加载
}

/**
 * 延迟加载图片
 */
function lazyLoadImages() {
    // 获取所有带有data-src属性的图片
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    // 如果浏览器支持IntersectionObserver，使用它来实现懒加载
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver(function(entries, observer) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const lazyImage = entry.target;
                    lazyImage.src = lazyImage.dataset.src;
                    lazyImage.removeAttribute('data-src');
                    imageObserver.unobserve(lazyImage);
                }
            });
        });
        
        lazyImages.forEach(function(lazyImage) {
            imageObserver.observe(lazyImage);
        });
    } else {
        // 回退方案：简单的延迟加载
        setTimeout(function() {
            lazyImages.forEach(function(lazyImage) {
                lazyImage.src = lazyImage.dataset.src;
                lazyImage.removeAttribute('data-src');
            });
        }, 1000);
    }
}