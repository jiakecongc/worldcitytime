/**
 * 工具页面通用JavaScript
 * 用于处理工具页面的通用功能
 */

// 在DOMContentLoaded事件后执行
document.addEventListener('DOMContentLoaded', function() {
    // 初始化深色模式切换
    initDarkModeToggle();
    
    // 初始化语言选择器
    initLanguageSelector();
});

/**
 * 初始化深色模式切换功能
 */
function initDarkModeToggle() {
    const darkModeBtn = document.getElementById('dark-mode-btn');
    const darkModeIcon = document.getElementById('dark-mode-icon');
    const htmlDocument = document.getElementById('html-document');
    
    // 检查本地存储中的深色模式设置
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    
    // 根据设置应用深色模式
    if (isDarkMode) {
        htmlDocument.classList.add('dark-mode');
        darkModeIcon.src = 'images/sun.svg';
    } else {
        htmlDocument.classList.remove('dark-mode');
        darkModeIcon.src = 'images/moon.svg';
    }
    
    // 添加深色模式切换事件
    if (darkModeBtn) {
        darkModeBtn.addEventListener('click', function() {
            htmlDocument.classList.toggle('dark-mode');
            
            // 更新图标
            if (htmlDocument.classList.contains('dark-mode')) {
                darkModeIcon.src = 'images/sun.svg';
                localStorage.setItem('darkMode', 'true');
            } else {
                darkModeIcon.src = 'images/moon.svg';
                localStorage.setItem('darkMode', 'false');
            }
        });
    }
}

/**
 * 初始化语言选择器
 */
function initLanguageSelector() {
    const languageSelect = document.getElementById('language-select');
    
    if (languageSelect) {
        // 检查URL中的语言参数
        const urlParams = new URLSearchParams(window.location.search);
        const langParam = urlParams.get('lang');
        
        // 如果URL中有语言参数，设置选择器的值
        if (langParam) {
            languageSelect.value = langParam;
        }
        
        // 添加语言切换事件
        languageSelect.addEventListener('change', function() {
            const selectedLang = this.value;
            
            // 根据选择的语言重定向到相应的页面
            if (selectedLang === 'zh-CN') {
                // 重定向到中文页面
                window.location.href = 'zh/' + window.location.pathname.split('/').pop();
            } else {
                // 重定向到英文页面
                const currentPath = window.location.pathname;
                if (currentPath.startsWith('/zh/')) {
                    window.location.href = currentPath.replace('/zh/', '/');
                }
            }
        });
    }
}