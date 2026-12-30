// SimplePractice is only contacted when someone reaches for a booking button,
// so an ordinary page view sends it nothing and stays fast.
const SRC = 'https://widget-cdn.simplepractice.com/assets/integration-1.0.js';
let ready: Promise<void> | undefined;

function load() {
  return (ready ??= new Promise<void>((resolve, reject) => {
    const s = document.createElement('script');
    s.src = SRC;
    s.onload = () => resolve();
    s.onerror = () => { ready = undefined; s.remove(); reject(new Error('SimplePractice did not load')); };
    document.head.append(s);
  }));
}

/** The message window ignores its open signal until its frame has loaded. */
function frameLoaded(contact: boolean) {
  const f = document.querySelector<HTMLIFrameElement>(`iframe.widget-iframe[title="${contact ? 'Send message' : 'Request an Appointment'}"]`);
  if (!f || f.dataset.ready) return Promise.resolve();
  return new Promise<void>((resolve) => {
    const done = () => { f.dataset.ready = '1'; resolve(); };
    f.addEventListener('load', done, { once: true });
    setTimeout(done, 5000);
  });
}

for (const a of document.querySelectorAll<HTMLAnchorElement>('[data-spwidget-autobind]')) {
  const warm = () => void load().catch(() => {});
  a.addEventListener('pointerenter', warm, { once: true });
  a.addEventListener('focus', warm, { once: true });
  let open = false;
  a.addEventListener('click', async (e) => {
    if (open) { open = false; return; }
    if (e.metaKey || e.ctrlKey || e.shiftKey) { e.stopImmediatePropagation(); return; }
    e.preventDefault();
    e.stopImmediatePropagation();
    if (a.ariaBusy === 'true') return;
    a.ariaBusy = 'true';
    try {
      await load();
      await frameLoaded(a.hasAttribute('data-spwidget-contact'));
      open = true;
      a.click();
    } catch {
      location.href = a.href;
    } finally {
      a.ariaBusy = 'false';
    }
  });
}
