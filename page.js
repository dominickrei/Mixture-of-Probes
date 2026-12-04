const filters = document.querySelector('.filters');
const cards = [...document.querySelectorAll('.card')];
function filterGallery(domain) {
  for (const card of cards) {
    card.hidden = domain !== 'all' && card.dataset.domain !== domain;
    if (card.hidden) card.querySelector('video').pause();
  }
  for (const button of filters.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === domain));
  }
}
filters.hidden = false;
filters.addEventListener('click', event => {
  if (event.target.dataset.filter) filterGallery(event.target.dataset.filter);
});
for (const link of document.querySelectorAll('.still')) {
  link.addEventListener('click', () => filterGallery('all'));
}
document.addEventListener('play', event => {
  if (event.target.tagName === 'VIDEO') {
    for (const player of document.querySelectorAll('video')) {
      if (player !== event.target) player.pause();
    }
  }
}, true);
const copy = document.querySelector('.copy');
if (navigator.clipboard) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(document.querySelector('#bib').textContent);
      copy.textContent = 'Copied';
      document.querySelector('#copied').textContent = 'Citation copied to clipboard.';
    } catch {
      const selection = getSelection();
      selection.selectAllChildren(document.querySelector('#bib'));
      document.querySelector('#copied').textContent = 'Citation selected for manual copying.';
    }
  });
}
