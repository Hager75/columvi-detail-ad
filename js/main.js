const switchPage = (pageToShow, pageToHide) => {
  pageToShow.style.display = "flex";
  pageToHide.style.display = "none";
  pageToShow.classList.add("fade-in");
};

const setMainContentVisibility = (page, display) => {
  ACTIVE_MAIN_PAGE[page]?.forEach((item) => {
    item.style.display = display;
  });
  MAIN_WRAPPER.style.background = MAIN_WRAPPER_IMAGE_STYLE[page];
};

function pauseAllVideos() {
  document.querySelectorAll("video").forEach((video) => {
    video.pause();
  });
}

POWER_BTNS.forEach((btn) => {
  btn.addEventListener("click", function (e) {
    if (currentPage === 3) {
      switchPage(MAIN_PAGE, NAV_PAGE);
    } else if (currentPage > 4 && currentPage < 10) {
      setMainContentVisibility(currentPage, "none");
    }
    currentPage = 4;
    POWER_BTNS_ACTIVE?.classList.add("active");
    setMainContentVisibility(currentPage, "flex");
    pauseAllVideos();
  });
});

MOA_BTNS.forEach((btn) => {
  btn.addEventListener("click", function (e) {
    if (currentPage === 3) {
      switchPage(MAIN_PAGE, NAV_PAGE);
    } else if (currentPage > 3 && currentPage < 10) {
      setMainContentVisibility(currentPage, "none");
    }
    currentPage = 5;
    MOA_ACTIVE?.classList.add("active");
    setMainContentVisibility(currentPage, "flex");
    pauseAllVideos();
  });
});

SECOND_LINE_DATA_BTNS.forEach((btn) => {
  btn.addEventListener("click", function (e) {
    if (currentPage === 3) {
      switchPage(MAIN_PAGE, NAV_PAGE);
    } else if (currentPage > 3 && currentPage < 10) {
      setMainContentVisibility(currentPage, "none");
    }
    currentPage = 6;
    SECOND_LINE_DATA_ACTIVE?.classList.add("active");
    setMainContentVisibility(currentPage, "flex");
    pauseAllVideos();
  });
});

THIRD_LINE_DATA_BTNS.forEach((btn) => {
  btn.addEventListener("click", function (e) {
    if (currentPage === 3) {
      switchPage(MAIN_PAGE, NAV_PAGE);
    } else if (currentPage > 3 && currentPage < 10) {
      setMainContentVisibility(currentPage, "none");
    }
    currentPage = 7;
    THIRD_LINE_DATA_ACTIVE?.classList.add("active");
    setMainContentVisibility(currentPage, "flex");
    pauseAllVideos();
  });
});

CRS_BTNS.forEach((btn) => {
  btn.addEventListener("click", function (e) {
    if (currentPage === 3) {
      switchPage(MAIN_PAGE, NAV_PAGE);
    } else if (currentPage > 3 && currentPage < 10) {
      setMainContentVisibility(currentPage, "none");
    }
    currentPage = 9;
    CRS_ACTIVE?.classList.add("active");
    setMainContentVisibility(currentPage, "flex");
    pauseAllVideos();
  });
});

NAV_BTNS_ACTIVE.forEach((btn) => {
  btn.addEventListener("click", () => {
    NAV_BTNS_ACTIVE.forEach((btn) => btn.classList.remove("active"));
    btn.classList.add("active");
  });
});

START_BTN_LANDING.addEventListener("click", function (e) {
  switchPage(PRESTART_PAGE, LANDING_PAGE);
  currentPage++;
});

START_BTN.addEventListener("click", function (e) {
  switchPage(NAV_PAGE, PRESTART_PAGE);
  currentPage++;
});

HOME_BTN.addEventListener("click", function (e) {
  location.reload();
});

NEXT_BTNS.forEach((btn) => {
  btn.addEventListener("click", function (e) {
    if (currentPage === 3) {
      switchPage(MAIN_PAGE, NAV_PAGE);
      currentPage++;
      ACTIVE_BTNS[currentPage].classList.add("active");
      setMainContentVisibility(currentPage, "flex");
    } else if (currentPage > 3 && currentPage < 9) {
      setMainContentVisibility(currentPage, "none");
      ACTIVE_BTNS[currentPage].classList.remove("active");
      currentPage++;
      ACTIVE_BTNS[currentPage].classList.add("active");
      setMainContentVisibility(currentPage, "flex");
    }
    pauseAllVideos();
  });
});

PREV_BTNS.forEach((btn) => {
  btn.addEventListener("click", function (e) {
    if (currentPage === 3) {
      switchPage(PRESTART_PAGE, NAV_PAGE);
      NAV_BTNS_ACTIVE.forEach((btn) => btn.classList.remove("active"));
      currentPage--;
    } else if (currentPage === 4) {
      switchPage(NAV_PAGE, MAIN_PAGE);
      ACTIVE_BTNS[currentPage].classList.remove("active");
      setMainContentVisibility(currentPage, "none");
      currentPage--;
    } else if (currentPage > 4 && currentPage < 10) {
      setMainContentVisibility(currentPage, "none");
      ACTIVE_BTNS[currentPage].classList.remove("active");
      currentPage--;
      setMainContentVisibility(currentPage, "flex");
      ACTIVE_BTNS[currentPage].classList.add("active");
    }
    pauseAllVideos();
  });
});


function preloadAssets() {
  return new Promise((resolve) => {
    let loaded = 0;
    const total = IMAGES.length;

    if (total === 0) resolve();

    IMAGES.forEach((src) => {
      const img = new Image();
      img.src = src;

      img.onload = img.onerror = () => {
        loaded++;

        // optional progress
        // console.log(`Loaded: ${loaded}/${total}`);

        if (loaded === total) {
          resolve();
        }
      };
    });
  });
}

document.addEventListener("DOMContentLoaded", async () => {
  try {
    await preloadAssets();
    BODY_ELEMENT.classList.add("loaded");
    // setTimeout(function () {
    // }, 1000);
  } catch (e) {
    console.error("Preload failed", e);
    loader.classList.add("loaded"); // fail-safe
  }
});


const VIDEOS = document.querySelectorAll("video");

VIDEOS.forEach((video) => {
  video.addEventListener("play", () => {
    VIDEOS.forEach((otherVideo) => {
      if (otherVideo !== video) {
        otherVideo.pause();
      }
    });
  });
});