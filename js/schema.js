// 结构化数据脚本
document.addEventListener('DOMContentLoaded', function() {
    // 获取当前页面信息
    const pageTitle = document.title.split(' - ')[0];
    const pageUrl = window.location.href;
    const pageDescription = document.querySelector('meta[name="description"]').getAttribute('content');
    const isHomePage = pageUrl.endsWith('/') || pageUrl.endsWith('index.html');
    const isCityPage = pageUrl.includes('city.html');
    const isComparePage = pageUrl.includes('compare.html');
    const isChinesePage = pageUrl.includes('/zh/');
    
    // 创建WebApplication结构化数据
    const webAppData = {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        "name": pageTitle,
        "url": pageUrl,
        "applicationCategory": "UtilityApplication",
        "operatingSystem": "All",
        "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD"
        },
        "description": pageDescription
    };
    
    // 创建WebSite结构化数据
    const webSiteData = {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "name": isChinesePage ? "世界城市时间网" : "World City Times",
        "url": isChinesePage ? "https://www.worldcitytimes.top/zh/" : "https://www.worldcitytimes.top/",
        "description": pageDescription,
        "potentialAction": {
            "@type": "SearchAction",
            "target": isChinesePage ? "https://www.worldcitytimes.top/zh/city.html?q={search_term_string}" : "https://www.worldcitytimes.top/city.html?q={search_term_string}",
            "query-input": "required name=search_term_string"
        }
    };
    
    // 创建BreadcrumbList结构化数据
    const breadcrumbData = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [{
            "@type": "ListItem",
            "position": 1,
            "name": isChinesePage ? "首页" : "Home",
            "item": isChinesePage ? "https://www.worldcitytimes.top/zh/" : "https://www.worldcitytimes.top/"
        }]
    };
    
    // 根据页面类型添加面包屑导航项
    if (isCityPage) {
        breadcrumbData.itemListElement.push({
            "@type": "ListItem",
            "position": 2,
            "name": isChinesePage ? "城市时间" : "City Time",
            "item": pageUrl
        });
    } else if (isComparePage) {
        breadcrumbData.itemListElement.push({
            "@type": "ListItem",
            "position": 2,
            "name": isChinesePage ? "时区比较" : "Time Zone Comparison",
            "item": pageUrl
        });
    }
    
    // 创建script元素并添加WebApplication数据到页面
    const webAppScript = document.createElement('script');
    webAppScript.type = 'application/ld+json';
    webAppScript.text = JSON.stringify(webAppData);
    document.head.appendChild(webAppScript);
    
    // 创建script元素并添加WebSite数据到页面
    const webSiteScript = document.createElement('script');
    webSiteScript.type = 'application/ld+json';
    webSiteScript.text = JSON.stringify(webSiteData);
    document.head.appendChild(webSiteScript);
    
    // 创建script元素并添加BreadcrumbList数据到页面
    const breadcrumbScript = document.createElement('script');
    breadcrumbScript.type = 'application/ld+json';
    breadcrumbScript.text = JSON.stringify(breadcrumbData);
    document.head.appendChild(breadcrumbScript);
});