(() => {
  function hideEl(el) {
    if (!el || el.classList.contains("bili-clean-hidden")) return;
    el.classList.add("bili-clean-hidden");
    el.style.setProperty("display", "none", "important");
  }

  function isRealCard(el) {
    if (el.classList.contains("recommended-swipe") || el.querySelector(".recommended-swipe")) return false;
    const txt = (el.innerText || "").trim();
    if (txt.length === 0) return false;
    if (txt.includes("该内容被AdGuard") || txt.includes("该内容被AdBlock")) return false;
    return Boolean(
      el.querySelector(
        '.bili-video-card__info--tit, .bili-live-card__info--tit, a[href*="/video/"], a[href*="live.bilibili.com"]'
      )
    );
  }

  function sweep() {
    const containers = document.querySelectorAll(
      ".recommended-container_floor-aside .container, .feed2 .container, main.bili-feed4-layout .container"
    );
    for (const container of containers) {
      const children = Array.from(container.children);

      // Find index of the LAST real loaded video/live card.
      // Any empty card STRICTLY BEFORE lastRealIdx is a blocked ad placeholder;
      // any empty card AFTER lastRealIdx is a bottom infinite-scroll skeleton (must stay visible!).
      let lastRealIdx = -1;
      for (let i = children.length - 1; i >= 0; i--) {
        if (isRealCard(children[i])) {
          lastRealIdx = i;
          break;
        }
      }
      if (lastRealIdx < 2) continue;

      for (let i = 0; i < lastRealIdx; i++) {
        const child = children[i];
        if (child.classList.contains("bili-clean-hidden")) continue;
        if (child.classList.contains("recommended-swipe") || child.querySelector(".recommended-swipe")) continue;

        if (
          child.querySelector(
            '.bili-video-card__info--ad, .ad-report, .ad-tip, a[data-target-url], a[href*="cm.bilibili.com"]'
          )
        ) {
          hideEl(child);
          continue;
        }

        const txt = (child.innerText || "").trim();
        if (txt.length === 0 || txt.includes("该内容被AdGuard") || txt.includes("该内容被AdBlock")) {
          const rect = child.getBoundingClientRect();
          if (rect.width >= 150 && rect.height >= 100) {
            hideEl(child);
          }
        }
      }
    }

    for (const tip of document.querySelectorAll(".adblock-tips")) {
      hideEl(tip);
    }
  }

  let timer = null;
  function scheduleSweep() {
    if (timer) return;
    timer = setTimeout(() => {
      timer = null;
      sweep();
    }, 200);
  }

  sweep();
  setTimeout(sweep, 600);
  setTimeout(sweep, 1500);
  const obs = new MutationObserver(scheduleSweep);
  if (document.documentElement) {
    obs.observe(document.documentElement, { childList: true, subtree: true });
  }
})();
