// 城市详情页面JavaScript

// 获取URL参数
function getUrlParameter(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}

// 获取时区缩写
function getTimezoneAbbreviation(city) {
    // 根据城市ID或时区偏移获取时区缩写
    const timezoneMap = {
        // 亚洲
        'beijing': 'CST', // China Standard Time
        'shanghai': 'CST',
        'hongkong': 'HKT', // Hong Kong Time
        'tokyo': 'JST', // Japan Standard Time
        'seoul': 'KST', // Korea Standard Time
        'bangkok': 'ICT', // Indochina Time
        'singapore': 'SGT', // Singapore Time
        'newdelhi': 'IST', // India Standard Time
        'mumbai': 'IST',
        // 欧洲
        'london': 'GMT/BST', // Greenwich Mean Time/British Summer Time
        'paris': 'CET/CEST', // Central European Time/Central European Summer Time
        'berlin': 'CET/CEST',
        'rome': 'CET/CEST',
        'moscow': 'MSK', // Moscow Standard Time
        // 北美洲
        'newyork': 'EST/EDT', // Eastern Standard Time/Eastern Daylight Time
        'washington': 'EST/EDT',
        'chicago': 'CST/CDT', // Central Standard Time/Central Daylight Time
        'losangeles': 'PST/PDT', // Pacific Standard Time/Pacific Daylight Time
        // 大洋洲
        'sydney': 'AEST/AEDT', // Australian Eastern Standard Time/Australian Eastern Daylight Time
        'melbourne': 'AEST/AEDT',
        'perth': 'AWST', // Australian Western Standard Time
        'wellington': 'NZST/NZDT', // New Zealand Standard Time/New Zealand Daylight Time
        'auckland': 'NZST/NZDT'
    };
    
    // 如果城市ID在映射表中，返回对应的缩写
    if (timezoneMap[city.id]) {
        return timezoneMap[city.id];
    }
    
    // 否则根据偏移量生成通用缩写
    const offset = city.offset;
    const sign = offset >= 0 ? '+' : '-';
    return `UTC${sign}${Math.abs(offset)}`;
}

// 获取夏令时信息
function getDSTInfo(city) {
    // 使用夏令时的国家/地区列表
    const dstRegions = [
        'United States', 'Canada', 'European Union', 'United Kingdom', 'Australia', 'New Zealand',
        'Brazil', 'Chile', 'Paraguay', 'Uruguay', 'Israel', 'Lebanon', 'Jordan', 'Syria', 'Palestine',
        'Egypt', 'Morocco', 'Tunisia'
    ];
    
    // 检查城市所在国家是否使用夏令时
    const country = city.countries['en-US'];
    
    // 特殊情况处理
    if (country === 'China' || country === 'Japan' || country === 'South Korea' || 
        country === 'India' || country === 'Singapore' || country === 'Malaysia' || 
        country === 'Indonesia' || country === 'Philippines' || country === 'Vietnam' || 
        country === 'Thailand' || country === 'Russia') {
        return {
            'zh-CN': '不使用',
            'en-US': 'Not observed'
        };
    }
    
    if (dstRegions.includes(country)) {
        return {
            'zh-CN': '使用',
            'en-US': 'Observed'
        };
    }
    
    return {
        'zh-CN': '不使用',
        'en-US': 'Not observed'
    };
}

// 初始化城市详情页面
function initCityDetailPage() {
    // 获取URL中的城市ID参数
    const cityId = getUrlParameter('city');
    
    if (!cityId) {
        // 如果没有城市ID参数，重定向到首页
        window.location.href = 'index.html';
        return;
    }
    
    // 查找对应的城市数据
    const city = window.worldCities.find(c => c.id === cityId);
    
    if (!city) {
        // 如果找不到对应的城市，重定向到首页
        window.location.href = 'index.html';
        return;
    }
    
    // 设置当前城市
    currentCity = city;
    
    // 更新详细时区信息
    updateDetailedTimezoneInfo(city);
    
    // 更新时间转换表
    updateTimeConversionTable(city);
    
    // 立即更新时间显示
    updateTime();
    
    // 更新页面标题
    const mainCityTitle = document.getElementById('main-city-title');
    if (mainCityTitle) {
        const cityName = getCityName(city);
        if (currentLanguage === 'zh-CN') {
            mainCityTitle.textContent = `${cityName}标准时间`;
            document.title = `${cityName}时间 - 在线标准时间`;
        } else if (currentLanguage === 'en-US') {
            mainCityTitle.textContent = `${cityName} Standard Time`;
            document.title = `${cityName} Time - Online Standard Time`;
        } else if (currentLanguage === 'ja-JP') {
            mainCityTitle.textContent = `${cityName}標準時間`;
            document.title = `${cityName}時間 - オンライン標準時間`;
        }
    }
    
    // 更新返回按钮文本
    const backButton = document.getElementById('back-to-home-button');
    if (backButton) {
        backButton.textContent = currentLanguage === 'zh-CN' ? '返回世界时钟' : 'Back to World Clock';
    }
    
    // 更新详细时区信息标题
    const detailedTimezoneTitle = document.getElementById('detailed-timezone-title');
    if (detailedTimezoneTitle) {
        detailedTimezoneTitle.textContent = currentLanguage === 'zh-CN' ? '详细时区信息' : 'Detailed Timezone Information';
    }
    
    // 更新时间转换标题
    const timeConversionTitle = document.getElementById('time-conversion-title');
    if (timeConversionTitle) {
        timeConversionTitle.textContent = currentLanguage === 'zh-CN' ? '时间转换' : 'Time Conversion';
    }
}

// 更新详细时区信息
function updateDetailedTimezoneInfo(city) {
    const timezoneStandardName = document.getElementById('timezone-standard-name');
    const timezoneUtcOffset = document.getElementById('timezone-utc-offset');
    const timezoneDst = document.getElementById('timezone-dst');
    const timezoneAbbreviation = document.getElementById('timezone-abbreviation');
    
    // 更新基本时区信息
    const timezoneDescription = document.getElementById('timezone-description');
    const regionInfo = document.getElementById('region-info');
    const timezoneOffset = document.getElementById('timezone-offset');
    const timezoneGmt = document.getElementById('timezone-gmt');
    const timezoneSource = document.getElementById('timezone-source');
    const timezoneUsage = document.getElementById('timezone-usage');
    
    if (regionInfo) {
        const cityName = getCityName(city);
        const countryName = getCountryName(city);
        regionInfo.textContent = `${getTranslation('region')}${countryName} ${cityName}`;
    }
    
    if (timezoneOffset) {
        const offsetSign = city.offset >= 0 ? '+' : '';
        if (currentLanguage === 'zh-CN') {
            timezoneOffset.textContent = `${getTranslation('timezone')}UTC/GMT ${offsetSign}${city.offset}.00 (${offsetSign}${city.offset}区)`;
        } else {
            timezoneOffset.textContent = `${getTranslation('timezone')}UTC/GMT ${offsetSign}${city.offset}.00`;
        }
    }
    
    if (timezoneGmt) {
        const offsetSign = city.offset >= 0 ? '+' : '';
        if (currentLanguage === 'zh-CN') {
            timezoneGmt.textContent = `${getTranslation('gmtPrefix')}${city.offset > 0 ? getTranslation('gmtEarlier') : getTranslation('gmtLater')}${Math.abs(city.offset)}${getTranslation('hour')}。`;
        } else {
            timezoneGmt.textContent = `${getTranslation('gmtPrefix')} ${city.offset > 0 ? getTranslation('gmtEarlier') : getTranslation('gmtLater')} ${Math.abs(city.offset)} ${getTranslation('hour')}.`;
        }
    }
    
    if (timezoneDescription) {
        timezoneDescription.textContent = city.description[currentLanguage] || city.description['zh-CN'];
    }
    
    if (timezoneSource) {
        timezoneSource.textContent = city.source[currentLanguage] || city.source['zh-CN'];
    }
    
    if (timezoneUsage) {
        timezoneUsage.textContent = city.usage[currentLanguage] || city.usage['zh-CN'];
    }
    
    if (timezoneStandardName) {
        // 设置标准名称
        const cityName = getCityName(city);
        const standardName = currentLanguage === 'zh-CN' ? 
            `${cityName}标准时间` : 
            `${cityName} Standard Time`;
        
        // 添加缩写
        const abbreviation = getTimezoneAbbreviation(city);
        timezoneStandardName.textContent = `${standardName} (${abbreviation})`;
    }
    
    if (timezoneUtcOffset) {
        // 设置UTC偏移
        const offsetSign = city.offset >= 0 ? '+' : '-';
        timezoneUtcOffset.textContent = `UTC${offsetSign}${Math.abs(city.offset)}:00`;
    }
    
    if (timezoneDst) {
        // 设置夏令时信息
        const dstInfo = getDSTInfo(city);
        timezoneDst.textContent = dstInfo[currentLanguage];
    }
    
    if (timezoneAbbreviation) {
        // 设置时区缩写
        timezoneAbbreviation.textContent = getTimezoneAbbreviation(city);
    }
}

// 更新时间转换表
function updateTimeConversionTable(city) {
    const conversionTableBody = document.getElementById('conversion-table-body');
    
    if (!conversionTableBody) return;
    
    // 清空表格内容
    conversionTableBody.innerHTML = '';
    
    // 获取当前UTC时间
    const now = new Date();
    
    // 选择一些主要城市进行时间转换（排除当前城市）
    // 按洲际分组并限制每个洲际的城市数量
    const citiesByContinent = window.worldCities.filter(c => c.id !== city.id)
        .reduce((acc, c) => {
            const continent = c.continent['en-US'];
            if (!acc[continent]) acc[continent] = [];
            if (acc[continent].length < 3) acc[continent].push(c);
            return acc;
        }, {});
        
    // 将分组后的城市合并为一个数组
    const majorCities = Object.values(citiesByContinent).flat();
    
    // 添加一些重要城市，确保它们在列表中
    const importantCityIds = ['beijing', 'london', 'newyork', 'tokyo', 'sydney'];
    importantCityIds.forEach(id => {
        if (id !== city.id && !majorCities.some(c => c.id === id)) {
            const importantCity = window.worldCities.find(c => c.id === id);
            if (importantCity) majorCities.push(importantCity);
        }
    });
    
    // 计算当前城市的本地时间
    const cityLocalTime = new Date(now.getTime() + city.offset * 60 * 60 * 1000);
    
    // 为每个主要城市创建一行
    majorCities.forEach(otherCity => {
        // 计算其他城市的本地时间
        const otherCityLocalTime = new Date(now.getTime() + otherCity.offset * 60 * 60 * 1000);
        
        // 计算时差
        const timeDifference = otherCity.offset - city.offset;
        const timeDifferenceText = timeDifference === 0 ? 
            (currentLanguage === 'zh-CN' ? '相同时区' : 'Same timezone') : 
            (currentLanguage === 'zh-CN' ? 
                `${timeDifference > 0 ? '晚' : '早'} ${Math.abs(timeDifference)} 小时` : 
                `${timeDifference > 0 ? '+' : '-'} ${Math.abs(timeDifference)} hours`);
        
        // 格式化时间显示
        const hours = String(otherCityLocalTime.getUTCHours()).padStart(2, '0');
        const minutes = String(otherCityLocalTime.getUTCMinutes()).padStart(2, '0');
        const seconds = String(otherCityLocalTime.getUTCSeconds()).padStart(2, '0');
        const timeText = `${hours}:${minutes}:${seconds}`;
        
        // 创建表格行
        const row = document.createElement('tr');
        // 设置data-city-id属性，这对于updateTimeConversionTableTimes函数更新时间非常重要
        row.setAttribute('data-city-id', otherCity.id);
        row.innerHTML = `
            <td>${getCityName(otherCity)}, ${getCountryName(otherCity)}</td>
            <td>${timeDifferenceText}</td>
            <td>${timeText}</td>
        `;
        
        // 添加点击事件，跳转到该城市的详情页
        row.style.cursor = 'pointer';
        row.addEventListener('click', function() {
            window.location.href = `city.html?city=${otherCity.id}`;
        });
        
        conversionTableBody.appendChild(row);
    });
}

// 确保在script.js加载后再修改updateTime函数
document.addEventListener('DOMContentLoaded', function() {
    // 等待script.js完全加载
    setTimeout(function() {
        // 检查updateTime函数是否已定义
        if (typeof window.updateTime === 'function') {
            console.log('修改updateTime函数，添加对时间转换表的更新');
            const originalUpdateTime = window.updateTime;
            window.updateTime = function() {
                // 调用原始的updateTime函数
                originalUpdateTime();
                
                // 如果在城市详情页面，更新时间转换表中的时间
                if (window.location.pathname.includes('city.html')) {
                    updateTimeConversionTableTimes();
                }
            };
        } else {
            console.error('无法找到updateTime函数，无法添加时间转换表更新');
        }
    }, 500); // 等待500毫秒确保script.js已加载
});

// 更新时间转换表中的时间
function updateTimeConversionTableTimes() {
    const conversionTableBody = document.getElementById('conversion-table-body');
    
    if (!conversionTableBody) {
        console.error('找不到时间转换表的表格体');
        return;
    }
    
    // 获取当前UTC时间
    const now = new Date();
    
    // 获取所有行
    const rows = conversionTableBody.querySelectorAll('tr');
    
    // 遍历每一行
    rows.forEach(row => {
        // 获取城市ID
        const cityId = row.getAttribute('data-city-id');
        
        if (!cityId) {
            return;
        }
        
        // 查找对应的城市数据
        const city = window.worldCities.find(c => c.id === cityId);
        
        if (!city) {
            return;
        }
        
        // 计算城市当地时间
        const cityDate = new Date(now.getTime() + city.offset * 60 * 60 * 1000);
        
        // 格式化时间显示
        const hours = String(cityDate.getUTCHours()).padStart(2, '0');
        const minutes = String(cityDate.getUTCMinutes()).padStart(2, '0');
        const seconds = String(cityDate.getUTCSeconds()).padStart(2, '0');
        const timeString = `${hours}:${minutes}:${seconds}`;
        
        // 更新时间单元格
        const timeCell = row.querySelector('.city-time-cell');
        if (timeCell) {
            timeCell.textContent = timeString;
        } else {
            // 尝试使用第三列作为时间单元格
            const thirdCell = row.querySelector('td:nth-child(3)');
            if (thirdCell) {
                thirdCell.textContent = timeString;
            }
        }
    });
}

// 修改城市卡片点击事件，跳转到城市详情页面
function initWorldCityTimes() {
    // 检查continentContainers是否已定义
    if (!continentContainers || typeof continentContainers !== 'object') {
        console.error('initWorldCityTimes: continentContainers未定义或不是对象');
        return;
    }
    
    // 清空所有洲际容器
    Object.values(continentContainers).forEach(container => {
        if (container) container.innerHTML = '';
    });
    
    // 按洲际分组显示城市（排除当前选中城市）
    window.worldCities.filter(city => city.id !== currentCity.id).forEach(city => {
        const cityTimeElement = document.createElement('div');
        cityTimeElement.className = 'city-time';
        cityTimeElement.setAttribute('data-city-id', city.id);
        cityTimeElement.innerHTML = `
            <div class="city-name">${getCityName(city)}, ${getCountryName(city)}</div>
            <div class="city-current-time" id="city-${city.id}"></div>
            <div class="city-current-date" id="city-date-${city.id}"></div>
        `;
        
        // 修改点击事件，跳转到城市详情页面
        cityTimeElement.addEventListener('click', function() {
            const cityId = this.getAttribute('data-city-id');
            // 跳转到城市详情页面
            window.location.href = `city.html?city=${cityId}`;
        });
        
        // 根据城市的洲际信息，添加到对应的容器中
        const cityContinent = city.continent[currentLanguage] || city.continent['zh-CN'];
        
        // 检查continentMapping是否已定义
        let englishContinent = cityContinent;
        if (typeof continentMapping === 'object' && continentMapping !== null) {
            englishContinent = continentMapping[cityContinent] || cityContinent;
        } else {
            console.warn('continentMapping未定义，使用原始洲际名称');
        }
        
        // 检查continentContainers和对应的容器是否存在
        if (continentContainers && typeof continentContainers === 'object') {
            const targetContainer = continentContainers[englishContinent];
            
            if (targetContainer) {
                targetContainer.appendChild(cityTimeElement);
            }
        } else {
            console.warn(`无法添加城市 ${city.id} 到容器中，continentContainers未定义或不是对象`);
        }
    });
}

// 在页面加载完成后初始化城市详情页面
document.addEventListener('DOMContentLoaded', function() {
    // 检查是否在城市详情页面
    if (window.location.pathname.includes('city.html')) {
        // 确保worldCities已定义
        if (typeof window.worldCities !== 'undefined') {
            initCityDetailPage();
        } else {
            console.warn('worldCities未定义，无法初始化城市详情页面');
            // 尝试等待一段时间后再次检查
            setTimeout(function() {
                if (typeof window.worldCities !== 'undefined') {
                    initCityDetailPage();
                } else {
                    console.error('worldCities仍未定义，无法初始化城市详情页面');
                }
            }, 500);
        }
    }
});