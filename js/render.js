/* Turns the files in data/ into page content.
   data-list="..." picks the list, data-limit="3" shows only the first 3. */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const event = e => `<article class="event"><div class="date">${esc(e.date)}</div><div><h3>${esc(e.title)}</h3><p>${esc(e.text)}</p>${e.infoUrl ? `<a class="event-register" href="${esc(e.infoUrl)}">EVENT INFO ↗</a>` : ''}${e.registrationUrl ? `<a class="event-register" href="${esc(e.registrationUrl)}" target="_blank" rel="noopener noreferrer">REGISTER / REQUEST PRIOR TRAINING ↗</a>` : ''}</div><span class="badge">${e.status === 'done' ? 'Completed' : 'Upcoming'}</span></article>`;
const resource = r => `<article class="card"><h3>${esc(r.name)}</h3><p>${esc(r.text)}</p>${r.link ? `<a href="${esc(r.link)}" target="_blank" rel="noopener noreferrer">Open website ↗</a>` : ''}</article>`;
const lists = {
  upcoming: [() => EVENTS.filter(e => e.status !== 'done'), event],
  done: [() => EVENTS.filter(e => e.status === 'done'), event],
  resources: [() => RESOURCES, resource],
  gallery: [() => GALLERY, g => `<figure><img src="${esc(g.image)}" alt="${esc(g.alt || g.title)}" style="object-position:${esc(g.position || 'center')}" loading="lazy"><figcaption>${esc(g.title)}</figcaption></figure>`],
  achievements: [() => ACHIEVEMENTS, a => `<article class="win-node"><div class="win-year">${esc(a.year)}</div><div class="win-dot"></div><div class="win-content"><span class="win-label">${esc(a.label)}</span><h3>${esc(a.title)}</h3><div class="win-place ${a.place === '1st' ? 'first' : a.place === '3rd' ? 'bronze' : ''}"><strong>${esc(a.place)}</strong><span>PLACE</span></div></div></article>`]
};
document.querySelectorAll('[data-list]').forEach(box => {
  const [get, template] = lists[box.dataset.list];
  const items = get().slice(0, Number(box.dataset.limit) || undefined);
  if ('grouped' in box.dataset) {
    box.innerHTML = [...new Set(items.map(i => i.category))].map(c =>
      `<h3 class="sub-head">${esc(c)}</h3><div class="cards">${items.filter(i => i.category === c).map(template).join('')}</div>`).join('');
  } else box.innerHTML = items.map(template).join('');
});
if (window.EVENTS && EVENTS.some(e => e.status !== 'done')) document.querySelectorAll('.teaser').forEach(t => t.remove());
// Jump to #section again, because content above it has just been added
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
