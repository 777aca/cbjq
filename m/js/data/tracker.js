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
        click_menu: function() {
            stReportSdk.report({
                eventName: 'click_menu',
                eventDescription: '点击目录',
            });
        },
        click_movieplay: function() {
            stReportSdk.report({
                eventName: 'click_movieplay',
                eventDescription: '点击播放视频按钮',
            });
        },
        click_selectios: function() {
            stReportSdk.report({
                eventName: 'click_selectios',
                eventDescription: '选择iOS平台',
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
                eventDescription: '选择pc',
            });
        },
        click_pagereserve: function() {
            stReportSdk.report({
                eventName: 'click_pagereserve',
                eventDescription: '首页立即预约',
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
        click_audio: function(title) {
            stReportSdk.report({
                eventName: 'click_audio',
                eventDescription: '队员介绍播放音频',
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
        click_exitmusic: function() {
            stReportSdk.report({
                eventName: 'click_exitmusic',
                eventDescription: '音乐页面关闭'
            });
        },
        click_exitcartoon: function() {
            stReportSdk.report({
                eventName: 'click_exitcartoon',
                eventDescription: '漫画内页-关闭'
            });
        },
        click_cartoonback: function() {
            stReportSdk.report({
                eventName: 'click_cartoonback',
                eventDescription: '漫画列表页面关闭'
            });
        },
        click_paper: function() {
            stReportSdk.report({
                eventName: 'click_paper',
                eventDescription: '壁纸关闭'
            });
        },
        click_pvback: function() {
            stReportSdk.report({
                eventName: 'click_pvback',
                eventDescription: 'PV页关闭'
            });
        },
        click_more: function() {
            stReportSdk.report({
                eventName: 'click_more',
                eventDescription: '官方情报页面-更多情报'
            });
        },
        click_newsbanner: function(title) {
            stReportSdk.report({
                eventName: 'click_newsbanner',
                eventDescription: '官方情报页面-轮播图',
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
                eventDescription: 'pc下载',
                eventDataValue: {
                    title: title
                }
            });
        },
        click_download_now: function(title) {
            stReportSdk.report({
                eventName: 'click_download_now',
                eventDescription: '立即下载',
                eventDataValue: {
                    title: title
                }
            });
        },
        click_share: function(title) {
            stReportSdk.report({
                eventName: 'click_share',
                eventDescription: '点击分享',
                eventDataValue: {
                    title: title
                }
            });
        },
        click_appoint_taptap: function(title) {
            stReportSdk.report({
                eventName: 'click_appoint_taptap',
                eventDescription: 'taptap预约',
                eventDataValue: {
                    title: title
                }
            });
        },
        click_appoint_appstore: function(title) {
            stReportSdk.report({
                eventName: 'click_appoint_appstore',
                eventDescription: 'appstore预约',
                eventDataValue: {
                    title: title
                }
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
        click_gift_phonedownload: function(title) {
            stReportSdk.report({
                eventName: 'click_gift_phonedownload',
                eventDescription: '礼包下载',
                eventDataValue: {
                    title: title
                }
            });
        },
        click_predownload_pc: function() {
            stReportSdk.report({
                eventName: 'click_predownload_pc',
                eventDescription: 'pc预下载',
            });
        },
        click_predownload_tap: function() {
            stReportSdk.report({
                eventName: 'click_predownload_tap',
                eventDescription: 'tap预下载',
            });
        },
        click_predownload: function(title) {
            stReportSdk.report({
                eventName: 'click_predownload',
                eventDescription: '预下载',
                eventDataValue: {
                    title: title
                }
            });
        },
        click_download_tap: function() {
            stReportSdk.report({
                eventName: 'click_download_tap',
                eventDescription: 'tap公测下载',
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
        click_dlc1_download: function(title) {
            stReportSdk.report({
                eventName: 'click_dlc1_download',
                eventDescription: 'dlc1礼包内页下载游戏',
                eventDataValue: {
                    title: title
                }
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