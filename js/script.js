// 世界时间JavaScript实现

// 声明DOM元素变量
let timeDisplay;
let dateInfo;
let citySelect;
let languageSelect;
// 洲际容器映射
let continentContainers = {};

// 在DOMContentLoaded事件中初始化DOM元素
function initDOMElements() {
    // 检查当前页面是否为比较页面或城市详情页面
    const isComparePage = window.location.pathname.includes('compare.html');
    const isCityPage = window.location.pathname.includes('city.html');
    
    // 初始化语言选择器（所有页面都有）
    languageSelect = document.getElementById('language-select');
    window.languageSelect = languageSelect || document.getElementById('language-select');
    
    // 如果是比较页面或城市详情页面，跳过主页面特有元素的初始化
    if (isComparePage || isCityPage) {
        return;
    }
    
    // 初始化主要DOM元素（仅主页面）
    timeDisplay = document.getElementById('time-display');
    dateInfo = document.getElementById('date-info');
    // 城市选择器可能不存在
    citySelect = document.getElementById('city-select');
    
    // 初始化其他DOM元素（仅主页面）
    mainCityTitle = document.getElementById('main-city-title');
    timezoneInfo = document.getElementById('timezone-info');
    regionInfo = document.getElementById('region-info');
    timezoneOffset = document.getElementById('timezone-offset');
    timezoneDescription = document.getElementById('timezone-description');
    timezoneGmt = document.getElementById('timezone-gmt');
    timezoneSource = document.getElementById('timezone-source');
    timezoneUsage = document.getElementById('timezone-usage');
    htmlDocumentElement = document.getElementById('html-document');
    worldCitiesTitle = document.getElementById('world-cities-title');
    instructionsText = document.getElementById('instructions-text');
    
    // 设置全局变量，以便其他函数可以访问
    window.htmlDocument = htmlDocumentElement || document.getElementById('html-document');
    
    // 初始化洲际容器映射
    continentContainers = {
        'Asia': document.getElementById('city-times-asia'),
        'Europe': document.getElementById('city-times-europe'),
        'North America': document.getElementById('city-times-north-america'),
        'South America': document.getElementById('city-times-south-america'),
        'Africa': document.getElementById('city-times-africa'),
        'Oceania': document.getElementById('city-times-oceania')
    };
    
    // 检查关键DOM元素是否存在
    let missingElements = [];
    if (!timeDisplay) missingElements.push('time-display');
    if (!continentContainers['Asia']) missingElements.push('city-times-asia');
    
    if (missingElements.length > 0) {
        console.error('无法找到以下DOM元素:', missingElements.join(', '));
    }
    
    console.log('DOM元素初始化完成', {
        citySelect: citySelect,
        continentContainers: continentContainers
    });
}

// 洲际中英文映射
const continentMapping = {
    '亚洲': 'Asia',
    '欧洲': 'Europe', 
    '北美洲': 'North America',
    '南美洲': 'South America',
    '非洲': 'Africa',
    '大洋洲': 'Oceania'
};

// 声明其他DOM元素变量
let mainCityTitle;
let timezoneInfo;
let regionInfo;
let timezoneOffset;
let timezoneDescription;
let timezoneGmt;
let timezoneSource;
let timezoneUsage;
let htmlDocumentElement;
let worldCitiesTitle;
let instructionsText;

// 更新页面上所有文本的函数
function updateAllText() {
    // 更新页面标题
    updatePageTitle();
    
    // 更新时区信息
    updateTimezoneInfo();
    
    // 更新世界城市标题和说明文字
    if (worldCitiesTitle) {
        worldCitiesTitle.textContent = getTranslation('worldCities');
    }
    if (instructionsText) {
        instructionsText.textContent = getTranslation('instructions');
    }
    
    // 更新洲际标题
    const continentTitles = {
        'continent-title-asia': 'continentAsia',
        'continent-title-europe': 'continentEurope',
        'continent-title-north-america': 'continentNorthAmerica',
        'continent-title-south-america': 'continentSouthAmerica',
        'continent-title-africa': 'continentAfrica',
        'continent-title-oceania': 'continentOceania'
    };
    
    Object.keys(continentTitles).forEach(elementId => {
        const element = document.getElementById(elementId);
        if (element) {
            element.textContent = getTranslation(continentTitles[elementId]);
        }
    });
    
    // 更新页脚文本
    const footerLinksTitle = document.getElementById('footer-links-title');
    const footerLinksPlaceholder = document.getElementById('footer-links-placeholder');
    const footerAboutTitle = document.getElementById('footer-about-title');
    const footerAboutText = document.getElementById('footer-about-text');
    const footerCopyright = document.getElementById('footer-copyright');
    
    if (footerLinksTitle) {
        footerLinksTitle.textContent = getTranslation('footerLinksTitle');
    }
    if (footerLinksPlaceholder) {
        footerLinksPlaceholder.textContent = getTranslation('footerLinksPlaceholder');
    }
    if (footerAboutTitle) {
        footerAboutTitle.textContent = getTranslation('footerAboutTitle');
    }
    if (footerAboutText) {
        footerAboutText.textContent = getTranslation('footerAboutText');
    }
    if (footerCopyright) {
        footerCopyright.textContent = getTranslation('footerCopyright');
    }
    
    // 重新初始化世界城市时间显示
    initWorldCityTimes();
    
    // 立即更新时间显示
    updateTime();
}

// 多语言配置
const translations = {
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

// 当前语言（默认为中文）
let currentLanguage = 'zh-CN';

// 获取当前语言的翻译
function getTranslation(key) {
    return translations[currentLanguage][key];
}

// 星期数组（会根据当前语言动态变化）
function getWeekdays() {
    return translations[currentLanguage].weekdays;
}

// 获取城市的本地化名称
function getCityName(city) {
    return city.names[currentLanguage] || city.names['zh-CN'];
}

// 获取国家的本地化名称
function getCountryName(city) {
    return city.countries[currentLanguage] || city.countries['zh-CN'];
}

// 农历计算已移至lunar.js

// 世界主要城市及其时区偏移（相对于UTC，单位：小时）
const worldCities = [
    // 亚洲 Asia
    { 
        id: 'beijing',
        names: { 'zh-CN': '北京', 'en-US': 'Beijing' },
        countries: { 'zh-CN': '中国', 'en-US': 'China' },
        continent: { 'zh-CN': '亚洲', 'en-US': 'Asia' },
        offset: 8, 
        description: { 'zh-CN': '北京时间又称中国标准时间 (China Standard Time, CST)。', 'en-US': 'Beijing Time is also known as China Standard Time (CST).' }, 
        source: { 'zh-CN': '北京时间是由位于陕西西安的中国国家授时中心计算得出。', 'en-US': 'Beijing Time is calculated by the National Time Service Center in Xi\'an, Shaanxi, China.' }, 
        usage: { 'zh-CN': '中国全境统一使用北京时间作为标准时间。', 'en-US': 'Beijing Time is used uniformly throughout China as the standard time.' } 
    },
    { 
        id: 'shanghai',
        names: { 'zh-CN': '上海', 'en-US': 'Shanghai' },
        countries: { 'zh-CN': '中国', 'en-US': 'China' },
        continent: { 'zh-CN': '亚洲', 'en-US': 'Asia' },
        offset: 8, 
        description: { 'zh-CN': '上海使用北京时间，即中国标准时间 (China Standard Time, CST)。', 'en-US': 'Shanghai uses Beijing Time, also known as China Standard Time (CST).' }, 
        source: { 'zh-CN': '与北京时间相同，由中国国家授时中心维护。', 'en-US': 'Same as Beijing Time, maintained by the National Time Service Center.' }, 
        usage: { 'zh-CN': '上海作为中国经济中心，使用与全国统一的北京时间。', 'en-US': 'Shanghai, as China\'s economic center, uses the unified Beijing Time.' } 
    },
    { 
        id: 'hongkong',
        names: { 'zh-CN': '香港', 'en-US': 'Hong Kong' },
        countries: { 'zh-CN': '中国', 'en-US': 'China' },
        continent: { 'zh-CN': '亚洲', 'en-US': 'Asia' },
        offset: 8, 
        description: { 'zh-CN': '香港使用香港时间，与北京时间相同。', 'en-US': 'Hong Kong uses Hong Kong Time, which is the same as Beijing Time.' }, 
        source: { 'zh-CN': '香港天文台负责香港的授时服务。', 'en-US': 'The Hong Kong Observatory is responsible for time services in Hong Kong.' }, 
        usage: { 'zh-CN': '香港特别行政区全境使用香港时间。', 'en-US': 'Hong Kong Time is used throughout the Hong Kong Special Administrative Region.' } 
    },
    { 
        id: 'tokyo',
        names: { 'zh-CN': '东京', 'en-US': 'Tokyo' },
        countries: { 'zh-CN': '日本', 'en-US': 'Japan' },
        continent: { 'zh-CN': '亚洲', 'en-US': 'Asia' },
        offset: 9, 
        description: { 'zh-CN': '东京时间又称日本标准时间 (Japan Standard Time, JST)。', 'en-US': 'Tokyo Time is also known as Japan Standard Time (JST).' }, 
        source: { 'zh-CN': '日本标准时间由日本国家时间标准机构维护。', 'en-US': 'Japan Standard Time is maintained by the National Institute of Information and Communications Technology (NICT).' }, 
        usage: { 'zh-CN': '日本全境统一使用东京时间作为标准时间。', 'en-US': 'Tokyo Time is used uniformly throughout Japan as the standard time.' } 
    },
    { 
        id: 'seoul',
        names: { 'zh-CN': '首尔', 'en-US': 'Seoul' },
        countries: { 'zh-CN': '韩国', 'en-US': 'South Korea' },
        continent: { 'zh-CN': '亚洲', 'en-US': 'Asia' },
        offset: 9, 
        description: { 'zh-CN': '首尔时间又称韩国标准时间 (Korea Standard Time, KST)。', 'en-US': 'Seoul Time is also known as Korea Standard Time (KST).' }, 
        source: { 'zh-CN': '韩国标准时间由韩国标准科学研究院维护。', 'en-US': 'Korea Standard Time is maintained by the Korea Research Institute of Standards and Science.' }, 
        usage: { 'zh-CN': '韩国全境使用首尔时间作为标准时间。', 'en-US': 'Seoul Time is used throughout South Korea as the standard time.' } 
    },

    { 
        id: 'bangkok',
        names: { 'zh-CN': '曼谷', 'en-US': 'Bangkok' },
        countries: { 'zh-CN': '泰国', 'en-US': 'Thailand' },
        continent: { 'zh-CN': '亚洲', 'en-US': 'Asia' },
        offset: 7, 
        description: { 'zh-CN': '曼谷时间又称印度支那时间 (Indochina Time, ICT)。', 'en-US': 'Bangkok Time is also known as Indochina Time (ICT).' }, 
        source: { 'zh-CN': '泰国标准时间由泰国国家计量研究所维护。', 'en-US': 'Thailand Standard Time is maintained by the National Institute of Metrology Thailand.' }, 
        usage: { 'zh-CN': '泰国、老挝、柬埔寨、越南使用此时间。', 'en-US': 'This time is used in Thailand, Laos, Cambodia, and Vietnam.' } 
    },
    { 
        id: 'newdelhi',
        names: { 'zh-CN': '新德里', 'en-US': 'New Delhi' },
        countries: { 'zh-CN': '印度', 'en-US': 'India' },
        continent: { 'zh-CN': '亚洲', 'en-US': 'Asia' },
        offset: 5.5, 
        description: { 'zh-CN': '新德里时间又称印度标准时间 (Indian Standard Time, IST)。', 'en-US': 'New Delhi Time is also known as Indian Standard Time (IST).' }, 
        source: { 'zh-CN': '印度标准时间由印度国家物理实验室维护。', 'en-US': 'Indian Standard Time is maintained by the National Physical Laboratory of India.' }, 
        usage: { 'zh-CN': '印度全境使用新德里时间。', 'en-US': 'New Delhi Time is used throughout India.' } 
    },
    { 
        id: 'mumbai',
        names: { 'zh-CN': '孟买', 'en-US': 'Mumbai' },
        countries: { 'zh-CN': '印度', 'en-US': 'India' },
        continent: { 'zh-CN': '亚洲', 'en-US': 'Asia' },
        offset: 5.5, 
        description: { 'zh-CN': '孟买使用印度标准时间 (Indian Standard Time, IST)。', 'en-US': 'Mumbai uses Indian Standard Time (IST).' }, 
        source: { 'zh-CN': '与新德里时间相同，由印度国家物理实验室维护。', 'en-US': 'Same as New Delhi Time, maintained by the National Physical Laboratory of India.' }, 
        usage: { 'zh-CN': '孟买作为印度金融中心，使用与全国统一的印度标准时间。', 'en-US': 'Mumbai, as India\'s financial center, uses the unified Indian Standard Time.' } 
    },
    { 
        id: 'singapore',
        names: { 'zh-CN': '新加坡', 'en-US': 'Singapore' },
        countries: { 'zh-CN': '新加坡', 'en-US': 'Singapore' },
        continent: { 'zh-CN': '亚洲', 'en-US': 'Asia' },
        offset: 8, 
        description: { 'zh-CN': '新加坡时间又称新加坡标准时间 (Singapore Standard Time, SST)。', 'en-US': 'Singapore Time is also known as Singapore Standard Time (SST).' }, 
        source: { 'zh-CN': '新加坡标准时间由新加坡标准、生产力与创新局维护。', 'en-US': 'Singapore Standard Time is maintained by SPRING Singapore.' }, 
        usage: { 'zh-CN': '新加坡全境使用新加坡时间。', 'en-US': 'Singapore Time is used throughout Singapore.' } 
    },
    { 
        id: 'kualalumpur',
        names: { 'zh-CN': '吉隆坡', 'en-US': 'Kuala Lumpur' },
        countries: { 'zh-CN': '马来西亚', 'en-US': 'Malaysia' },
        continent: { 'zh-CN': '亚洲', 'en-US': 'Asia' },
        offset: 8, 
        description: { 'zh-CN': '吉隆坡时间又称马来西亚标准时间 (Malaysia Standard Time, MST)。', 'en-US': 'Kuala Lumpur Time is also known as Malaysia Standard Time (MST).' }, 
        source: { 'zh-CN': '马来西亚标准时间由马来西亚标准与工业研究院维护。', 'en-US': 'Malaysia Standard Time is maintained by SIRIM Berhad.' }, 
        usage: { 'zh-CN': '马来西亚全境使用吉隆坡时间。', 'en-US': 'Kuala Lumpur Time is used throughout Malaysia.' } 
    },
    { 
        id: 'jakarta',
        names: { 'zh-CN': '雅加达', 'en-US': 'Jakarta' },
        countries: { 'zh-CN': '印度尼西亚', 'en-US': 'Indonesia' },
        continent: { 'zh-CN': '亚洲', 'en-US': 'Asia' },
        offset: 7, 
        description: { 'zh-CN': '雅加达时间又称西印度尼西亚时间 (Western Indonesia Time, WIB)。', 'en-US': 'Jakarta Time is also known as Western Indonesia Time (WIB).' }, 
        source: { 'zh-CN': '印度尼西亚标准时间由印度尼西亚国家标准局维护。', 'en-US': 'Indonesia Standard Time is maintained by the National Standardization Agency of Indonesia.' }, 
        usage: { 'zh-CN': '印度尼西亚西部地区使用雅加达时间。', 'en-US': 'Western Indonesia uses Jakarta Time.' } 
    },
    { 
        id: 'manila',
        names: { 'zh-CN': '马尼拉', 'en-US': 'Manila' },
        countries: { 'zh-CN': '菲律宾', 'en-US': 'Philippines' },
        continent: { 'zh-CN': '亚洲', 'en-US': 'Asia' },
        offset: 8, 
        description: { 'zh-CN': '马尼拉时间又称菲律宾标准时间 (Philippine Standard Time, PST)。', 'en-US': 'Manila Time is also known as Philippine Standard Time (PST).' }, 
        source: { 'zh-CN': '菲律宾标准时间由菲律宾大气地球物理和天文服务管理局维护。', 'en-US': 'Philippine Standard Time is maintained by PAGASA.' }, 
        usage: { 'zh-CN': '菲律宾全境使用马尼拉时间。', 'en-US': 'Manila Time is used throughout the Philippines.' } 
    },
    { 
        id: 'hanoi',
        names: { 'zh-CN': '河内', 'en-US': 'Hanoi' },
        countries: { 'zh-CN': '越南', 'en-US': 'Vietnam' },
        continent: { 'zh-CN': '亚洲', 'en-US': 'Asia' },
        offset: 7, 
        description: { 'zh-CN': '河内时间又称印度支那时间 (Indochina Time, ICT)。', 'en-US': 'Hanoi Time is also known as Indochina Time (ICT).' }, 
        source: { 'zh-CN': '越南标准时间由越南计量研究院维护。', 'en-US': 'Vietnam Standard Time is maintained by the Vietnam Institute of Metrology.' }, 
        usage: { 'zh-CN': '越南全境使用河内时间。', 'en-US': 'Hanoi Time is used throughout Vietnam.' } 
    },
    { 
        id: 'dhaka',
        names: { 'zh-CN': '达卡', 'en-US': 'Dhaka' },
        countries: { 'zh-CN': '孟加拉国', 'en-US': 'Bangladesh' },
        continent: { 'zh-CN': '亚洲', 'en-US': 'Asia' },
        offset: 6, 
        description: { 'zh-CN': '达卡时间又称孟加拉国标准时间 (Bangladesh Standard Time, BST)。', 'en-US': 'Dhaka Time is also known as Bangladesh Standard Time (BST).' }, 
        source: { 'zh-CN': '孟加拉国标准时间由孟加拉国标准与测试机构维护。', 'en-US': 'Bangladesh Standard Time is maintained by Bangladesh Standards and Testing Institution.' }, 
        usage: { 'zh-CN': '孟加拉国全境使用达卡时间。', 'en-US': 'Dhaka Time is used throughout Bangladesh.' } 
    },
    { 
        id: 'islamabad',
        names: { 'zh-CN': '伊斯兰堡', 'en-US': 'Islamabad' },
        countries: { 'zh-CN': '巴基斯坦', 'en-US': 'Pakistan' },
        continent: { 'zh-CN': '亚洲', 'en-US': 'Asia' },
        offset: 5, 
        description: { 'zh-CN': '伊斯兰堡时间又称巴基斯坦标准时间 (Pakistan Standard Time, PKT)。', 'en-US': 'Islamabad Time is also known as Pakistan Standard Time (PKT).' }, 
        source: { 'zh-CN': '巴基斯坦标准时间由巴基斯坦标准与质量控制局维护。', 'en-US': 'Pakistan Standard Time is maintained by Pakistan Standards and Quality Control Authority.' }, 
        usage: { 'zh-CN': '巴基斯坦全境使用伊斯兰堡时间。', 'en-US': 'Islamabad Time is used throughout Pakistan.' } 
    },
    { 
        id: 'kabul',
        names: { 'zh-CN': '喀布尔', 'en-US': 'Kabul' },
        countries: { 'zh-CN': '阿富汗', 'en-US': 'Afghanistan' },
        continent: { 'zh-CN': '亚洲', 'en-US': 'Asia' },
        offset: 4.5, 
        description: { 'zh-CN': '喀布尔时间又称阿富汗时间 (Afghanistan Time, AFT)。', 'en-US': 'Kabul Time is also known as Afghanistan Time (AFT).' }, 
        source: { 'zh-CN': '阿富汗标准时间由阿富汗国家标准局维护。', 'en-US': 'Afghanistan Standard Time is maintained by Afghanistan National Standards Authority.' }, 
        usage: { 'zh-CN': '阿富汗全境使用喀布尔时间。', 'en-US': 'Kabul Time is used throughout Afghanistan.' } 
    },
    { 
        id: 'tehran',
        names: { 'zh-CN': '德黑兰', 'en-US': 'Tehran' },
        countries: { 'zh-CN': '伊朗', 'en-US': 'Iran' },
        continent: { 'zh-CN': '亚洲', 'en-US': 'Asia' },
        offset: 3.5, 
        description: { 'zh-CN': '德黑兰时间又称伊朗标准时间 (Iran Standard Time, IRST)。', 'en-US': 'Tehran Time is also known as Iran Standard Time (IRST).' }, 
        source: { 'zh-CN': '伊朗标准时间由伊朗国家标准与工业研究组织维护。', 'en-US': 'Iran Standard Time is maintained by Institute of Standards and Industrial Research of Iran.' }, 
        usage: { 'zh-CN': '伊朗全境使用德黑兰时间。', 'en-US': 'Tehran Time is used throughout Iran.' } 
    },
    { 
        id: 'riyadh',
        names: { 'zh-CN': '利雅得', 'en-US': 'Riyadh' },
        countries: { 'zh-CN': '沙特阿拉伯', 'en-US': 'Saudi Arabia' },
        continent: { 'zh-CN': '亚洲', 'en-US': 'Asia' },
        offset: 3, 
        description: { 'zh-CN': '利雅得时间又称阿拉伯标准时间 (Arabia Standard Time, AST)。', 'en-US': 'Riyadh Time is also known as Arabia Standard Time (AST).' }, 
        source: { 'zh-CN': '沙特阿拉伯标准时间由沙特标准、计量和质量组织维护。', 'en-US': 'Saudi Arabia Standard Time is maintained by Saudi Standards, Metrology and Quality Organization.' }, 
        usage: { 'zh-CN': '沙特阿拉伯全境使用利雅得时间。', 'en-US': 'Riyadh Time is used throughout Saudi Arabia.' } 
    },
    { 
        id: 'dubai',
        names: { 'zh-CN': '迪拜', 'en-US': 'Dubai' },
        countries: { 'zh-CN': '阿联酋', 'en-US': 'UAE' },
        continent: { 'zh-CN': '亚洲', 'en-US': 'Asia' },
        offset: 4, 
        description: { 'zh-CN': '迪拜时间又称海湾标准时间 (Gulf Standard Time, GST)。', 'en-US': 'Dubai Time is also known as Gulf Standard Time (GST).' }, 
        source: { 'zh-CN': '阿联酋标准时间由阿联酋国家计量中心维护。', 'en-US': 'UAE Standard Time is maintained by the Emirates Metrology Centre.' }, 
        usage: { 'zh-CN': '阿联酋、阿曼等海湾国家使用此时间。', 'en-US': 'This time is used in UAE, Oman and other Gulf countries.' } 
    },
    
    // 欧洲 Europe
    { 
        id: 'london',
        names: { 'zh-CN': '伦敦', 'en-US': 'London' },
        countries: { 'zh-CN': '英国', 'en-US': 'United Kingdom' },
        continent: { 'zh-CN': '欧洲', 'en-US': 'Europe' },
        offset: 0, 
        description: { 'zh-CN': '伦敦时间又称格林威治标准时间 (Greenwich Mean Time, GMT)。', 'en-US': 'London Time is also known as Greenwich Mean Time (GMT).' }, 
        source: { 'zh-CN': '格林威治标准时间以英国伦敦格林威治天文台为基准。', 'en-US': 'Greenwich Mean Time is based on the Royal Observatory in Greenwich, London, UK.' }, 
        usage: { 'zh-CN': '英国和部分西欧国家使用此时间作为标准时间。', 'en-US': 'This time is used as the standard time in the UK and some Western European countries.' } 
    },
    { 
        id: 'paris',
        names: { 'zh-CN': '巴黎', 'en-US': 'Paris' },
        countries: { 'zh-CN': '法国', 'en-US': 'France' },
        continent: { 'zh-CN': '欧洲', 'en-US': 'Europe' },
        offset: 1, 
        description: { 'zh-CN': '巴黎时间又称中欧标准时间 (Central European Time, CET)。', 'en-US': 'Paris Time is also known as Central European Time (CET).' }, 
        source: { 'zh-CN': '中欧标准时间由欧洲各国计量机构共同维护。', 'en-US': 'Central European Time is jointly maintained by metrology institutions across European countries.' }, 
        usage: { 'zh-CN': '法国、德国、意大利等中欧国家使用此时间。', 'en-US': 'This time is used in Central European countries including France, Germany, and Italy.' } 
    },

    { 
        id: 'rome',
        names: { 'zh-CN': '罗马', 'en-US': 'Rome' },
        countries: { 'zh-CN': '意大利', 'en-US': 'Italy' },
        continent: { 'zh-CN': '欧洲', 'en-US': 'Europe' },
        offset: 1, 
        description: { 'zh-CN': '罗马时间使用中欧时间 (Central European Time, CET)。', 'en-US': 'Rome Time uses Central European Time (CET).' }, 
        source: { 'zh-CN': '意大利标准时间由意大利国家计量研究院维护。', 'en-US': 'Italian Standard Time is maintained by the National Institute of Metrological Research.' }, 
        usage: { 'zh-CN': '意大利全境使用中欧时间。', 'en-US': 'Central European Time is used throughout Italy.' } 
    },
    { 
        id: 'moscow',
        names: { 'zh-CN': '莫斯科', 'en-US': 'Moscow' },
        countries: { 'zh-CN': '俄罗斯', 'en-US': 'Russia' },
        continent: { 'zh-CN': '欧洲', 'en-US': 'Europe' },
        offset: 3, 
        description: { 'zh-CN': '莫斯科时间又称莫斯科标准时间 (Moscow Standard Time, MSK)。', 'en-US': 'Moscow Time is also known as Moscow Standard Time (MSK).' }, 
        source: { 'zh-CN': '莫斯科标准时间由俄罗斯计量科学研究所维护。', 'en-US': 'Moscow Standard Time is maintained by the Russian Research Institute of Metrology.' }, 
        usage: { 'zh-CN': '俄罗斯西部地区包括莫斯科使用此时间。', 'en-US': 'This time is used in western Russia, including Moscow.' } 
    },
    { 
        id: 'amsterdam',
        names: { 'zh-CN': '阿姆斯特丹', 'en-US': 'Amsterdam' },
        countries: { 'zh-CN': '荷兰', 'en-US': 'Netherlands' },
        continent: { 'zh-CN': '欧洲', 'en-US': 'Europe' },
        offset: 1, 
        description: { 'zh-CN': '阿姆斯特丹时间使用中欧时间 (Central European Time, CET)。', 'en-US': 'Amsterdam Time uses Central European Time (CET).' }, 
        source: { 'zh-CN': '荷兰标准时间由荷兰计量研究院维护。', 'en-US': 'Dutch Standard Time is maintained by VSL Dutch Metrology Institute.' }, 
        usage: { 'zh-CN': '荷兰全境使用中欧时间。', 'en-US': 'Central European Time is used throughout the Netherlands.' } 
    },
    { 
        id: 'brussels',
        names: { 'zh-CN': '布鲁塞尔', 'en-US': 'Brussels' },
        countries: { 'zh-CN': '比利时', 'en-US': 'Belgium' },
        continent: { 'zh-CN': '欧洲', 'en-US': 'Europe' },
        offset: 1, 
        description: { 'zh-CN': '布鲁塞尔时间使用中欧时间 (Central European Time, CET)。', 'en-US': 'Brussels Time uses Central European Time (CET).' }, 
        source: { 'zh-CN': '比利时标准时间由比利时皇家天文台维护。', 'en-US': 'Belgian Standard Time is maintained by the Royal Observatory of Belgium.' }, 
        usage: { 'zh-CN': '比利时全境使用中欧时间。', 'en-US': 'Central European Time is used throughout Belgium.' } 
    },
    { 
        id: 'vienna',
        names: { 'zh-CN': '维也纳', 'en-US': 'Vienna' },
        countries: { 'zh-CN': '奥地利', 'en-US': 'Austria' },
        continent: { 'zh-CN': '欧洲', 'en-US': 'Europe' },
        offset: 1, 
        description: { 'zh-CN': '维也纳时间使用中欧时间 (Central European Time, CET)。', 'en-US': 'Vienna Time uses Central European Time (CET).' }, 
        source: { 'zh-CN': '奥地利标准时间由奥地利联邦计量局维护。', 'en-US': 'Austrian Standard Time is maintained by the Federal Office of Metrology and Surveying.' }, 
        usage: { 'zh-CN': '奥地利全境使用中欧时间。', 'en-US': 'Central European Time is used throughout Austria.' } 
    },
    { 
        id: 'stockholm',
        names: { 'zh-CN': '斯德哥尔摩', 'en-US': 'Stockholm' },
        countries: { 'zh-CN': '瑞典', 'en-US': 'Sweden' },
        continent: { 'zh-CN': '欧洲', 'en-US': 'Europe' },
        offset: 1, 
        description: { 'zh-CN': '斯德哥尔摩时间使用中欧时间 (Central European Time, CET)。', 'en-US': 'Stockholm Time uses Central European Time (CET).' }, 
        source: { 'zh-CN': '瑞典标准时间由瑞典计量研究院维护。', 'en-US': 'Swedish Standard Time is maintained by RISE Research Institutes of Sweden.' }, 
        usage: { 'zh-CN': '瑞典全境使用中欧时间。', 'en-US': 'Central European Time is used throughout Sweden.' } 
    },
    { 
        id: 'oslo',
        names: { 'zh-CN': '奥斯陆', 'en-US': 'Oslo' },
        countries: { 'zh-CN': '挪威', 'en-US': 'Norway' },
        continent: { 'zh-CN': '欧洲', 'en-US': 'Europe' },
        offset: 1, 
        description: { 'zh-CN': '奥斯陆时间使用中欧时间 (Central European Time, CET)。', 'en-US': 'Oslo Time uses Central European Time (CET).' }, 
        source: { 'zh-CN': '挪威标准时间由挪威计量局维护。', 'en-US': 'Norwegian Standard Time is maintained by Justervesenet.' }, 
        usage: { 'zh-CN': '挪威全境使用中欧时间。', 'en-US': 'Central European Time is used throughout Norway.' } 
    },
    { 
        id: 'copenhagen',
        names: { 'zh-CN': '哥本哈根', 'en-US': 'Copenhagen' },
        countries: { 'zh-CN': '丹麦', 'en-US': 'Denmark' },
        continent: { 'zh-CN': '欧洲', 'en-US': 'Europe' },
        offset: 1, 
        description: { 'zh-CN': '哥本哈根时间使用中欧时间 (Central European Time, CET)。', 'en-US': 'Copenhagen Time uses Central European Time (CET).' }, 
        source: { 'zh-CN': '丹麦标准时间由丹麦技术大学维护。', 'en-US': 'Danish Standard Time is maintained by the Technical University of Denmark.' }, 
        usage: { 'zh-CN': '丹麦全境使用中欧时间。', 'en-US': 'Central European Time is used throughout Denmark.' } 
    },
    { 
        id: 'helsinki',
        names: { 'zh-CN': '赫尔辛基', 'en-US': 'Helsinki' },
        countries: { 'zh-CN': '芬兰', 'en-US': 'Finland' },
        continent: { 'zh-CN': '欧洲', 'en-US': 'Europe' },
        offset: 2, 
        description: { 'zh-CN': '赫尔辛基时间使用东欧时间 (Eastern European Time, EET)。', 'en-US': 'Helsinki Time uses Eastern European Time (EET).' }, 
        source: { 'zh-CN': '芬兰标准时间由芬兰计量中心维护。', 'en-US': 'Finnish Standard Time is maintained by Centre for Metrology and Accreditation.' }, 
        usage: { 'zh-CN': '芬兰全境使用东欧时间。', 'en-US': 'Eastern European Time is used throughout Finland.' } 
    },
    { 
        id: 'warsaw',
        names: { 'zh-CN': '华沙', 'en-US': 'Warsaw' },
        countries: { 'zh-CN': '波兰', 'en-US': 'Poland' },
        continent: { 'zh-CN': '欧洲', 'en-US': 'Europe' },
        offset: 1, 
        description: { 'zh-CN': '华沙时间使用中欧时间 (Central European Time, CET)。', 'en-US': 'Warsaw Time uses Central European Time (CET).' }, 
        source: { 'zh-CN': '波兰标准时间由波兰中央计量办公室维护。', 'en-US': 'Polish Standard Time is maintained by Central Office of Measures.' }, 
        usage: { 'zh-CN': '波兰全境使用中欧时间。', 'en-US': 'Central European Time is used throughout Poland.' } 
    },
    { 
        id: 'prague',
        names: { 'zh-CN': '布拉格', 'en-US': 'Prague' },
        countries: { 'zh-CN': '捷克', 'en-US': 'Czech Republic' },
        continent: { 'zh-CN': '欧洲', 'en-US': 'Europe' },
        offset: 1, 
        description: { 'zh-CN': '布拉格时间使用中欧时间 (Central European Time, CET)。', 'en-US': 'Prague Time uses Central European Time (CET).' }, 
        source: { 'zh-CN': '捷克标准时间由捷克计量研究院维护。', 'en-US': 'Czech Standard Time is maintained by the Czech Metrology Institute.' }, 
        usage: { 'zh-CN': '捷克全境使用中欧时间。', 'en-US': 'Central European Time is used throughout Czech Republic.' } 
    },
    { 
        id: 'budapest',
        names: { 'zh-CN': '布达佩斯', 'en-US': 'Budapest' },
        countries: { 'zh-CN': '匈牙利', 'en-US': 'Hungary' },
        continent: { 'zh-CN': '欧洲', 'en-US': 'Europe' },
        offset: 1, 
        description: { 'zh-CN': '布达佩斯时间使用中欧时间 (Central European Time, CET)。', 'en-US': 'Budapest Time uses Central European Time (CET).' }, 
        source: { 'zh-CN': '匈牙利标准时间由匈牙利贸易许可办公室维护。', 'en-US': 'Hungarian Standard Time is maintained by Hungarian Trade Licensing Office.' }, 
        usage: { 'zh-CN': '匈牙利全境使用中欧时间。', 'en-US': 'Central European Time is used throughout Hungary.' } 
    },
    { 
        id: 'bucharest',
        names: { 'zh-CN': '布加勒斯特', 'en-US': 'Bucharest' },
        countries: { 'zh-CN': '罗马尼亚', 'en-US': 'Romania' },
        continent: { 'zh-CN': '欧洲', 'en-US': 'Europe' },
        offset: 2, 
        description: { 'zh-CN': '布加勒斯特时间使用东欧时间 (Eastern European Time, EET)。', 'en-US': 'Bucharest Time uses Eastern European Time (EET).' }, 
        source: { 'zh-CN': '罗马尼亚标准时间由罗马尼亚国家计量研究院维护。', 'en-US': 'Romanian Standard Time is maintained by National Institute of Metrology.' }, 
        usage: { 'zh-CN': '罗马尼亚全境使用东欧时间。', 'en-US': 'Eastern European Time is used throughout Romania.' } 
    },
    { 
        id: 'athens',
        names: { 'zh-CN': '雅典', 'en-US': 'Athens' },
        countries: { 'zh-CN': '希腊', 'en-US': 'Greece' },
        continent: { 'zh-CN': '欧洲', 'en-US': 'Europe' },
        offset: 2, 
        description: { 'zh-CN': '雅典时间使用东欧时间 (Eastern European Time, EET)。', 'en-US': 'Athens Time uses Eastern European Time (EET).' }, 
        source: { 'zh-CN': '希腊标准时间由希腊国家天文台维护。', 'en-US': 'Greek Standard Time is maintained by National Observatory of Athens.' }, 
        usage: { 'zh-CN': '希腊全境使用东欧时间。', 'en-US': 'Eastern European Time is used throughout Greece.' } 
    },
    { 
        id: 'lisbon',
        names: { 'zh-CN': '里斯本', 'en-US': 'Lisbon' },
        countries: { 'zh-CN': '葡萄牙', 'en-US': 'Portugal' },
        continent: { 'zh-CN': '欧洲', 'en-US': 'Europe' },
        offset: 0, 
        description: { 'zh-CN': '里斯本时间使用西欧时间 (Western European Time, WET)。', 'en-US': 'Lisbon Time uses Western European Time (WET).' }, 
        source: { 'zh-CN': '葡萄牙标准时间由葡萄牙质量研究院维护。', 'en-US': 'Portuguese Standard Time is maintained by Portuguese Institute for Quality.' }, 
        usage: { 'zh-CN': '葡萄牙本土使用西欧时间。', 'en-US': 'Western European Time is used in mainland Portugal.' } 
    },
    
    // 北美洲 North America
    { 
        id: 'newyork',
        names: { 'zh-CN': '纽约', 'en-US': 'New York' },
        countries: { 'zh-CN': '美国', 'en-US': 'United States' },
        continent: { 'zh-CN': '北美洲', 'en-US': 'North America' },
        offset: -5, 
        description: { 'zh-CN': '纽约时间又称东部标准时间 (Eastern Standard Time, EST)。', 'en-US': 'New York Time is also known as Eastern Standard Time (EST).' }, 
        source: { 'zh-CN': '美国东部时间由美国国家标准与技术研究院(NIST)维护。', 'en-US': 'Eastern Time is maintained by the National Institute of Standards and Technology (NIST).' }, 
        usage: { 'zh-CN': '美国东部地区使用此时间，包括纽约、华盛顿等主要城市。', 'en-US': 'This time is used in the eastern United States, including major cities like New York and Washington.' } 
    },
    { 
        id: 'washington',
        names: { 'zh-CN': '华盛顿', 'en-US': 'Washington D.C.' },
        countries: { 'zh-CN': '美国', 'en-US': 'United States' },
        continent: { 'zh-CN': '北美洲', 'en-US': 'North America' },
        offset: -5, 
        description: { 'zh-CN': '华盛顿时间使用东部标准时间 (Eastern Standard Time, EST)。', 'en-US': 'Washington D.C. Time uses Eastern Standard Time (EST).' }, 
        source: { 'zh-CN': '与纽约时间相同，由美国国家标准与技术研究院维护。', 'en-US': 'Same as New York Time, maintained by NIST.' }, 
        usage: { 'zh-CN': '美国首都华盛顿使用东部标准时间。', 'en-US': 'Washington D.C., the U.S. capital, uses Eastern Standard Time.' } 
    },

    { 
        id: 'ottawa',
        names: { 'zh-CN': '渥太华', 'en-US': 'Ottawa' },
        countries: { 'zh-CN': '加拿大', 'en-US': 'Canada' },
        continent: { 'zh-CN': '北美洲', 'en-US': 'North America' },
        offset: -5, 
        description: { 'zh-CN': '渥太华时间使用东部标准时间 (Eastern Standard Time, EST)。', 'en-US': 'Ottawa Time uses Eastern Standard Time (EST).' }, 
        source: { 'zh-CN': '与多伦多时间相同，由加拿大国家研究委员会维护。', 'en-US': 'Same as Toronto Time, maintained by the National Research Council of Canada.' }, 
        usage: { 'zh-CN': '加拿大首都渥太华使用东部标准时间。', 'en-US': 'Ottawa, the Canadian capital, uses Eastern Standard Time.' } 
    },
    { 
        id: 'mexicocity',
        names: { 'zh-CN': '墨西哥城', 'en-US': 'Mexico City' },
        countries: { 'zh-CN': '墨西哥', 'en-US': 'Mexico' },
        continent: { 'zh-CN': '北美洲', 'en-US': 'North America' },
        offset: -6, 
        description: { 'zh-CN': '墨西哥城时间又称中部标准时间 (Central Standard Time, CST)。', 'en-US': 'Mexico City Time is also known as Central Standard Time (CST).' }, 
        source: { 'zh-CN': '墨西哥标准时间由墨西哥国家计量中心维护。', 'en-US': 'Mexico Standard Time is maintained by National Center of Metrology.' }, 
        usage: { 'zh-CN': '墨西哥大部分地区使用墨西哥城时间。', 'en-US': 'Most of Mexico uses Mexico City Time.' } 
    },
    { 
        id: 'havana',
        names: { 'zh-CN': '哈瓦那', 'en-US': 'Havana' },
        countries: { 'zh-CN': '古巴', 'en-US': 'Cuba' },
        continent: { 'zh-CN': '北美洲', 'en-US': 'North America' },
        offset: -5, 
        description: { 'zh-CN': '哈瓦那时间又称古巴标准时间 (Cuba Standard Time, CST)。', 'en-US': 'Havana Time is also known as Cuba Standard Time (CST).' }, 
        source: { 'zh-CN': '古巴标准时间由古巴国家标准办公室维护。', 'en-US': 'Cuba Standard Time is maintained by National Office of Standards.' }, 
        usage: { 'zh-CN': '古巴全境使用哈瓦那时间。', 'en-US': 'Havana Time is used throughout Cuba.' } 
    },
    { 
        id: 'guatemala',
        names: { 'zh-CN': '危地马拉城', 'en-US': 'Guatemala City' },
        countries: { 'zh-CN': '危地马拉', 'en-US': 'Guatemala' },
        continent: { 'zh-CN': '北美洲', 'en-US': 'North America' },
        offset: -6, 
        description: { 'zh-CN': '危地马拉城时间又称中部标准时间 (Central Standard Time, CST)。', 'en-US': 'Guatemala City Time is also known as Central Standard Time (CST).' }, 
        source: { 'zh-CN': '危地马拉标准时间由危地马拉国家计量研究院维护。', 'en-US': 'Guatemala Standard Time is maintained by National Institute of Metrology.' }, 
        usage: { 'zh-CN': '危地马拉全境使用危地马拉城时间。', 'en-US': 'Guatemala City Time is used throughout Guatemala.' } 
    },
    { 
        id: 'chicago',
        names: { 'zh-CN': '芝加哥', 'en-US': 'Chicago' },
        countries: { 'zh-CN': '美国', 'en-US': 'United States' },
        continent: { 'zh-CN': '北美洲', 'en-US': 'North America' },
        offset: -6, 
        description: { 'zh-CN': '芝加哥时间使用中部标准时间 (Central Standard Time, CST)。', 'en-US': 'Chicago Time uses Central Standard Time (CST).' }, 
        source: { 'zh-CN': '美国中部时间由美国国家标准与技术研究院(NIST)维护。', 'en-US': 'Central Time is maintained by the National Institute of Standards and Technology (NIST).' }, 
        usage: { 'zh-CN': '美国中部地区使用此时间，包括芝加哥、休斯顿等主要城市。', 'en-US': 'This time is used in the central United States, including major cities like Chicago and Houston.' } 
    },
    { 
        id: 'losangeles',
        names: { 'zh-CN': '洛杉矶', 'en-US': 'Los Angeles' },
        countries: { 'zh-CN': '美国', 'en-US': 'United States' },
        continent: { 'zh-CN': '北美洲', 'en-US': 'North America' },
        offset: -8, 
        description: { 'zh-CN': '洛杉矶时间使用太平洋标准时间 (Pacific Standard Time, PST)。', 'en-US': 'Los Angeles Time uses Pacific Standard Time (PST).' }, 
        source: { 'zh-CN': '美国太平洋时间由美国国家标准与技术研究院(NIST)维护。', 'en-US': 'Pacific Time is maintained by the National Institute of Standards and Technology (NIST).' }, 
        usage: { 'zh-CN': '美国西部地区使用此时间，包括洛杉矶、旧金山等主要城市。', 'en-US': 'This time is used in the western United States, including major cities like Los Angeles and San Francisco.' } 
    },
    { 
        id: 'toronto',
        names: { 'zh-CN': '多伦多', 'en-US': 'Toronto' },
        countries: { 'zh-CN': '加拿大', 'en-US': 'Canada' },
        continent: { 'zh-CN': '北美洲', 'en-US': 'North America' },
        offset: -5, 
        description: { 'zh-CN': '多伦多时间使用东部标准时间 (Eastern Standard Time, EST)。', 'en-US': 'Toronto Time uses Eastern Standard Time (EST).' }, 
        source: { 'zh-CN': '加拿大东部时间由加拿大国家研究委员会维护。', 'en-US': 'Eastern Time is maintained by the National Research Council of Canada.' }, 
        usage: { 'zh-CN': '加拿大安大略省使用东部标准时间，包括多伦多等主要城市。', 'en-US': 'Eastern Standard Time is used in Ontario, Canada, including major cities like Toronto.' } 
    },
    { 
        id: 'vancouver',
        names: { 'zh-CN': '温哥华', 'en-US': 'Vancouver' },
        countries: { 'zh-CN': '加拿大', 'en-US': 'Canada' },
        continent: { 'zh-CN': '北美洲', 'en-US': 'North America' },
        offset: -8, 
        description: { 'zh-CN': '温哥华时间使用太平洋标准时间 (Pacific Standard Time, PST)。', 'en-US': 'Vancouver Time uses Pacific Standard Time (PST).' }, 
        source: { 'zh-CN': '加拿大太平洋时间由加拿大国家研究委员会维护。', 'en-US': 'Pacific Time is maintained by the National Research Council of Canada.' }, 
        usage: { 'zh-CN': '加拿大不列颠哥伦比亚省使用太平洋标准时间，包括温哥华等主要城市。', 'en-US': 'Pacific Standard Time is used in British Columbia, Canada, including major cities like Vancouver.' } 
    },
    
    // 南美洲 South America
    { 
        id: 'brasilia',
        names: { 'zh-CN': '巴西利亚', 'en-US': 'Brasília' },
        countries: { 'zh-CN': '巴西', 'en-US': 'Brazil' },
        continent: { 'zh-CN': '南美洲', 'en-US': 'South America' },
        offset: -3, 
        description: { 'zh-CN': '巴西利亚时间又称巴西利亚时间 (Brasília Time, BRT)。', 'en-US': 'Brasília Time is also known as Brasília Time (BRT).' }, 
        source: { 'zh-CN': '巴西标准时间由巴西国家计量研究院维护。', 'en-US': 'Brazil Standard Time is maintained by National Institute of Metrology.' }, 
        usage: { 'zh-CN': '巴西大部分地区使用巴西利亚时间。', 'en-US': 'Most of Brazil uses Brasília Time.' } 
    },
    { 
        id: 'riodejaneiro',
        names: { 'zh-CN': '里约热内卢', 'en-US': 'Rio de Janeiro' },
        countries: { 'zh-CN': '巴西', 'en-US': 'Brazil' },
        continent: { 'zh-CN': '南美洲', 'en-US': 'South America' },
        offset: -3, 
        description: { 'zh-CN': '里约热内卢时间使用巴西利亚时间 (Brasília Time, BRT)。', 'en-US': 'Rio de Janeiro Time uses Brasília Time (BRT).' }, 
        source: { 'zh-CN': '与巴西利亚时间相同，由巴西国家计量研究院维护。', 'en-US': 'Same as Brasília Time, maintained by National Institute of Metrology.' }, 
        usage: { 'zh-CN': '巴西东南部使用巴西利亚时间，包括里约热内卢和圣保罗等主要城市。', 'en-US': 'Southeastern Brazil uses Brasília Time, including major cities like Rio de Janeiro and São Paulo.' } 
    },
    { 
        id: 'saopaulo',
        names: { 'zh-CN': '圣保罗', 'en-US': 'São Paulo' },
        countries: { 'zh-CN': '巴西', 'en-US': 'Brazil' },
        continent: { 'zh-CN': '南美洲', 'en-US': 'South America' },
        offset: -3, 
        description: { 'zh-CN': '圣保罗时间使用巴西利亚时间 (Brasília Time, BRT)。', 'en-US': 'São Paulo Time uses Brasília Time (BRT).' }, 
        source: { 'zh-CN': '与巴西利亚时间相同，由巴西国家计量研究院维护。', 'en-US': 'Same as Brasília Time, maintained by National Institute of Metrology.' }, 
        usage: { 'zh-CN': '巴西最大城市圣保罗使用巴西利亚时间。', 'en-US': 'São Paulo, the largest city in Brazil, uses Brasília Time.' } 
    },
    { 
        id: 'buenosaires',
        names: { 'zh-CN': '布宜诺斯艾利斯', 'en-US': 'Buenos Aires' },
        countries: { 'zh-CN': '阿根廷', 'en-US': 'Argentina' },
        continent: { 'zh-CN': '南美洲', 'en-US': 'South America' },
        offset: -3, 
        description: { 'zh-CN': '布宜诺斯艾利斯时间又称阿根廷时间 (Argentina Time, ART)。', 'en-US': 'Buenos Aires Time is also known as Argentina Time (ART).' }, 
        source: { 'zh-CN': '阿根廷标准时间由阿根廷国家计量研究院维护。', 'en-US': 'Argentina Standard Time is maintained by National Institute of Industrial Technology.' }, 
        usage: { 'zh-CN': '阿根廷全境使用布宜诺斯艾利斯时间。', 'en-US': 'Buenos Aires Time is used throughout Argentina.' } 
    },
    { 
        id: 'santiago',
        names: { 'zh-CN': '圣地亚哥', 'en-US': 'Santiago' },
        countries: { 'zh-CN': '智利', 'en-US': 'Chile' },
        continent: { 'zh-CN': '南美洲', 'en-US': 'South America' },
        offset: -4, 
        description: { 'zh-CN': '圣地亚哥时间又称智利标准时间 (Chile Standard Time, CLT)。', 'en-US': 'Santiago Time is also known as Chile Standard Time (CLT).' }, 
        source: { 'zh-CN': '智利标准时间由智利国家计量研究院维护。', 'en-US': 'Chile Standard Time is maintained by National Institute of Normalization.' }, 
        usage: { 'zh-CN': '智利大陆地区使用圣地亚哥时间。', 'en-US': 'Continental Chile uses Santiago Time.' } 
    },
    { 
        id: 'lima',
        names: { 'zh-CN': '利马', 'en-US': 'Lima' },
        countries: { 'zh-CN': '秘鲁', 'en-US': 'Peru' },
        continent: { 'zh-CN': '南美洲', 'en-US': 'South America' },
        offset: -5, 
        description: { 'zh-CN': '利马时间又称秘鲁时间 (Peru Time, PET)。', 'en-US': 'Lima Time is also known as Peru Time (PET).' }, 
        source: { 'zh-CN': '秘鲁标准时间由秘鲁国家计量研究院维护。', 'en-US': 'Peru Standard Time is maintained by National Institute of Research and Extension.' }, 
        usage: { 'zh-CN': '秘鲁全境使用利马时间。', 'en-US': 'Lima Time is used throughout Peru.' } 
    },
    { 
        id: 'bogota',
        names: { 'zh-CN': '波哥大', 'en-US': 'Bogotá' },
        countries: { 'zh-CN': '哥伦比亚', 'en-US': 'Colombia' },
        continent: { 'zh-CN': '南美洲', 'en-US': 'South America' },
        offset: -5, 
        description: { 'zh-CN': '波哥大时间又称哥伦比亚时间 (Colombia Time, COT)。', 'en-US': 'Bogotá Time is also known as Colombia Time (COT).' }, 
        source: { 'zh-CN': '哥伦比亚标准时间由哥伦比亚国家计量研究院维护。', 'en-US': 'Colombia Standard Time is maintained by National Institute of Metrology.' }, 
        usage: { 'zh-CN': '哥伦比亚全境使用波哥大时间。', 'en-US': 'Bogotá Time is used throughout Colombia.' } 
    },
    { 
        id: 'caracas',
        names: { 'zh-CN': '加拉加斯', 'en-US': 'Caracas' },
        countries: { 'zh-CN': '委内瑞拉', 'en-US': 'Venezuela' },
        continent: { 'zh-CN': '南美洲', 'en-US': 'South America' },
        offset: -4, 
        description: { 'zh-CN': '加拉加斯时间又称委内瑞拉时间 (Venezuela Time, VET)。', 'en-US': 'Caracas Time is also known as Venezuela Time (VET).' }, 
        source: { 'zh-CN': '委内瑞拉标准时间由委内瑞拉国家计量服务局维护。', 'en-US': 'Venezuela Standard Time is maintained by National Service of Metrology.' }, 
        usage: { 'zh-CN': '委内瑞拉全境使用加拉加斯时间。', 'en-US': 'Caracas Time is used throughout Venezuela.' } 
    },
    { 
        id: 'quito',
        names: { 'zh-CN': '基多', 'en-US': 'Quito' },
        countries: { 'zh-CN': '厄瓜多尔', 'en-US': 'Ecuador' },
        continent: { 'zh-CN': '南美洲', 'en-US': 'South America' },
        offset: -5, 
        description: { 'zh-CN': '基多时间又称厄瓜多尔时间 (Ecuador Time, ECT)。', 'en-US': 'Quito Time is also known as Ecuador Time (ECT).' }, 
        source: { 'zh-CN': '厄瓜多尔标准时间由厄瓜多尔国家计量研究院维护。', 'en-US': 'Ecuador Standard Time is maintained by Ecuadorian Institute of Normalization.' }, 
        usage: { 'zh-CN': '厄瓜多尔大陆地区使用基多时间。', 'en-US': 'Continental Ecuador uses Quito Time.' } 
    },
    { 
        id: 'lapaz',
        names: { 'zh-CN': '拉巴斯', 'en-US': 'La Paz' },
        countries: { 'zh-CN': '玻利维亚', 'en-US': 'Bolivia' },
        continent: { 'zh-CN': '南美洲', 'en-US': 'South America' },
        offset: -4, 
        description: { 'zh-CN': '拉巴斯时间又称玻利维亚时间 (Bolivia Time, BOT)。', 'en-US': 'La Paz Time is also known as Bolivia Time (BOT).' }, 
        source: { 'zh-CN': '玻利维亚标准时间由玻利维亚国家计量研究院维护。', 'en-US': 'Bolivia Standard Time is maintained by Bolivian Institute of Metrology.' }, 
        usage: { 'zh-CN': '玻利维亚全境使用拉巴斯时间。', 'en-US': 'La Paz Time is used throughout Bolivia.' } 
    },
    { 
        id: 'asuncion',
        names: { 'zh-CN': '亚松森', 'en-US': 'Asunción' },
        countries: { 'zh-CN': '巴拉圭', 'en-US': 'Paraguay' },
        continent: { 'zh-CN': '南美洲', 'en-US': 'South America' },
        offset: -3, 
        description: { 'zh-CN': '亚松森时间又称巴拉圭时间 (Paraguay Time, PYT)。', 'en-US': 'Asunción Time is also known as Paraguay Time (PYT).' }, 
        source: { 'zh-CN': '巴拉圭标准时间由巴拉圭国家计量研究院维护。', 'en-US': 'Paraguay Standard Time is maintained by National Institute of Technology and Normalization.' }, 
        usage: { 'zh-CN': '巴拉圭全境使用亚松森时间。', 'en-US': 'Asunción Time is used throughout Paraguay.' } 
    },
    { 
        id: 'montevideo',
        names: { 'zh-CN': '蒙得维的亚', 'en-US': 'Montevideo' },
        countries: { 'zh-CN': '乌拉圭', 'en-US': 'Uruguay' },
        continent: { 'zh-CN': '南美洲', 'en-US': 'South America' },
        offset: -3, 
        description: { 'zh-CN': '蒙得维的亚时间又称乌拉圭时间 (Uruguay Time, UYT)。', 'en-US': 'Montevideo Time is also known as Uruguay Time (UYT).' }, 
        source: { 'zh-CN': '乌拉圭标准时间由乌拉圭国家计量研究院维护。', 'en-US': 'Uruguay Standard Time is maintained by Uruguayan Institute of Technical Standards.' }, 
        usage: { 'zh-CN': '乌拉圭全境使用蒙得维的亚时间。', 'en-US': 'Montevideo Time is used throughout Uruguay.' } 
    },
    
    // 非洲 Africa
    { 
        id: 'cairo',
        names: { 'zh-CN': '开罗', 'en-US': 'Cairo' },
        countries: { 'zh-CN': '埃及', 'en-US': 'Egypt' },
        continent: { 'zh-CN': '非洲', 'en-US': 'Africa' },
        offset: 2, 
        description: { 'zh-CN': '开罗时间又称东欧时间 (Eastern European Time, EET)。', 'en-US': 'Cairo Time is also known as Eastern European Time (EET).' }, 
        source: { 'zh-CN': '埃及标准时间由埃及国家计量研究院维护。', 'en-US': 'Egypt Standard Time is maintained by National Institute for Standards.' }, 
        usage: { 'zh-CN': '埃及全境使用开罗时间。', 'en-US': 'Cairo Time is used throughout Egypt.' } 
    },
    { 
        id: 'johannesburg',
        names: { 'zh-CN': '约翰内斯堡', 'en-US': 'Johannesburg' },
        countries: { 'zh-CN': '南非', 'en-US': 'South Africa' },
        continent: { 'zh-CN': '非洲', 'en-US': 'Africa' },
        offset: 2, 
        description: { 'zh-CN': '约翰内斯堡时间又称南非标准时间 (South Africa Standard Time, SAST)。', 'en-US': 'Johannesburg Time is also known as South Africa Standard Time (SAST).' }, 
        source: { 'zh-CN': '南非标准时间由南非国家计量研究院维护。', 'en-US': 'South Africa Standard Time is maintained by National Metrology Institute of South Africa.' }, 
        usage: { 'zh-CN': '南非全境使用约翰内斯堡时间。', 'en-US': 'Johannesburg Time is used throughout South Africa.' } 
    },

    { 
        id: 'lagos',
        names: { 'zh-CN': '拉各斯', 'en-US': 'Lagos' },
        countries: { 'zh-CN': '尼日利亚', 'en-US': 'Nigeria' },
        continent: { 'zh-CN': '非洲', 'en-US': 'Africa' },
        offset: 1, 
        description: { 'zh-CN': '拉各斯时间又称西非时间 (West Africa Time, WAT)。', 'en-US': 'Lagos Time is also known as West Africa Time (WAT).' }, 
        source: { 'zh-CN': '尼日利亚标准时间由尼日利亚标准组织维护。', 'en-US': 'Nigeria Standard Time is maintained by Standards Organisation of Nigeria.' }, 
        usage: { 'zh-CN': '尼日利亚全境使用拉各斯时间。', 'en-US': 'Lagos Time is used throughout Nigeria.' } 
    },
    { 
        id: 'capetown',
        names: { 'zh-CN': '开普敦', 'en-US': 'Cape Town' },
        countries: { 'zh-CN': '南非', 'en-US': 'South Africa' },
        continent: { 'zh-CN': '非洲', 'en-US': 'Africa' },
        offset: 2, 
        description: { 'zh-CN': '开普敦时间又称南非标准时间 (South Africa Standard Time, SAST)。', 'en-US': 'Cape Town Time is also known as South Africa Standard Time (SAST).' }, 
        source: { 'zh-CN': '南非标准时间由南非国家计量研究院维护。', 'en-US': 'South Africa Standard Time is maintained by National Metrology Institute of South Africa.' }, 
        usage: { 'zh-CN': '南非全境使用开普敦时间。', 'en-US': 'Cape Town Time is used throughout South Africa.' } 
    },
    { 
        id: 'nairobi',
        names: { 'zh-CN': '内罗毕', 'en-US': 'Nairobi' },
        countries: { 'zh-CN': '肯尼亚', 'en-US': 'Kenya' },
        continent: { 'zh-CN': '非洲', 'en-US': 'Africa' },
        offset: 3, 
        description: { 'zh-CN': '内罗毕时间又称东非时间 (East Africa Time, EAT)。', 'en-US': 'Nairobi Time is also known as East Africa Time (EAT).' }, 
        source: { 'zh-CN': '肯尼亚标准时间由肯尼亚标准局维护。', 'en-US': 'Kenya Standard Time is maintained by Kenya Bureau of Standards.' }, 
        usage: { 'zh-CN': '肯尼亚全境使用内罗毕时间。', 'en-US': 'Nairobi Time is used throughout Kenya.' } 
    },
    { 
        id: 'addisababa',
        names: { 'zh-CN': '亚的斯亚贝巴', 'en-US': 'Addis Ababa' },
        countries: { 'zh-CN': '埃塞俄比亚', 'en-US': 'Ethiopia' },
        continent: { 'zh-CN': '非洲', 'en-US': 'Africa' },
        offset: 3, 
        description: { 'zh-CN': '亚的斯亚贝巴时间又称东非时间 (East Africa Time, EAT)。', 'en-US': 'Addis Ababa Time is also known as East Africa Time (EAT).' }, 
        source: { 'zh-CN': '埃塞俄比亚标准时间由埃塞俄比亚标准局维护。', 'en-US': 'Ethiopia Standard Time is maintained by Ethiopian Standards Agency.' }, 
        usage: { 'zh-CN': '埃塞俄比亚全境使用亚的斯亚贝巴时间。', 'en-US': 'Addis Ababa Time is used throughout Ethiopia.' } 
    },
    { 
        id: 'casablanca',
        names: { 'zh-CN': '卡萨布兰卡', 'en-US': 'Casablanca' },
        countries: { 'zh-CN': '摩洛哥', 'en-US': 'Morocco' },
        continent: { 'zh-CN': '非洲', 'en-US': 'Africa' },
        offset: 1, 
        description: { 'zh-CN': '卡萨布兰卡时间又称西欧时间 (Western European Time, WET)。', 'en-US': 'Casablanca Time is also known as Western European Time (WET).' }, 
        source: { 'zh-CN': '摩洛哥标准时间由摩洛哥工业标准化局维护。', 'en-US': 'Morocco Standard Time is maintained by Moroccan Industrial Standardization Service.' }, 
        usage: { 'zh-CN': '摩洛哥全境使用卡萨布兰卡时间。', 'en-US': 'Casablanca Time is used throughout Morocco.' } 
    },
    { 
        id: 'tunis',
        names: { 'zh-CN': '突尼斯', 'en-US': 'Tunis' },
        countries: { 'zh-CN': '突尼斯', 'en-US': 'Tunisia' },
        continent: { 'zh-CN': '非洲', 'en-US': 'Africa' },
        offset: 1, 
        description: { 'zh-CN': '突尼斯时间又称中欧时间 (Central European Time, CET)。', 'en-US': 'Tunis Time is also known as Central European Time (CET).' }, 
        source: { 'zh-CN': '突尼斯标准时间由突尼斯国家计量研究院维护。', 'en-US': 'Tunisia Standard Time is maintained by National Institute of Standardization and Industrial Property.' }, 
        usage: { 'zh-CN': '突尼斯全境使用突尼斯时间。', 'en-US': 'Tunis Time is used throughout Tunisia.' } 
    },
    { 
        id: 'algiers',
        names: { 'zh-CN': '阿尔及尔', 'en-US': 'Algiers' },
        countries: { 'zh-CN': '阿尔及利亚', 'en-US': 'Algeria' },
        continent: { 'zh-CN': '非洲', 'en-US': 'Africa' },
        offset: 1, 
        description: { 'zh-CN': '阿尔及尔时间又称中欧时间 (Central European Time, CET)。', 'en-US': 'Algiers Time is also known as Central European Time (CET).' }, 
        source: { 'zh-CN': '阿尔及利亚标准时间由阿尔及利亚国家计量研究院维护。', 'en-US': 'Algeria Standard Time is maintained by Algerian Institute of Standardization.' }, 
        usage: { 'zh-CN': '阿尔及利亚全境使用阿尔及尔时间。', 'en-US': 'Algiers Time is used throughout Algeria.' } 
    },
    
    // 大洋洲 Oceania
    { 
        id: 'sydney',
        names: { 'zh-CN': '悉尼', 'en-US': 'Sydney' },
        countries: { 'zh-CN': '澳大利亚', 'en-US': 'Australia' },
        continent: { 'zh-CN': '大洋洲', 'en-US': 'Oceania' },
        offset: 10, 
        description: { 'zh-CN': '悉尼时间又称澳大利亚东部标准时间 (Australian Eastern Standard Time, AEST)。', 'en-US': 'Sydney Time is also known as Australian Eastern Standard Time (AEST).' }, 
        source: { 'zh-CN': '澳大利亚东部标准时间由澳大利亚国家计量研究院维护。', 'en-US': 'Australian Eastern Standard Time is maintained by the National Measurement Institute.' }, 
        usage: { 'zh-CN': '澳大利亚东部地区包括悉尼、墨尔本使用此时间。', 'en-US': 'This time is used in eastern Australia, including Sydney and Melbourne.' } 
    },
    { 
        id: 'melbourne',
        names: { 'zh-CN': '墨尔本', 'en-US': 'Melbourne' },
        countries: { 'zh-CN': '澳大利亚', 'en-US': 'Australia' },
        continent: { 'zh-CN': '大洋洲', 'en-US': 'Oceania' },
        offset: 10, 
        description: { 'zh-CN': '墨尔本时间使用澳大利亚东部标准时间 (Australian Eastern Standard Time, AEST)。', 'en-US': 'Melbourne Time uses Australian Eastern Standard Time (AEST).' }, 
        source: { 'zh-CN': '与悉尼时间相同，由澳大利亚国家计量研究院维护。', 'en-US': 'Same as Sydney Time, maintained by the National Measurement Institute.' }, 
        usage: { 'zh-CN': '澳大利亚维多利亚州使用东部标准时间，包括墨尔本等主要城市。', 'en-US': 'Eastern Standard Time is used in Victoria, Australia, including major cities like Melbourne.' } 
    },
    { 
        id: 'brisbane',
        names: { 'zh-CN': '布里斯班', 'en-US': 'Brisbane' },
        countries: { 'zh-CN': '澳大利亚', 'en-US': 'Australia' },
        continent: { 'zh-CN': '大洋洲', 'en-US': 'Oceania' },
        offset: 10, 
        description: { 'zh-CN': '布里斯班时间使用澳大利亚东部标准时间 (Australian Eastern Standard Time, AEST)。', 'en-US': 'Brisbane Time uses Australian Eastern Standard Time (AEST).' }, 
        source: { 'zh-CN': '与悉尼时间相同，由澳大利亚国家计量研究院维护。', 'en-US': 'Same as Sydney Time, maintained by the National Measurement Institute.' }, 
        usage: { 'zh-CN': '澳大利亚昆士兰州使用东部标准时间，包括布里斯班等主要城市。', 'en-US': 'Eastern Standard Time is used in Queensland, Australia, including major cities like Brisbane.' } 
    },
    { 
        id: 'perth',
        names: { 'zh-CN': '珀斯', 'en-US': 'Perth' },
        countries: { 'zh-CN': '澳大利亚', 'en-US': 'Australia' },
        continent: { 'zh-CN': '大洋洲', 'en-US': 'Oceania' },
        offset: 8, 
        description: { 'zh-CN': '珀斯时间使用澳大利亚西部标准时间 (Australian Western Standard Time, AWST)。', 'en-US': 'Perth Time uses Australian Western Standard Time (AWST).' }, 
        source: { 'zh-CN': '澳大利亚西部标准时间由澳大利亚国家计量研究院维护。', 'en-US': 'Australian Western Standard Time is maintained by the National Measurement Institute.' }, 
        usage: { 'zh-CN': '澳大利亚西澳大利亚州使用西部标准时间，包括珀斯等主要城市。', 'en-US': 'Western Standard Time is used in Western Australia, including major cities like Perth.' } 
    },
    { 
        id: 'canberra',
        names: { 'zh-CN': '堪培拉', 'en-US': 'Canberra' },
        countries: { 'zh-CN': '澳大利亚', 'en-US': 'Australia' },
        continent: { 'zh-CN': '大洋洲', 'en-US': 'Oceania' },
        offset: 10, 
        description: { 'zh-CN': '堪培拉时间使用澳大利亚东部标准时间 (Australian Eastern Standard Time, AEST)。', 'en-US': 'Canberra Time uses Australian Eastern Standard Time (AEST).' }, 
        source: { 'zh-CN': '与悉尼时间相同，由澳大利亚国家计量研究院维护。', 'en-US': 'Same as Sydney Time, maintained by the National Measurement Institute.' }, 
        usage: { 'zh-CN': '澳大利亚首都堪培拉使用东部标准时间。', 'en-US': 'Canberra, the Australian capital, uses Eastern Standard Time.' } 
    },
    { 
        id: 'wellington',
        names: { 'zh-CN': '惠灵顿', 'en-US': 'Wellington' },
        countries: { 'zh-CN': '新西兰', 'en-US': 'New Zealand' },
        continent: { 'zh-CN': '大洋洲', 'en-US': 'Oceania' },
        offset: 12, 
        description: { 'zh-CN': '惠灵顿时间又称新西兰标准时间 (New Zealand Standard Time, NZST)。', 'en-US': 'Wellington Time is also known as New Zealand Standard Time (NZST).' }, 
        source: { 'zh-CN': '新西兰标准时间由新西兰计量服务局维护。', 'en-US': 'New Zealand Standard Time is maintained by Measurement Standards Laboratory.' }, 
        usage: { 'zh-CN': '新西兰全境使用惠灵顿时间。', 'en-US': 'Wellington Time is used throughout New Zealand.' } 
    },
    { 
        id: 'auckland',
        names: { 'zh-CN': '奥克兰', 'en-US': 'Auckland' },
        countries: { 'zh-CN': '新西兰', 'en-US': 'New Zealand' },
        continent: { 'zh-CN': '大洋洲', 'en-US': 'Oceania' },
        offset: 12, 
        description: { 'zh-CN': '奥克兰时间使用新西兰标准时间 (New Zealand Standard Time, NZST)。', 'en-US': 'Auckland Time uses New Zealand Standard Time (NZST).' }, 
        source: { 'zh-CN': '与惠灵顿时间相同，由新西兰计量服务局维护。', 'en-US': 'Same as Wellington Time, maintained by Measurement Standards Laboratory.' }, 
        usage: { 'zh-CN': '新西兰最大城市奥克兰使用新西兰标准时间。', 'en-US': 'Auckland, the largest city in New Zealand, uses New Zealand Standard Time.' } 
    },
    { 
        id: 'christchurch',
        names: { 'zh-CN': '基督城', 'en-US': 'Christchurch' },
        countries: { 'zh-CN': '新西兰', 'en-US': 'New Zealand' },
        continent: { 'zh-CN': '大洋洲', 'en-US': 'Oceania' },
        offset: 12, 
        description: { 'zh-CN': '基督城时间使用新西兰标准时间 (New Zealand Standard Time, NZST)。', 'en-US': 'Christchurch Time uses New Zealand Standard Time (NZST).' }, 
        source: { 'zh-CN': '与惠灵顿时间相同，由新西兰计量服务局维护。', 'en-US': 'Same as Wellington Time, maintained by Measurement Standards Laboratory.' }, 
        usage: { 'zh-CN': '新西兰南岛最大城市基督城使用新西兰标准时间。', 'en-US': 'Christchurch, the largest city in the South Island of New Zealand, uses New Zealand Standard Time.' } 
    },
    { 
        id: 'suva',
        names: { 'zh-CN': '苏瓦', 'en-US': 'Suva' },
        countries: { 'zh-CN': '斐济', 'en-US': 'Fiji' },
        continent: { 'zh-CN': '大洋洲', 'en-US': 'Oceania' },
        offset: 12, 
        description: { 'zh-CN': '苏瓦时间又称斐济时间 (Fiji Time, FJT)。', 'en-US': 'Suva Time is also known as Fiji Time (FJT).' }, 
        source: { 'zh-CN': '斐济标准时间由斐济标准局维护。', 'en-US': 'Fiji Standard Time is maintained by Fiji Bureau of Standards.' }, 
        usage: { 'zh-CN': '斐济全境使用苏瓦时间。', 'en-US': 'Suva Time is used throughout Fiji.' } 
    },
    { 
        id: 'portmoresby',
        names: { 'zh-CN': '莫尔兹比港', 'en-US': 'Port Moresby' },
        countries: { 'zh-CN': '巴布亚新几内亚', 'en-US': 'Papua New Guinea' },
        continent: { 'zh-CN': '大洋洲', 'en-US': 'Oceania' },
        offset: 10, 
        description: { 'zh-CN': '莫尔兹比港时间又称巴布亚新几内亚时间 (Papua New Guinea Time, PGT)。', 'en-US': 'Port Moresby Time is also known as Papua New Guinea Time (PGT).' }, 
        source: { 'zh-CN': '巴布亚新几内亚标准时间由巴布亚新几内亚国家标准局维护。', 'en-US': 'Papua New Guinea Standard Time is maintained by National Institute of Standards and Industrial Technology.' }, 
        usage: { 'zh-CN': '巴布亚新几内亚全境使用莫尔兹比港时间。', 'en-US': 'Port Moresby Time is used throughout Papua New Guinea.' } 
    },

];

// 将worldCities设置为全局变量，以便compare.js可以访问
window.worldCities = worldCities;

// 当前选中的城市（默认为北京）
let currentCity = worldCities[0];

// 按国家分组排序城市
function getSortedCitiesByCountry() {
    // 创建城市副本并按国家名称排序
    const sortedCities = [...worldCities].sort((a, b) => {
        const countryA = getCountryName(a);
        const countryB = getCountryName(b);
        
        // 首先按国家名称排序
        if (countryA !== countryB) {
            return countryA.localeCompare(countryB);
        }
        
        // 如果是同一个国家，按城市名称排序
        return getCityName(a).localeCompare(getCityName(b));
    });
    
    return sortedCities;
}

// 初始化导航栏、城市选择器和语言选择器
function initSelectors() {
    // 如果城市选择器存在，则初始化它
    if (citySelect) {
        // 获取按国家分组排序的城市列表
        const sortedCities = getSortedCitiesByCountry();
        
        try {
            // 清空现有选项
            citySelect.innerHTML = '';
            
            // 添加所有城市到选择器
            sortedCities.forEach(city => {
                const option = document.createElement('option');
                option.value = city.id;
                option.textContent = `${getCityName(city)}, ${getCountryName(city)}`;
                citySelect.appendChild(option);
            });
            
            // 设置当前选中的城市（确保在选择器填充后设置）
            citySelect.value = currentCity.id;
            
            // 如果设置失败，可能是因为currentCity不在列表中，使用第一个城市作为默认值
            if (citySelect.value !== currentCity.id) {
                currentCity = sortedCities[0];
            }
        } catch (e) {
            console.error('初始化城市选择器时出错:', e);
        }
        
        // 更新主城市显示
        switchMainCity(currentCity);
        
        // 添加城市选择器变化事件监听（只绑定一次）
        try {
            if (!citySelect.hasAttribute('data-listener-bound')) {
                citySelect.addEventListener('change', function() {
                    const selectedCityId = this.value;
                    // 跳转到城市详情页面
                    let detailPagePath = '';
                    if (window.location.pathname.includes('/zh/')) {
                        detailPagePath = 'city.html?city=' + selectedCityId;
                    } else {
                        detailPagePath = 'city.html?city=' + selectedCityId;
                    }
                    window.location.href = detailPagePath;
                });
                citySelect.setAttribute('data-listener-bound', 'true');
            }
        } catch (e) {
            console.error('添加城市选择器事件监听时出错:', e);
        }
    } else {
        console.log('城市选择器不存在，跳过初始化');
    }
    
    // 添加语言选择器变化事件监听（只绑定一次）
    if (!languageSelect.hasAttribute('data-listener-bound')) {
        languageSelect.addEventListener('change', function() {
            const selectedLanguage = this.value;
            if (translations[selectedLanguage]) {
                // 根据选择的语言跳转到对应目录，并保持当前选择的城市
                let currentCityParam = '';
                
                // 获取当前URL中的city参数
                const urlParams = new URLSearchParams(window.location.search);
                const cityParam = urlParams.get('city');
                if (cityParam) {
                    currentCityParam = `?city=${cityParam}`;
                } else if (currentCity) {
                    currentCityParam = `?city=${currentCity.id}`;
                }
                
                // 确定当前页面类型（index.html、city.html或compare.html）
                const currentPath = window.location.pathname;
                let pageType = 'index.html';
                
                // 如果是city.html页面，不执行语言切换
                if (currentPath.includes('city.html')) {
                    console.log('城市详情页面已禁用语言切换功能');
                    return;
                } else if (currentPath.includes('compare.html')) {
                    pageType = 'compare.html';
                }
                
                // 获取网站根URL
                const baseUrl = window.location.origin;
                
                if (selectedLanguage === 'en-US') {
                    // 跳转到英文页面（根目录）
                    window.location.href = baseUrl + '/' + pageType + currentCityParam;
                } else if (selectedLanguage === 'zh-CN') {
                    // 跳转到中文页面（zh/目录）
                    window.location.href = baseUrl + '/zh/' + pageType + currentCityParam;
                }
            }
        });
        languageSelect.setAttribute('data-listener-bound', 'true');
    }
}

// 初始化世界城市时间显示
function initWorldCityTimes() {
    console.log('开始初始化世界城市时间显示');
    
    // 检查continentContainers是否正确初始化
    if (!continentContainers || Object.keys(continentContainers).length === 0) {
        console.error('洲际容器未正确初始化，重新尝试获取DOM元素');
        // 尝试重新获取洲际容器
        continentContainers = {
            'Asia': document.getElementById('city-times-asia'),
            'Europe': document.getElementById('city-times-europe'),
            'North America': document.getElementById('city-times-north-america'),
            'South America': document.getElementById('city-times-south-america'),
            'Africa': document.getElementById('city-times-africa'),
            'Oceania': document.getElementById('city-times-oceania')
        };
        
        // 再次检查是否获取成功
        const missingContainers = Object.entries(continentContainers)
            .filter(([_, container]) => !container)
            .map(([name]) => name);
            
        if (missingContainers.length > 0) {
            console.error('仍然无法获取以下洲际容器:', missingContainers.join(', '));
            console.log('当前页面路径:', window.location.pathname);
            console.log('当前页面URL:', window.location.href);
            return; // 如果无法获取容器，则退出函数
        }
    }
    
    // 清空所有洲际容器
    Object.values(continentContainers).forEach(container => {
        if (container) container.innerHTML = '';
    });
    
    // 检查worldCities是否存在
    if (!worldCities || !Array.isArray(worldCities) || worldCities.length === 0) {
        console.error('worldCities数据不存在或为空');
        return;
    }
    
    // 检查currentCity是否存在
    if (!currentCity) {
        console.error('currentCity未定义，使用默认城市');
        currentCity = worldCities[0];
    }
    
    console.log('开始创建城市时间元素，城市总数:', worldCities.length);
    
    // 按洲际分组显示城市（排除当前选中城市）
    worldCities.filter(city => city.id !== currentCity.id).forEach(city => {
        const cityTimeElement = document.createElement('div');
        cityTimeElement.className = 'city-time';
        cityTimeElement.setAttribute('data-city-id', city.id);
        cityTimeElement.setAttribute('title', `${getCityName(city)}, ${getCountryName(city)} ${getTranslation('standardTime')}`);
        cityTimeElement.setAttribute('aria-label', `${getCityName(city)}, ${getCountryName(city)} ${getTranslation('standardTime')}`);
        cityTimeElement.innerHTML = `
            <div class="city-name">${getCityName(city)}, ${getCountryName(city)}</div>
            <div class="city-current-time" id="city-${city.id}"></div>
            <div class="city-current-date" id="city-date-${city.id}"></div>
        `;
        
        // 添加点击事件，跳转到城市详情页面
        cityTimeElement.addEventListener('click', function() {
            const cityId = this.getAttribute('data-city-id');
            // 检查当前路径，确定正确的相对路径
            let detailPagePath = '';
            if (window.location.pathname.includes('/zh/')) {
                detailPagePath = 'city.html?city=' + cityId;
            } else {
                detailPagePath = 'city.html?city=' + cityId;
            }
            window.location.href = detailPagePath;
        });
        
        // 根据城市的洲际信息，添加到对应的容器中
        const cityContinent = city.continent[currentLanguage] || city.continent['zh-CN'];
        const englishContinent = continentMapping[cityContinent] || cityContinent;
        const targetContainer = continentContainers[englishContinent];
        
        if (targetContainer) {
            targetContainer.appendChild(cityTimeElement);
        } else {
            console.error(`无法找到洲际容器: ${englishContinent}，城市: ${city.id}`);
        }
    });
    
    console.log('世界城市时间显示初始化完成');
}

// 切换主显示城市
function switchMainCity(city) {
    // 更新当前城市
    currentCity = city;
    
    // 更新页面标题
    updatePageTitle();
    
    // 更新时区信息
    updateTimezoneInfo();
    
    // 更新选择器（如果存在）
    if (citySelect) {
        citySelect.value = city.id;
    }
    
    // 重新初始化世界城市时间显示（排除当前选中城市）
    initWorldCityTimes();
    
    // 立即更新时间显示
    updateTime();
}

// 更新页面标题
function updatePageTitle() {
    const cityName = getCityName(currentCity);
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

// 更新时区信息函数
function updateTimezoneInfo() {
    // 更新时区信息
    const offsetSign = currentCity.offset >= 0 ? '+' : '';
    const cityName = getCityName(currentCity);
    const countryName = getCountryName(currentCity);
    
    // 根据当前语言更新描述
    regionInfo.textContent = `${getTranslation('region')}${countryName} ${cityName}`;
    
    if (currentLanguage === 'zh-CN') {
        timezoneOffset.textContent = `${getTranslation('timezone')}UTC/GMT ${offsetSign}${currentCity.offset}.00 (${offsetSign}${currentCity.offset}区)`;
        timezoneGmt.textContent = `${getTranslation('gmtPrefix')}${currentCity.offset > 0 ? getTranslation('gmtEarlier') : getTranslation('gmtLater')}${Math.abs(currentCity.offset)}${getTranslation('hour')}。`;
    } else {
        timezoneOffset.textContent = `${getTranslation('timezone')}UTC/GMT ${offsetSign}${currentCity.offset}.00`;
        timezoneGmt.textContent = `${getTranslation('gmtPrefix')} ${currentCity.offset > 0 ? getTranslation('gmtEarlier') : getTranslation('gmtLater')} ${Math.abs(currentCity.offset)} ${getTranslation('hour')}.`;
    }
    
    // 使用城市数据中的多语言描述信息
    timezoneDescription.textContent = currentCity.description[currentLanguage] || currentCity.description['zh-CN'];
    timezoneSource.textContent = currentCity.source[currentLanguage] || currentCity.source['zh-CN'];
    timezoneUsage.textContent = currentCity.usage[currentLanguage] || currentCity.usage['zh-CN'];
}

// 获取星期几的名称
function getWeekdayName(day) {
    const weekdays = {
        'zh-CN': ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'],
        'en-US': ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        'ja-JP': ['日曜日', '月曜日', '火曜日', '水曜日', '木曜日', '金曜日', '土曜日']
    };
    
    return weekdays[currentLanguage]?.[day] || weekdays['en-US'][day];
}

// 更新城市详情页面的时间显示
function updateCityPageTime() {
    // 检查必要的DOM元素是否存在
    const timeDisplay = document.getElementById('time-display');
    const dateInfo = document.getElementById('date-info');
    
    if (!timeDisplay || !dateInfo) {
        console.error('updateCityPageTime: 时间或日期显示元素不存在');
        return;
    }
    
    // 检查currentCity是否存在
    if (!currentCity) {
        console.error('updateCityPageTime: currentCity未定义');
        return;
    }
    
    // 获取当前UTC时间
    const now = new Date();
    
    // 计算城市当地时间
    const cityDate = new Date(now.getTime() + currentCity.offset * 60 * 60 * 1000);
    
    // 格式化时间显示
    const hours = String(cityDate.getUTCHours()).padStart(2, '0');
    const minutes = String(cityDate.getUTCMinutes()).padStart(2, '0');
    const seconds = String(cityDate.getUTCSeconds()).padStart(2, '0');
    const timeString = `${hours}:${minutes}:${seconds}`;
    
    // 更新时间显示
    timeDisplay.innerHTML = `<span class="time-hours">${hours}</span>:<span class="time-minutes">${minutes}</span>:<span class="time-seconds">${seconds}</span>`;
    
    // 格式化日期显示
    const year = cityDate.getUTCFullYear();
    const month = String(cityDate.getUTCMonth() + 1).padStart(2, '0');
    const day = String(cityDate.getUTCDate()).padStart(2, '0');
    const weekday = getWeekdayName(cityDate.getUTCDay());
    
    // 更新日期信息
    if (currentLanguage === 'zh-CN') {
        dateInfo.textContent = `${year}年${month}月${day}日 ${weekday}`;
    } else if (currentLanguage === 'en-US') {
        dateInfo.textContent = `${weekday}, ${month}/${day}/${year}`;
    } else if (currentLanguage === 'ja-JP') {
        dateInfo.textContent = `${year}年${month}月${day}日 ${weekday}`;
    }
}

// 更新世界城市时间
function updateWorldCityTimes() {
    // 检查当前页面是否为比较页面或城市详情页面
    const isComparePage = window.location.pathname.includes('compare.html');
    const isCityPage = window.location.pathname.includes('city.html');
    
    // 如果是城市详情页面，不需要更新世界城市时间，因为城市详情页面使用时间转换表
    if (isCityPage) {
        return;
    }
    
    // 比较页面有自己的时间更新逻辑，不需要执行这个函数
    if (isComparePage) {
        return;
    }
    
    console.log('开始更新世界城市时间');
    
    // 检查worldCities是否存在
    if (!worldCities || !Array.isArray(worldCities) || worldCities.length === 0) {
        console.error('updateWorldCityTimes: worldCities数据不存在或为空');
        return;
    }
    
    // 检查currentCity是否存在
    if (!currentCity) {
        console.error('updateWorldCityTimes: currentCity未定义');
        return;
    }
    
    // 获取当前UTC时间
    const now = new Date();
    console.log('当前UTC时间:', now.toISOString());
    
    // 获取要更新的城市列表
    const citiesToUpdate = worldCities.filter(city => city.id !== currentCity.id);
    console.log('需要更新的城市数量:', citiesToUpdate.length);
    
    // 检查是否有城市需要更新
    if (citiesToUpdate.length === 0) {
        console.warn('没有需要更新的城市');
        return;
    }
    
    // 更新非当前选中城市的时间
    let updatedCount = 0;
    let missingElementsCount = 0;
    
    citiesToUpdate.forEach(city => {
        // 计算城市当地时间（创建一个新的日期对象，基于当前UTC时间和城市时区偏移）
        const cityDate = new Date(now.getTime() + city.offset * 60 * 60 * 1000);
        
        // 格式化时间显示
        const cityHours = String(cityDate.getUTCHours()).padStart(2, '0');
        const cityMinutes = String(cityDate.getUTCMinutes()).padStart(2, '0');
        const citySeconds = String(cityDate.getUTCSeconds()).padStart(2, '0');
        
        // 格式化日期显示
        const cityYear = cityDate.getUTCFullYear();
        const cityMonth = String(cityDate.getUTCMonth() + 1).padStart(2, '0');
        const cityDay = String(cityDate.getUTCDate()).padStart(2, '0');
        const cityWeekday = getWeekdays()[cityDate.getUTCDay()];
        
        // 更新城市时间显示
        const cityTimeElement = document.getElementById(`city-${city.id}`);
        if (cityTimeElement) {
            cityTimeElement.textContent = `${cityHours}:${cityMinutes}:${citySeconds}`;
            updatedCount++;
        } else {
            missingElementsCount++;
            console.warn(`无法找到城市时间元素: city-${city.id}`);
        }
        
        // 更新城市日期显示
        const cityDateElement = document.getElementById(`city-date-${city.id}`);
        if (cityDateElement) {
            let dateText;
            if (currentLanguage === 'zh-CN') {
                dateText = `${cityYear}${getTranslation('year')}${cityMonth}${getTranslation('month')}${cityDay}${getTranslation('day')} ${cityWeekday}`;
            } else if (currentLanguage === 'en-US') {
                dateText = `${cityYear}${getTranslation('year')}${cityMonth}${getTranslation('month')}${cityDay} ${cityWeekday}`;
            }
            cityDateElement.textContent = dateText;
        } else {
            console.warn(`无法找到城市日期元素: city-date-${city.id}`);
        }
    });
    
    console.log(`世界城市时间更新完成: 成功更新${updatedCount}个城市, 缺失${missingElementsCount}个元素`);
    
    // 如果所有元素都缺失，可能需要重新初始化
    if (missingElementsCount > 0 && updatedCount === 0) {
        // 检查当前页面是否为城市详情页面
        const isCityPage = window.location.pathname.includes('city.html');
        if (isCityPage) {
            // 在城市详情页面，我们不需要初始化世界城市时间元素
            // 因为城市详情页面使用时间转换表而不是世界城市时间卡片
            return;
        }
        
        console.error('所有城市时间元素都缺失，尝试重新初始化世界城市时间');
        initWorldCityTimes();
    }
}

// 更新时间显示
function updateTime() {
    try {
        // 检查当前页面是否为比较页面或城市详情页面
        const isComparePage = window.location.pathname.includes('compare.html');
        const isCityPage = window.location.pathname.includes('city.html');
        
        // 如果是城市详情页面，更新时间显示和时间转换表
        if (isCityPage) {
            // 更新时间显示
            updateCityPageTime();
            
            // 更新时间转换表
            if (typeof updateTimeConversionTableTimes === 'function') {
                updateTimeConversionTableTimes();
            }
            return;
        }
        
        if (isComparePage) {
            // 比较页面有自己的时间更新逻辑，不需要执行这个函数
            return;
        }
        
        // 检查必要的DOM元素是否存在
        if (!timeDisplay) {
            console.error('updateTime: 时间显示元素不存在');
            // 尝试重新获取时间显示元素
            timeDisplay = document.getElementById('time-display');
            if (!timeDisplay) {
                console.error('updateTime: 无法重新获取时间显示元素，跳过更新');
                return;
            }
        }
        
        if (!dateInfo) {
            console.error('updateTime: 日期信息元素不存在');
            // 尝试重新获取日期信息元素
            dateInfo = document.getElementById('date-info');
            if (!dateInfo) {
                console.error('updateTime: 无法重新获取日期信息元素，跳过更新');
                return;
            }
        }
        
        // 检查currentCity是否存在
        if (!currentCity) {
            console.error('updateTime: currentCity未定义，使用默认城市');
            if (worldCities && worldCities.length > 0) {
                currentCity = worldCities[0];
            } else {
                console.error('updateTime: worldCities不存在或为空，无法更新时间');
                return;
            }
        }
        
        // 获取当前UTC时间
        const now = new Date();
        
        // 计算当前选中城市的时间
        const cityDate = new Date(now.getTime() + currentCity.offset * 60 * 60 * 1000);
        
        // 格式化时间显示
        const hours = String(cityDate.getUTCHours()).padStart(2, '0');
        const minutes = String(cityDate.getUTCMinutes()).padStart(2, '0');
        const seconds = String(cityDate.getUTCSeconds()).padStart(2, '0');
        
        // 更新时间显示
        timeDisplay.textContent = `${hours}:${minutes}:${seconds}`;
        
        // 格式化日期显示
        const year = cityDate.getUTCFullYear();
        const month = String(cityDate.getUTCMonth() + 1).padStart(2, '0');
        const day = String(cityDate.getUTCDate()).padStart(2, '0');
        const weekday = getWeekdays()[cityDate.getUTCDay()];
        
        // 根据当前语言格式化日期
        let dateText;
        if (currentLanguage === 'zh-CN') {
            dateText = `${year}${getTranslation('year')}${month}${getTranslation('month')}${day}${getTranslation('day')} ${weekday}`;
        } else if (currentLanguage === 'en-US') {
            dateText = `${year}${getTranslation('year')}${month}${getTranslation('month')}${day} ${weekday}`;
        }
        
        // 农历显示已移除
        
        // 更新日期信息
        dateInfo.textContent = dateText;
        
        // 如果是城市详情页面，更新时间转换表，否则更新世界城市时间
        if (isCityPage && typeof updateTimeConversionTableTimes === 'function') {
            updateTimeConversionTableTimes();
        } else {
            // 只在非城市详情页面更新世界城市时间
            updateWorldCityTimes();
        }
    } catch (error) {
        console.error('更新时间时发生错误:', error);
    }
}

// 页面加载完成后初始化
// 创建一个安全的htmlDocument引用
let safeHtmlDocument = null;
let htmlDocument = null; // 保留原变量名，防止其他地方引用出错
try {
    safeHtmlDocument = document.documentElement;
    htmlDocument = safeHtmlDocument;
    // 确保window.htmlDocument也被设置，以便在DOMContentLoaded事件中可以检查
    window.htmlDocument = htmlDocument;
} catch (e) {
    console.error('无法获取document.documentElement:', e);
}

document.addEventListener('DOMContentLoaded', function() {
    console.log('DOMContentLoaded事件触发，开始初始化页面');
    console.log('当前页面URL:', window.location.href);
    console.log('当前页面路径:', window.location.pathname);
    
    try {
        // 检查当前页面是否为比较页面
        const isComparePage = window.location.pathname.includes('compare.html');
        
        // 初始化DOM元素
        initDOMElements();
        
        // 如果是比较页面，则不执行以下代码
        if (isComparePage) {
            console.log('当前是比较页面，跳过主页面初始化');
            return;
        }
        
        // 检查必要的变量是否存在，如果不存在则尝试重新获取
        if (!window.htmlDocument) {
            window.htmlDocument = document.getElementById('html-document');
            console.log('重新获取window.htmlDocument:', window.htmlDocument);
        }
        if (!window.languageSelect) {
            window.languageSelect = document.getElementById('language-select');
            console.log('重新获取window.languageSelect:', window.languageSelect);
        }
        
        // 如果仍然无法获取必要变量，记录警告但继续执行
        if (!window.htmlDocument || !window.languageSelect) {
            console.warn('某些必要变量不可用，但将继续初始化');
        }
    } catch (error) {
        console.error('初始化检查出错:', error);
        return;
    }
    // 根据当前路径设置默认语言
    if (window.location.pathname.includes('/zh/')) {
        currentLanguage = 'zh-CN';
    } else {
        currentLanguage = 'en-US';
    }
    
    // 检查URL参数中是否有城市选择
    const urlParams = new URLSearchParams(window.location.search);
    const cityParam = urlParams.get('city');
    if (cityParam) {
        const selectedCity = worldCities.find(city => city.id === cityParam);
        if (selectedCity) {
            currentCity = selectedCity;
        }
    }
    
    try {
        // 初始化HTML文档的lang属性和语言选择器的值（仅在主页面执行）
        const safeHtmlDocument = window.htmlDocument || document.getElementById('html-document');
        if (typeof safeHtmlDocument === 'undefined' || safeHtmlDocument === null) {
            console.log('safeHtmlDocument未定义，跳过设置lang属性');
        } else if (typeof safeHtmlDocument.setAttribute === 'function') {
            try {
                safeHtmlDocument.setAttribute('lang', currentLanguage);
            } catch (e) {
                console.error('设置lang属性时出错:', e);
            }
        }
        
        // 设置语言选择器的值
        const safeLanguageSelect = window.languageSelect || document.getElementById('language-select');
        if (typeof safeLanguageSelect === 'undefined' || safeLanguageSelect === null) {
            console.log('languageSelect未定义，跳过设置语言');
        } else if (typeof safeLanguageSelect.value !== 'undefined') {
            try {
                safeLanguageSelect.value = currentLanguage;
            } catch (e) {
                console.error('设置语言选择器值时出错:', e);
            }
        }
    } catch (error) {
        console.error('设置语言属性时出错:', error);
    }
    
    // 检查当前页面是否为城市详情页面
    const isCityPage = window.location.pathname.includes('city.html');
    
    if (!isCityPage) {
        // 只在非城市详情页面执行这些操作
        // 初始化城市选择器和语言选择器
        try {
            initSelectors();
        } catch (e) {
            console.error('初始化选择器时出错:', e);
        }
        
        // 更新页面标题和时区信息以反映当前城市
        updatePageTitle();
        updateTimezoneInfo();
        
        // 初始化世界城市时间显示
        initWorldCityTimes();
    }
    
    // 立即更新一次时间
    updateTime();
    
    // 设置定时器，每秒更新一次时间
    setInterval(updateTime, 1000);
});