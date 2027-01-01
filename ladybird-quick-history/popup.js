const api = typeof browser !== "undefined" ? browser : chrome;

const searchEl = document.getElementById("search");
const listEl = document.getElementById("list");
const emptyEl = document.getElementById("empty");
const errorEl = document.getElementById("error");
const countEl = document.getElementById("count");

let debounceTimer = null;

function formatTime(ms) {
  if (!ms) return "";
  const d = new Date(ms);
  const now = new Date();
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  const sameDay =
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate();
  if (sameDay) return `今天 ${hh}:${mm}`;

  const yest = new Date(now);
  yest.setDate(now.getDate() - 1);
  const isYest =
    d.getFullYear() === yest.getFullYear() &&
    d.getMonth() === yest.getMonth() &&
    d.getDate() === yest.getDate();
  if (isYest) return `昨天 ${hh}:${mm}`;

  return `${d.getMonth() + 1}/${d.getDate()} ${hh}:${mm}`;
}

function getHost(url) {
  try {
    return new URL(url).host || url;
  } catch {
    return url;
  }
}

function searchHistory(query) {
  return new Promise((resolve, reject) => {
    try {
      const maybePromise = api.history.search(
        { text: query, maxResults: 60, startTime: 0 },
        (items) => {
          if (api.runtime && api.runtime.lastError) {
            reject(new Error(api.runtime.lastError.message));
          } else {
            resolve(items || []);
          }
        }
      );
      if (maybePromise && typeof maybePromise.then === "function") {
        maybePromise.then(resolve, reject);
      }
    } catch (err) {
      reject(err);
    }
  });
}

function deleteHistoryUrl(url) {
  return new Promise((resolve) => {
    try {
      const maybePromise = api.history.deleteUrl({ url }, () => resolve());
      if (maybePromise && typeof maybePromise.then === "function") {
        maybePromise.then(() => resolve(), () => resolve());
      }
    } catch {
      resolve();
    }
  });
}

function openUrl(url) {
  try {
    api.tabs.create({ url });
    window.close();
  } catch {
    window.open(url, "_blank");
  }
}

function render(items) {
  listEl.replaceChildren();
  errorEl.classList.add("hidden");

  if (!items || items.length === 0) {
    emptyEl.classList.remove("hidden");
    countEl.textContent = "0 条记录";
    return;
  }

  emptyEl.classList.add("hidden");
  countEl.textContent = `最近 ${items.length} 条`;

  const frag = document.createDocumentFragment();
  for (const item of items) {
    const row = document.createElement("div");
    row.className = "item";
    row.role = "listitem";
    row.title = item.url;

    const main = document.createElement("div");
    main.className = "item-main";

    const title = document.createElement("div");
    title.className = "item-title";
    title.textContent = (item.title && item.title.trim()) || item.url;

    const meta = document.createElement("div");
    meta.className = "item-meta";

    const host = document.createElement("span");
    host.className = "item-host";
    host.textContent = getHost(item.url);

    const time = document.createElement("span");
    time.className = "item-time";
    time.textContent = formatTime(item.lastVisitTime);

    meta.append(host, time);
    main.append(title, meta);

    const del = document.createElement("button");
    del.className = "item-del";
    del.type = "button";
    del.title = "删除此记录";
    del.textContent = "×";
    del.addEventListener("click", async (e) => {
      e.stopPropagation();
      await deleteHistoryUrl(item.url);
      row.remove();
      const remaining = listEl.children.length;
      countEl.textContent = `最近 ${remaining} 条`;
      if (remaining === 0) emptyEl.classList.remove("hidden");
    });

    row.addEventListener("click", () => openUrl(item.url));
    row.append(main, del);
    frag.append(row);
  }
  listEl.append(frag);
}

async function load(query = "") {
  try {
    const items = await searchHistory(query);
    render(items);
  } catch (err) {
    listEl.replaceChildren();
    emptyEl.classList.add("hidden");
    errorEl.textContent = `读取历史记录失败：${err.message || err}`;
    errorEl.classList.remove("hidden");
    countEl.textContent = "加载失败";
  }
}

searchEl.addEventListener("input", () => {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => load(searchEl.value.trim()), 120);
});

load("");
