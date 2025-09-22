var mainswiper,
  musicList,
  wavesurfer,
  teamSwiper,
  txtItems,
  musicPlayList,
  pvSwipermain;
var armwh = $(window).height() * (100 / 1334); //武器波浪统一高度
//接口环境
var cmsData = {
  list: "/api/",
  detail: "/api/api.php?op=search_api&action=get_article_detail",
  download: "/api/index_download.php",
  pre_download: "/api/index_pre_download.php",
  reserve: "/api/appoint_config.php",
};
if (
  !(
    window.location.href.indexOf("local.xoyo.com") > -1 ||
    window.location.href.indexOf("localhost") > -1 ||
    window.location.href.indexOf("test-zt.xoyo.com") > -1
  )
) {
  //极验正式环境
  var JY_api = {
    geturl: "py-api.cbjq.com/ws",
    pid: "9c6bc5c39b0dcd706938498aa0fb155c",
    geeTestSettings: {
      url: "//py-api.cbjq.com/ws/core/captcha/pre_auth", // TODO 生产环境需要更换
      requestImpl: (url, params) => {
        // 确保这里返回数据结构为: {code: xxx, data: {...}, msg: xxx, message: xxx}
        // 如果采用其他如 axios 等请自行 resolve 到以上数据结构层级
        return $.ajax({
          url: url,
          data: params,
          dataType: "jsonp",
        }).then((data) => {
          return data;
        });
      },
    },
    pictureSettings: {
      captchaPicUrl: "//py-api.cbjq.com/ws/core/captcha/create",
    },
  };
} else {
  //极验测试环境
  var JY_api = {
    geturl: "test-ws.xoyo.com",
    pid: "572802db6e3b48ef9d8f657aa6dd8f72",
    codeLock: true,
    bookLock: true,
    geeTestSettings: {
      url: "//test-ws.xoyo.com/core/captcha/pre_auth", // TODO 生产环境需要更换
      requestImpl: (url, params) => {
        // 确保这里返回数据结构为: {code: xxx, data: {...}, msg: xxx, message: xxx}
        // 如果采用其他如 axios 等请自行 resolve 到以上数据结构层级
        return $.ajax({
          url: url,
          data: params,
          dataType: "jsonp",
        }).then((data) => {
          return data;
        });
      },
    },
    pictureSettings: {
      captchaPicUrl: "//test-ws.xoyo.com/core/captcha/create",
    },
  };
}

var app = new Vue({
  el: "#App",
  data: {
    menuShow: false,
    menuActiveIndex: 0,
    menu: [
      {
        url: "Gate",
        name: "零区大门",
      },
      // { url: 'Pre-Registration', name: '预约奖励' },
      {
        url: "Characters",
        name: "队员介绍",
      },
      {
        url: "Features",
        name: "游戏特色",
      },
      {
        url: "Moments",
        name: "光影记录",
      },
      {
        url: "News",
        name: "官方情报",
      },
    ],
    commonInfo: {
      indexVideo: "",
      bilibili: "",
      weibo: "",
      qq: "",
      taptap: "",
    },
    company: "海南西山居互动娱乐科技有限公司",
    isShowFooterAdd: false,
    isReserveOpen: false, //是否下载预约
    reserveUrl: {
      taptap: "",
      appstore: "",
    },
    isDownloadOpen: false, //是否开启下载
    downloadUrl: {
      pc: "",
      tap: "",
      appstore: "",
      andriod: "",
      ios: "",
    },
    isPreDownloadOpen: false, //是否开启预下载
    preDownloadUrl: {
      pc: "",
      tap: "",
      appstore: "",
      andriod: "",
    },
    deviceDownload: {
      android: false,
      ios: false,
    },
    ageDesc: false,
    adBan: [],
    adBanCur: "1",
    popUp: {
      booking: false,
      cdk: false,
      dlc: false,
      dlc3: false,
      alertTips: false,
      infoShow: false,
      listShow: false,
      details: [],
      list: [],
      wallpaper: false,
      featureDetails: false,
      pv: false,
      music: false,
      cartoon: false,
      cartoonList: false,
      cartoonInfo: false,
    },
    booking: {
      status: false,
      codeLock: true,
      bookLock: true,
      selectId: 1,
      message: "提示语句",
      form: {
        phone: "",
        code: "",
      },
    },
    gift: {
      isOpen: false,
      tips: "",
      status: false,
      limit: false,
      limitTxt: "",
      giftCode: "0000000000",
      codeLock: true,
      bookLock: true,
      countdown: 60,
      phone: "",
      code: "",
      down_load_status: "",
    },
    dlc: {
      isOpen: false,
      tips: "",
      status: false,
      limit: false,
      limitTxt: "",
      giftCode: "0000000000",
      codeLock: true,
      bookLock: true,
      countdown: 60,
      phone: "",
      code: "",
      open_send_code: false,
    },
    dlc3: {
      isOpen: false,
      tips: "",
      status: false,
      limit: false,
      limitTxt: "",
      giftCode: "0000000000",
      codeLock: true,
      bookLock: true,
      countdown: 60,
      phone: "",
      code: "",
      open_send_code: false,
    },
    session_id: "",
    countdown: 60,
    page: {
      pagenum: 1,
      pagetotal: 0,
      pagesize: 100,
    },
    allNews: [
      {
        category: "公告",
        list: [],
      },
      {
        category: "活动",
        list: [],
      },
      {
        category: "新闻",
        list: [],
      },
    ],
    allNewsHome: [
      {
        category: "公告",
        list: [],
      },
      {
        category: "活动",
        list: [],
      },
      {
        category: "新闻",
        list: [],
      },
    ],
    newsList: [],
    categoryNum: 0,
    listNewNews: [],
    listNews: {
      pagetotal: 0,
      category: "新闻",
      list: [],
    },
    listNotice: {
      pagetotal: 0,
      list: [],
    },
    listActivity: {
      pagetotal: 0,
      list: [],
    },
    popUpCategoryNum: 0,
    feature: {
      list: [],
    },
    rewardsList: [],
    bookingNumber: 0,
    teamList: [],
    teamMain: {},
    teamDescShow: 0,
    curAudioPlaying: [],
    moments: {
      wallpaper: [],
      pv: [],
      video_top: {},
      sortid: 1,
      music: [],
      musicListOpen: false,
      cartoon: {
        activeNum: "1",
        sortid: 1,
        list: [],
        info: {
          name: "",
          img: "",
        },
      },
      wavemusic: {
        duration: "",
        currentTime: "",
      },
    },
    bigImage: "",
    catalog: {
      show: false,
      activeIndex: "1",
    },
    dlcfab: false,
    dlc4fab: false,
  },
  methods: {
    dlcFab() {
      // 获取当前时间
      const currentDate = new Date();

      // 创建指定日期的对象（2024年8月9日23:59）
      const targetDate = new Date(2024, 8, 12, 12, 0);

      // 比较当前时间和目标日期
      if (currentDate > targetDate) {
        console.log("当前时间未超过2024年8月9日23:59");
        this.dlcfab = true;
      } else {
        console.log("当前时间未超过2024年8月9日23:59");
        this.dlcfab = false;
      }
    },
    dlc4Fab() {
      // 获取当前时间
      const currentDate = new Date();

      // 创建指定日期的对象（2023年12月7日12:00）
      const targetDate = new Date(2023, 11, 7, 12, 0);

      // 比较当前时间和目标日期
      if (currentDate > targetDate) {
        this.dlc4fab = false;
      } else {
        this.dlc4fab = false;
      }
    },
    getMenuShow() {
      this.menuShow = !this.menuShow;
      tracker.click_menu();
    },
    getSwiper(e) {
      mainswiper.slideTo(e, 1000, false);
      this.menuActiveIndex = e;
      this.menuShow = false;
    },
    openPopUp(name) {
      var _self = this;
      if (name == "listShow") {
        _self.popUp.listShow = true;
        _self.changPopUpData(0);
        tracker.click_more();
      }
      if (name == "wallpaper") {
        _self.popUp.wallpaper = true;
        if (_self.moments.wallpaper.length == 0) {
          _self.getWallpaperList(); //壁纸
        }
        tracker.click_wallpaper();
        tracker.expose_page("壁纸", "");
      }
      if (name == "pv") {
        _self.popUp.pv = true;
        tracker.click_pv();
      }
      if (name == "music") {
        _self.popUp.music = true;
        tracker.click_music();
        if ($("#list_ul li").length == 0) {
          _self.musicBoxScript();
          //加载音乐插件
          var element = document.createElement("script");
          element.src = "js/plug-in/howler/player.js";
          document.body.appendChild(element);
        }
      }
      if (name == "cartoon") {
        _self.popUp.cartoon = true;
        tracker.click_cartoon();
        //漫画
        _self.cartoonScript();
      }
      if (name == "cartoonInfo") {
        _self.popUp.cartoonInfo = true;
      }
    },
    closepopUp(name) {
      var _self = this;
      if (name == "infoShow") {
        _self.popUp.infoShow = false;
      }
      if (name == "listShow") {
        _self.popUp.listShow = false;
        _self.popUpCategoryNum = 0;
        _self.page.pagenum = 1;
        _self.getNewsList();
        _self.getNoticeList();
        _self.getActivityList();
        tracker.click_exitinfo();
      }
      if (name == "wallpaper") {
        _self.popUp.wallpaper = false;
        tracker.click_paper();
        //关闭时 返回顶部
      }
      if (name == "featureDetails") {
        _self.popUp.featureDetails = false;
      }
      if (name == "pv") {
        _self.popUp.pv = false;
        tracker.click_pvback();
      }
      if (name == "music") {
        _self.popUp.music = false;
        //关闭音乐
        if ($("#pauseBtn").css("display") == "block") {
          $("#pauseBtn").click();
        }
        tracker.click_exitmusic();
        _self.moments.musicListOpen = false;
      }
      if (name == "cartoon") {
        _self.popUp.cartoon = false;
        tracker.click_cartoonback();
        var ctimer = setTimeout(() => {
          txtItems.slideTo(1, 1000, false);
          $(".flipster-cartoon #flipster-0").click();
          //重新排序
          if (_self.moments.cartoon.sortid == 2) {
            _self.moments.cartoon.sortid = 1;
            _self.getCartoonList();
          }
          document.querySelector(".popUp-cartoonList .list dl").scrollTop = 0; //重设置顶
          clearTimeout(ctimer);
        }, 500);
      }
      if (name == "cartoonInfo") {
        _self.popUp.cartoonInfo = false;
        tracker.click_exitcartoon();
      }
      if (name == "cartoonList") {
        _self.popUp.cartoonList = false;
      }
    },
    openNews(id, catid, title, banid) {
      var _self = this;
      _self.popUp.infoData = [];
      if (banid != undefined) {
        catid = banid.slice(0, 4);
        id = banid.slice(-2);
      }

      window.location.href =
        "news.html?infoid=" + id + "&catid=" + catid + "&fromhome=1";

      //官方情报详情 上报
      if (title != undefined || title != "") {
        tracker.expose_page("官方情报", title);
      }
    },
    openVideoShow(m, trackerid, kinds) {
      window.location.href = "video.html?url=" + m;
      //上报
      if (trackerid == "home") {
        tracker.click_movieplay();
      }
      if (trackerid == "pv") {
        tracker.expose_page("PV", kinds);
      }
    },
    changData(num) {
      var _self = this;
      $("#NEWS .news-list").removeClass("show");
      _self.categoryNum = num;
      setTimeout(() => {
        if (num == 0) {
          _self.newsList = _self.listNewNews;
        }
        if (num == 1) {
          _self.newsList = _self.listNews.list;
        }
        if (num == 2) {
          _self.newsList = _self.listNotice.list;
        }
        if (num == 3) {
          _self.newsList = _self.listActivity.list;
        }
        setTimeout(() => {
          $("#NEWS  .news-list").addClass("show");
        }, 300);
      }, 300);
    },
    changPopUpData(num) {
      var _self = this;
      _self.popUp.list = [];
      _self.popUpCategoryNum = num;
      if (num == 0) {
        _self.popUp.list = _self.listNewNews.slice(0, 8); //限制最新新闻个数
      } else {
        _self.page.pagenum = 1;
        _self.getNewsList();
        _self.getNoticeList();
        _self.getActivityList();
        if (num == 1) {
          _self.popUp.list = _self.listNews.list;
          _self.page.pagetotal = _self.listNews.pagetotal;
        }
        if (num == 2) {
          _self.popUp.list = _self.listNotice.list;
          _self.page.pagetotal = _self.listNotice.pagetotal;
        }
        if (num == 3) {
          _self.popUp.list = _self.listActivity.list;
          _self.page.pagetotal = _self.listActivity.pagetotal;
        }
      }
    },
    PCdownloadAnd() {
      var _self = this;
      _self.getAlertTips("请到PC端下载游戏");
      if (_self.deviceDownload.android) {
        tracker.click_download_pc("android");
      }
      if (_self.deviceDownload.ios) {
        tracker.click_download_pc("ios");
      }
    },
    prePCdownloadAnd() {
      var _self = this;
      _self.getAlertTips("请到PC端下载游戏");
      tracker.click_predownload_pc();
    },
    goTapWlink(name) {
      var _self = this;
      if ((name = "tap")) {
        window.location.href = _self.downloadUrl.tlink;
        tracker.click_download_tap();
      }
      if ((name = "pretap")) {
        window.location.href = _self.preDownloadUrl.tlink;
        tracker.click_predownload_tap();
      }
    },
    trackerTapTap() {
      var _self = this;
      if (_self.deviceDownload.android) {
        tracker.click_appoint_taptap("android");
      }
      if (_self.deviceDownload.ios) {
        tracker.click_appoint_taptap("ios");
      }
    },
    trackerAppStore() {
      var _self = this;
      if (_self.deviceDownload.android) {
        tracker.click_appoint_appstore("android");
      }
      if (_self.deviceDownload.ios) {
        tracker.click_appoint_appstore("ios");
      }
    },
    openBooking() {
      var _self = this;
      _self.popUp.booking = true;
      //首页立即预约 上报
      tracker.click_pagereserve();
    },
    closeBooking() {
      var _self = this;
      _self.popUp.booking = false;
      _self.booking.status = false;
      _self.booking.form.phone = null;
      _self.booking.form.code = null;
      _self.countdown = 0;
      $(".popUp-Booking .form dd label").show();
    },
    openCDK(title) {
      var _self = this;
      _self.popUp.cdk = true;
      tracker.click_floatinggift(title);
    },
    closeCDK() {
      var _self = this;
      _self.popUp.cdk = false;
      _self.gift.status = false;
      _self.gift.giftCode = null;
      _self.gift.limit = false;
      _self.gift.phone = null;
      _self.gift.code = null;
      _self.gift.countdown = 0;
      $("#CDK .form dd label").show();
      tracker.click_nogift_exit();
    },
    openDLC() {
      var _self = this;
      _self.popUp.dlc = true;
      tracker.click_dlc1_cdk();
    },
    openDLC3() {
      var _self = this;
      _self.popUp.dlc3 = true;
      tracker.click_dlc1_cdk();
    },
    closeDLC() {
      var _self = this;
      _self.popUp.dlc = false;
      _self.dlc.status = false;
      _self.dlc.giftCode = null;
      _self.dlc.limit = false;
      _self.dlc.phone = null;
      _self.dlc.code = null;
      _self.dlc.countdown = 0;

      _self.popUp.dlc3 = false;
      _self.dlc3.status = false;
      _self.dlc3.giftCode = null;
      _self.dlc3.limit = false;
      _self.dlc3.phone = null;
      _self.dlc3.code = null;
      _self.dlc3.countdown = 0;
      $("#DLC .form dd label").show();
    },
    //分页
    pageChange(pageindex) {
      var _self = this;
      if (pageindex < 1) {
        pageindex = 1;
      }
      if (pageindex > Math.ceil(_self.page.pagetotal / _self.page.pagesize)) {
        pageindex = Math.ceil(_self.page.pagetotal / _self.page.pagesize);
      }

      _self.page.pagenum = pageindex;
      if (_self.popUpCategoryNum == 1) {
        _self.getNewsList();
        var getntime = setTimeout(() => {
          _self.popUp.list = _self.listNews.list;
          clearTimeout(getntime);
        }, 300);
      } else if (_self.popUpCategoryNum == 2) {
        _self.getNoticeList();
        var getnotime = setTimeout(() => {
          _self.popUp.list = _self.listNotice.list;
          clearTimeout(getnotime);
        }, 300);
      } else if (_self.popUpCategoryNum == 3) {
        _self.getActivityList();
        var getatime = setTimeout(() => {
          _self.popUp.list = _self.listActivity.list;
          clearTimeout(getatime);
        }, 300);
      }
    },
    //千位
    formatThousand(num) {
      var reg = /\d{1,3}(?=(\d{3})+$)/g;
      return (num + "").replace(reg, "$&.");
    },
    //时间戳转换
    formatUpdate(num) {
      var date = new Date(num * 1000);
      var year = date.getFullYear().toString();
      var month = (date.getMonth() + 1).toString();
      var date = date.getDate().toString();
      if (month < 10) {
        month = "0" + month;
      }
      if (date < 10) {
        date = "0" + date;
      }
      return year + " / " + month + " / " + date;
    },
    formatMonth(num) {
      var date = new Date(num * 1000);
      var enName = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sept",
        "Oct",
        "Nov",
        "Dec",
      ];
      return enName[(date.getMonth() + 1).toString() - 1];
    },
    formatFullYear(num) {
      var date = new Date(num * 1000);
      return date.getFullYear().toString();
    },
    formatDate(num) {
      var date = new Date(num * 1000);
      return date.getDate().toString();
    },
    formatTitle(title) {
      return title.replace("_", " ");
    },
    selectPlatform(n) {
      this.booking.selectId = n;
    },
    //延时操作
    setTime() {
      var _self = this;
      if (_self.countdown == 0) {
        $("#codebtn span").html("发送验证码");
        _self.countdown = 60;
        return false;
      } else {
        $("#codebtn span").html("重新发送:" + _self.countdown + "s");
        _self.countdown--;
      }
      setTimeout(function () {
        _self.setTime();
      }, 1000);
    },
    gift_setTime() {
      var _self = this;
      if (_self.gift.countdown == 0) {
        $("#gift_codebtn span").html("发送验证码");
        _self.gift.countdown = 60;
        return false;
      } else {
        $("#gift_codebtn span").html(
          "重新发送倒计时:" + _self.gift.countdown + "s"
        );
        _self.gift.countdown--;
      }
      setTimeout(function () {
        _self.gift_setTime();
      }, 1000);
    },
    dlc_setTime() {
      var _self = this;
      if (_self.dlc.countdown == 0) {
        $("#dlc_codebtn span").html("发送验证码");
        _self.dlc.countdown = 60;
        return false;
      } else {
        $("#dlc_codebtn span").html(
          "重新发送倒计时:" + _self.dlc.countdown + "s"
        );
        _self.dlc.countdown--;
      }
      setTimeout(function () {
        _self.dlc_setTime();
      }, 1000);
    },
    dlc3_setTime() {
      var _self = this;
      if (_self.dlc3.countdown == 0) {
        $("#dlc3_codebtn span").html("发送验证码");
        _self.dlc3.countdown = 60;
        return false;
      } else {
        $("#dlc3_codebtn span").html(
          "重新发送倒计时:" + _self.dlc3.countdown + "s"
        );
        _self.dlc3.countdown--;
      }
      setTimeout(function () {
        _self.dlc3_setTime();
      }, 1000);
    },
    getAlertTips(t) {
      var _self = this;
      _self.booking.message = t;
      _self.popUp.alertTips = true;
      setTimeout(() => {
        _self.popUp.alertTips = false;
      }, 3000);
    },
    convertRange(n, t, o) {
      return ((n - t[0]) * (o[1] - o[0])) / (t[1] - t[0]) + o[0];
    },
    mainScript() {
      var _self = this;

      //新闻banner
      if (_self.adBan.length > 1) {
        new Swiper(".news-banner .swiper-container", {
          effect: "fade",
          fadeEffect: {
            crossFade: true,
          },
          speed: 1000,
          slideClass: "pic",
          loop: true,
          autoplay: {
            delay: 3000,
            disableOnInteraction: false,
          },
          pagination: {
            el: ".pages-dots",
            bulletClass: "ban-dot",
            bulletActiveClass: "active",
            modifierClass: "ban-dot-",
            clickable: true,
          },
          on: {
            transitionStart: function () {
              _self.adBanCur = this.realIndex + 1;
            },
          },
        });
      }

      $(".news_link").click(function () {
        var id = $(this).data("id");
        var catid = $(this).data("catid");
        var articleid = $(this).data("articleid");
        //var title = $(this).data('title');
        _self.openNews(id, catid, "", articleid);
      });
      $(".video_link").click(function () {
        var link = $(this).data("link");
        _self.openVideoShow(link);
      });

      setTimeout(() => {
        _self.getNewNews(); //最新情报
      }, 1000);

      //加载二级栏目数据
      _self.getPlayerList(); //队员介绍
      _self.getGameFeature(); //游戏特色
      //表单 placeholder 取消
      $(".form dd").each(function () {
        var tips = $(this).find("label");
        var input = $(this).find(".text");
        input.val("");
        input.focus(function () {
          tips.hide();
        });
        input.blur(function () {
          var val = $(this).val();
          if (val == "") tips.show();
        });
        tips.click(function () {
          $(this).hide();
          $(this).next(".text").focus();
        });
      });

      //武器位置波浪
      _self.armsWave();

      var timer1 = setTimeout(function () {
        //队员
        _self.teamScript();
        _self.teamPicInit();
        //特色
        _self.featureScript();
        clearTimeout(timer1);
      }, 2000);

      //复制
      var clipboard = new ClipboardJS(".g-copy");
      clipboard.on("success", function (e) {
        _self.getAlertTips("复制礼包码成功");
        e.clearSelection();
      });
    },
    teamScript() {
      var _self = this;
      //队员
      teamSwiper = new Swiper(".teamSwiper", {
        effect: "fade",
        //observer: true,
        //observeParents: true,
        updateOnWindowResize: true,
        fadeEffect: {
          crossFade: true,
        },
        speed: 1000,
        navigation: {
          prevEl: ".team-btnprev",
          nextEl: ".team-btnnext",
        },
        pagination: {
          el: ".team-page aside",
          bulletClass: "ban-dot",
          bulletActiveClass: "active",
          modifierClass: "ban-dot-",
          clickable: true,
        },
        on: {
          slideChange: function () {
            if (mainswiper.activeIndex == 1) {
              tracker.expose_page(
                "队员介绍",
                this.slides[this.activeIndex].dataset.kinds
              );
            }
          },
          transitionStart: function () {
            _self.teamDescShow = this.activeIndex;
            //切换内容
            $(".team-desc .main").removeClass("show");
            $("#teamPicSwiper").removeClass("active");
            var time2 = setTimeout(function () {
              _self.teamMain = _self.teamList[_self.teamDescShow];
              _self.teamMain.first_name = _self.formatTitle(
                _self.teamList[_self.teamDescShow].first_name
              );
              _self.teamMain.first_name2 = _self.formatTitle(
                _self.teamList[_self.teamDescShow].first_name2
              );
              $(".team-desc .main").addClass("show");
              _self.imgLoad(_self.teamMain.role_image_1, function () {
                _self.imgLoad(_self.teamMain.role_image_2_shadow, function () {
                  $("#teamPicSwiper").addClass("active");
                  _self.teamPicInit();
                });
              });
              clearTimeout(time2);
            }, 500);
            var time3 = setTimeout(function () {
              var _main = $(".team-desc .main").find(".audio-player");
              $("#arms-waves").css("top", _main.position().top + armwh / 2);
              clearTimeout(time3);
            }, 600);
            //分页焦点位置
            var nn = this.activeIndex + 1;
            //if (nn >= 10) {
            $(".team-controls .cur").text(nn);
            // } else {
            // 	$(".team-controls .cur").text("0" + nn);
            // }
            if (nn > 5) {
              var numarr = (nn - 5) * -0.34 + "rem";
              $(".team-page aside").css(
                "transform",
                "translateX(" + numarr + ")"
              );
            } else {
              $(".team-page aside").css("transform", "translateX(0)");
            }
            //点击分页切换的时候 左右按钮的显示隐藏逻辑
            if (this.activeIndex == 0) {
              $(".team-btnprev,.team-btnnext_last").hide();
              $(".team-btnprev_last,.team-btnnext").show();
            } else if (this.activeIndex == _self.teamList.length - 1) {
              $(".team-btnprev,.team-btnnext_last").show();
              $(".team-btnprev_last,.team-btnnext").hide();
            } else {
              $(".team-btnprev,.team-btnnext").show();
              $(".team-btnprev_last,.team-btnnext_last").hide();
            }
          },
        },
      });

      var time4 = setTimeout(function () {
        if (_self.teamList.length >= 1) {
          var _main = $(".team-desc .main").find(".audio-player");
          $("#arms-waves").css("top", _main.position().top + armwh / 2);
        }
        clearTimeout(time4);
      }, 300);

      if (teamSwiper.isBeginning) {
        $(".team-btnprev,.team-btnnext_last").hide();
        $(".team-btnprev_last,.team-btnnext").show();
      }
      //为了能循环的操作~_~
      $(".team-btnprev_last").click(function () {
        teamSwiper.slideTo(_self.teamList.length - 1, 1000, false);
        $(this).hide();
        $(".team-btnprev,.team-btnnext_last").show();
        $(".team-btnnext").hide();
      });
      $(".team-btnnext_last").click(function () {
        teamSwiper.slideTo(0, 1000, false);
        $(this).hide();
        $(".team-btnnext,.team-btnprev_last").show();
        $(".team-btnprev").hide();
      });

      $(".team-btnprev").click(function () {
        $(".team-btnnext").show();
        $(".team-btnnext_last").hide();
        if (teamSwiper.isBeginning) {
          $(".team-btnprev_last").show();
          $(this).hide();
        }
      });
      $(".team-btnnext").click(function () {
        $(".team-btnprev").show();
        $(".team-btnprev_last").hide();
        if (teamSwiper.isEnd) {
          $(".team-btnnext_last").show();
          $(this).hide();
        }
      });
    },
    teamPicInit() {
      var _self = this;
      $("#teamPicSwiper").empty();
      $("#teamPicSwiper").append(
        '<div class="teamPicGroup-zc  swiper-container"><div class="swiper-wrapper"></div></div><div class="teamPicGroup-yz  swiper-container"><div class="swiper-wrapper"></div></div>'
      );
      if (_self.teamMain.role_image_1) {
        $(".teamPicGroup-zc .swiper-wrapper").append(
          '<div class="swiper-slide" data-kinds="' +
            _self.teamMain.title +
            '"><figure class="Ispic load-pic" style="background-image: url(' +
            _self.teamMain.role_image_1 +
            ');"></figure></div>'
        );
      }
      if (_self.teamMain.role_image_2_shadow) {
        $(".teamPicGroup-yz .swiper-wrapper").append(
          '<div class="swiper-slide"><figure class="Ispic load-pic" style="background-image: url(' +
            _self.teamMain.role_image_2_shadow +
            ');"></figure></div>'
        );
      }
      if (_self.teamMain.role_image_1_shadow) {
        $(".teamPicGroup-yz .swiper-wrapper").append(
          '<div class="swiper-slide"><figure class="Ispic load-pic" style="background-image: url(' +
            _self.teamMain.role_image_1_shadow +
            ');"></figure></div>'
        );
      }
      if (_self.teamMain.role_image_2) {
        $(".teamPicGroup-zc .swiper-wrapper").append(
          '<div class="swiper-slide" data-kinds="' +
            _self.teamMain.title_2 +
            '"><figure class="Ispic load-pic" style="background-image: url(' +
            _self.teamMain.role_image_2 +
            ');"></figure></div>'
        );
        $(".teamPicGroup-zc").append(
          '<div class="btn-area"><div class="btn-prev"></div><div class="btn-next"></div><aside class="ani"><span class="l"><i></i></span><em class="j"></em><em class="q"><i></i><i></i><i></i></em><span class="r"><i></i></span></aside></div>'
        );
        _self.teamPicEach();
      } else {
        var etimer = setTimeout(() => {
          $(".team-desc .item-change")
            .find(".item-c")
            .eq(0)
            .addClass("item-show")
            .siblings()
            .removeClass("item-show");
          $(".teamPicGroup-zc .swiper-slide").addClass("swiper-slide-active");
          clearTimeout(etimer);
        }, 300);
      }
      //清除播放中的样式
      $("#play-btn-a , #play-btn-b").removeClass("stop");
    },
    teamPicEach() {
      var _self = this;

      var zc = new Swiper(".teamPicGroup-yz", {
        updateOnWindowResize: true,
        effect: "fade",
        fadeEffect: {
          crossFade: true,
        },
        speed: 1000,
        loop: true,
        navigation: {
          prevEl: ".teamPicGroup-zc .btn-prev",
          nextEl: ".teamPicGroup-zc .btn-next",
        },

        controller: {
          control: zc,
        },

        on: {
          transitionStart: function () {
            var e = this.realIndex;
            $(".team-desc .item-change")
              .find(".item-c")
              .eq(e)
              .addClass("item-show")
              .siblings()
              .removeClass("item-show");
            if ($("#play-btn-a").hasClass("stop")) {
              _self.pauseAudio(
                "index-audio-a",
                "play-btn-a",
                "audio-currenttime-a"
              );
            }
            if ($("#play-btn-b").hasClass("stop")) {
              _self.pauseAudio(
                "index-audio-b",
                "play-btn-b",
                "audio-currenttime-b"
              );
            }
            var atimer = setTimeout(() => {
              var _main = $(".team-desc .main .item-show").find(".tit-en");
              $("#arms-waves").css("top", _main.position().top);
              clearTimeout(atimer);
            }, 300);
          },
        },
      });
      var yz = new Swiper(".teamPicGroup-zc", {
        effect: "fade",
        updateOnWindowResize: true,
        fadeEffect: {
          crossFade: true,
        },
        speed: 1000,
        loop: true,
        controller: {
          control: zc,
        },
      });
      yz.controller.control = zc;
      zc.controller.control = yz;
      yz.on("slideChange", function () {
        console.log(11111);
        var e = this.realIndex;
        $(".team-desc .item-change")
          .find(".item-c")
          .eq(e)
          .addClass("item-show")
          .siblings()
          .removeClass("item-show");
      });

      //点击左右按钮上报
      $(".teamPicGroup-zc .btn-prev").click(function () {
        tracker.expose_page(
          "队员介绍",
          yz.slides[yz.previousIndex - 1].dataset.kinds
        );
      });
      $(".teamPicGroup-zc .btn-next").click(function () {
        tracker.expose_page(
          "队员介绍",
          yz.slides[yz.previousIndex - 1].dataset.kinds
        );
      });
    },
    armsWave() {
      var h = armwh;
      var armswaves = new SineWaves({
        el: document.getElementById("arms-waves"),
        speed: 5,
        width: function () {
          return $("#App").width();
        },
        height: function () {
          return h;
        },
        wavesWidth: "95%",
        ease: "SineInOut",
        waves: [
          {
            timeModifier: 1,
            lineWidth: 1,
            amplitude: h * (35 / 56),
            wavelength: 110,
            segmentLength: 20,
          },
          {
            timeModifier: 1,
            lineWidth: 1,
            amplitude: h * (35 / 56),
            wavelength: 115,
            segmentLength: 20,
          },
          {
            timeModifier: 1,
            lineWidth: 1,
            amplitude: h * (35 / 56),
            wavelength: 120,
            segmentLength: 20,
          },
          {
            timeModifier: 1,
            lineWidth: 1,
            amplitude: h * (35 / 56),
            wavelength: 125,
            segmentLength: 20,
          },
          {
            timeModifier: 1,
            lineWidth: 1,
            amplitude: h * (35 / 56),
            wavelength: 130,
            segmentLength: 20,
          },
          {
            timeModifier: 1,
            lineWidth: 1,
            amplitude: h * (35 / 56),
            wavelength: 135,
            segmentLength: 20,
          },
          {
            timeModifier: 1,
            lineWidth: 1,
            amplitude: h * (35 / 56),
            wavelength: 140,
            segmentLength: 20,
          },
          {
            timeModifier: 1,
            lineWidth: 1,
            amplitude: h * (35 / 56),
            wavelength: 145,
            segmentLength: 20,
          },
          {
            timeModifier: 1,
            lineWidth: 1,
            amplitude: h * (35 / 56),
            wavelength: 150,
            segmentLength: 20,
          },
        ],
        resizeEvent: function () {
          var gradient = this.ctx.createLinearGradient(0, 0, this.width, 0);
          gradient.addColorStop(0, "rgba(48, 87, 218, 0)");
          gradient.addColorStop(0.5, "rgba(48, 87, 218, 0.36)");
          gradient.addColorStop(1, "rgba(48, 87, 218, 0)");

          var index = -1;
          var length = this.waves.length;
          while (++index < length) {
            this.waves[index].strokeStyle = gradient;
          }

          // Clean Up
          index = void 0;
          length = void 0;
          gradient = void 0;
        },
      });
    },
    musicBoxScript() {
      musicPlayList = new Swiper("#pic-playlist", {
        loop: true,
        speed: 300,
        eventsTarged: "#pic-playlist",
        //slideToClickedSlide: true,
        slidesPerView: 3,
        loopedSlides: 3,
        loopAdditionalSlides: 2,
        centeredSlides: true,
        mousewheel: true,
        on: {
          slideChange: function () {
            $("#list_ul li").eq(this.realIndex).click();
            $("#pic-playlist .current").addClass("ani");
            var pctime = setTimeout(() => {
              $("#pic-playlist .current").removeClass("ani");
              clearTimeout(pctime);
            }, 2400);
          },
        },
      });
      $("#pic-playlist .swiper-slide:not(.swiper-slide-active)").click(
        function () {
          var nn = $(this).data("swiper-slide-index");
          musicPlayList.slideToLoop(nn, 300, false);
        }
      );
    },
    openMusicList() {
      this.moments.musicListOpen = !this.moments.musicListOpen;
    },
    //转换时分
    formatTime(secs) {
      var minutes = Math.floor(secs / 60) || 0;
      var seconds = secs - minutes * 60 || 0;

      return minutes + ":" + (seconds < 10 ? "0" : "") + seconds;
    },
    ageScript() {
      //适龄提示
      new Swiper(".age-tip-desc .info-main", {
        direction: "vertical",
        slidesPerView: "auto",
        freeMode: true,
        observer: true,
        scrollbar: {
          el: ".age-tip-desc .scrollbar",
        },
        mousewheel: true,
      });
    },
    openAge() {
      var _self = this;
      _self.ageDesc = true;
      var timer = setTimeout(() => {
        _self.ageScript();
        clearTimeout(timer);
      }, 1000);
    },
    cartoonScript() {
      var _self = this;
      txtItems = new Swiper(".cartoonSwiper-txt .swiper-container", {
        effect: "fade",
        fadeEffect: {
          crossFade: true,
        },
        on: {
          transitionStart: function () {
            _self.moments.cartoon.activeNum = this.activeIndex + 1;
          },
        },
      });

      $(".flipster-cartoon").flipster({
        style: "carousel",
        enableNavButtons: true,
        start: 0,
        onItemSwitch: function () {
          var num = $(".flipster-cartoon .flip-current").attr(
            "data-flip-category"
          );
          txtItems.slideTo(num, 1000, false);
        },
      });
      tracker.expose_page(
        "漫画",
        $(".flipster-cartoon .flip-item[data-flip-category='0']")
          .find(".pic")
          .data("kinds")
      );

      $(".flipster-cartoon .pic").click(function () {
        var id = $(this).data("id"),
          img = $(this).data("img"),
          kinds = $(this).data("kinds");
        _self.openCartoonList(id, img, kinds);
      });
    },
    //判断图加载完
    imgLoad(img, callback) {
      var pic = new Image();
      pic.src = img;
      var timer = setInterval(function () {
        if (pic.complete) {
          callback(pic);
          clearInterval(timer);
        }
      }, 50);
    },
    openCartoonList(id, img, kinds) {
      var _self = this;
      _self.openPopUp("cartoonInfo");
      _self.moments.cartoon.info.name = kinds;
      _self.moments.cartoon.info.img = img;
      _self.catalog.activeIndex = id;
      _self.btnDisabled(); //按钮置灰

      tracker.expose_page("漫画", kinds);
    },
    openCatalog() {
      this.popUp.cartoonList = !this.popUp.cartoonList;
    },
    changeCatalog(id, kinds, img) {
      var _self = this;
      _self.moments.cartoon.info.name = kinds;
      _self.moments.cartoon.info.img = img;
      _self.catalog.activeIndex = id;
      this.btnDisabled(); //按钮置灰
      tracker.expose_page("漫画", kinds);

      _self.popUp.cartoonList = false;
      _self.popUp.cartoonInfo = true;
    },
    catalogPageBtn(e) {
      var _this = $(".popUp-cartoonList .list dd.active aside").parent("dd");
      if (e == "prev") {
        _this.prev().find("aside").click();
      }
      if (e == "next") {
        _this.next().find("aside").click();
      }
      this.btnDisabled(); //按钮置灰
    },
    btnDisabled() {
      var dd = ".popUp-cartoonList .list dd.active";
      var btna = ".popUp-cartoonInfo .change-btn a";
      var btntimer = setTimeout(function () {
        if ($(dd).prev("dd").length == 0) {
          $(btna).eq(0).addClass("disabled");
        } else {
          $(btna).eq(0).removeClass("disabled");
        }
        if ($(dd).next("dd").length == 0) {
          $(btna).eq(1).addClass("disabled");
        } else {
          $(btna).eq(1).removeClass("disabled");
        }
        clearTimeout(btntimer);
      }, 500);
    },
    timeSort(a) {
      if (a == "asc") {
        //倒序
        this.moments.cartoon.sortid = 2;
      }
      if (a == "sort") {
        //正序
        this.moments.cartoon.sortid = 1;
      }
      this.moments.cartoon.list.reverse();
      //按钮置灰
      this.btnDisabled();
    },
    //游戏特色滚动效果
    featureScript() {
      var n;
      $(".feature-flipster").flipster({
        style: "carousel",
        enableNavButtons: true,
        start: 0,
        onItemSwitch: function () {
          var e = $(".feature-flipster .flip-current").attr(
            "data-flip-category"
          );
          $(".feature-page span")
            .eq(e)
            .addClass("active")
            .siblings()
            .removeClass("active");
          n = Number(e) + 1;
          if (n > 5) {
            var numarr = (n - 5) * -0.48 + "rem";
            $(".feature-page aside").css(
              "transform",
              "translateX(" + numarr + ")"
            );
          } else {
            $(".feature-page aside").css("transform", "translateX(0)");
          }
          if (n <= 5) {
            $(".feature-page .line").css(
              "transform",
              "translateX(" + (n - 1) * 0.48 + "rem)"
            );
          } else {
            $(".feature-page .line").css(
              "transform",
              "translateX(" + 4 * 0.48 + "rem)"
            );
          }
          //if (n <= 9) {
          //$(".feature-controls .cur").text("0" + n)
          //} else {
          $(".feature-controls .cur").text(n);
          //}
          if (mainswiper.activeIndex == 2) {
            tracker.expose_page(
              "游戏特色",
              $(".feature-flipster .flip-current").data("kinds")
            );
          }
        },
      });
      //点击分页切换 会存在效果不好 不建议开启
      $(".feature-page span").click(function () {
        var e = $(this).index();
        $("#flip-category" + e).click();
      });
    },
    videoTimeSort(a) {
      if (a == "sort") {
        //倒序
        this.moments.sortid = 1;
      }
      if (a == "asc") {
        //顺序
        this.moments.sortid = 2;
      }

      this.pvScript(true);
      this.moments.pv.reverse();
      setTimeout(() => {
        this.pvScript();
      }, 10);
    },
    //PV效果
    pvScript(bl) {
      var _self = this;
      pvSwipermain = new Swiper("#pv-list .swiper", {
        direction: "vertical",
        eventsTarged: "#pv-list .swiper",
        slidesPerView: "auto",
        speed: 1000,
        loop: true,
        freeMode: true,
        longSwipes: false,
      });
      if (bl == true) {
        pvSwipermain.destroy(true);
      }

      $("#pv-list .li-inside").click(function () {
        var data = {
          title: $(this).data("title"),
          pv_video_link: $(this).data("link"),
          pv_mobile_unfoldpage: $(this).data("img"),
          pv_sub_name: $(this).data("subname"),
          updatetime: $(this).data("time"),
        };
        _self.moments.video_top = data;
        $(this)
          .addClass("on")
          .parents("li")
          .siblings()
          .find(".li-inside")
          .removeClass("on");
      });

      $("#top-video").click(function () {
        _self.openVideoShow(
          _self.moments.video_top.pv_video_link,
          "pv",
          _self.moments.video_top.title
        );
      });
    },
    playAudio(id, kinds, btn, time) {
      //console.log(id);
      var _self = this;
      var music = document.getElementById(id);
      var but = document.getElementById(btn);
      var tim = document.getElementById(time);
      music.play();
      but.className = "btn stop";
      music.addEventListener("timeupdate", function () {
        tim.innerHTML = _self.formatTime(Math.round(music.currentTime));
      });
      music.addEventListener("ended", function () {
        but.className = "btn";
      });
      _self.curAudioPlaying = [id, btn]; //记录当前播放的视频ID 以便切换是暂停音频
      tracker.click_audio(kinds);
    },
    pauseAudio(id, btn, time) {
      var music = document.getElementById(id);
      var but = document.getElementById(btn);
      music.pause();
      music.currentTime = "0";
      but.className = "btn";
    },
    //--------获取数据-------------//
    //获取全局变量
    getVariable() {
      var _self = this;
      var url = cmsData.list + "get_config.php";
      axios
        .get(url)
        .then(function (response) {
          //处理后台返回的数据。
          var data = response.data;
          if (data.status == 1) {
            data = data.data;
            _self.session_id = data.session_id;
          }
        })
        .catch(function (error) {
          //发生错误时的处理
          console.log(error);
        });
    },
    GetUrlParam(name) {
      return (
        decodeURIComponent(
          (new RegExp("[?|&]" + name + "=" + "([^&;]+?)(&|#|;|$)").exec(
            location.href
          ) || [, ""])[1].replace(/\+/g, "%20")
        ) || null
      );
    },
    //获取手机号验证码
    getPhoneCode() {
      var _self = this;
      if (!_self.booking.codeLock) {
        return;
      }
      _self.booking.codeLock = false;
      var _self = this;
      _self.booking.form.phone = $("#phoneNumber").val();
      var reg = /^1[3-9]\d{9}$/;
      if (_self.booking.form.phone == "") {
        _self.booking.codeLock = true;
        _self.getAlertTips("请输入手机号码");
        return;
      }
      if (!reg.test(_self.booking.form.phone)) {
        _self.booking.codeLock = true;
        _self.getAlertTips("请输入正确的手机号码");
        return;
      }
      var html = $("#codebtn span").html();
      if (html == "发送验证码") {
        // 业务代码
        var CaptchaHandler = window.CaptchaHandler["default"];
        var captchaHandler = new CaptchaHandler({
          geeTestSettings: JY_api.geeTestSettings,
          pictureSettings: JY_api.pictureSettings,
        });
        captchaHandler.verify().then(function (response) {
          /**
           * 极验验证成功后弹出结果
           */
          if (response.state == 1) {
            response = response.data;
            var url =
              "https://" +
              JY_api.geturl +
              "/p/" +
              JY_api.pid +
              "/phone_subscribe/get_phone_code";
            var postdata = {
              phone: _self.booking.form.phone,
            };
            for (var prop in response) {
              if (response.hasOwnProperty(prop)) {
                postdata[prop] = response[prop];
              }
            }
            // 请求需要带cookie去请求后端
            axios({
              method: "post",
              url,
              data: postdata,
              withCredentials: true,
            })
              .then(function (response) {
                var data = response.data;
                if (data.code == 1) {
                  data = data.data;
                  _self.booking.codeLock = true;
                  _self.setTime();
                } else {
                  _self.booking.codeLock = true;
                  _self.getAlertTips(data.message);
                }
              })
              .catch(function (error) {
                console.log(error);
              });
          } else {
            _self.booking.codeLock = true;
          }
          captchaHandler.reset();
        });
      }
    },
    //立即预约
    BookNow() {
      var _self = this;
      if (!_self.booking.bookLock) {
        return;
      }
      _self.booking.bookLock = false;
      _self.booking.form.phone = $("#phoneNumber").val();
      _self.booking.form.code = $("#phoneCode").val();
      var reg = /^1[3-9]\d{9}$/;
      if (_self.booking.form.phone == "") {
        _self.booking.bookLock = true;
        _self.getAlertTips("请输入手机号码");
        return;
      }
      if (!reg.test(_self.booking.form.phone)) {
        _self.booking.bookLock = true;
        _self.getAlertTips("请输入正确的手机号码");
        return;
      }
      if (_self.booking.form.code == "") {
        _self.booking.bookLock = true;
        _self.getAlertTips("请输入验证码");
        return;
      }
      var ext1 = "";
      if (_self.booking.selectId == 1) {
        ext1 = "iOS";
      } else if (_self.booking.selectId == 2) {
        ext1 = "安卓";
      } else if (_self.booking.selectId == 3) {
        ext1 = "PC";
      } else {
        _self.booking.bookLock = true;
        _self.getAlertTips("请选择预约平台");
        return;
      }
      var ext2 = _self.GetUrlParam("utm_source");
      var url =
        "https://" +
        JY_api.geturl +
        "/p/" +
        JY_api.pid +
        "/phone_subscribe/subscribe?phone=" +
        _self.booking.form.phone +
        "&code=" +
        _self.booking.form.code +
        "&ext1=" +
        ext1 +
        "&ext2=" +
        ext2;
      axios
        .post(url)
        .then(function (response) {
          var data = response.data;
          if (data.status == 1) {
            _self.booking.status = true;
            _self.booking.bookLock = true;
            //弹窗立即预约 成功 上报
            tracker.click_windowreserve(
              _self.booking.form.phone,
              "success",
              ""
            );
            //sem埋点上报(上线开启)
            // function S4() {
            //     return (((1+Math.random())*0x10000)|0).toString(16).substring(1);
            // };
            // function guid() {
            //     return (S4()+S4()+"-"+S4()+"-"+S4()+"-"+S4()+"-"+S4()+S4()+S4());
            //  };
            //  var DID_cookie= JSON.parse(localStorage.getItem('sem_deviceId'))
            //  if(DID_cookie == null) {
            //      var DID=guid()
            //      localStorage.setItem('sem_deviceId',JSON.stringify(DID))
            //      semReport({eventId:'btForm', deviceId: DID});
            //  }else{
            //     semReport({eventId:'btForm', deviceId: DID_cookie});
            //  }
            //用户成功预约后上报所选预约平台
            if (ext1 == "iOS") {
              tracker.click_selectios();
            } else if (ext1 == "安卓") {
              tracker.click_selectandroid();
            } else if (ext1 == "PC") {
              tracker.click_selectpc();
            }
            _self.booking.form.phone = null;
            _self.booking.form.code = null;
          } else {
            //弹窗立即预约 失败 上报
            _self.booking.bookLock = true;
            tracker.click_windowreserve(
              _self.booking.form.phone,
              "fail",
              data.message
            );
            _self.getAlertTips(data.message);
          }
        })
        .catch(function (error) {
          console.log(error);
        });
    },
    getGiftConfig() {
      var _self = this;
      var url = cmsData.list + "get_config.php";
      axios
        .get(url)
        .then(function (response) {
          var data = response.data;
          if (data.status == 1) {
            _self.gift.tips = data.data.text_setting;
            if (data.data.activity_status == 1) {
              _self.gift.isOpen = true;
            }
          } else {
            console.log(data.message);
          }
          _self.gift.down_load_status = data.data.down_load_status;
        })
        .catch(function (error) {
          console.log(error);
        });
    },
    //(启程赠礼)获取手机号验证码
    gift_getPhoneCode() {
      var _self = this;
      if (!_self.gift.codeLock) {
        return;
      }
      _self.gift.codeLock = false;
      var _self = this;
      _self.gift.phone = $("#gift_phoneNumber").val();
      var reg = /^1[3-9]\d{9}$/;
      if (_self.gift.phone == "") {
        _self.gift.codeLock = true;
        _self.getAlertTips("请输入手机号码");
        return;
      }
      if (!reg.test(_self.gift.phone)) {
        _self.gift.codeLock = true;
        _self.getAlertTips("请输入正确的手机号码");
        return;
      }
      var html = $("#gift_codebtn span").html();
      if (html == "发送验证码") {
        // 业务代码
        var CaptchaHandler = window.CaptchaHandler["default"];
        var captchaHandler = new CaptchaHandler({
          geeTestSettings: JY_api.geeTestSettings,
          pictureSettings: JY_api.pictureSettings,
        });
        captchaHandler.verify().then(function (response) {
          /**
           * 极验验证成功后弹出结果
           */
          if (response.state == 1) {
            response = response.data;
            var url =
              "https://" +
              JY_api.geturl +
              "/cbjq/sendcode230706/get_phone_code";
            var postdata = {
              phone: _self.gift.phone,
            };
            for (var prop in response) {
              if (response.hasOwnProperty(prop)) {
                postdata[prop] = response[prop];
              }
            }
            // 请求需要带cookie去请求后端
            axios({
              method: "post",
              url,
              data: postdata,
              withCredentials: true,
            })
              .then(function (response) {
                var data = response.data;
                if (data.code == 1) {
                  data = data.data;
                  _self.gift.codeLock = true;
                  _self.gift.countdown = 60;
                  _self.gift_setTime();
                } else {
                  _self.gift.codeLock = true;
                  _self.getAlertTips(data.message);
                }
              })
              .catch(function (error) {
                console.log(error);
              });
          } else {
            _self.gift.codeLock = true;
          }
          captchaHandler.reset();
        });
      }
    },
    //(启程赠礼)确认
    getGiftNow() {
      var _self = this;
      if (!_self.gift.bookLock) {
        return;
      }
      _self.gift.bookLock = false;
      _self.gift.phone = $("#gift_phoneNumber").val();
      _self.gift.code = $("#gift_phoneCode").val();
      var reg = /^1[3-9]\d{9}$/;
      if (_self.gift.phone == "") {
        _self.gift.bookLock = true;
        _self.getAlertTips("请输入手机号码");
        return;
      }
      if (!reg.test(_self.gift.phone)) {
        _self.gift.bookLock = true;
        _self.getAlertTips("请输入正确的手机号码");
        return;
      }
      if (_self.gift.code == "") {
        _self.gift.bookLock = true;
        _self.getAlertTips("请输入验证码");
        return;
      }

      var url =
        "https://" +
        JY_api.geturl +
        "/cbjq/sendcode230706/get_cdk_code?phone=" +
        _self.gift.phone +
        "&code=" +
        _self.gift.code;
      axios
        .post(url)
        .then(function (response) {
          var data = response.data;
          if (data.status == 1) {
            tracker.click_gift_confirm(_self.gift.phone, "success");
            _self.gift.status = true;
            _self.gift.bookLock = true;
            _self.gift.phone = null;
            _self.gift.code = null;
            _self.gift.giftCode = data.data.cdk;
          } else {
            _self.gift.bookLock = true;
            tracker.click_gift_confirm(_self.gift.phone, "fail");
            if (data.status == -20002) {
              _self.gift.status = true;
              _self.gift.limit = true;
              _self.gift.limitTxt = data.message;
            } else {
              _self.gift.status = false;
              _self.gift.limit = false;
              _self.getAlertTips(data.message);
            }
          }
        })
        .catch(function (error) {
          console.log(error);
        });
    },
    getDlcConfig() {
      var _self = this;
      var url = cmsData.list + "get_config3.1.php";
      axios
        .get(url)
        .then(function (response) {
          var data = response.data;
          if (data.status == 1) {
            _self.dlc.tips = data.data.text_setting;
            if (data.data.activity_status == 1) {
              _self.dlc.isOpen = true;
            }
            if (data.data.open_send_code == 1) {
              _self.dlc.open_send_code = true;
            }
          } else {
            console.log(data.message);
          }
        })
        .catch(function (error) {
          console.log(error);
        });
    },
    //(dlc)获取手机号验证码
    dlc_getPhoneCode() {
      var _self = this;
      if (!_self.dlc.codeLock) {
        return;
      }
      _self.dlc.codeLock = false;
      var _self = this;
      _self.dlc.phone = $("#dlc_phoneNumber").val();
      var reg = /^1[3-9]\d{9}$/;
      if (_self.dlc.phone == "") {
        _self.dlc.codeLock = true;
        _self.getAlertTips("请输入手机号码");
        return;
      }
      if (!reg.test(_self.dlc.phone)) {
        _self.dlc.codeLock = true;
        _self.getAlertTips("请输入正确的手机号码");
        return;
      }
      var html = $("#dlc_codebtn span").html();
      if (html == "发送验证码") {
        // 业务代码
        var CaptchaHandler = window.CaptchaHandler["default"];
        var captchaHandler = new CaptchaHandler({
          geeTestSettings: JY_api.geeTestSettings,
          pictureSettings: JY_api.pictureSettings,
        });
        captchaHandler.verify().then(function (response) {
          /**
           * 极验验证成功后弹出结果
           */
          if (response.state == 1) {
            response = response.data;
            var url =
              "https://" + JY_api.geturl + "/cbjq/sendcode/get_phone_code";
            var postdata = {
              phone: _self.dlc.phone,
              activity_id: "dlc3.1",
            };
            for (var prop in response) {
              if (response.hasOwnProperty(prop)) {
                postdata[prop] = response[prop];
              }
            }
            // 请求需要带cookie去请求后端
            axios({
              method: "post",
              url,
              data: postdata,
              withCredentials: true,
            })
              .then(function (response) {
                var data = response.data;
                if (data.code == 1) {
                  data = data.data;
                  _self.dlc.codeLock = true;
                  _self.dlc.countdown = 60;
                  _self.dlc_setTime();
                } else {
                  _self.dlc.codeLock = true;
                  _self.getAlertTips(data.message);
                }
              })
              .catch(function (error) {
                console.log(error);
              });
          } else {
            _self.dlc.codeLock = true;
          }
          captchaHandler.reset();
        });
      }
    },
    //(dlc)确认
    getDlcNow() {
      var _self = this;
      tracker.click_dlc1_button();
      if (!_self.dlc.bookLock) {
        return;
      }
      _self.dlc.bookLock = false;
      _self.dlc.phone = $("#dlc_phoneNumber").val();
      _self.dlc.code = $("#dlc_phoneCode").val();
      var reg = /^1[3-9]\d{9}$/;
      if (_self.dlc.phone == "") {
        _self.dlc.bookLock = true;
        _self.getAlertTips("请输入手机号码");
        return;
      }
      if (!reg.test(_self.dlc.phone)) {
        _self.dlc.bookLock = true;
        _self.getAlertTips("请输入正确的手机号码");
        return;
      }
      if (_self.dlc.code == "") {
        _self.dlc.bookLock = true;
        _self.getAlertTips("请输入验证码");
        return;
      }

      var url =
        "https://" +
        JY_api.geturl +
        "/cbjq/sendcode/get_cdk_code?activity_id=dlc3.1" +
        "&phone=" +
        _self.dlc.phone +
        "&code=" +
        _self.dlc.code;
      axios
        .post(url)
        .then(function (response) {
          var data = response.data;
          if (data.status == 1) {
            _self.dlc.status = true;
            _self.dlc.bookLock = true;
            _self.dlc.phone = null;
            _self.dlc.code = null;
            _self.dlc.giftCode = data.data.cdk;
          } else {
            _self.dlc.bookLock = true;
            if (data.status == -20002) {
              _self.dlc.status = true;
              _self.dlc.limit = true;
              _self.dlc.limitTxt = data.message;
            } else {
              _self.dlc.status = false;
              _self.dlc.limit = false;
              _self.getAlertTips(data.message);
            }
          }
        })
        .catch(function (error) {
          console.log(error);
        });
    },

    // dlc3
    getDlc3Config() {
      var _self = this;
      var url = cmsData.list + "get_config3.2.php";
      axios
        .get(url)
        .then(function (response) {
          var data = response.data;
          if (data.status == 1) {
            _self.dlc3.tips = data.data.text_setting;
            if (data.data.activity_status == 1) {
              _self.dlc3.isOpen = true;
            }
            if (data.data.open_send_code == 1) {
              _self.dlc3.open_send_code = true;
            }
          } else {
            console.log(data.message);
          }
        })
        .catch(function (error) {
          console.log(error);
        });
    },
    //(dlc3)获取手机号验证码
    dlc3_getPhoneCode() {
      var _self = this;
      if (!_self.dlc3.codeLock) {
        return;
      }
      _self.dlc3.codeLock = false;
      var _self = this;
      _self.dlc3.phone = $("#dlc3_phoneNumber").val();
      var reg = /^1[3-9]\d{9}$/;
      if (_self.dlc3.phone == "") {
        _self.dlc3.codeLock = true;
        _self.getAlertTips("请输入手机号码");
        return;
      }
      if (!reg.test(_self.dlc3.phone)) {
        _self.dlc3.codeLock = true;
        _self.getAlertTips("请输入正确的手机号码");
        return;
      }
      var html = $("#dlc3_codebtn span").html();
      if (html == "发送验证码") {
        // 业务代码
        var CaptchaHandler = window.CaptchaHandler["default"];
        var captchaHandler = new CaptchaHandler({
          geeTestSettings: JY_api.geeTestSettings,
          pictureSettings: JY_api.pictureSettings,
        });
        captchaHandler.verify().then(function (response) {
          /**
           * 极验验证成功后弹出结果
           */
          if (response.state == 1) {
            response = response.data;
            var url =
              "https://" + JY_api.geturl + "/cbjq/sendcode/get_phone_code";
            var postdata = {
              phone: _self.dlc3.phone,
              activity_id: "dlc3.2",
            };
            for (var prop in response) {
              if (response.hasOwnProperty(prop)) {
                postdata[prop] = response[prop];
              }
            }
            // 请求需要带cookie去请求后端
            axios({
              method: "post",
              url,
              data: postdata,
              withCredentials: true,
            })
              .then(function (response) {
                var data = response.data;
                if (data.code == 1) {
                  data = data.data;
                  _self.dlc3.codeLock = true;
                  _self.dlc3.countdown = 60;
                  _self.dlc3_setTime();
                } else {
                  _self.dlc3.codeLock = true;
                  _self.getAlertTips(data.message);
                }
              })
              .catch(function (error) {
                console.log(error);
              });
          } else {
            _self.dlc3.codeLock = true;
          }
          captchaHandler.reset();
        });
      }
    },
    //(dlc3)确认
    getDlc3Now() {
      var _self = this;
      tracker.click_dlc1_button();
      if (!_self.dlc3.bookLock) {
        return;
      }
      _self.dlc3.bookLock = false;
      _self.dlc3.phone = $("#dlc3_phoneNumber").val();
      _self.dlc3.code = $("#dlc3_phoneCode").val();
      var reg = /^1[3-9]\d{9}$/;
      if (_self.dlc3.phone == "") {
        _self.dlc3.bookLock = true;
        _self.getAlertTips("请输入手机号码");
        return;
      }
      if (!reg.test(_self.dlc3.phone)) {
        _self.dlc3.bookLock = true;
        _self.getAlertTips("请输入正确的手机号码");
        return;
      }
      if (_self.dlc3.code == "") {
        _self.dlc3.bookLock = true;
        _self.getAlertTips("请输入验证码");
        return;
      }

      var url =
        "https://" +
        JY_api.geturl +
        "/cbjq/sendcode/get_cdk_code?activity_id=dlc3.2" +
        "&phone=" +
        _self.dlc3.phone +
        "&code=" +
        _self.dlc3.code;
      axios
        .post(url)
        .then(function (response) {
          var data = response.data;
          if (data.status == 1) {
            _self.dlc3.status = true;
            _self.dlc3.bookLock = true;
            _self.dlc3.phone = null;
            _self.dlc3.code = null;
            _self.dlc3.giftCode = data.data.cdk;
          } else {
            _self.dlc3.bookLock = true;
            if (data.status == -20002) {
              _self.dlc3.status = true;
              _self.dlc3.limit = true;
              _self.dlc3.limitTxt = data.message;
            } else {
              _self.dlc3.status = false;
              _self.dlc3.limit = false;
              _self.getAlertTips(data.message);
            }
          }
        })
        .catch(function (error) {
          console.log(error);
        });
    },

    //首屏配置
    getHomeVideo() {
      var _self = this;
      var url = cmsData.list + "home.php";
      axios
        .get(url)
        .then(function (response) {
          var data = response.data;
          if (data.code == 1) {
            data = data.data;
            _self.commonInfo = {
              indexVideo: data.list[0].index_pv_link,
              bilibili: data.list[0].link_bilibili,
              weibo: data.list[0].link_weibo,
              qq: data.list[0].link_qq,
              taptap: data.list[0].link_taptap,
            };
          } else {
            console.log(data.message);
          }
        })
        .catch(function (error) {
          console.log(error);
        });
    },
    getQueryString(name) {
      var reg = new RegExp("(^|&)" + name + "=([^&]*)(&|$)", "i");
      var r = window.location.search.substr(1).match(reg);
      if (r != null) {
        return unescape(r[2]);
      }
      return null;
    },
    //获取下载配置
    getDownload() {
      var _self = this;
      var url = cmsData.download;
      var u = navigator.userAgent;
      var isAndroid = u.indexOf("Android") > -1 || u.indexOf("Linux") > -1; //g
      var isIOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/); //ios终端
      var iPad =
        navigator.userAgent.match(/(iPad)/) ||
        (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
      if (isAndroid) {
        _self.deviceDownload.android = true;
      }
      if (isIOS || iPad) {
        _self.deviceDownload.ios = true;
      }
      axios
        .get(url)
        .then(function (response) {
          //处理后台返回的数据。
          var data = response.data;
          _self.downloadUrl = {
            pc: data.pc_download_link,
            tlink: data.taptap_download_link,
            //android: data.mo_download_link,
            ios: data.mo_ios_download_link,
          };

          //需要改变安卓包的地址
          var downloadLink = data.adr_download_link;

          var qudao = [
            {
              name: "bdsem",
              link: "https://cbjq-content.xoyocdn.com/ob202307/setup/ob202307/setup/Android/CBJQ_5.4.0_bdsem_30227.mtp.apk",
            },
            {
              name: "bdsem1",
              link: "https://cbjq-content.xoyocdn.com/ob202307/setup/ob202307/setup/Android/CBJQ_5.4.0_bdsem_30227.mtp.apk",
            },
            {
              name: "sgsem",
              link: "https://cbjq-content.xoyocdn.com/ob202307/setup/ob202307/setup/Android/CBJQ_sgsem_30020.mtp.apk",
            },
            {
              name: "sgsem1",
              link: "https://cbjq-content.xoyocdn.com/ob202307/setup/ob202307/setup/Android/CBJQ_sgsem1_30020.mtp.apk",
            },
            {
              name: "smsem",
              link: "https://cbjq-content.xoyocdn.com/ob202307/setup/ob202307/setup/Android/CBJQ_smsem_30020.mtp.apk",
            },
            {
              name: "smsem1",
              link: "https://cbjq-content.xoyocdn.com/ob202307/setup/ob202307/setup/Android/CBJQ_smsem1_30020.mtp.apk",
            },
            {
              name: "bisem",
              link: "https://cbjq-content.xoyocdn.com/ob202307/setup/ob202307/setup/Android/CBJQ_bisem_30020.mtp.apk",
            },
            {
              name: "bisem1",
              link: "https://cbjq-content.xoyocdn.com/ob202307/setup/ob202307/setup/Android/CBJQ_bisem1_30020.mtp.apk",
            },
            {
              name: "360sem",
              link: "https://cbjq-content.xoyocdn.com/ob202307/setup/ob202307/setup/Android/CBJQ_360sem_30020.mtp.apk",
            },
            {
              name: "360sem1",
              link: "https://cbjq-content.xoyocdn.com/ob202307/setup/ob202307/setup/Android/CBJQ_360sem1_30020.mtp.apk",
            },
            {
              name: "mnbk1",
              link: "https://cbjq-content.xoyocdn.com/ob202307/setup/ob202307/setup/Android/CBJQ_mnbk1_30020.mtp.apk",
            },
            {
              name: "douyu",
              link: "https://cbjq-content.xoyocdn.com/ob202307/setup/ob202307/setup/Android/CBJQ_douyu_30020.mtp.apk",
            },
          ];

          // 获取utm_source参数
          var utm_source = _self.getQueryString("utm_source");
          if (utm_source != "" && utm_source != null) {
            // 遍历渠道数组，查找匹配的渠道
            for (var i = 0; i < qudao.length; i++) {
              if (qudao[i].name === utm_source) {
                // 找到匹配的渠道，使用对应的下载链接
                downloadLink = qudao[i].link;
                console.log(
                  "找到匹配渠道：" + utm_source + "，使用链接：" + downloadLink
                );
                break;
              }
            }
          }

          _self.downloadUrl.android = downloadLink;

          if (data.download_state == "1") {
            _self.isDownloadOpen = true;
          } else {
            _self.isDownloadOpen = false;
          }
        })
        .catch(function (error) {
          //发生错误时的处理
          console.log(error);
        });
    },
    //获取预下载配置
    getPreDownload() {
      var _self = this;
      var url = cmsData.pre_download;
      axios
        .get(url)
        .then(function (response) {
          //处理后台返回的数据。
          var data = response.data;
          _self.preDownloadUrl = {
            appstore: data.mo_ios_download_link,
            andriod: data.mo_download_link,
            tlink: data.taptap_download_link,
          };
          if (data.download_state == "1") {
            _self.isPreDownloadOpen = true;
          } else {
            _self.isPreDownloadOpen = false;
          }
        })
        .catch(function (error) {
          //发生错误时的处理
          console.log(error);
        });
    },
    //获取预约配置
    getReserve() {
      var _self = this;
      var url = cmsData.reserve;
      axios
        .get(url)
        .then(function (response) {
          //处理后台返回的数据。
          var data = response.data;
          if (data.appoint_show == "1") {
            _self.isReserveOpen = true;
            _self.reserveUrl = {
              taptap: data.link_taptap,
              appstore: data.link_appstore,
            };
          } else {
            _self.isReserveOpen = false;
          }
        })
        .catch(function (error) {
          //发生错误时的处理
          console.log(error);
        });
    },
    //新闻banner
    getAdBan() {
      var _self = this;
      var url = cmsData.list + "activityList.php";
      axios
        .get(url)
        .then(function (response) {
          var data = response.data;
          if (data.code == 1) {
            data = data.data;
            _self.adBan = data.list;
          } else {
            console.log(data.message);
          }
        })
        .catch(function (error) {
          console.log(error);
        });
    },
    //获取公告
    getNoticeList() {
      var _self = this;
      var url = cmsData.list + "activityList.php";
      axios
        .get(url)
        .then(function (response) {
          var data = response.data;
          if (data.code == 1) {
            data = data.data;
            _self.allNews[0].list = data.list.slice(0, 8); //最新列表内页抽8条
            _self.allNewsHome[0].list = data.list.slice(0, 5); //最新列表首页抽5条
            _self.listNotice.list = data.list;
            _self.listNotice.pagetotal = data.total;
          } else {
            console.log(data.message);
          }
        })
        .catch(function (error) {
          console.log(error);
        });
    },
    //获取活动
    getActivityList() {
      var _self = this;
      var url = cmsData.list + "activityList.php";
      axios
        .get(url)
        .then(function (response) {
          var data = response.data;
          if (data.code == 1) {
            data = data.data;
            _self.allNews[1].list = data.list.slice(0, 8); //最新列表内页抽8条
            _self.allNewsHome[1].list = data.list.slice(0, 5); //最新列表首页抽5条
            _self.listActivity.list = data.list;
            _self.listActivity.pagetotal = data.total;
          } else {
            console.log(data.message);
          }
        })
        .catch(function (error) {
          console.log(error);
        });
    },
    //获取新闻
    getNewsList() {
      var _self = this;
      var url = cmsData.list + "news.php";
      axios
        .get(url)
        .then(function (response) {
          var data = response.data;
          if (data.code == 1) {
            data = data.data;
            _self.allNews[2].list = data.list.slice(0, 8); //最新列表内页抽8条
            _self.allNewsHome[2].list = data.list.slice(0, 5); //最新列表首页抽5条
            _self.listNews.list = data.list;
            _self.listNews.pagetotal = data.total;
          } else {
            console.log(data.message);
          }
        })
        .catch(function (error) {
          console.log(error);
        });
    },
    //获取(新闻,公告,活动)最新
    getNewNews() {
      var _self = this;
      _self.allNews.forEach((element) => {
        element.list.forEach((elm) => {
          var map = {
            category: element.category,
          };
          var newdata = Object.assign(map, elm);
          _self.listNewNews.push(newdata);
          _self.popUp.list.push(newdata);
        });
      });

      _self.allNewsHome.forEach((element) => {
        element.list.forEach((elm) => {
          var map = {
            category: element.category,
          };
          var newdata = Object.assign(map, elm);
          _self.newsList.push(newdata);
        });
      });

      _self.listNewNews.sort((a, b) => b.inputtime - a.inputtime);
      _self.newsList.sort((a, b) => b.inputtime - a.inputtime);
      _self.popUp.list.sort((a, b) => b.inputtime - a.inputtime);
    },
    //获取游戏特色
    getGameFeature() {
      var _self = this;
      var url = cmsData.list + "feature.php";
      axios
        .get(url)
        .then(function (response) {
          var data = response.data;
          if (data.code == 1) {
            data = data.data;
            _self.feature.list = data.list;
            if (mainswiper.activeIndex == 2) {
              tracker.expose_page("游戏特色", _self.feature.list[0].title);
            }
          } else {
            console.log(data.message);
          }
        })
        .catch(function (error) {
          console.log(error);
        });
    },
    //获取预约人数
    getBookNumber() {
      var _self = this;
      var url = cmsData.list + "bookNumber.php";
      axios
        .get(url)
        .then(function (response) {
          //处理后台返回的数据。
          var data = response.data;
          if (data.status == 1) {
            data = data.data;
            _self.bookingNumber = data.total;
          }
        })
        .catch(function (error) {
          //发生错误时的处理
          console.log(error);
        });
    },
    //获取预约奖励
    getRewardsList() {
      var _self = this;
      var url = cmsData.list + "rewardsList.php";
      axios
        .get(url)
        .then(function (response) {
          var data = response.data;
          if (data.code == 1) {
            data = data.data.list[0];
            _self.rewardsList = [
              {
                count: data.step_one_count,
                image: data.step_one_mo_image,
                number: data.step_one_number,
                name: data.step_one_award,
              },
              {
                count: data.step_two_count,
                image: data.step_two_mo_image,
                number: data.step_two_number,
                name: data.step_two_award,
              },
              {
                count: data.step_three_count,
                image: data.step_three_mo_image,
                number: data.step_three_number,
                name: data.step_three_award,
              },
              {
                count: data.step_four_count,
                image: data.step_four_mo_image,
                number: data.step_four_number,
                name: data.step_four_award,
              },
              {
                count: data.step_five_count,
                image: data.step_five_mo_image,
                number: data.step_five_number,
                name: data.step_five_award,
              },
              {
                count: data.step_six_count,
                image: data.step_six_mo_image,
                number: data.step_six_number,
                name: data.step_six_award,
              },
            ];
          } else {
            console.log(data.message);
          }
        })
        .catch(function (error) {
          console.log(error);
        });
    },
    //获取队员介绍
    getPlayerList() {
      var _self = this;
      var url = cmsData.list + "teamList.php";
      axios
        .get(url)
        .then(function (response) {
          var data = response.data;
          if (data.code == 1) {
            data = data.data;
            _self.teamList = data.list;
            _self.teamMain = _self.teamList[0];
            _self.teamMain.first_name = _self.formatTitle(
              _self.teamList[0].first_name
            );
            _self.teamMain.first_name2 = _self.formatTitle(
              _self.teamList[0].first_name2
            );
          } else {
            console.log(data.message);
          }
        })
        .catch(function (error) {
          console.log(error);
        });
    },
    //获取壁纸列表
    getWallpaperList() {
      var _self = this;
      var url = cmsData.list + "wallpaper.php";
      axios
        .get(url)
        .then(function (response) {
          var data = response.data;
          if (data.code == 1) {
            data = data.data;
            _self.moments.wallpaper = data.list;
          } else {
            console.log(data.message);
          }
        })
        .catch(function (error) {
          console.log(error);
        });
    },
    //获取漫画列表
    getCartoonList() {
      var _self = this;
      var url = cmsData.list + "cartoon.php";
      axios
        .get(url)
        .then(function (response) {
          var data = response.data;
          if (data.code == 1) {
            data = data.data;
            _self.moments.cartoon.list = data.list;
          } else {
            console.log(data.message);
          }
        })
        .catch(function (error) {
          console.log(error);
        });
    },
    //获取PV
    getPVList() {
      var _self = this;
      var url = cmsData.list + "pv.php";
      axios
        .get(url)
        .then(function (response) {
          var data = response.data;
          if (data.code == 1) {
            data = data.data.list;
            _self.moments.pv = data;
            _self.moments.video_top = _self.moments.pv[0];
          } else {
            console.log(data.message);
          }
        })
        .catch(function (error) {
          console.log(error);
        });
    },
    //获取音乐
    getMusic() {
      var _self = this;
      var url = cmsData.list + "music.php";
      axios
        .get(url)
        .then(function (response) {
          var data = response.data;
          if (data.code == 1) {
            data = data.data.list;
            _self.moments.music = data;
          } else {
            console.log(data.message);
          }
        })
        .catch(function (error) {
          console.log(error);
        });
    },
    getCompany() {
      var _self = this;
      var url = window.location.href;
      var name = _self.GetUrlParam("utm_source");
      //if(/2023/i.test(url)){
      if (name == "sem" || name == "pz") {
        _self.company = "成都西山居世游科技有限公司";
        _self.isShowFooterAdd = true;
      }
      //  }
    },
  },
  mounted() {
    var _self = this;
    _self.getVariable(); //全局变量
    _self.getBookNumber(); //预约人数
    _self.getHomeVideo(); //首屏视频
    _self.getDownload(); //下载
    _self.getPreDownload(); //预下载
    _self.getGiftConfig(); //启动赠礼
    _self.getDlcConfig(); //DLC
    _self.getDlc3Config(); //dlc3
    _self.getReserve(); //预约下载
    _self.getRewardsList(); //预约奖励
    _self.getAdBan(); //新闻banner
    _self.getNoticeList(); //公告
    _self.getActivityList(); //活动
    _self.getNewsList(); //新闻
    _self.getCompany(); //判断不同渠道灰度环境显示的公司名称
    _self.dlcFab();
    _self.dlc4Fab(); //判断发布页按钮是否显示
    setTimeout(() => {
      $(".dlc-enter").attr("data-num", $(".dlc-enter a").length);
    }, 1000);
  },
});

//main_body

mainswiper = new Swiper("#main_body .main_swiper", {
  speed: 1000,
  eventsTarged: "#main_body .main_swiper",
  direction: "vertical",
  slidesPerView: "auto",
  slideClass: "main_boxs",
  mousewheel: true,
  followFinger: false,
  observer: true,
  observeParents: true,
  updateOnWindowResize: true,
  on: {
    resize: function () {
      mainswiper.updateSize();
    },
    init: function () {
      this.emit("transitionStart");
    },
    transitionEnd: function () {
      //	console.log(this.activeIndex);
      if (this.activeIndex == 5) {
        //	if (mainswiper.isEnd) {
        $(".scroll-tips").fadeOut();
      } else {
        $(".scroll-tips").fadeIn();
      }
      //}
    },
    transitionStart: function () {
      app.menuActiveIndex = this.activeIndex;
      // if (this.activeIndex == 1) {
      // 	$("#ani-show").addClass("ANI");
      // } else {
      // 	$("#ani-show").removeClass("ANI")
      // }
      // if (this.activeIndex == 2) {
      // 	$(".scroll-tips").fadeOut();
      // } else {
      // 	$(".scroll-tips").fadeIn();
      // }
    },
  },
});

function load_resources() {
  if (app.moments.cartoon.list.length == 0) {
    app.getCartoonList(); //漫画
  }
  if (app.moments.pv.length == 0) {
    app.getPVList(); //PV
    var timer1 = setTimeout(function () {
      //PV
      app.pvScript();
      clearTimeout(timer1);
    }, 2000);
  }
  if (app.moments.music.length == 0) {
    app.getMusic(); //音乐
  }
}

if (
  mainswiper.activeIndex != 0 ||
  mainswiper.activeIndex != 1 ||
  mainswiper.activeIndex != 2
) {
  uploadPage(mainswiper.activeIndex);
}
if (mainswiper.activeIndex == 3) {
  load_resources();
}

mainswiper.on("transitionStart", function () {
  uploadPage(mainswiper.activeIndex);
  if (mainswiper.activeIndex == 3) {
    load_resources();
  }
  //队员介绍 离开页面就回到第一张
  if (mainswiper.activeIndex != 1) {
    var ftimerc = setTimeout(() => {
      teamSwiper.slideToLoop(0, 0, false);
      if (teamSwiper.isBeginning) {
        $(".team-btnprev,.team-btnnext_last").hide();
        $(".team-btnprev_last,.team-btnnext").show();
      }
      clearTimeout(ftimerc);
    }, 1000);
  }
});

//关闭视频
function videoClose() {
  $(".popUp-videoShow").removeClass("show");
  setTimeout(() => {
    $(".popUp-videoShow").remove();
  }, 500);
}

//上报页面
function uploadPage(num) {
  if (num == 0) {
    tracker.expose_page("零区大门", "");
  }
  // if (num == 1) {
  // 	tracker.expose_page('预约奖励', app.rewardsList[0].image + ',' + app.rewardsList[1].image + ',' + app.rewardsList[2].image + ',' + app.rewardsList[3].image + ',' + app.rewardsList[4].image + ',' + app.rewardsList[5].image);
  // }
  if (num == 1) {
    tracker.expose_page("队员介绍", app.teamList[0].title);
  }
  if (num == 2) {
    $(".feature-flipster .flip-items li").each(function () {
      var index = $(this).data("flip-category");
      if (index == 0) {
        var name = $(this).data("kinds");
        tracker.expose_page("游戏特色", name);
      }
    });
  }
  if (num == 3) {
    tracker.expose_page("光影记录", "");
  }
  if (num == 4) {
    tracker.expose_page("官方情报", "");
  }
}

//获取加载页面时间
function getTiming() {
  setTimeout(() => {
    let t = window.performance.timing;
    let performanceInfo = [
      {
        key: "Redirect",
        desc: "网页重定向的耗时",
        "value(ms)": t.redirectEnd - t.redirectStart,
      },
      {
        key: "AppCache",
        desc: "检查本地缓存的耗时",
        "value(ms)": t.domainLookupStart - t.fetchStart,
      },
      {
        key: "DNS",
        desc: "DNS查询的耗时",
        "value(ms)": t.domainLookupEnd - t.domainLookupStart,
      },
      {
        key: "TCP",
        desc: "TCP链接的耗时",
        "value(ms)": t.connectEnd - t.connectStart,
      },
      {
        key: "Waiting(TTFB)",
        desc: "从客户端发起请求到接收响应的时间",
        "value(ms)": t.responseStart - t.requestStart,
      },
      {
        key: "Content Download",
        desc: "下载服务端返回数据的时间",
        "value(ms)": t.responseEnd - t.responseStart,
      },
      {
        key: "HTTP Total Time",
        desc: "http请求总耗时",
        "value(ms)": t.responseEnd - t.requestStart,
      },
      {
        key: "First Time",
        desc: "首包时间",
        "value(ms)": t.responseStart - t.domainLookupStart,
      },
      {
        key: "White screen time",
        desc: "白屏时间",
        "value(ms)": t.responseEnd - t.fetchStart,
      },
      {
        key: "Time to Interactive(TTI)",
        desc: "首次可交互时间",
        "value(ms)": t.domInteractive - t.fetchStart,
      },
      {
        key: "DOM Parsing",
        desc: "DOM 解析耗时",
        "value(ms)": t.domInteractive - t.responseEnd,
      },
      {
        key: "DOMContentLoaded",
        desc: "DOM 加载完成的时间",
        "value(ms)": t.domInteractive - t.navigationStart,
      },
      {
        key: "Loaded",
        desc: "页面load的总耗时",
        value: t.loadEventEnd - t.navigationStart,
      },
    ];
    var total = Math.round(performanceInfo[12].value / 1000);
    tracker.load_page(total);
  }, 0);
}
tracker.load_page_start(0); //页面加载(默认上报，进入页面就上报)
if (mainswiper.activeIndex == 0) {
  uploadPage(0);
}
window.addEventListener("load", getTiming, false); //加载完内容进行上报

//息屏或退至后台的逻辑操作 三种方法 (离开进去页面就上报)
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") {
    tracker.page_leave(0);
  } else {
    tracker.load_page_start(0);
  }
});
document.addEventListener("webkitvisibilitychange", function () {
  if (document.webkitVisibilityState === "hidden") {
    // 息屏或退至后台的逻辑操作
    tracker.page_leave(0);
    closeMusicPlaying();
  }
});

function handleVisibilityChange() {
  if (document.hidden) {
    // 息屏或退至后台的逻辑操作
    tracker.page_leave(0);
    closeMusicPlaying();
  }
}
document.addEventListener("visibilitychange", handleVisibilityChange);

function closeMusicPlaying() {
  //关闭音乐
  if ($("#pauseBtn").css("display") == "block") {
    $("#pauseBtn").click();
  }
}

//百度SEM
function semReport({ msgType = "custom.event", eventId, deviceId }) {
  const requestOptions = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      url: location.href,
      // 项目id
      appId: "111111639",
      // 项目对应买量id
      btAppId: "6da88cf1e1a0",
      // 设备id, 用于标识用户, 需要自行在 web 端自动创建并管理唯一 device id 标识
      deviceId,
      // 数据类型, 统一为自定义事件
      msgType,
      // 线索事件id
      eventId,
    }),
  };
  const requestOptionsDecode = encodeURIComponent(requestOptions.body);
  return fetch(
    "https://sdkserver.seasungame.com/api/clue?body=" + requestOptionsDecode
  ).then((response) => response.json());
}

var isfocus = true;
//判断横竖屏
function resizeWindow() {
  var userAgent = navigator.userAgent;
  if (isfocus) {
    orientChange();
    //横屏保持竖屏显示 （平板或IPAD 出现左右留白或者留黑处理）
    var wW = $(window).width();
    var wH = $(window).height();
    var Bili = wH * (750 / 1334);
    var iPad =
      /iPad|iPod/i.test(userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1) ||
      /MiPad/i.test(userAgent) ||
      /Tablet/i.test(userAgent);

    if (iPad || wW >= 700) {
      $("#App").css({
        width: Bili,
        height: wH,
      });
      $("html").css("font-size", (100 / 750) * Bili + "px");
    } else {
      //判断屏幕大小比例跟设计稿对不上的 >50是因为精准到那些偏扁的 浏览器上下菜单栏占比多
      if ((window.innerWidth * 1334) / 750 - window.innerHeight > 50) {
        if (
          window.innerWidth <= 375 ||
          /OPPO A57/i.test(userAgent) ||
          /iPhone OS 15_7_3/i.test(userAgent) ||
          /iPhone OS 14_4/i.test(userAgent)
        ) {
          $("#App").css({
            width: Bili,
            height: wH,
          });
          $("html").css("font-size", (100 / 750) * Bili + "px");
        } else {
          $("#App").removeAttr("style");
          $("html").css("font-size", "calc(100 / 750 * 100vw)");
        }
      } else {
        $("#App").removeAttr("style");
        $("html").css("font-size", "calc(100 / 750 * 100vw)");
      }
    }
  }
}
//设备改变方向 按照宽高去判断横竖屏
function orientChange() {
  //因为用宽高判断横竖屏，设备会有时间延误导致判断不了 所以需要加定时器
  var timerB = setTimeout(function () {
    if (window.innerHeight > window.innerWidth) {
      $("html").attr("id", "portrait");
    }
    if (window.innerWidth > window.innerHeight) {
      $("html").attr("id", "landscape");
    }
    clearTimeout(timerB);
  }, 100);
}

$(function ($) {
  $(window)
    .on("resize", function (e) {
      resizeWindow();
    })
    .trigger("resize");
});

//如新窗口播放完视频 再横屏 然后 返回上一页 会出现无法触发横竖屏判断 需加定时器
setInterval(function () {
  if (isfocus) {
    orientChange();
  }
}, 500);

//键盘拉起会改变窗口大小
const inputElement = document.querySelectorAll("input");
inputElement.forEach((element) => {
  element.addEventListener("focus", function () {
    isfocus = false;
  });

  element.addEventListener("blur", function () {
    isfocus = true;
  });
});

Sentry.init({
  dsn: "https://593f603aa9e8483d892b834987294a91@error-report.xoyo.com/67",
});
