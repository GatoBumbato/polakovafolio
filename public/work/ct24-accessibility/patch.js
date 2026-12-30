/*
 * ČT24 homepage, 25 December 2026: the fixes from the audit, laid over the page as it is.
 *
 * Nothing moves: the layout, the order, the colours and the typefaces stay ČT's own. Everything that changes is below.
 * To see it, open https://ct24.ceskatelevize.cz/, paste this into the browser's console and press Enter. Nothing is
 * sent anywhere, and a reload takes it all back.
 *
 * Self-initiated and not affiliated with Česká televize.
 */
(() => {
  const all = (selector, root = document) => [...root.querySelectorAll(selector)];

  // 1. A light refresh: every text 12.5% larger, so the proportions stay, and three colours a shade darker.
  const LARGER = 1.125;
  const enlarge = (root) => {
    const hasText = (el) => [...el.childNodes].some((node) => node.nodeType === Node.TEXT_NODE && node.data.trim());
    const texts = all('*', root).filter((el) => !el.style.fontSize && hasText(el));
    const sizes = texts.map((el) => {
      const { fontSize, lineHeight } = getComputedStyle(el);
      return [parseFloat(fontSize), parseFloat(lineHeight)];
    });
    texts.forEach((el, i) => {
      const [size, line] = sizes[i];
      el.style.fontSize = `${size * LARGER}px`;
      // The menu sets its height with the line, and that stays.
      if (line < size * 2) el.style.lineHeight = `${line * LARGER}px`;
    });
  };
  enlarge(document.body);

  const style = document.createElement('style');
  style.textContent = `
    /* 1.65:1 before, 3.06:1 now; large text needs 3:1 (WCAG 1.4.3) */
    .wc-ta__article-hash { color: #8092af !important }
    /* 4.24:1 before, 4.58:1 now; text needs 4.5:1 (WCAG 1.4.3) */
    button[aria-label="Sledovat"] span { color: #e5121a }
    .article-meta__authors-list li:not(:last-child)::after { content: ', ' }
    .skip-link {
      position: absolute; top: 12px; left: 128px; z-index: 1000; padding: 8px 16px; border-radius: 4px;
      background: #fff; color: #043cdc; font: 600 18px/24px "Source Sans Pro", sans-serif;
    }
    .skip-link:focus-visible { outline: 2px solid #000528; outline-offset: 2px }
    .skip-link:not(:focus), .page-title {
      position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap;
    }
  `;
  document.head.append(style);

  // 2. A way past the menu (WCAG 2.4.1). Out of sight until the first press of Tab.
  const main = document.querySelector('main');
  main.id ||= 'obsah';
  main.tabIndex = -1;
  const skip = document.createElement('a');
  Object.assign(skip, { className: 'skip-link', href: `#${main.id}`, textContent: 'Přeskočit na obsah' });
  document.body.prepend(skip);

  // 3. "Nejčtenější": the switch between 24 hours and 7 days becomes a set of tabs (WCAG 2.1.1, 4.1.2).
  //    ČT's stylesheet already has a focus ring for it. It only never showed, because nothing could focus the switch.
  all('.wc-ta__container').forEach((block, n) => {
    const tabs = all('.wc-ta__tab', block);
    const title = block.querySelector('.wc-ta__header-title');
    const list = block.querySelector('.wc-ta__tabs');
    const panel = block.querySelector('[class*="wc-ta__layout"]');
    title.id = `nejctenejsi-${n}`;
    panel.id = `nejctenejsi-seznam-${n}`;
    panel.setAttribute('role', 'tabpanel');
    list.setAttribute('role', 'tablist');
    list.setAttribute('aria-labelledby', title.id);

    const select = (at) => {
      tabs.forEach((tab, i) => {
        tab.setAttribute('aria-selected', String(i === at));
        tab.tabIndex = i === at ? 0 : -1;
      });
      panel.setAttribute('aria-labelledby', tabs[at].id);
    };
    tabs.forEach((tab, i) => {
      tab.id = `nejctenejsi-${n}-${i}`;
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', panel.id);
      tab.addEventListener('click', () => {
        select(i);
        setTimeout(() => enlarge(panel), 100);
      });
      tab.addEventListener('keydown', (event) => {
        const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
        if (!step) return;
        event.preventDefault();
        const next = tabs[(i + step + tabs.length) % tabs.length];
        next.click();
        next.focus();
      });
    });
    select(0);
  });

  // 4. Names for what has only a picture (WCAG 4.1.2, 2.4.4), and for two buttons whose names left out their own word (2.5.3).
  const names = {
    '[data-testid="slider-arrow-prev"]': 'Předchozí videa',
    '[data-testid="slider-arrow-next"]': 'Další videa',
    '.article-strip__navigation--prev': 'Předchozí články',
    '.article-strip__navigation--next': 'Další články',
    'a.btn--icon-only[href*="prave-se-deje"]': 'Právě se děje, celý přenos',
    '.ctg-header__menu-button': 'ČT, výběr produktů České televize',
    '.ctg-header__local-menu-mobile-button': 'Rubriky, výběr kategorií',
  };
  for (const [selector, name] of Object.entries(names)) {
    for (const el of all(selector)) el.setAttribute('aria-label', name);
  }

  // 5. The main heading was hidden from everyone. Now a screen reader has it (WCAG 1.3.1).
  for (const h1 of all('h1.d-none')) h1.className = 'page-title';

  // 6. A list holds only its items (WCAG 1.3.1). The commas between the authors are drawn by the stylesheet above.
  for (const list of all('.article-meta__authors-list')) {
    for (const node of [...list.childNodes]) if (node.nodeType === Node.TEXT_NODE) node.remove();
  }

  // 7. A button inside a link becomes what it is, a picture (WCAG 4.1.2).
  for (const play of all('a button[title]')) {
    const icon = document.createElement('span');
    icon.className = play.className;
    icon.ariaHidden = 'true';
    icon.append(...play.childNodes);
    play.replaceWith(icon);
  }

  dispatchEvent(new Event('resize'));
})();
