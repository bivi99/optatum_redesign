/* =========================================================
   OPTATUM · Holiday 2026 메인
   1) SHOP 메가메뉴
   2) 모바일 메뉴
   3) 선물 가이드 가격 필터
   ========================================================= */
(() => {
  'use strict';

  /* ---------- 1. SHOP 메가메뉴 ----------
     - 데스크톱: SHOP에 마우스를 올리면 열리고, 헤더·패널을 벗어나면 닫혀요
     - 클릭/엔터로도 열고 닫을 수 있고, Esc로 닫혀요 */
  function initMega(header) {
    const item = header.querySelector('[data-mega]');
    const trigger = header.querySelector('[data-mega-trigger]');
    const panel = header.querySelector('[data-mega-panel]');
    const dim = header.querySelector('[data-mega-dim]');
    if (!trigger || !panel) return;
    let closeTimer = null;

    function open() {
      clearTimeout(closeTimer);
      if (trigger.getAttribute('aria-expanded') === 'true') return;
      panel.hidden = false; dim.hidden = false;
      requestAnimationFrame(() => { panel.classList.add('is-open'); dim.classList.add('is-open'); });
      trigger.setAttribute('aria-expanded', 'true');
    }
    function close(now) {
      clearTimeout(closeTimer);
      const run = () => {
        panel.classList.remove('is-open'); dim.classList.remove('is-open');
        trigger.setAttribute('aria-expanded', 'false');
        setTimeout(() => {
          if (trigger.getAttribute('aria-expanded') === 'false') { panel.hidden = true; dim.hidden = true; }
        }, 250);
      };
      now ? run() : (closeTimer = setTimeout(run, 120));
    }

    item.addEventListener('mouseenter', open);
    panel.addEventListener('mouseenter', open);
    item.addEventListener('mouseleave', () => close());
    panel.addEventListener('mouseleave', () => close());
    dim.addEventListener('mouseenter', () => close(true));
    dim.addEventListener('click', () => close(true));

    trigger.addEventListener('click', () => {
      trigger.getAttribute('aria-expanded') === 'true' ? close(true) : open();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && trigger.getAttribute('aria-expanded') === 'true') { close(true); trigger.focus(); }
    });
    header.addEventListener('focusout', e => {
      if (!item.contains(e.relatedTarget) && !panel.contains(e.relatedTarget)) close(true);
    });
  }

  /* ---------- 2. 모바일 메뉴 ---------- */
  function initMobileNav(header) {
    const toggle = header.querySelector('[data-menu-toggle]');
    const nav = header.querySelector('[data-mobile-nav]');
    if (!toggle || !nav) return;
    const set = openState => {
      toggle.setAttribute('aria-expanded', String(openState));
      toggle.setAttribute('aria-label', openState ? '메뉴 닫기' : '메뉴 열기');
      nav.hidden = !openState;
      document.body.classList.toggle('is-locked', openState);
    };
    toggle.addEventListener('click', () => set(toggle.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !nav.hidden) { set(false); toggle.focus(); } });
    window.matchMedia('(min-width: 1101px)').addEventListener('change', e => { if (e.matches) set(false); });
  }

  /* ---------- 3. 선물 가이드 가격 필터 ----------
     data-filter="최소-최대" (원). 최대가 비어 있으면 상한 없음 */
  function initPriceFilter(section) {
    const chips = section.querySelectorAll('[data-filter]');
    const cards = section.querySelectorAll('[data-products] [data-price]');
    const empty = section.querySelector('[data-products-empty]');
    chips.forEach(chip => chip.addEventListener('click', () => {
      chips.forEach(c => { c.classList.toggle('is-active', c === chip); c.setAttribute('aria-pressed', String(c === chip)); });
      const f = chip.dataset.filter;
      let shown = 0;
      cards.forEach(card => {
        const price = Number(card.dataset.price);
        let ok = true;
        if (f !== 'all') {
          const [min, max] = f.split('-');
          ok = price >= Number(min || 0) && (max === '' || max === undefined || price < Number(max));
        }
        card.hidden = !ok;
        if (ok) shown++;
      });
      if (empty) empty.hidden = shown > 0;
    }));
  }

  document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('[data-header]');
    if (header) { initMega(header); initMobileNav(header); }
    const gift = document.getElementById('gift-guide');
    if (gift) initPriceFilter(gift);
  });
})();
