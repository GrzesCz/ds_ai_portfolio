import type { Slide } from '../data/projects';
import { projectURL } from '../lib/links';
export function initCarousel(container: HTMLElement) {
  const $ = (id: string) => container.querySelector('#' + id)!,
    motion = matchMedia('(prefers-reduced-motion: reduce)');
  const pause = container.querySelector<HTMLButtonElement>('#pause')!;
  let mode = 0,
    run = true,
    visible = false,
    finished = false,
    epoch = 0;
  const slides: Slide[] = JSON.parse(container.dataset.slides!);
  // Prepare the payroll layer once. Keep the approved SVG markup unchanged.
  const payroll = [
    ['Arkusz', 'Excel'],
    ['Dane', 'Pandas'],
    ['Paski', 'Pliki PDF'],
    ['Wysyłka', 'SMTP'],
  ];
  payroll.forEach(([step, tool], i) => {
    $('step' + i).textContent = step;
    $('tool' + i).textContent = tool;
  });
  $('outIcon').setAttribute('d', 'M286 399h68v42h-68ZM286 399l34 26 34-26');
  $('database').setAttribute('visibility', 'hidden');
  $('docIcon').setAttribute('visibility', 'visible');
  const root = document.documentElement;
  function refresh() {
    root.classList.toggle('hold', !run || !visible || document.hidden);
    const label = finished ? 'Odtwórz ponownie' : run ? 'Wstrzymaj animację' : 'Wznów animację';
    pause.setAttribute('aria-label', label);
    pause.title = label;
    pause
      .querySelector('path')!
      .setAttribute(
        'd',
        finished ? 'M5 8a8 8 0 1 1-1 7M5 3v6h6' : run ? 'M9 5v14m6-14v14' : 'M7 4v16l12-8Z',
      );
  }
  function cycle() {
    const id = ++epoch;
    root.classList.remove('running');
    $('sculpture').getBoundingClientRect();
    finished = false;
    pause.hidden = motion.matches;
    pause.style.display = motion.matches ? 'none' : '';
    refresh();
    if (motion.matches) return;
    root.classList.add('running');
    const animations = $('sculpture').getAnimations({ subtree: true });
    Promise.all(animations.map((a) => a.finished))
      .then(() => {
        if (id === epoch) {
          finished = true;
          refresh();
        }
      })
      .catch(() => {});
  }
  function change(delta: number) {
    mode = (mode + delta + slides.length) % slides.length;
    const { layer, name, slug, blurb, status } = slides[mode];
    for (const slide of slides)
      $(slide.layer).setAttribute('display', slide.layer === layer ? 'inline' : 'none');
    $('caption').textContent = name;
    $('status').textContent = status;
    $('blurb').textContent = blurb;
    $('leaf').toggleAttribute('hidden', layer !== 'flyer');
    $('openCase').setAttribute('href', projectURL(slug));
    $('processTitle').textContent = name + '. ' + blurb;
    $('num').textContent =
      String(mode + 1).padStart(2, '0') + ' / ' + String(slides.length).padStart(2, '0');
    cycle();
  }
  function move(delta: number) {
    change(delta);
    if (linkedIndex() >= 0) {
      history.replaceState(history.state, '', '#projekt-' + slides[mode].slug);
    }
  }
  $('prev').addEventListener('click', () => move(-1));
  $('next').addEventListener('click', () => move(1));
  pause.onclick = () => {
    if (finished) {
      run = true;
      cycle();
    } else {
      run = !run;
      refresh();
    }
  };
  motion.onchange = () => {
    run = true;
    cycle();
  };
  document.addEventListener('visibilitychange', refresh);
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    refresh();
  }).observe($('sculpture'));
  refresh();

  function fitCaption() {
    const box = container.querySelector<HTMLElement>('.legend')!,
      measure = box.cloneNode(true) as HTMLElement;
    measure.removeAttribute('aria-live');
    measure.setAttribute('aria-hidden', 'true');
    measure.querySelectorAll('[id]').forEach((x) => x.removeAttribute('id'));
    measure.style.cssText =
      'position:absolute;visibility:hidden;pointer-events:none;inset:auto;left:0;width:' +
      box.offsetWidth +
      'px';
    box.after(measure);
    let height = 0;
    for (const item of slides) {
      measure.querySelector('small span:last-child')!.textContent = item.status;
      measure.querySelector('h2')!.textContent = item.name;
      measure.querySelector('p')!.textContent = item.blurb;
      height = Math.max(height, measure.offsetHeight);
    }
    measure.remove();
    box.style.minHeight = height + 'px';
  }
  document.fonts.ready.then(fitCaption);
  addEventListener('resize', fitCaption);
  function linkedIndex() {
    const hash = location.hash === '#flyerengine' ? '#projekt-flyer-engine' : location.hash;
    return slides.findIndex(({ slug }) => hash === '#projekt-' + slug);
  }
  function selectLinkedProject() {
    const linked = linkedIndex();
    if (linked >= 0) change(linked - mode);
    else if (!epoch) change(0);
  }
  selectLinkedProject();
  addEventListener('hashchange', selectLinkedProject);
}
