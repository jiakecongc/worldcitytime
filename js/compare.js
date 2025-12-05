// 时区比较功能的JavaScript实现

// 获取DOM元素
const addCitySelect = document.getElementById('add-city-select');
const addCityBtn = document.getElementById('add-city-btn');
const resetBtn = document.getElementById('reset-btn');
const formatSelect = document.getElementById('format-select');
const comparisonTableBody = document.getElementById('comparison-table-body');
const noCitiesMessage = document.getElementById('no-cities-message');
// 使用script.js中已定义的languageSelect变量，不再重复声明

// 使用script.js中的translations变量，不再重复定义
// 如果script.js中的translations不可用，则使用这个备用版本
let compareTranslationsBackup = {
    'zh-CN': {
        weekdays: ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'],
        about: '关于',
        time: '时间',
        standardTime: '标准时间',
        onlineStandardTime: '在线标准时间',
        timezoneInfo: '时区信息',
        region: '地区：',
        timezone: '时区：',
        gmtPrefix: '比格林威治时间(Greenwich Mean Time简称GMT)',
        gmtEarlier: '早',
        gmtLater: '晚',
        hour: '小时',
        worldCities: '世界主要城市时间',
        instructions: '点击任意城市卡片或使用上方选择器切换主显示城市',
        year: '年',
        month: '月',
        day: '日',
        source: '时区来源',
        usage: '时区使用',
        description: '描述',
        footerLinksTitle: '友情链接',
        footerLinksPlaceholder: '暂无友情链接',
        footerAboutTitle: '关于我们',
        footerAboutText: '提供准确的世界各地时间信息，帮助您了解全球时区。',
        footerCopyright: '© 2024 世界时间. 保留所有权利.',
        continentAsia: '亚洲',
        continentEurope: '欧洲',
        continentNorthAmerica: '北美洲',
        continentSouthAmerica: '南美洲',
        continentAfrica: '非洲',
        continentOceania: '大洋洲'
    },
    'en-US': {
        weekdays: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        about: 'About',
        time: 'Time',
        standardTime: 'Standard Time',
        onlineStandardTime: 'Online Standard Time',
        timezoneInfo: 'Timezone Information',
        region: 'Region: ',
        timezone: 'Timezone: ',
        gmtPrefix: 'Compared to Greenwich Mean Time (GMT), it is',
        gmtEarlier: 'ahead by',
        gmtLater: 'behind by',
        hour: 'hours',
        worldCities: 'World Major Cities Time',
        instructions: 'Click any city card or use the selector above to switch the main display city',
        year: '-',
        month: '-',
        day: '',
        source: 'Timezone Source',
        usage: 'Timezone Usage',
        description: 'Description',
        footerLinksTitle: 'Friendly Links',
        footerLinksPlaceholder: 'No friendly links yet',
        footerAboutTitle: 'About Us',
        footerAboutText: 'Providing accurate time information from around the world to help you understand global time zones.',
        footerCopyright: '© 2024 World Time. All rights reserved.',
        continentAsia: 'Asia',
        continentEurope: 'Europe',
        continentNorthAmerica: 'North America',
        continentSouthAmerica: 'South America',
        continentAfrica: 'Africa',
        continentOceania: 'Oceania'
    }
};

// 使用script.js中定义的完整城市列表
// 注意：这里不再重新定义worldCities数组，而是在页面加载时从script.js获取
// 我们将使用window.worldCities而不是重新声明

// 获取城市的本地化名称
function getCityName(city) {
    return city.names[getCurrentLanguage()] || city.names['zh-CN'];
}

// 获取国家的本地化名称
function getCountryName(city) {
    return city.countries[getCurrentLanguage()] || city.countries['zh-CN'];
}

// 获取按国家分组排序的城市列表
function getSortedCitiesByCountry() {
    // 确保我们使用script.js中的完整城市列表
    if (!window.worldCities || window.worldCities.length === 0) {
        console.warn('无法获取城市列表');
        return [];
    }
    
    // 按国家和城市名称排序
    const sortedCities = [...window.worldCities].sort((a, b) => {
        // 首先按国家名称排序
        const countryA = getCountryName(a);
        const countryB = getCountryName(b);
        const countryComparison = countryA.localeCompare(countryB);
        
        if (countryComparison !== 0) {
            return countryComparison;
        }
        
        // 如果是同一个国家，按城市名称排序
        return getCityName(a).localeCompare(getCityName(b));
    });
    
    return sortedCities;
}

// 当前选择的时间格式（24小时制或12小时制）
let currentTimeFormat = '24h';

// 用于存储要比较的城市ID列表
let comparisonCities = [];

// 获取当前语言
function getCurrentLanguage() {
    // 使用script.js中的languageSelect变量
    if (window.languageSelect) {
        return window.languageSelect.value;
    }
    // 如果没有语言选择器，则根据URL判断
    return window.location.pathname.startsWith('/zh/') ? 'zh-CN' : 'en-US';
}

// 多语言配置 - 比较页面特定文本
const compareTranslations = {
    'zh-CN': {
        addCity: '添加城市',
        reset: '重置',
        timeFormat: '时间格式:',
        format24h: '24小时制',
        format12h: '12小时制',
        city: '城市',
        currentTime: '当前时间',
        date: '日期',
        gmtOffset: 'GMT偏移',
        actions: '操作',
        remove: '移除',
        noCities: '未添加城市进行比较。请使用上方选择器添加城市。',
        selectCity: '选择要添加的城市',
        am: '上午',
        pm: '下午',
        ahead: '早',
        behind: '晚',
        hour: '小时'
    },
    'en-US': {
        addCity: 'Add City',
        reset: 'Reset',
        timeFormat: 'Time Format:',
        format24h: '24-hour',
        format12h: '12-hour',
        city: 'City',
        currentTime: 'Current Time',
        date: 'Date',
        gmtOffset: 'GMT Offset',
        actions: 'Actions',
        remove: 'Remove',
        noCities: 'No cities added for comparison. Please add cities using the selector above.',
        selectCity: 'Select a city to add',
        am: 'AM',
        pm: 'PM',
        ahead: 'ahead by',
        behind: 'behind by',
        hour: 'hours'
    }
};

// 获取当前语言的翻译
function getCompareTranslation(key) {
    const language = getCurrentLanguage();
    // 使用script.js中的translations变量
    if (window.translations && window.translations[language] && window.translations[language][key]) {
        return window.translations[language][key];
    }
    // 如果script.js中的translations不可用，则使用compareTranslations
    // 如果compareTranslations中没有，则尝试使用备用翻译
    return compareTranslations[language][key] || compareTranslationsBackup[language][key];
}

// 初始化城市选择器
function initCitySelector() {
    // 清空现有选项
    addCitySelect.innerHTML = '';
    
    // 添加默认选项
    const defaultOption = document.createElement('option');
    defaultOption.value = '';
    defaultOption.disabled = true;
    defaultOption.selected = true;
    defaultOption.textContent = getCompareTranslation('selectCity');
    addCitySelect.appendChild(defaultOption);
    
    // 确保我们使用script.js中的完整城市列表
    // 不需要重新赋值，直接使用window.worldCities
    
    // 获取按国家分组排序的城市列表
    const sortedCities = getSortedCitiesByCountry();
    
    // 添加所有城市到选择器
    sortedCities.forEach(city => {
        const option = document.createElement('option');
        option.value = city.id;
        option.textContent = `${getCityName(city)}, ${getCountryName(city)}`;
        addCitySelect.appendChild(option);
    });
}

// 格式化时间（根据当前选择的格式）
function formatTime(date) {
    let hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();
    
    if (currentTimeFormat === '12h') {
        const period = hours >= 12 ? getCompareTranslation('pm') : getCompareTranslation('am');
        hours = hours % 12;
        hours = hours ? hours : 12; // 0应显示为12
        return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')} ${period}`;
    } else {
        return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
}

// 格式化日期
function formatDate(date) {
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const language = getCurrentLanguage();
    
    if (language === 'zh-CN') {
        return `${year}年${month}月${day}日`;
    } else {
        return `${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
    }
}

// 格式化GMT偏移
function formatGMTOffset(offset) {
    const language = getCurrentLanguage();
    const absOffset = Math.abs(offset);
    
    if (language === 'zh-CN') {
        const direction = offset >= 0 ? getCompareTranslation('ahead') : getCompareTranslation('behind');
        return `GMT ${direction} ${absOffset} ${getCompareTranslation('hour')}`;
    } else {
        const direction = offset >= 0 ? getCompareTranslation('ahead') : getCompareTranslation('behind');
        return `GMT ${direction} ${absOffset} ${getCompareTranslation('hour')}`;
    }
}

// 添加城市到比较表
function addCityToComparison(cityId) {
    // 检查城市是否已在比较列表中
    if (comparisonCities.includes(cityId)) {
        return;
    }
    
    // 添加城市ID到比较列表
    comparisonCities.push(cityId);
    
    // 保存到本地存储
    saveComparisonCities();
    
    // 更新比较表
    updateComparisonTable();
    
    // 重置选择器
    addCitySelect.value = '';
}

// 从比较表中移除城市
function removeCityFromComparison(cityId) {
    // 从比较列表中移除城市
    comparisonCities = comparisonCities.filter(id => id !== cityId);
    
    // 保存到本地存储
    saveComparisonCities();
    
    // 更新比较表
    updateComparisonTable();
}

// 重置比较表
function resetComparison() {
    // 清空比较列表
    comparisonCities = [];
    
    // 保存到本地存储
    saveComparisonCities();
    
    // 更新比较表
    updateComparisonTable();
}

// 保存比较城市列表到本地存储
function saveComparisonCities() {
    localStorage.setItem('comparisonCities', JSON.stringify(comparisonCities));
}

// 从本地存储加载比较城市列表
function loadComparisonCities() {
    const saved = localStorage.getItem('comparisonCities');
    if (saved) {
        comparisonCities = JSON.parse(saved);
    }
}

// 更新比较表
function updateComparisonTable() {
    // 清空表格
    comparisonTableBody.innerHTML = '';
    
    // 检查是否有城市进行比较
    if (comparisonCities.length === 0) {
        // 显示无城市消息
        noCitiesMessage.classList.remove('hidden');
        return;
    }
    
    // 隐藏无城市消息
    noCitiesMessage.classList.add('hidden');
    
    // 获取当前UTC时间
    const now = new Date();
    const utcNow = new Date(now.getTime() + now.getTimezoneOffset() * 60000);
    
    // 为每个城市创建表格行
    comparisonCities.forEach(cityId => {
        // 查找城市数据
        const city = window.worldCities.find(c => c.id === cityId);
        if (!city) return;
        
        // 计算城市的当前时间
        const cityTime = new Date(utcNow.getTime() + city.offset * 3600000);
        
        // 创建表格行
        const row = document.createElement('tr');
        
        // 城市名称单元格
        const cityCell = document.createElement('td');
        cityCell.textContent = `${getCityName(city)}, ${getCountryName(city)}`;
        row.appendChild(cityCell);
        
        // 当前时间单元格
        const timeCell = document.createElement('td');
        timeCell.classList.add('time-cell');
        timeCell.dataset.cityId = cityId;
        timeCell.textContent = formatTime(cityTime);
        row.appendChild(timeCell);
        
        // 日期单元格
        const dateCell = document.createElement('td');
        dateCell.classList.add('date-cell');
        dateCell.dataset.cityId = cityId;
        dateCell.textContent = formatDate(cityTime);
        row.appendChild(dateCell);
        
        // GMT偏移单元格
        const offsetCell = document.createElement('td');
        offsetCell.textContent = formatGMTOffset(city.offset);
        row.appendChild(offsetCell);
        
        // 操作单元格
        const actionsCell = document.createElement('td');
        const removeBtn = document.createElement('button');
        removeBtn.classList.add('remove-btn');
        removeBtn.textContent = getCompareTranslation('remove');
        removeBtn.addEventListener('click', () => removeCityFromComparison(cityId));
        actionsCell.appendChild(removeBtn);
        row.appendChild(actionsCell);
        
        // 添加行到表格
        comparisonTableBody.appendChild(row);
    });
}

// 更新所有城市的时间
function updateAllCityTimes() {
    // 获取当前UTC时间
    const now = new Date();
    const utcNow = new Date(now.getTime() + now.getTimezoneOffset() * 60000);
    
    // 更新每个城市的时间单元格
    const timeCells = document.querySelectorAll('.time-cell');
    timeCells.forEach(cell => {
        const cityId = cell.dataset.cityId;
        const city = window.worldCities.find(c => c.id === cityId);
        if (!city) return;
        
        // 计算城市的当前时间
        const cityTime = new Date(utcNow.getTime() + city.offset * 3600000);
        cell.textContent = formatTime(cityTime);
    });
    
    // 更新每个城市的日期单元格
    const dateCells = document.querySelectorAll('.date-cell');
    dateCells.forEach(cell => {
        const cityId = cell.dataset.cityId;
        const city = window.worldCities.find(c => c.id === cityId);
        if (!city) return;
        
        // 计算城市的当前时间
        const cityTime = new Date(utcNow.getTime() + city.offset * 3600000);
        cell.textContent = formatDate(cityTime);
    });
}

// 更新页面上的所有文本
function updateComparePageText() {
    // 更新按钮文本
    addCityBtn.textContent = getCompareTranslation('addCity');
    resetBtn.textContent = getCompareTranslation('reset');
    
    // 更新选择器标签
    const formatLabel = document.querySelector('label[for="format-select"]');
    if (formatLabel) {
        formatLabel.textContent = getCompareTranslation('timeFormat');
    }
    
    // 更新格式选项
    const format24hOption = formatSelect.querySelector('option[value="24h"]');
    const format12hOption = formatSelect.querySelector('option[value="12h"]');
    if (format24hOption) {
        format24hOption.textContent = getCompareTranslation('format24h');
    }
    if (format12hOption) {
        format12hOption.textContent = getCompareTranslation('format12h');
    }
    
    // 更新表格标题
    const tableHeaders = document.querySelectorAll('.comparison-table th');
    if (tableHeaders.length >= 5) {
        tableHeaders[0].textContent = getCompareTranslation('city');
        tableHeaders[1].textContent = getCompareTranslation('currentTime');
        tableHeaders[2].textContent = getCompareTranslation('date');
        tableHeaders[3].textContent = getCompareTranslation('gmtOffset');
        tableHeaders[4].textContent = getCompareTranslation('actions');
    }
    
    // 更新无城市消息
    noCitiesMessage.querySelector('p').textContent = getCompareTranslation('noCities');
    
    // 更新城市选择器默认选项
    const defaultOption = addCitySelect.querySelector('option[value=""]');
    if (defaultOption) {
        defaultOption.textContent = getCompareTranslation('selectCity');
    }
    
    // 更新移除按钮文本
    const removeButtons = document.querySelectorAll('.remove-btn');
    removeButtons.forEach(btn => {
        btn.textContent = getCompareTranslation('remove');
    });
    
    // 重新初始化城市选择器
    initCitySelector();
    
    // 更新比较表
    updateComparisonTable();
}

// 初始化比较页面
function initComparePage() {
    // 初始化城市选择器
    initCitySelector();
    
    // 从本地存储加载比较城市列表
    loadComparisonCities();
    
    // 从本地存储加载时间格式设置
    const savedFormat = localStorage.getItem('timeFormat');
    if (savedFormat) {
        currentTimeFormat = savedFormat;
        formatSelect.value = currentTimeFormat;
    }
    
    // 更新比较表
    updateComparisonTable();
    
    // 设置定时器，每秒更新一次时间
    setInterval(updateAllCityTimes, 1000);
    
    // 添加事件监听器
    addCityBtn.addEventListener('click', () => {
        const selectedCityId = addCitySelect.value;
        if (selectedCityId) {
            addCityToComparison(selectedCityId);
        }
    });
    
    resetBtn.addEventListener('click', resetComparison);
    
    formatSelect.addEventListener('change', () => {
        currentTimeFormat = formatSelect.value;
        localStorage.setItem('timeFormat', currentTimeFormat);
        updateComparisonTable();
    });
    
    // 添加语言切换事件监听器
    if (languageSelect) {
        languageSelect.addEventListener('change', function() {
            const selectedLanguage = this.value;
            
            // 获取当前URL中的参数
            const urlParams = new URLSearchParams(window.location.search);
            const city1Param = urlParams.get('city1');
            const city2Param = urlParams.get('city2');
            
            // 构建参数字符串
            let paramString = '';
            if (city1Param && city2Param) {
                paramString = `?city1=${city1Param}&city2=${city2Param}`;
            }
            
            // 获取网站根URL
            const baseUrl = window.location.origin;
            
            // 跳转到相应语言的页面，并保留城市参数
            if (selectedLanguage === 'zh-CN') {
                window.location.href = baseUrl + '/zh/compare.html' + paramString;
            } else {
                window.location.href = baseUrl + '/compare.html' + paramString;
            }
        });
    }
    
    // 更新页面文本
    updateComparePageText();
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    // 防止script.js中的null引用错误
    // 在compare页面中，我们需要确保script.js中的某些变量存在
    if (!window.htmlDocument) {
        window.htmlDocument = document.documentElement;
    }
    
    // 初始化languageSelect变量，防止script.js中的null引用错误
    if (!window.languageSelect) {
        window.languageSelect = document.getElementById('language-select');
    }
    
    // 使用setTimeout确保script.js中的代码已执行
    setTimeout(() => {
        // 确保我们使用script.js中的完整城市列表
        if (window.worldCities && window.worldCities.length > 0) {
            console.log('从script.js获取到城市列表，共' + window.worldCities.length + '个城市');
        } else {
            console.warn('无法从script.js获取城市列表，将使用默认列表');
            // 如果没有找到，尝试直接从script.js中获取worldCities变量
            try {
                // 检查是否可以直接访问script.js中的worldCities变量
                if (typeof worldCities !== 'undefined' && worldCities.length > 0) {
                    window.worldCities = worldCities;
                    console.log('直接从script.js获取到城市列表，共' + worldCities.length + '个城市');
                } else {
                    // 如果仍然无法获取，设置一个默认的空数组
                    window.worldCities = [];
                }
            } catch (e) {
                console.error('获取worldCities时出错:', e);
                window.worldCities = [];
            }
        }
        
        // 初始化比较页面
        initComparePage();
    }, 500); // 增加延迟时间，确保script.js中的代码已完全执行
});