const moreWorks = document.getElementById('moreWorksDropdown');
const worksButton = document.querySelector('.more-works-btn');
worksButton.setAttribute('aria-controls', moreWorks.id);
worksButton.setAttribute('aria-expanded', 'false');

function toggleMoreWorks() {
  const open = moreWorks.classList.toggle('show');
  worksButton.classList.toggle('active', open);
  worksButton.setAttribute('aria-expanded', String(open));
  moreWorks.inert = !open;
}
moreWorks.inert = true;
document.addEventListener('click', event => {
  if (!moreWorks.inert && !event.target.closest('.more-works-container')) toggleMoreWorks();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !moreWorks.inert) {
    toggleMoreWorks();
    worksButton.focus();
  }
});

function scrollToTop() {
  window.scrollTo({top: 0, behavior: 'smooth'});
}
window.addEventListener('scroll', () => {
  document.querySelector('.scroll-to-top').classList.toggle('visible', window.scrollY > 300);
}, {passive: true});

async function copyBibTeX() {
  const bib = document.getElementById('bibtex-code');
  const button = document.querySelector('.copy-bibtex-btn');
  try {
    await navigator.clipboard.writeText(bib.textContent);
    button.querySelector('.copy-text').textContent = 'Copied';
  } catch {
    window.getSelection().selectAllChildren(bib);
    button.querySelector('.copy-text').textContent = 'Selected';
  }
}

for (const gallery of document.querySelectorAll('.carousel')) {
  const [carousel] = bulmaCarousel.attach(gallery, {
    slidesToShow: 1,
    slidesToScroll: 1,
    breakpoints: [],
    loop: true,
    infinite: false,
    autoplay: false,
    navigationKeys: true,
  });
  const slides = [...gallery.querySelectorAll('.item')];
  const selectSlide = index => slides.forEach((slide, i) => { slide.inert = i !== index; });
  selectSlide(carousel.state.index);
  carousel.on('before:show', state => {
    selectSlide(state.next);
    for (const video of gallery.querySelectorAll('video')) video.pause();
  });
  for (const direction of ['previous', 'next']) {
    const control = gallery.querySelector('.slider-navigation-' + direction);
    control.setAttribute('role', 'button');
    control.setAttribute('aria-label', direction === 'next' ? 'Next example' : 'Previous example');
    control.tabIndex = 0;
    control.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        control.click();
      }
    });
  }
}
document.addEventListener('play', event => {
  if (event.target.tagName === 'VIDEO') {
    for (const player of document.querySelectorAll('video')) {
      if (player !== event.target) player.pause();
    }
  }
}, true);
