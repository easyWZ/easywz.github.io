// 首页摘要悬停提示：替代原生 title，样式与 Fluid 明暗主题联动（配套 index.styl 的 .excerpt-tip）
(function () {
  var GAP = 10; // 提示框与摘要的间距（含箭头高度）
  var MARGIN = 16; // 距视口边缘的最小距离
  var HIDE_DELAY = 120;
  var tip = null;
  var current = null;
  var hideTimer = null;

  function ensureTip() {
    if (!tip) {
      tip = document.createElement('div');
      tip.className = 'excerpt-tip';
      tip.setAttribute('role', 'tooltip');
      document.body.appendChild(tip);
    }
    return tip;
  }

  function position(el, t) {
    var rect = el.getBoundingClientRect();
    // 复位后测量实际尺寸
    t.style.left = '0px';
    t.style.top = '0px';
    var tw = t.offsetWidth;
    var th = t.offsetHeight;
    // 优先展示在摘要上方，顶部放不下则放下方
    var above = rect.top - th - GAP >= MARGIN;
    var top = above ? rect.top - th - GAP : rect.bottom + GAP;
    // 水平与卡片左对齐，并夹在视口内
    var left = Math.max(MARGIN, Math.min(rect.left, window.innerWidth - tw - MARGIN));
    t.classList.toggle('excerpt-tip--below', !above);
    t.style.top = top + 'px';
    t.style.left = left + 'px';
  }

  function show(el) {
    var text = el.getAttribute('data-tip');
    if (!text) return;
    var t = ensureTip();
    if (current !== el) {
      current = el;
      t.textContent = text;
    }
    position(el, t);
    t.classList.add('excerpt-tip--show');
  }

  function hide() {
    if (tip) tip.classList.remove('excerpt-tip--show');
    current = null;
  }

  document.addEventListener('mouseover', function (e) {
    var el = e.target && e.target.closest && e.target.closest('.index-excerpt[data-tip]');
    if (el) {
      clearTimeout(hideTimer);
      show(el);
    }
  });

  document.addEventListener('mouseout', function (e) {
    var el = e.target && e.target.closest && e.target.closest('.index-excerpt[data-tip]');
    if (el) {
      hideTimer = setTimeout(hide, HIDE_DELAY);
    }
  });

  // 滚动时收起，避免提示框与摘要错位
  window.addEventListener('scroll', hide, { passive: true });
})();
