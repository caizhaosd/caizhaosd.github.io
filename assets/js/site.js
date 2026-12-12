const sidebar = document.querySelector('#sidebar');
const toggle = document.querySelector('.toggle');
const reader = document.querySelector('.reader');
const mobile = matchMedia('(max-width: 760px)');
const search = sidebar.querySelector('input');
const tree = sidebar.querySelector('.tree');
const folders = [...tree.querySelectorAll('details')];
const files = [...tree.querySelectorAll('.file')];

function setTree(open) {
  const focusInTree = sidebar.contains(document.activeElement);
  document.body.classList.toggle('show-tree', mobile.matches && open);
  document.body.classList.toggle('hide-tree', !mobile.matches && !open);
  toggle.setAttribute('aria-expanded', String(open));
  reader.inert = mobile.matches && open;
  if (reader.inert) sidebar.querySelector('.close').focus();
  if (!open && focusInTree) toggle.focus();
}

setTree(!mobile.matches);
mobile.addEventListener('change', () => setTree(!mobile.matches));
toggle.addEventListener('click', () => setTree(toggle.getAttribute('aria-expanded') !== 'true'));
sidebar.querySelector('.close').addEventListener('click', () => setTree(false));
document.querySelector('.shade').addEventListener('click', () => setTree(false));

// Restore the previous folder state after filtering.
let savedFolders;
function filterTree() {
  const terms = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (terms.length && !savedFolders) savedFolders = folders.map(folder => folder.open);
  for (const file of files) {
    const folder = file.closest('details')?.querySelector('summary').textContent || '问题记录';
    const text = [folder, file.textContent, file.title, file.dataset.search].join(' ').toLowerCase();
    file.hidden = !terms.every(term => text.includes(term));
  }
  folders.forEach((folder, index) => {
    folder.hidden = terms.length > 0 && !folder.querySelector('.file:not([hidden])');
    if (savedFolders) folder.open = terms.length ? !folder.hidden : savedFolders[index];
  });
  if (!terms.length) savedFolders = null;
  const [notes, issues] = tree.querySelectorAll('.group');
  notes.hidden = terms.length > 0 && !tree.querySelector('details:not([hidden])');
  issues.hidden = terms.length > 0 && !tree.querySelector(':scope > .file:not([hidden])');
  tree.querySelector('[role=status]').hidden = !(notes.hidden && issues.hidden);
  tree.scrollTop = 0;
}

search.addEventListener('input', filterTree);
document.addEventListener('keydown', event => {
  if (event.isComposing || event.ctrlKey || event.altKey || event.metaKey) return;
  if (event.key === '/' && event.target !== search) {
    event.preventDefault();
    setTree(true);
    search.focus();
    search.select();
  } else if (event.key === 'Enter' && event.target === search && search.value.trim()) {
    tree.querySelector('.file:not([hidden])')?.click();
  } else if (event.key === 'Escape') {
    if (search.value) {
      event.preventDefault();
      search.value = '';
      filterTree();
    } else if (mobile.matches) setTree(false);
    else search.blur();
  }
});

for (const block of document.querySelectorAll('div.highlighter-rouge')) {
  const code = block.querySelector('pre code');
  if (!code) continue;
  const bar = document.createElement('div');
  bar.className = 'codebar';
  bar.textContent = block.className.match(/language-([\w+-]+)/)?.[1] || 'text';
  const button = document.querySelector('#copy').content.firstElementChild.cloneNode(true);
  const icon = button.firstElementChild;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(code.textContent);
      button.textContent = '已复制';
    } catch {
      window.getSelection().selectAllChildren(code);
      button.textContent = '请手动复制';
    }
    setTimeout(() => button.replaceChildren(icon), 1800);
  });
  bar.append(button);
  block.prepend(bar);
}
