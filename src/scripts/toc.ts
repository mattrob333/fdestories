// Marks the section in view inside every table of contents on the page.
const lists = [...document.querySelectorAll<HTMLElement>('[data-toc]')];
const links = lists.flatMap((list) => [...list.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')]);
const ids = [...new Set(links.map((a) => decodeURIComponent(a.hash.slice(1))))];
const targets = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);

function setActive(id: string) {
  for (const a of links) {
    const on = decodeURIComponent(a.hash.slice(1)) === id;
    if (on) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
  }
  for (const list of lists) {
    for (const li of list.querySelectorAll<HTMLElement>(':scope > li')) {
      li.classList.toggle('is-open', !!li.querySelector('a[aria-current="true"]'));
    }
  }
}

if (targets.length) {
  let ticking = false;
  const update = () => {
    ticking = false;
    let current = targets[0]!.id;
    for (const el of targets) {
      if (el.getBoundingClientRect().top <= 120) current = el.id;
      else break;
    }
    setActive(current);
  };
  const onScroll = () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  update();
}

// Following a link from the collapsed list closes it again.
for (const details of document.querySelectorAll<HTMLDetailsElement>('details[data-toc-inline]')) {
  details.addEventListener('click', (e) => {
    if ((e.target as Element).closest('a')) details.open = false;
  });
}
