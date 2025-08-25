(() => {
  const STORAGE_KEY = 'todolist.items.v1';

  /** @typedef {{ id: string, title: string, completed: boolean, createdAt: number }} Todo */

  /** @type {Todo[]} */
  let items = load();
  let filter = 'all'; // 'all' | 'active' | 'completed'

  const els = {
    input: document.getElementById('new-todo'),
    addBtn: document.getElementById('add-btn'),
    list: document.getElementById('todo-list'),
    counter: document.getElementById('counter'),
    clearCompleted: document.getElementById('clear-completed'),
    filters: Array.from(document.querySelectorAll('.filter')),
  };

  function persist() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function generateId() {
    return Math.random().toString(36).slice(2) + Date.now().toString(36);
  }

  function addItem(title) {
    const next = { id: generateId(), title: title.trim(), completed: false, createdAt: Date.now() };
    items = [next, ...items];
    persist();
    render();
  }

  function toggleItem(id) {
    items = items.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
    persist();
    render();
  }

  function updateTitle(id, title) {
    const trimmed = title.trim();
    if (trimmed.length === 0) {
      deleteItem(id);
      return;
    }
    items = items.map(t => t.id === id ? { ...t, title: trimmed } : t);
    persist();
    render();
  }

  function deleteItem(id) {
    items = items.filter(t => t.id !== id);
    persist();
    render();
  }

  function clearCompleted() {
    const before = items.length;
    items = items.filter(t => !t.completed);
    if (items.length !== before) {
      persist();
      render();
    }
  }

  function setFilter(next) {
    filter = next;
    render();
  }

  function getVisibleItems() {
    if (filter === 'active') return items.filter(t => !t.completed);
    if (filter === 'completed') return items.filter(t => t.completed);
    return items;
  }

  function pluralize(n) {
    // Russian pluralization for "задача"
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return `${n} задача`;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return `${n} задачи`;
    return `${n} задач`;
  }

  function render() {
    const visible = getVisibleItems();
    els.list.innerHTML = '';

    for (const t of visible) {
      const li = document.createElement('li');
      li.className = 'item' + (t.completed ? ' completed' : '');
      li.dataset.id = t.id;

      const check = document.createElement('label');
      check.className = 'check';
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.checked = t.completed;
      const dot = document.createElement('span');
      dot.className = 'dot';
      check.appendChild(input);
      check.appendChild(dot);

      const title = document.createElement('div');
      title.className = 'title';
      title.textContent = t.title;
      title.setAttribute('role', 'textbox');
      title.setAttribute('aria-label', 'Название задачи');
      title.contentEditable = 'true';

      const actions = document.createElement('div');
      actions.className = 'actions';
      const del = document.createElement('button');
      del.className = 'icon-btn';
      del.textContent = 'Удалить';
      actions.appendChild(del);

      li.appendChild(check);
      li.appendChild(title);
      li.appendChild(actions);
      els.list.appendChild(li);

      input.addEventListener('change', () => toggleItem(t.id));
      del.addEventListener('click', () => deleteItem(t.id));

      title.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          title.blur();
        }
      });
      title.addEventListener('blur', () => updateTitle(t.id, title.textContent || ''));
    }

    const remaining = items.filter(t => !t.completed).length;
    els.counter.textContent = pluralize(remaining);

    els.filters.forEach(btn => {
      const isActive = btn.dataset.filter === filter;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });
  }

  // Input handlers
  els.addBtn.addEventListener('click', () => {
    const value = els.input.value.trim();
    if (value.length === 0) return;
    addItem(value);
    els.input.value = '';
    els.input.focus();
  });

  els.input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const value = els.input.value.trim();
      if (value.length === 0) return;
      addItem(value);
      els.input.value = '';
    }
  });

  // Filters
  els.filters.forEach(btn => btn.addEventListener('click', () => setFilter(btn.dataset.filter)));

  // Clear completed
  els.clearCompleted.addEventListener('click', clearCompleted);

  // Initial render
  render();
})();


