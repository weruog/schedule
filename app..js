// ===== SVG иконки для предметов (вдохновлены референсами) =====
const ICONS = {
  'математика': `<svg viewBox="0 0 100 100" fill="none" stroke="#000" stroke-width="1.5">
    <circle cx="50" cy="50" r="35"/>
    <path d="M35 65 L50 35 L65 65"/>
    <path d="M42 55 L58 55"/>
    <path d="M30 30 L20 20 M70 30 L80 20"/>
  </svg>`,
  
  'алгебра': `<svg viewBox="0 0 100 100" fill="none" stroke="#000" stroke-width="1.5">
    <path d="M20 80 Q50 20 80 80"/>
    <path d="M30 60 L70 60"/>
    <circle cx="50" cy="35" r="8"/>
  </svg>`,
  
  'геометрия': `<svg viewBox="0 0 100 100" fill="none" stroke="#000" stroke-width="1.5">
    <circle cx="50" cy="50" r="30"/>
    <path d="M50 20 L50 80 M20 50 L80 50"/>
    <path d="M30 30 L70 70 M70 30 L30 70"/>
  </svg>`,
  
  'русский': `<svg viewBox="0 0 100 100" fill="none" stroke="#000" stroke-width="1.5">
    <rect x="25" y="20" width="50" height="60"/>
    <path d="M35 35 L65 35 M35 45 L60 45 M35 55 L65 55 M35 65 L55 65"/>
    <path d="M70 70 L80 80 M75 75 L80 70"/>
  </svg>`,
  
  'литература': `<svg viewBox="0 0 100 100" fill="none" stroke="#000" stroke-width="1.5">
    <path d="M20 80 L20 30 Q50 20 80 30 L80 80 Q50 70 20 80"/>
    <path d="M50 30 L50 75"/>
    <path d="M30 40 L70 40 M30 50 L70 50 M30 60 L70 60"/>
  </svg>`,
  
  'английский': `<svg viewBox="0 0 100 100" fill="none" stroke="#000" stroke-width="1.5">
    <circle cx="35" cy="40" r="18"/>
    <circle cx="65" cy="60" r="18"/>
    <text x="30" y="45" font-size="18" fill="#000" stroke="none" font-weight="300">A</text>
    <text x="60" y="65" font-size="18" fill="#000" stroke="none" font-weight="300">B</text>
  </svg>`,
  
  'история': `<svg viewBox="0 0 100 100" fill="none" stroke="#000" stroke-width="1.5">
    <rect x="30" y="20" width="40" height="60"/>
    <path d="M30 30 L70 30 M30 40 L70 40 M30 50 L70 50 M30 60 L70 60"/>
    <path d="M40 70 L60 70"/>
  </svg>`,
  
  'обществознание': `<svg viewBox="0 0 100 100" fill="none" stroke="#000" stroke-width="1.5">
    <circle cx="50" cy="30" r="12"/>
    <path d="M25 75 Q50 55 75 75"/>
    <path d="M35 45 L35 65 M65 45 L65 65"/>
  </svg>`,
  
  'география': `<svg viewBox="0 0 100 100" fill="none" stroke="#000" stroke-width="1.5">
    <circle cx="50" cy="50" r="35"/>
    <ellipse cx="50" cy="50" rx="15" ry="35"/>
    <path d="M15 50 L85 50 M20 30 L80 30 M20 70 L80 70"/>
  </svg>`,
  
  'биология': `<svg viewBox="0 0 100 100" fill="none" stroke="#000" stroke-width="1.5">
    <path d="M30 20 Q50 40 30 60 Q50 80 30 100"/>
    <path d="M70 20 Q50 40 70 60 Q50 80 70 100"/>
    <path d="M40 30 L60 30 M40 50 L60 50 M40 70 L60 70 M40 90 L60 90"/>
  </svg>`,
  
  'физика': `<svg viewBox="0 0 100 100" fill="none" stroke="#000" stroke-width="1.5">
    <circle cx="50" cy="50" r="8" fill="#000"/>
    <ellipse cx="50" cy="50" rx="35" ry="12"/>
    <ellipse cx="50" cy="50" rx="35" ry="12" transform="rotate(60 50 50)"/>
    <ellipse cx="50" cy="50" rx="35" ry="12" transform="rotate(120 50 50)"/>
  </svg>`,
  
  'химия': `<svg viewBox="0 0 100 100" fill="none" stroke="#000" stroke-width="1.5">
    <path d="M40 20 L40 50 L25 80 L75 80 L60 50 L60 20"/>
    <path d="M40 20 L60 20"/>
    <circle cx="45" cy="65" r="2" fill="#000"/>
    <circle cx="55" cy="70" r="2" fill="#000"/>
    <circle cx="50" cy="60" r="2" fill="#000"/>
  </svg>`,
  
  'информатика': `<svg viewBox="0 0 100 100" fill="none" stroke="#000" stroke-width="1.5">
    <rect x="20" y="25" width="60" height="40"/>
    <path d="M35 80 L65 80 M50 65 L50 80"/>
    <text x="30" y="50" font-size="14" fill="#000" stroke="none" font-family="monospace">01</text>
  </svg>`,
  
  'физкультура': `<svg viewBox="0 0 100 100" fill="none" stroke="#000" stroke-width="1.5">
    <circle cx="50" cy="25" r="8"/>
    <path d="M50 33 L50 55 M35 45 L65 45 M50 55 L35 75 M50 55 L65 75"/>
  </svg>`,
  
  'музыка': `<svg viewBox="0 0 100 100" fill="none" stroke="#000" stroke-width="1.5">
    <circle cx="30" cy="70" r="10"/>
    <circle cx="70" cy="60" r="10"/>
    <path d="M40 70 L40 30 L80 20 L80 60"/>
    <path d="M40 40 L80 30"/>
  </svg>`,
  
  'изо': `<svg viewBox="0 0 100 100" fill="none" stroke="#000" stroke-width="1.5">
    <path d="M25 60 Q25 35 50 35 Q75 35 75 60 Q75 75 60 75 Q40 75 25 60"/>
    <circle cx="40" cy="50" r="4" fill="#000"/>
    <circle cx="55" cy="45" r="4" fill="#000"/>
    <circle cx="65" cy="55" r="4" fill="#000"/>
    <path d="M70 70 L85 85"/>
  </svg>`,
  
  'технология': `<svg viewBox="0 0 100 100" fill="none" stroke="#000" stroke-width="1.5">
    <circle cx="50" cy="50" r="30"/>
    <path d="M50 20 L50 30 M50 70 L50 80 M20 50 L30 50 M70 50 L80 50"/>
    <path d="M30 30 L37 37 M63 63 L70 70 M30 70 L37 63 M63 37 L70 30"/>
  </svg>`,
  
  'обж': `<svg viewBox="0 0 100 100" fill="none" stroke="#000" stroke-width="1.5">
    <path d="M50 20 L75 35 L75 65 L50 80 L25 65 L25 35 Z"/>
    <path d="M50 40 L50 60 M50 65 L50 67"/>
  </svg>`,
  
  'default': `<svg viewBox="0 0 100 100" fill="none" stroke="#000" stroke-width="1.5">
    <rect x="25" y="20" width="50" height="60"/>
    <path d="M35 35 L65 35 M35 50 L65 50 M35 65 L55 65"/>
  </svg>`
};

function getIcon(subject) {
  const lower = (subject || '').toLowerCase();
  for (const key in ICONS) {
    if (lower.includes(key)) return ICONS[key];
  }
  return ICONS['default'];
}

// ===== Хранилище =====
const DB_KEY = 'schedule_lessons_v1';
const load = () => JSON.parse(localStorage.getItem(DB_KEY) || '[]');
const save = (list) => localStorage.setItem(DB_KEY, JSON.stringify(list));

// ===== Утилиты =====
const DAYS = ['','Понедельник','Вторник','Среда','Четверг','Пятница','Суббота','Воскресенье'];

function todayIso() {
  const d = new Date().getDay();
  return d === 0 ? 7 : d;
}

function nowMinutes() {
  const d = new Date();
  return d.getHours() * 60 + d.getMinutes();
}

function parseTime(t) {
  if (!t) return -1;
  const [h, m] = t.split(':').map(Number);
  return (h >= 0 && m >= 0) ? h * 60 + m : -1;
}

function isWeekend(day) { return day === 6 || day === 7; }

// ===== Рендер =====
const content = document.getElementById('content');
const title = document.getElementById('title');
const subtitle = document.getElementById('subtitle');
let currentTab = 'today';
let editingId = null;

function render() {
  const today = todayIso();
  const now = nowMinutes();

  if (currentTab === 'today') {
    title.textContent = DAYS[today].toUpperCase();
    subtitle.textContent = new Date().toLocaleDateString('ru-RU', {
      day: 'numeric', month: 'long'
    });

    if (isWeekend(today)) {
      content.innerHTML = `
        <div class="weekend">
          <div class="big">—</div>
          <div class="text">Выходной</div>
        </div>`;
      return;
    }

    const lessons = load()
      .filter(l => l.dayOfWeek === today)
      .sort((a, b) => a.lessonNumber - b.lessonNumber);

    if (!lessons.length) {
      content.innerHTML = `<div class="empty">На сегодня уроков нет</div>`;
      return;
    }

    let curIdx = -1, nextIdx = -1;
    for (let i = 0; i < lessons.length; i++) {
      const s = parseTime(lessons[i].startTime);
      const e = parseTime(lessons[i].endTime);
      if (s >= 0 && e >= 0 && now >= s && now < e) { curIdx = i; break; }
    }
    if (curIdx < 0) {
      for (let i = 0; i < lessons.length; i++) {
        if (parseTime(lessons[i].startTime) > now) { nextIdx = i; break; }
      }
    } else if (curIdx + 1 < lessons.length) {
      nextIdx = curIdx + 1;
    }

    content.innerHTML = lessons.map((l, i) => {
      let cls = '';
      if (i === curIdx) cls = 'current';
      else if (i === nextIdx) cls = 'next';
      return `
        <div class="lesson ${cls}" data-id="${l.id}">
          <div class="num">${l.lessonNumber}</div>
          <div class="icon">${getIcon(l.subject)}</div>
          <div class="body">
            <div class="subj">${escapeHtml(l.subject)}</div>
            <div class="meta">
              ${escapeHtml(l.startTime || '')}–${escapeHtml(l.endTime || '')}
              · ${escapeHtml(l.className || '')}
              ${l.teacher ? ' · ' + escapeHtml(l.teacher) : ''}
            </div>
          </div>
          <div class="lesson-actions">
            <button class="icon-btn" data-edit="${l.id}">✎</button>
          </div>
        </div>`;
    }).join('');

  } else if (currentTab === 'all') {
    title.textContent = 'ВСЕ УРОКИ';
    subtitle.textContent = '';
    const all = load().sort((a, b) =>
      a.dayOfWeek - b.dayOfWeek || a.lessonNumber - b.lessonNumber);
    if (!all.length) {
      content.innerHTML = `<div class="empty">Уроков пока нет.<br>Нажмите «+», чтобы добавить.</div>`;
      return;
    }
    let html = '';
    let lastDay = -1;
    for (const l of all) {
      if (l.dayOfWeek !== lastDay) {
        html += `<div class="day-header">${DAYS[l.dayOfWeek]}</div>`;
        lastDay = l.dayOfWeek;
      }
      html += `
        <div class="lesson" data-id="${l.id}">
          <div class="num">${l.lessonNumber}</div>
          <div class="icon">${getIcon(l.subject)}</div>
          <div class="body">
            <div class="subj">${escapeHtml(l.subject)}</div>
            <div class="meta">
              ${escapeHtml(l.startTime || '')}–${escapeHtml(l.endTime || '')}
              · ${escapeHtml(l.className || '')}
            </div>
          </div>
          <div class="lesson-actions">
            <button class="icon-btn" data-edit="${l.id}">✎</button>
          </div>
        </div>`;
    }
    content.innerHTML = html;

  } else if (currentTab === 'settings') {
    title.textContent = 'НАСТРОЙКИ';
    subtitle.textContent = '';
    const count = load().length;
    content.innerHTML = `
      <div class="settings-block">
        <h3>Данные</h3>
        <p>Уроков в базе: <strong>${count}</strong></p>
      </div>
      <div class="settings-block">
        <h3>Экспорт / Импорт</h3>
        <button class="btn btn-primary" id="btnExport">Экспорт</button>
        <button class="btn btn-ghost" id="btnImport">Импорт</button>
        <input type="file" id="fileImport" accept=".json">
      </div>
      <div class="settings-block">
        <h3>Очистить</h3>
        <button class="btn btn-danger" id="btnClear">Удалить все</button>
      </div>
      <div class="settings-block">
        <h3>Установка</h3>
        <p>В меню браузера (⋮) выберите «Добавить на главный экран».</p>
      </div>`;
    bindSettings();
  }

  content.querySelectorAll('[data-edit]').forEach(b => {
    b.onclick = (e) => {
      e.stopPropagation();
      openModal(parseInt(b.dataset.edit));
    };
  });
}

function escapeHtml(s) {
  return (s || '').replace(/[&<>"']/g, c => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  }[c]));
}

// ===== Модалка =====
const modal = document.getElementById('modal');
function openModal(id = null) {
  editingId = id;
  document.getElementById('modalTitle').textContent = id ? 'РЕДАКТИРОВАТЬ' : 'НОВЫЙ УРОК';
  document.getElementById('btnDelete').style.display = id ? 'inline-block' : 'none';

  if (id) {
    const l = load().find(x => x.id === id);
    if (!l) return;
    document.getElementById('fDay').value = l.dayOfWeek;
    document.getElementById('fNum').value = l.lessonNumber;
    document.getElementById('fClass').value = l.className || '';
    document.getElementById('fStart').value = l.startTime || '';
    document.getElementById('fEnd').value = l.endTime || '';
    document.getElementById('fSubject').value = l.subject || '';
    document.getElementById('fTeacher').value = l.teacher || '';
    document.getElementById('fRoom').value = l.room || '';
  } else {
    document.getElementById('fDay').value = todayIso();
    document.getElementById('fNum').value = 1;
    ['fClass','fSubject','fTeacher','fRoom'].forEach(id => document.getElementById(id).value = '');
    document.getElementById('fStart').value = '08:30';
    document.getElementById('fEnd').value = '09:15';
  }
  modal.classList.add('show');
}

function closeModal() { modal.classList.remove('show'); editingId = null; }

document.getElementById('fabAdd').onclick = () => openModal();
document.getElementById('btnCancel').onclick = closeModal;

document.getElementById('btnSave').onclick = () => {
  const data = {
    dayOfWeek: parseInt(document.getElementById('fDay').value),
    lessonNumber: parseInt(document.getElementById('fNum').value),
    className: document.getElementById('fClass').value.trim(),
    startTime: document.getElementById('fStart').value,
    endTime: document.getElementById('fEnd').value,
    subject: document.getElementById('fSubject').value.trim(),
    teacher: document.getElementById('fTeacher').value.trim(),
    room: document.getElementById('fRoom').value.trim(),
  };
  if (!data.subject || !data.className) {
    alert('Заполните предмет и класс');
    return;
  }
  if (parseTime(data.startTime) >= parseTime(data.endTime)) {
    alert('Время начала должно быть раньше конца');
    return;
  }

  const all = load();
  const conflict = all.find(x =>
    x.id !== editingId &&
    x.dayOfWeek === data.dayOfWeek &&
    x.lessonNumber === data.lessonNumber &&
    ((data.teacher && data.teacher === x.teacher) ||
     (data.room && data.room === x.room))
  );
  if (conflict && !confirm(
    `Конфликт: ${data.teacher === conflict.teacher ? 'Учитель' : 'Кабинет'} ` +
    `«${data.teacher === conflict.teacher ? conflict.teacher : conflict.room}» ` +
    `уже занят на ${conflict.lessonNumber}-м уроке (${conflict.subject}).\n\nСохранить?`
  )) return;

  if (editingId) {
    const idx = all.findIndex(x => x.id === editingId);
    all[idx] = { ...all[idx], ...data };
  } else {
    data.id = Date.now();
    all.push(data);
  }
  save(all);
  closeModal();
  render();
};

document.getElementById('btnDelete').onclick = () => {
  if (!confirm('Удалить урок?')) return;
  save(load().filter(x => x.id !== editingId));
  closeModal();
  render();
};

// ===== Вкладки =====
document.querySelectorAll('.tab').forEach(t => {
  t.onclick = () => {
    document.querySelectorAll('.tab').forEach(x => x.classList.remove('active'));
    t.classList.add('active');
    currentTab = t.dataset.day;
    document.getElementById('fabAdd').style.display = currentTab === 'settings' ? 'none' : 'block';
    render();
  };
});

// ===== Настройки =====
function bindSettings() {
  document.getElementById('btnExport').onclick = () => {
    const blob = new Blob([JSON.stringify(load(), null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'schedule.json';
    a.click();
  };
  document.getElementById('btnImport').onclick = () => {
    document.getElementById('fileImport').click();
  };
  document.getElementById('fileImport').onchange = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const data = JSON.parse(r.result);
        if (!Array.isArray(data)) throw new Error();
        save(data);
        alert('Импортировано: ' + data.length + ' уроков');
        render();
      } catch { alert('Ошибка чтения файла'); }
    };
    r.readAsText(f);
  };
  document.getElementById('btnClear').onclick = () => {
    if (confirm('Удалить ВСЕ уроки?')) {
      save([]);
      render();
    }
  };
}

// ===== Автообновление =====
setInterval(render, 60 * 1000);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) render();
});

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}

render();
