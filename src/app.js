const state = { pages: [], agents: [] };

const trims = {
  '8.5x11': { width: 8.5, height: 11 },
  '8x10': { width: 8, height: 10 },
  '6x9': { width: 6, height: 9 }
};

function getConfig() {
  return {
    title: document.querySelector('#title').value.trim(),
    audience: document.querySelector('#audience').value.trim(),
    theme: document.querySelector('#theme').value.trim(),
    trim: document.querySelector('#trim').value,
    pages: Number(document.querySelector('#pages').value),
    bleed: document.querySelector('#bleed').value === 'true',
    interior: document.querySelector('#interior').value.trim(),
    notes: document.querySelector('#notes').value.trim(),
    aiInstruction: document.querySelector('#aiInstruction').value.trim()
  };
}

function conceptFor(index, config) {
  const motifs = ['fox', 'rabbit', 'owl', 'hedgehog', 'deer', 'squirrel', 'butterfly', 'frog', 'cat', 'bird'];
  const settings = ['flower arch', 'mushroom path', 'cozy cottage', 'moonlit pond', 'sunny greenhouse', 'herb garden'];
  return `${motifs[index % motifs.length]} near a ${settings[index % settings.length]}`;
}

function generatePlan(config) {
  state.pages = Array.from({ length: config.pages }, (_, index) => ({
    id: crypto.randomUUID(),
    page: index + 1,
    title: `Coloring Page ${index + 1}: ${conceptFor(index, config)}`,
    prompt: `Clean black-and-white coloring book line art of ${conceptFor(index, config)}. Theme: ${config.theme}. Audience: ${config.audience}. High contrast outlines, white background, no grayscale shading, no text, no watermark. ${config.notes}`,
    status: 'Needs human review'
  }));
  state.agents = [
    { name: 'Market Research Agent', task: 'Compare niche angle, audience promise, and KDP positioning.', status: 'Ready' },
    { name: 'Prompt Engineer Agent', task: 'Create consistent AI image prompts for every coloring page.', status: 'Ready' },
    { name: 'Originality & Safety Agent', task: 'Flag trademark, copyright, celebrity, or living-artist-style risks.', status: 'Ready' },
    { name: 'Layout Agent', task: `Prepare ${config.trim} ${config.bleed ? 'bleed' : 'no-bleed'} PDF layout with single-sided coloring pages.`, status: 'Ready' },
    { name: 'Human Review Gate', task: 'Approve, rewrite, remove, or reorder pages before export.', status: 'Manual input required' }
  ];
  render();
}

function render() {
  document.querySelector('#agents').innerHTML = state.agents.map(agent => `
    <article class="agent"><strong>${agent.name}</strong><p>${agent.task}</p><span>${agent.status}</span></article>
  `).join('');
  document.querySelector('#pagesList').innerHTML = state.pages.map(item => `
    <article class="page-card">
      <input value="${escapeHtml(item.title)}" data-id="${item.id}" data-field="title" />
      <textarea data-id="${item.id}" data-field="prompt">${escapeHtml(item.prompt)}</textarea>
      <select data-id="${item.id}" data-field="status"><option>${item.status}</option><option>Approved</option><option>Needs human review</option><option>Regenerate</option><option>Rejected</option></select>
    </article>
  `).join('');
}

function escapeHtml(value) {
  return value.replace(/[&<>"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[char]));
}

function download(name, type, content) {
  const blob = new Blob([content], { type });
  const link = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: name });
  link.click();
  URL.revokeObjectURL(link.href);
}

function exportJson() {
  download('coloring-book-production-plan.json', 'application/json', JSON.stringify({ config: getConfig(), ...state }, null, 2));
}

function exportSvg() {
  const config = getConfig();
  const size = trims[config.trim];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size.width}in" height="${size.height}in" viewBox="0 0 ${size.width * 100} ${size.height * 100}"><rect width="100%" height="100%" fill="white"/><rect x="50" y="50" width="${size.width * 100 - 100}" height="${size.height * 100 - 100}" fill="none" stroke="black" stroke-width="4"/><text x="80" y="120" font-size="28" fill="black">${escapeHtml(state.pages[0]?.title || config.title)}</text><circle cx="220" cy="330" r="90" fill="none" stroke="black" stroke-width="8"/><path d="M350 430 C430 260 560 260 650 430" fill="none" stroke="black" stroke-width="8"/></svg>`;
  download('sample-coloring-page.svg', 'image/svg+xml', svg);
}

function exportPdf() {
  const config = getConfig();
  const size = trims[config.trim];
  const pageSize = config.bleed ? { width: size.width + 0.125, height: size.height + 0.25 } : size;
  const html = `<html><head><title>${config.title}</title><style>@page{size:${pageSize.width}in ${pageSize.height}in;margin:.35in}body{font-family:Arial,sans-serif}.page{break-after:page;height:90vh;border:2px solid #111;padding:.25in}h1{font-size:18pt}.art{height:70%;border:4px solid #111;border-radius:24px;margin-top:.25in}</style></head><body>${state.pages.map(p => `<section class="page"><h1>${escapeHtml(p.title)}</h1><p>${escapeHtml(p.prompt)}</p><div class="art"></div></section>`).join('')}</body></html>`;
  const win = window.open('', '_blank');
  win.document.write(html);
  win.document.close();
  win.print();
}

document.querySelector('#bookForm').addEventListener('submit', event => { event.preventDefault(); generatePlan(getConfig()); });
document.querySelector('#runAgents').addEventListener('click', () => { generatePlan(getConfig()); state.agents = state.agents.map(a => ({ ...a, status: a.name === 'Human Review Gate' ? a.status : 'Draft complete' })); render(); });
document.querySelector('#addPage').addEventListener('click', () => { state.pages.push({ id: crypto.randomUUID(), page: state.pages.length + 1, title: 'Manual coloring page', prompt: 'Describe the page...', status: 'Needs human review' }); render(); });
document.querySelector('#exportJson').addEventListener('click', exportJson);
document.querySelector('#exportSvg').addEventListener('click', exportSvg);
document.querySelector('#exportPdf').addEventListener('click', exportPdf);
document.querySelector('#pagesList').addEventListener('input', event => {
  const item = state.pages.find(page => page.id === event.target.dataset.id);
  if (item) item[event.target.dataset.field] = event.target.value;
});

generatePlan(getConfig());
