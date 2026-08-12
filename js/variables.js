const BODY_ELEMENT = document.getElementById("main-body");
const START_BTN_LANDING = document.querySelector(".landing__startBtn");
const LANDING_PAGE = document.querySelector(".landing-page");
const NAV_PAGE = document.querySelector(".nav-page");
const PRESTART_PAGE = document.querySelector(".prestart-page");
const MAIN_PAGE = document.querySelector(".main");
const MAIN_WRAPPER = document.querySelector(".main-wrapper");
const START_BTN = document.querySelector(".prestart__btn");
const PREV_BTNS = document.querySelectorAll(".nav-prev");
const NEXT_BTNS = document.querySelectorAll(".nav-next");
const HOME_BTN = document.querySelector(".home-btn");

const POWER_BTNS = document.querySelectorAll(".power-ready-btns");
const MOA_BTNS = document.querySelectorAll(".moa-btns");
const SECOND_LINE_DATA_BTNS = document.querySelectorAll(".second-line-data-btns");
const THIRD_LINE_DATA_BTNS = document.querySelectorAll(".third-line-data-btns");
const CRS_BTNS = document.querySelectorAll(".crs-management-btns");
const NAV_BTNS_ACTIVE = document.querySelectorAll(".nav-btn-active");
const POWER_BTNS_ACTIVE = document.querySelector(".first-btn");
const MOA_ACTIVE = document.querySelector(".second-btn");
const SECOND_LINE_DATA_ACTIVE = document.querySelector(".third-btn");
const THIRD_LINE_DATA_ACTIVE = document.querySelector(".fourth-btn");
const CRS_ACTIVE = document.querySelector(".fifth-btn");


let currentPage = 1;
const ACTIVE_MAIN_PAGE = {
  4: document.querySelectorAll(".power-items"),
  5: document.querySelectorAll(".moa-items"),
  6: document.querySelectorAll(".second-line-data-items"),
  7: document.querySelectorAll(".third-line-data-items-1"),
  8: document.querySelectorAll(".third-line-data-items-2"),
  9: document.querySelectorAll(".crs-items"),
};

const ACTIVE_BTNS = {
  4: POWER_BTNS_ACTIVE,
  5: MOA_ACTIVE,
  6: SECOND_LINE_DATA_ACTIVE,
  7: THIRD_LINE_DATA_ACTIVE,
  8: THIRD_LINE_DATA_ACTIVE,
  9: CRS_ACTIVE,
};

const MAIN_WRAPPER_IMAGE_STYLE = {
  4: `linear-gradient(to bottom,
    #f7f6f6 0%,
    #ffffff 20%,
    #ffffff 100%)`,
  5: `linear-gradient(to bottom,
    #f7f6f6 0%,
    #ffffff 20%,
    #ffffff 100%)`,
  6: `linear-gradient(to bottom,
    #f7f6f6 0%,
    #ffffff 20%,
    #ffffff 100%)`,
  7: `url("./images/bg-main-07.png") center / 100% 100% no-repeat`,
  8: `url("./images/bg-main-07.png") center / 100% 100% no-repeat`,
  9: `linear-gradient(to bottom,
    #f7f6f6 0%,
    #ffffff 20%,
    #ffffff 100%)`,
} 

const IMAGES = [
  "./images/logo-2.svg",
  "./images/roche-white.svg",
  "./images/landing-header.png",
  "./images/qr-top.svg",
  "./images/qr-bottom.svg",
  "./images/start-btn.svg",
  "./images/start-active.svg",
  "./images/start-btn-icon.svg",
  "./images/code-white.svg",
  "./images/logo.svg",
  "./images/roche-blue.svg",
  "./images/pre-btn-white.svg",
  "./images/nav-page-1.svg",
  "./images/next-btn-white.svg",
  "./images/Asset 39.svg",
  "./images/Asset 41.svg",
  "./images/Asset 58.svg",
  "./images/Asset 60.svg",
  "./images/Asset 62.svg",
  "./images/home.svg",
  "./images/prev-orange.svg",
  "./images/new.svg",
  "./images/code-black.svg",
  "./images/lagre@2x.png",
  "./images/qr-l-1.svg",
  "./images/qr-l.svg",
  "./images/small@2x.png",
  "./images/v3-last@2x.png",
  "./images/next-orange.svg",
  "./images/nav2-v2.svg",
  "./images/Asset 38.svg",
  "./images/Asset 42.svg",
  "./images/Asset 59.svg",
  "./images/Asset 61.svg",
  "./images/Asset 63.svg",
  "./images/main-01.png",
  "./images/bg-1.png",
  "./images/bg-2.png",
  "./images/bg-main-07.png"
];