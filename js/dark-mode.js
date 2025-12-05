// 深色模式切换功能
document.addEventListener('DOMContentLoaded', function() {
    // 获取深色模式切换按钮
    const darkModeBtn = document.getElementById('dark-mode-btn');
    const darkModeIcon = document.getElementById('dark-mode-icon');
    
    if (!darkModeBtn || !darkModeIcon) return;
    
    // 检查本地存储中的深色模式设置
    const isDarkMode = localStorage.getItem('darkMode') === 'enabled';
    
    // 根据设置应用深色模式
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
        darkModeIcon.src = darkModeIcon.src.replace('moon.svg', 'sun.svg');
    }

    // 切换深色模式
    darkModeBtn.addEventListener('click', function() {
        if (document.body.classList.contains('dark-mode')) {
            document.body.classList.remove('dark-mode');
            localStorage.setItem('darkMode', 'disabled');
            darkModeIcon.src = darkModeIcon.src.replace('sun.svg', 'moon.svg');
        } else {
            document.body.classList.add('dark-mode');
            localStorage.setItem('darkMode', 'enabled');
            darkModeIcon.src = darkModeIcon.src.replace('moon.svg', 'sun.svg');
        }
    });
});