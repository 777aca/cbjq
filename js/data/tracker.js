var stReportSDK = new StReportSdk.getInstance(config);
var tracker = createTracker(stReportSDK)

function createTracker(stReportSdk) {
    return {
        load_page: function(s) {
            stReportSdk.report({
                eventName: 'load_page',
                eventDescription: '页面加载(默认上报，页面全部加载完才上报)',
                eventDataValue: {
                    td_pl: s
                }
            });
        },
        page_leave: function(s) {
            stReportSdk.report({
                eventName: 'page_leave',
                eventDescription: '离开页面(默认上报)',
                eventDataValue: {
                    td_pl: s
                }
            });
        },
        load_page_start: function(s) {
            stReportSdk.report({
                eventName: 'load_page_start',
                eventDescription: '页面加载(默认上报，进入页面就上报)',
                eventDataValue: {
                    td_pl: s
                }
            });
        },
        expose_page: function(title, kinds) {
            stReportSdk.report({
                eventName: 'expose_page',
                eventDescription: '页面曝光',
                eventDataValue: {
                    title: title,
                    kinds: kinds
                }
            });
        },
        click_pageweibo: function() {
            stReportSdk.report({
                eventName: 'click_pageweibo',
                eventDescription: '首页微博',
            });
        },
        click_pagebilibili: function() {
            stReportSdk.report({
                eventName: 'click_pagebilibili',
                eventDescription: '首页b站',
            });
        },
        click_pageqq: function() {
            stReportSdk.report({
                eventName: 'click_pageqq',
                eventDescription: '首页QQ',
            });
        },
        click_pagetaptap: function() {
            stReportSdk.report({
                eventName: 'click_pagetaptap',
                eventDescription: '首页tap',
            });
        },
        click_pagemovie: function() {
            stReportSdk.report({
                eventName: 'click_pagemovie',
                eventDescription: '首页播放视频',
            });
        },
        click_pagereserve: function() {
            stReportSdk.report({
                eventName: 'click_pagereserve',
                eventDescription: '首页立即预约',
            });
        },
        click_selectios: function() {
            stReportSdk.report({
                eventName: 'click_selectios',
                eventDescription: '选择iOS',
            });
        },
        click_selectandroid: function() {
            stReportSdk.report({
                eventName: 'click_selectandroid',
                eventDescription: '选择安卓',
            });
        },
        click_selectpc: function() {
            stReportSdk.report({
                eventName: 'click_selectpc',
                eventDescription: '选择PC',
            });
        },
        click_windowreserve: function(phone, status, reason) {
            stReportSdk.report({
                eventName: 'click_windowreserve',
                eventDescription: '弹窗立即预约',
                eventDataValue: {
                    phone: phone,
                    status: status,
                    status_reason: reason
                }
            });
        },
        click_shareqq: function() {
            stReportSdk.report({
                eventName: 'click_shareqq',
                eventDescription: 'qq分享',
            });
        },
        click_sharetieba: function() {
            stReportSdk.report({
                eventName: 'click_sharetieba',
                eventDescription: '贴吧分享',
            });
        },
        click_shareqqspace: function() {
            stReportSdk.report({
                eventName: 'click_shareqqspace',
                eventDescription: 'qq空间分享',
            });
        },
        click_shareweibo: function() {
            stReportSdk.report({
                eventName: 'click_shareweibo',
                eventDescription: '微博',
            });
        },
        click_audio: function(title) {
            stReportSdk.report({
                eventName: 'click_audio',
                eventDescription: '播放音频',
                eventDataValue: {
                    title: title
                }
            });
        },
        click_wallpaper: function() {
            stReportSdk.report({
                eventName: 'click_wallpaper',
                eventDescription: '点击壁纸'
            });
        },
        click_pv: function() {
            stReportSdk.report({
                eventName: 'click_pv',
                eventDescription: '点击pv',
            });
        },
        click_music: function() {
            stReportSdk.report({
                eventName: 'click_music',
                eventDescription: '点击音乐'
            });
        },
        click_cartoon: function() {
            stReportSdk.report({
                eventName: 'click_cartoon',
                eventDescription: '点击漫画',
            });
        },
        click_pvback: function() {
            stReportSdk.report({
                eventName: 'click_pvback',
                eventDescription: 'PV内页关闭'
            });
        },
        click_paper: function() {
            stReportSdk.report({
                eventName: 'click_paper',
                eventDescription: '壁纸关闭'
            });
        },
        click_exitpaper: function() {
            stReportSdk.report({
                eventName: 'click_exitpaper',
                eventDescription: '壁纸详情页关闭'
            });
        },
        click_exitmusic: function() {
            stReportSdk.report({
                eventName: 'click_exitmusic',
                eventDescription: '音乐内页关闭'
            });
        },
        click_exitcartoon1: function() {
            stReportSdk.report({
                eventName: 'click_exitcartoon1',
                eventDescription: '漫画列表页关闭'
            });
        },
        click_exitcartoon2: function() {
            stReportSdk.report({
                eventName: 'click_exitcartoon2',
                eventDescription: '漫画内页关闭'
            });
        },
        click_new: function() {
            stReportSdk.report({
                eventName: 'click_new',
                eventDescription: '最新'
            });
        },
        click_news: function() {
            stReportSdk.report({
                eventName: 'click_news',
                eventDescription: '新闻'
            });
        },
        click_notice: function() {
            stReportSdk.report({
                eventName: 'click_notice',
                eventDescription: '公告'
            });
        },
        click_events: function() {
            stReportSdk.report({
                eventName: 'click_events',
                eventDescription: '活动'
            });
        },
        click_more: function() {
            stReportSdk.report({
                eventName: 'click_more',
                eventDescription: '更多情报'
            });
        },
        click_banner: function(title) {
            stReportSdk.report({
                eventName: 'click_banner',
                eventDescription: '轮播图',
                eventDataValue: {
                    title: title
                }
            });
        },
        click_exitinfo: function() {
            stReportSdk.report({
                eventName: 'click_exitinfo',
                eventDescription: '关闭官方情报内页',
            });
        },
        click_download_pc: function(title) {
            stReportSdk.report({
                eventName: 'click_download_pc',
                eventDescription: 'PC下载',
                eventDataValue: {
                    title: title
                }
            });
        },
        click_download_android: function() {
            stReportSdk.report({
                eventName: 'click_download_android',
                eventDescription: '安卓下载',
            });
        },
        click_download_taptap: function() {
            stReportSdk.report({
                eventName: 'click_download_taptap',
                eventDescription: 'taptap下载',
            });
        },
        click_download_appstore: function() {
            stReportSdk.report({
                eventName: 'click_download_appstore',
                eventDescription: 'AppStore下载',
            });
        },
        click_appoint_taptap: function() {
            stReportSdk.report({
                eventName: 'click_appoint_taptap',
                eventDescription: 'taptap预约',
            });
        },
        click_appoint_appstore: function() {
            stReportSdk.report({
                eventName: 'click_appoint_appstore',
                eventDescription: 'appstore预约',
            });
        },
        click_floatinggift: function(title) {
            stReportSdk.report({
                eventName: 'click_floatinggift',
                eventDescription: '点击礼物浮窗',
                eventDataValue: {
                    title: title
                }
            });
        },
        click_nogift_exit: function() {
            stReportSdk.report({
                eventName: 'click_nogift_exit',
                eventDescription: '点击未领取退出',
            });
        },
        click_gift_confirm: function(phone, status) {
            stReportSdk.report({
                eventName: 'click_gift_confirm',
                eventDescription: '点击领取礼包',
                eventDataValue: {
                    phone: phone,
                    status: status
                }
            });
        },
        click_gift_pcdownload: function(title) {
            stReportSdk.report({
                eventName: 'click_gift_pcdownload',
                eventDescription: '礼包PC下载',
                eventDataValue: {
                    title: title
                }
            });
        },
        click_predownload_pc: function() {
            stReportSdk.report({
                eventName: 'click_predownload_pc',
                eventDescription: 'PC端预下载',
            });
        },
        click_predownload_ios: function() {
            stReportSdk.report({
                eventName: 'click_predownload_ios',
                eventDescription: 'iOS预下载',
            });
        },
        click_predownload_android: function() {
            stReportSdk.report({
                eventName: 'click_predownload_android',
                eventDescription: '安卓预下载',
            });
        },
        click_predownload_tap: function() {
            stReportSdk.report({
                eventName: 'click_predownload_tap',
                eventDescription: 'tap预下载',
            });
        },
        click_dlc1_cdk: function() {
            stReportSdk.report({
                eventName: 'click_dlc1_cdk',
                eventDescription: 'dlc1礼包入口',
            });
        },
        click_dlc1_button: function() {
            stReportSdk.report({
                eventName: 'click_dlc1_button',
                eventDescription: 'dlc1礼包内页确认按钮',
            });
        },
        click_dlc1_download: function() {
            stReportSdk.report({
                eventName: 'click_dlc1_download',
                eventDescription: 'dlc1礼包内页下载游戏',
            });
        },
        //end
    }
}

Number.isInteger =
    Number.isInteger ||
    function(value) {
        return typeof value === 'number' && isFinite(value) && Math.floor(value) === value;
    };

function checkTypeHOF(type) {
    switch (type) {
        case 'int':
            return Number.isInteger;
        case 'float':
            return value => typeof value === 'number' && !Number.isInteger(value);
        case 'boolean':
            return value => typeof value === 'boolean';
        case 'string':
            return value => typeof value === 'string';
        default:
            setTimeout(() => {
                throw new Error('st-report: invalid value type = ' + type);
            }, 0);
            return null;
    }
}