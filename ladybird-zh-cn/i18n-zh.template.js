(() => {
  if (window.__LADYBIRD_I18N_ZH__) return;
  window.__LADYBIRD_I18N_ZH__ = true;

  const DICT = /*__ZH_DICT_PLACEHOLDER__*/ {};

  const DYNAMIC_RULES = [
    [/^Version\s+(.+)$/, (_, v) => `版本 ${v}`],
    [/^Policy for\s+(.+)$/, (_, s) => `${s} 的策略`],
    [/^Remove\s+[“"](.+?)[”"]\s+and its data\?$/, (_, n) => `确定要移除“${n}”及其数据吗？`],
    [/^Remove\s+(.+)\s+from browsing history\?$/, (_, n) => `确定从浏览历史中移除“${n}”吗？`],
    [/^Forget all history from\s+(.+)\?$/, (_, s) => `确定清除来自 ${s} 的全部历史记录吗？`],
    [/^Remove the passkey for\s+(.+)\? You can then no longer sign in with it\.$/, (_, n) => `确定移除 ${n} 的通行密钥吗？移除后您将无法再使用它登录。`],
    [/^Remove the passkey for\s+(.+)$/, (_, n) => `移除 ${n} 的通行密钥`],
    [/^Remove\s+(.+)$/, (_, s) => `移除 ${s}`],
    [/^Your browsing data is currently using\s+(.+)\s+of disk space$/, (_, sz) => `您的浏览数据当前占用了 ${sz} 磁盘空间`],
    [/^\(remove\s+(.+)\)$/, (_, sz) => `（将释放 ${sz}）`],
    [/^After\s+(\d+)\s+minutes?$/, (_, m) => `${m} 分钟后`],
    [/^Today\s*·\s*(.+)$/, (_, d) => `今天 · ${d}`],
    [/^Yesterday,\s*(.+)$/, (_, t) => `昨天 ${t}`],
    [/^Searching for\s+"(.+)"…$/, (_, q) => `正在搜索“${q}”…`],
    [/^Delete\s+(\d+)\s+items\?$/, (_, n) => `确定删除这 ${n} 项吗？`],
    [/^(\d+)\s+reports?\s+waiting$/, (_, n) => `${n} 份报告等待发送`],
    [/^Created\s+(.+)$/, (_, d) => `创建于 ${d}`],
    [/^Last used\s+(.+)$/, (_, d) => `上次使用：${d}`],
    [/^Sends what you type to\s+(.+)\.$/, (_, e) => `会将您输入的内容发送至 ${e}。`],
    [/^Search suggestions aren['’]t available for\s+(.+)\.$/, (_, e) => `${e} 不支持搜索建议。`],
    [/^Turn content blocking back on for\s+(.+)$/, (_, s) => `为 ${s} 重新开启内容拦截`],
    [/^Use default for\s+(.+)$/, (_, h) => `对 ${h} 使用默认设置`],
    [/^About\s+(.+)$/, (_, p) => `关于 ${p}`],
    [/^Platform:\s*(.+)$/, (_, v) => `平台：${v}`],
    [/^User agent:\s*(.+)$/, (_, v) => `用户代理 (UA)：${v}`],
    [/^Command line:\s*(.+)$/, (_, v) => `命令行：${v}`],
    [/^Executable path:\s*(.+)$/, (_, v) => `可执行文件路径：${v}`],
    [/^(\d+)\s+items?$/i, (_, n) => `${n} 项`],
    [/^(\d+)\s+results?$/i, (_, n) => `${n} 条结果`],
  ];

  const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "CODE", "PRE", "TEXTAREA"]);
  const ATTRS = ["placeholder", "title", "aria-label", "data-title"];

  function translateText(raw) {
    if (!raw || !/[A-Za-z]/.test(raw)) return null;
    const norm = raw.replace(/\s+/g, " ").trim();
    if (!norm) return null;
    if (Object.prototype.hasOwnProperty.call(DICT, norm)) {
      const zh = DICT[norm];
      if (zh && zh !== norm) return zh;
    }
    for (const [re, fn] of DYNAMIC_RULES) {
      const m = norm.match(re);
      if (m) return fn(...m);
    }
    return null;
  }

  let applying = false;

  function translateNode(node) {
    if (!node) return;
    if (node.nodeType === Node.TEXT_NODE) {
      const parent = node.parentElement;
      if (parent && SKIP_TAGS.has(parent.tagName)) return;
      const orig = node.nodeValue;
      const zh = translateText(orig);
      if (zh) {
        const lead = orig.match(/^\s*/)[0];
        const trail = orig.match(/\s*$/)[0];
        const next = lead + zh + trail;
        if (next !== orig) node.nodeValue = next;
      }
      return;
    }

    if (node.nodeType === Node.ELEMENT_NODE) {
      if (SKIP_TAGS.has(node.tagName)) return;
      for (const attr of ATTRS) {
        if (node.hasAttribute(attr)) {
          const val = node.getAttribute(attr);
          const zh = translateText(val);
          if (zh && zh !== val) node.setAttribute(attr, zh);
        }
      }
      for (let child = node.firstChild; child; child = child.nextSibling) {
        translateNode(child);
      }
    }
  }

  function translateDocument() {
    if (applying) return;
    applying = true;
    try {
      if (document.title) {
        const zhTitle = translateText(document.title);
        if (zhTitle) document.title = zhTitle;
      }
      if (document.body) {
        translateNode(document.body);
      }
    } finally {
      applying = false;
    }
  }

  const observer = new MutationObserver((mutations) => {
    if (applying) return;
    applying = true;
    try {
      for (const m of mutations) {
        if (m.type === "characterData") {
          translateNode(m.target);
        } else if (m.type === "childList") {
          for (const n of m.addedNodes) translateNode(n);
        }
      }
    } finally {
      applying = false;
    }
  });

  function start() {
    translateDocument();
    if (document.documentElement) {
      observer.observe(document.documentElement, {
        childList: true,
        subtree: true,
        characterData: true,
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();
