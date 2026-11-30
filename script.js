/* 初沏 MILKTEA 網站互動 */
(function () {
  'use strict';

  /* ---------- 手機選單：開關，收起時有滑出動畫 ---------- */
  var scrim = document.getElementById('menu-scrim');
  var burger = document.getElementById('burger');
  var closing = false;
  function toggleMenu() {
    if (!scrim || closing) return;
    if (scrim.classList.contains('open')) {
      closing = true;
      scrim.classList.remove('open');
      scrim.classList.add('closing');
      setTimeout(function () {
        scrim.classList.remove('closing');
        closing = false;
      }, 320);
    } else {
      scrim.classList.add('open');
    }
  }
  if (burger) burger.addEventListener('click', toggleMenu);
  if (scrim) scrim.addEventListener('click', toggleMenu);

  /* ---------- 門市資訊：同時只展開一間，開和關同步進行 ---------- */
  var rows = document.querySelectorAll('.store-row');
  if (rows.length) {
    var openIndex = null;
    var render = function () {
      rows.forEach(function (row, i) {
        var isOpen = openIndex === i;
        row.classList.toggle('open', isOpen);
        row.querySelector('.store-toggle').textContent = isOpen ? '收起' : '按開顯示更多';
      });
    };
    rows.forEach(function (row, i) {
      row.querySelectorAll('[data-toggle]').forEach(function (el) {
        el.addEventListener('click', function () {
          openIndex = openIndex === i ? null : i;
          render();
        });
      });
    });
  }

  /* ---------- 公告詳情：上一則 / 下一則 ---------- */
  var ANNOUNCEMENTS = [
  {
    "date": "2026.09.05",
    "title": "初沏一週年 ‧「望月」品飲小聚",
    "desc": "初心未改，茶香永存。\n\n一年前，初沏帶著一個簡單的信念開始——希望在這個總是匆忙的世界裡，用一杯茶的時間，陪你回到最初的自己。這一年來，謝謝每一位在忙碌之中，願意停下腳步，走進初沏，與我們一起 Chill 的你。\n\n為了感謝這段旅程，我們將在 9 月中旬舉辦「望月」品飲小聚，與你分享：\n\n品牌故事：初沏從一杯茶開始的初衷與理念\n菜單設計理念：12 款茶飲背後的意象與命名故事\n限定試飲：全新品項「Chill 玄米抹茶拿鐵」，日式玄米香氣融合抹茶苦韻與奶香\n限量周邊：現場提供，數量有限，送完為止\n\n詳細時間、地點與報名方式，將於近期在此頁面與各社群管道公告，敬請期待與我們一起共度這個特別的夜晚。\n\n初沏，是屬於你的 Chill 時光。這一年，謝謝有你。",
    "img": "images/news-20260905.png"
  },
  {
    "date": "2026.08.15",
    "title": "桂花香起・「歸途桂花烏龍」正式登場",
    "desc": "忙碌了一天，總需要一段回家的路。\n\n初沏秋季新品「歸途桂花烏龍」正式登場。我們選用溫潤回甘的烏龍茶為基底，佐以清雅桂花香氣點綴，茶湯入口先是桂花的清甜，隨後烏龍茶的醇厚緩緩鋪展開來——就像結束一整天的忙碌後，終於踏上回家的路，那種安心又踏實的感覺。\n\n這款茶，獻給每一個在城市裡奔波、仍在尋找片刻安定的你。\n\n【產品資訊】\n品項：歸途桂花烏龍\n售價：NT$55\n供應時間：即日起，門市與線上同步供應\n甜度冰塊：可自由調整，推薦微糖、正常冰，更能凸顯桂花香氣層次\n\n即日起至各門市與線上通路，都能品嚐這杯屬於秋天的歸途茶香。",
    "img": "images/news-20260815.png"
  },
  {
    "date": "2026.08.01",
    "title": "中秋節營業時間公告",
    "desc": "中秋佳節將至，初沏在此提醒大家連假期間的營業調整，方便你提前安排品茶時間。\n\n【營業時間調整】\n調整期間：8/26（三）～8/28（五）\n營業時間：12:00–20:00（較平日縮短）\n線上預訂系統：暫停服務三日\n恢復正常：8/29（六）起，營業時間與線上預訂皆恢復如常\n\n連假期間，也想邀請你放慢腳步，為自己泡一杯「月見奶茶」——濃厚茶湯搭配鮮奶，如新月般溫柔陪伴，無論是與家人團聚，或是獨自享受一段安靜時光，都很適合。\n\n造成不便，敬請見諒，也祝福大家中秋佳節闔家平安、月圓人團圓。",
    "img": "images/news-20260801.png"
  },
  {
    "date": "2026.07.20",
    "title": "輕壓茉香綠・夏末解膩新提案",
    "desc": "夏天走到尾聲，悶熱與疲憊卻還沒散去。這個時候，初沏想給你一杯不甜膩、卻依然溫柔的選擇。\n\n「輕壓茉香綠」正式上市。我們以清香綠茶為底，融入茉莉花香，採低糖配方調製，入口輕盈解膩，尾韻留有淡淡花香，像是在悶熱的日子裡，替自己卸下一天累積的壓力。\n\n不需要濃烈的甜，也能感受到被照顧的感覺——這正是初沏想傳遞的 Chill 時光。\n\n【產品資訊】\n品項：輕壓茉香綠\n售價：NT$40\n供應時間：即日起，門市與線上同步供應\n推薦喝法：少冰、無糖至微糖，更能凸顯茉莉花香的清雅層次\n\n即日起，歡迎到門市或線上點一杯，替夏末的自己，留一點輕盈的餘裕。",
    "img": "images/news-20260720.png"
  },
  {
    "date": "2026.07.05",
    "title": "初沏 Chill 時光・會員集點活動開跑",
    "desc": "一杯茶的時間，值得被記住。即日起，初沏推出會員集點活動，邀請你把每一次走進初沏的片刻，都累積成專屬於你的 Chill 時光。\n\n【活動內容】\n活動期間：即日起，無截止日期（持續進行）\n集點方式：單筆消費滿 NT$50，即可獲得 1 點，點數累計無上限\n兌換方式：集滿 6 點，可兌換品牌限定周邊一份（數量有限，兌完為止）\n適用範圍：全門市及線上訂購皆可累計點數\n\n【如何參加】\n出示會員條碼或於線上訂購時登入會員帳號，系統將自動累計點數，無需額外操作。\n\n我們相信，每一杯茶都值得被好好對待。這份小小的集點心意，是初沏想對長期陪伴的你，說一聲謝謝。",
    "img": "images/news-20260705.png"
  },
  {
    "date": "2026.06.15",
    "title": "門市座位區調整公告",
    "desc": "為了讓每一位走進初沏的你，都能擁有更舒適、更安靜的品茶空間，門市座位區將進行小幅度調整。\n\n【調整內容】\n調整期間：即日起\n調整內容：靠窗區域部分座位暫停開放，進行動線與桌椅配置優化\n預計恢復：調整完成後將另行公告，恢復開放時間\n\n調整期間，門市座位數量會略為減少，若遇候位情況，也懇請見諒。我們希望透過這次調整，讓空間更貼近初沏一直以來想傳遞的氛圍——安靜、放鬆、能真正讓人停下腳步的角落。\n\n謝謝你的體諒與陪伴，也期待調整後，能為你帶來更好的品茶體驗。",
    "img": "images/news-20260615.png"
  }
];

  var body = document.body;
  if (body.hasAttribute('data-idx')) {
    var idx = parseInt(body.getAttribute('data-idx'), 10);
    var n = ANNOUNCEMENTS.length;
    var setAll = function (key, fn) {
      document.querySelectorAll('[data-f="' + key + '"]').forEach(fn);
    };
    var show = function () {
      var cur = ANNOUNCEMENTS[idx];
      setAll('date', function (el) { el.textContent = cur.date; });
      setAll('title', function (el) { el.textContent = cur.title; });
      setAll('desc', function (el) { el.textContent = cur.desc; });
      setAll('img', function (el) { el.src = cur.img; el.alt = cur.title; });
      setAll('prev', function (el) { el.textContent = ANNOUNCEMENTS[(idx - 1 + n) % n].title; });
      setAll('next', function (el) { el.textContent = ANNOUNCEMENTS[(idx + 1) % n].title; });
      document.title = cur.title + '｜初沏 MILKTEA';
    };
    var prev = document.getElementById('detail-prev');
    var next = document.getElementById('detail-next');
    if (prev) prev.addEventListener('click', function () { idx = (idx - 1 + n) % n; show(); });
    if (next) next.addEventListener('click', function () { idx = (idx + 1) % n; show(); });
  }
})();
