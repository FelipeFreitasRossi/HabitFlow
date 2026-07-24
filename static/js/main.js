// ============================================================
// MAIN.JS - HabitFlow com tradução em tempo real e sem reload
// ============================================================

let chartInstance = null;
let currentWeekOffset = 0;
let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();
let allHabits = [];
let selectedCategory = 'Geral';
let selectedFilter = 'all';
let currentUser = null;
let locale = {};
let currentLanguage = 'pt-br';

// ===== ELEMENTOS =====
const loaderWrapper = document.getElementById('loaderWrapper');
const mainContent = document.getElementById('mainContent');
const loginScreen = document.getElementById('loginScreen');
const pinInput = document.getElementById('pinInput');
const loginBtn = document.getElementById('loginBtn');
const registerName = document.getElementById('registerName');
const registerPin = document.getElementById('registerPin');
const registerBtn = document.getElementById('registerBtn');
const toggleAuthBtn = document.getElementById('toggleAuthBtn');
const loginError = document.getElementById('loginError');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const logoutBtn = document.getElementById('logoutBtn');
const userDisplay = document.getElementById('userDisplay');

const habitInput = document.getElementById('habitInput');
const habitList = document.getElementById('habitList');
const snackbar = document.getElementById('snackbar');
const checkAllBtn = document.getElementById('checkAllBtn');
const weekPrevBtn = document.getElementById('weekPrevBtn');
const weekNextBtn = document.getElementById('weekNextBtn');
const weekLabel = document.getElementById('weekLabel');
const monthPrevBtn = document.getElementById('monthPrevBtn');
const monthNextBtn = document.getElementById('monthNextBtn');
const monthLabel = document.getElementById('monthLabel');
const calendarGrid = document.getElementById('calendarGrid');
const addBtn = document.getElementById('addBtn');
const confirmModal = document.getElementById('confirmModal');
const modalConfirmBtn = document.getElementById('modalConfirmBtn');
const modalCancelBtn = document.getElementById('modalCancelBtn');

const categoryPickerBtn = document.getElementById('categoryPickerBtn');
const selectedCategoryDisplay = document.getElementById('selectedCategoryDisplay');
const categoryModal = document.getElementById('categoryModal');
const categoryGrid = document.getElementById('categoryGrid');
const categoryModalCancel = document.getElementById('categoryModalCancel');

const filterPickerBtn = document.getElementById('filterPickerBtn');
const selectedFilterDisplay = document.getElementById('selectedFilterDisplay');
const filterModal = document.getElementById('filterModal');
const filterGrid = document.getElementById('filterGrid');
const filterModalCancel = document.getElementById('filterModalCancel');

const exportCsvBtn = document.getElementById('exportCsvBtn');
const exportXlsxBtn = document.getElementById('exportXlsxBtn');
const shareBtn = document.getElementById('shareBtn');

const languagePickerBtn = document.getElementById('languagePickerBtn');
const selectedLanguageDisplay = document.getElementById('selectedLanguageDisplay');
const languageModal = document.getElementById('languageModal');
const languageGrid = document.getElementById('languageGrid');
const languageModalCancel = document.getElementById('languageModalCancel');

// ===== SNACKBAR =====
function showSnackbar(message, type = 'info', duration = 3000) {
    snackbar.innerHTML = `<i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i> ${message}`;
    snackbar.className = `snackbar ${type}`;
    void snackbar.offsetWidth;
    snackbar.classList.add('show');
    clearTimeout(snackbar._timer);
    snackbar._timer = setTimeout(() => snackbar.classList.remove('show'), duration);
}

// ===== CONFIGURAÇÕES =====
const LANGUAGES = [
    { id: 'pt-br', label: 'Português', icon: 'fa-language' },
    { id: 'en', label: 'English', icon: 'fa-globe' }
];

// ===== CATEGORIAS E FILTROS (com tradução) =====
function getCategories() {
    return [
        { id: 'Geral', label: t('category_geral'), icon: 'fa-tag' },
        { id: 'Saúde', label: t('category_saude'), icon: 'fa-heart' },
        { id: 'Estudo', label: t('category_estudo'), icon: 'fa-book' },
        { id: 'Lazer', label: t('category_lazer'), icon: 'fa-gamepad' },
        { id: 'Trabalho', label: t('category_trabalho'), icon: 'fa-briefcase' }
    ];
}

function getFilterOptions() {
    return [
        { id: 'all', label: t('filter_all'), icon: 'fa-list' },
        ...getCategories()
    ];
}

// ===== I18N =====
async function loadLocale(lang) {
    const res = await fetch(`/api/locale?lang=${lang}`);
    if (!res.ok) throw new Error('Erro ao carregar traduções');
    return await res.json();
}

function t(key) {
    return locale[key] || key;
}

function applyTranslations() {
    // 1. Texto de elementos com data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        el.textContent = t(key);
    });

    // 2. Placeholders com data-i18n-placeholder
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        el.placeholder = t(key);
    });

    // 3. Titles com data-i18n-title
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
        const key = el.getAttribute('data-i18n-title');
        el.title = t(key);
    });

    // 4. Elementos específicos que não têm atributo data-i18n (por ID)
    // (já estão cobertos pelos atributos, mas mantemos para segurança)
    const specific = {
        'appName': 'app_name',
        'appSubtitle': 'subtitle',
        'totalLabel': 'total',
        'doneLabel': 'done_today',
        'streakLabel': 'best_streak',
        'addBtnText': 'add_habit',
        'categoryLabel': 'category',
        'filterLabel': 'filter',
        'checkinText': 'checkin',
        'chartTitle': 'progress_weekly',
        'calendarTitle': 'history_monthly',
        'shareText': 'share',
        'navDashboard': 'dashboard',
        'navProfile': 'profile',
        'navSettings': 'settings',
        'profileTitle': 'profile',
        'profileNameLabel': 'name',
        'profileEmailLabel': 'email',
        'profilePinLabel': 'pin',
        'saveProfileText': 'save',
        'settingsTitle': 'settings',
        'languageLabel': 'language',
        'langHint': 'lang_hint',
        'themeText': 'theme',
        'catModalTitle': 'category',
        'catModalMsg': 'category_msg',
        'filterModalTitle': 'filter',
        'filterModalMsg': 'filter_msg',
        'confirmTitle': 'confirm_delete',
        'confirmMsg': 'confirm_delete_msg',
        'cancelBtnText': 'cancel',
        'cancelBtnText2': 'cancel',
        'cancelBtnText3': 'cancel',
        'deleteBtnText': 'delete',
        'cancelLangText': 'cancel',
        'langModalTitle': 'language',
        'langModalMsg': 'language_msg',
        'loginTitle': 'app_name',
        'loginSubtitle': 'login_msg',
        'pinInput': 'pin',
        'registerName': 'name',
        'registerPin': 'register_pin_placeholder',
        'loginBtn': 'login',
        'registerBtn': 'register',
        'toggleAuthBtn': 'toggle_auth',
        'loadingText': 'loading'
    };
    for (const [id, key] of Object.entries(specific)) {
        const el = document.getElementById(id);
        if (el) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                if (el.placeholder !== undefined) el.placeholder = t(key);
            } else {
                el.textContent = t(key);
            }
        }
    }

    // 5. Atualiza o label da categoria selecionada
    const cat = getCategories().find(c => c.id === selectedCategory);
    if (cat) selectedCategoryDisplay.textContent = cat.label;

    // 6. Atualiza o label do filtro selecionado
    const filter = getFilterOptions().find(f => f.id === selectedFilter);
    if (filter) selectedFilterDisplay.textContent = filter.label;

    // 7. Atualiza o idioma selecionado no botão
    const langObj = LANGUAGES.find(l => l.id === currentLanguage);
    if (langObj) selectedLanguageDisplay.textContent = langObj.label;
}

// ===== MODAIS =====
function renderLanguageModal() {
    languageGrid.innerHTML = '';
    LANGUAGES.forEach(lang => {
        const div = document.createElement('div');
        div.className = 'category-option';
        if (lang.id === currentLanguage) div.classList.add('selected');
        div.dataset.category = lang.id;
        div.innerHTML = `<i class="fas ${lang.icon}"></i> ${lang.label}`;
        div.addEventListener('click', () => {
            currentLanguage = lang.id;
            localStorage.setItem('habitflow_lang', lang.id);
            // Recarregar traduções e atualizar a página sem reload
            loadLocale(lang.id).then(newLocale => {
                locale = newLocale;
                applyTranslations();
                // Atualiza gráfico e calendário
                renderAll();
                showSnackbar(`Idioma alterado para ${lang.label}`, 'success');
            }).catch(err => {
                console.error(err);
                showSnackbar('Erro ao carregar idioma', 'error');
            });
            closeLanguageModal();
        });
        languageGrid.appendChild(div);
    });
}
function openLanguageModal() {
    renderLanguageModal();
    languageModal.style.display = 'flex';
    gsap.from('.modal-container', { scale: 0.8, opacity: 0, duration: 0.3, ease: "back.out(1.4)" });
}
function closeLanguageModal() { languageModal.style.display = 'none'; }

// ===== MODAIS (categoria e filtro) =====
function renderCategoryModal() {
    categoryGrid.innerHTML = '';
    const categories = getCategories();
    categories.forEach(cat => {
        const div = document.createElement('div');
        div.className = 'category-option';
        if (cat.id === selectedCategory) div.classList.add('selected');
        div.dataset.category = cat.id;
        div.innerHTML = `<i class="fas ${cat.icon}"></i> ${cat.label}`;
        div.addEventListener('click', () => {
            selectedCategory = cat.id;
            const catObj = categories.find(c => c.id === cat.id);
            selectedCategoryDisplay.textContent = catObj ? catObj.label : cat.id;
            closeCategoryModal();
            showSnackbar(`Categoria: ${catObj ? catObj.label : cat.id} selecionada`, 'info');
        });
        categoryGrid.appendChild(div);
    });
}
function openCategoryModal() {
    renderCategoryModal();
    categoryModal.style.display = 'flex';
    gsap.from('.modal-container', { scale: 0.8, opacity: 0, duration: 0.3, ease: "back.out(1.4)" });
}
function closeCategoryModal() { categoryModal.style.display = 'none'; }

function renderFilterModal() {
    filterGrid.innerHTML = '';
    const filterOptions = getFilterOptions();
    filterOptions.forEach(opt => {
        const div = document.createElement('div');
        div.className = 'category-option';
        if (opt.id === selectedFilter) div.classList.add('selected');
        div.dataset.category = opt.id;
        div.innerHTML = `<i class="fas ${opt.icon}"></i> ${opt.label}`;
        div.addEventListener('click', () => {
            selectedFilter = opt.id;
            const optObj = filterOptions.find(o => o.id === opt.id);
            selectedFilterDisplay.textContent = optObj ? optObj.label : opt.id;
            closeFilterModal();
            renderAll();
            showSnackbar(`Filtrando: ${optObj ? optObj.label : opt.id}`, 'info');
        });
        filterGrid.appendChild(div);
    });
}
function openFilterModal() {
    renderFilterModal();
    filterModal.style.display = 'flex';
    gsap.from('.modal-container', { scale: 0.8, opacity: 0, duration: 0.3, ease: "back.out(1.4)" });
}
function closeFilterModal() { filterModal.style.display = 'none'; }

// ===== API =====
function getHeaders() {
    const pin = localStorage.getItem('habitflow_pin');
    return { 'Content-Type': 'application/json', 'X-User-PIN': pin || '' };
}
async function apiFetch(url, options = {}) {
    const res = await fetch(url, { ...options, headers: { ...getHeaders(), ...options.headers } });
    if (res.status === 401) {
        localStorage.removeItem('habitflow_pin');
        currentUser = null;
        loginScreen.style.display = 'flex';
        mainContent.style.display = 'none';
        showSnackbar('Sessão expirada. Faça login novamente.', 'error');
        throw new Error('Não autenticado');
    }
    return res;
}

async function fetchHabits() {
    const res = await apiFetch('/api/habits');
    if (!res.ok) throw new Error('Erro ao buscar hábitos');
    return await res.json();
}
async function fetchStats(weekOffset = 0) {
    const res = await apiFetch(`/api/stats?week_offset=${weekOffset}`);
    if (!res.ok) throw new Error('Erro ao buscar estatísticas');
    return await res.json();
}
async function fetchCalendar(month, year) {
    const res = await apiFetch(`/api/calendar?month=${month+1}&year=${year}`);
    if (!res.ok) throw new Error('Erro ao buscar calendário');
    return await res.json();
}
async function fetchUser() {
    const res = await apiFetch('/api/user');
    if (!res.ok) throw new Error('Erro ao buscar usuário');
    return await res.json();
}
async function updateUser(data) {
    const res = await apiFetch('/api/user', { method: 'POST', body: JSON.stringify(data) });
    if (!res.ok) throw new Error('Erro ao atualizar usuário');
    return await res.json();
}
async function updateHabit(id, data) {
    const res = await apiFetch(`/api/habits/${id}`, { method: 'PUT', body: JSON.stringify(data) });
    if (!res.ok) throw new Error('Erro ao atualizar hábito');
    return await res.json();
}
async function deleteHabit(id) {
    const res = await apiFetch(`/api/habits/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Erro ao deletar');
    return await res.json();
}
async function toggleHabit(id) {
    const res = await apiFetch(`/api/habits/${id}/toggle`, { method: 'POST' });
    if (!res.ok) throw new Error('Erro ao alternar');
    return await res.json();
}
async function checkAllHabits() {
    const res = await apiFetch('/api/habits/check-all', { method: 'POST' });
    if (!res.ok) throw new Error('Erro ao marcar todos');
    return await res.json();
}
async function reorderHabits(order) {
    const res = await apiFetch('/api/habits/reorder', { method: 'PUT', body: JSON.stringify({ order }) });
    if (!res.ok) throw new Error('Erro ao reordenar');
    return await res.json();
}
async function addHabitAPI(name, category) {
    const res = await apiFetch('/api/habits', { method: 'POST', body: JSON.stringify({ name, category }) });
    if (!res.ok) throw new Error('Erro ao adicionar');
    return await res.json();
}
async function exportData(format) {
    const res = await apiFetch(`/api/export?format=${format}`);
    if (!res.ok) throw new Error('Erro ao exportar');
    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = res.headers.get('Content-Disposition').split('filename=')[1];
    a.click();
    window.URL.revokeObjectURL(url);
}

// ===== CONFETTI =====
function fireConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#a855f7', '#06b6d4', '#34d399', '#f472b6', '#fbbf24'];
    const particles = [];
    for (let i = 0; i < 80; i++) {
        particles.push({
            x: canvas.width / 2 + (Math.random() - 0.5) * 120,
            y: canvas.height / 2,
            size: Math.random() * 8 + 4,
            color: colors[Math.floor(Math.random() * colors.length)],
            vx: (Math.random() - 0.5) * 14,
            vy: (Math.random() - 0.9) * 16 - 4,
            gravity: 0.2 + Math.random() * 0.2,
            life: 1
        });
    }
    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        let alive = false;
        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += p.gravity;
            p.life -= 0.02;
            if (p.life <= 0) return;
            alive = true;
            ctx.globalAlpha = p.life;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
            ctx.fill();
        });
        if (alive) requestAnimationFrame(animateParticles);
        else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    animateParticles();
}

// ===== TOGGLE =====
async function handleToggle(id, btnElement) {
    try {
        const data = await toggleHabit(id);
        if (data.action === 'checked') {
            btnElement.classList.add('done');
            btnElement.innerHTML = '<i class="fas fa-check-circle"></i>';
            fireConfetti();
            gsap.fromTo(btnElement, { scale: 0.4, rotation: -15 }, { scale: 1.2, rotation: 0, duration: 0.5, ease: "back.out(2)" });
            showSnackbar('Hábito concluído! 🎉', 'success');
        } else {
            btnElement.classList.remove('done');
            btnElement.innerHTML = '<i class="far fa-circle"></i>';
            showSnackbar('Hábito desmarcado', 'info');
        }
        renderAll();
    } catch (error) {
        console.error(error);
        showSnackbar('Erro ao alternar hábito', 'error');
    }
}

// ===== DELETE =====
let pendingDeleteId = null;
function showDeleteModal(id) {
    pendingDeleteId = id;
    confirmModal.style.display = 'flex';
    gsap.from('.modal-container', { scale: 0.8, opacity: 0, duration: 0.3, ease: "back.out(1.4)" });
}
function hideDeleteModal() { confirmModal.style.display = 'none'; pendingDeleteId = null; }
async function confirmDelete() {
    const id = pendingDeleteId;
    if (id === null) return;
    hideDeleteModal();
    const item = habitList.querySelector(`.habit-item[data-id="${id}"]`);
    if (item) await gsap.to(item, { opacity: 0, scale: 0.8, x: 30, duration: 0.4, ease: "power2.in" });
    try {
        await deleteHabit(id);
        showSnackbar('Hábito removido!', 'error');
        renderAll();
    } catch (error) {
        console.error(error);
        showSnackbar('Erro ao remover hábito', 'error');
        renderAll();
    }
}

// ===== EDIT =====
function enableEdit(habitId, nameElement) {
    const currentName = nameElement.textContent;
    const input = document.createElement('input');
    input.type = 'text';
    input.value = currentName;
    input.className = 'edit-input';
    input.style.cssText = 'background: rgba(0,0,0,0.4); border: 1px solid #a855f7; border-radius: 8px; color: white; padding: 0.2rem 0.5rem; font-size: 1rem; width: auto;';
    nameElement.replaceWith(input);
    input.focus();
    input.select();
    const finishEdit = async () => {
        const newName = input.value.trim();
        if (newName && newName !== currentName) {
            try {
                await updateHabit(habitId, { name: newName });
                showSnackbar('Nome atualizado!', 'success');
                renderAll();
            } catch (error) {
                showSnackbar('Erro ao atualizar nome', 'error');
                renderAll();
            }
        } else renderAll();
    };
    input.addEventListener('blur', finishEdit);
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') input.blur();
        if (e.key === 'Escape') renderAll();
    });
}

// ===== ADD =====
async function addHabit() {
    const name = habitInput.value.trim();
    if (!name) {
        gsap.fromTo(habitInput, { x: -10, borderColor: '#ef4444' }, { x: 0, duration: 0.3, borderColor: 'rgba(255,255,255,0.08)' });
        showSnackbar('Digite um nome para o hábito', 'error');
        return;
    }
    try {
        await addHabitAPI(name, selectedCategory);
        habitInput.value = '';
        showSnackbar(`"${name}" adicionado em "${selectedCategory}"`, 'success');
        renderAll();
        const items = habitList.querySelectorAll('.habit-item');
        if (items.length) {
            const lastItem = items[items.length - 1];
            gsap.fromTo(lastItem, { scale: 0.9, backgroundColor: 'rgba(168,85,247,0.3)', borderColor: '#a855f7' },
                { scale: 1, backgroundColor: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.06)', duration: 0.8, ease: "power2.out", delay: 0.1 }
            );
        }
    } catch (error) {
        console.error(error);
        showSnackbar('Erro ao adicionar hábito', 'error');
    }
}

// ===== CHECK-ALL =====
async function handleCheckAll() {
    try {
        await checkAllHabits();
        showSnackbar('Todos os hábitos marcados para hoje!', 'success');
        renderAll();
    } catch (error) {
        showSnackbar('Erro ao marcar todos', 'error');
    }
}

// ===== RENDER =====
async function renderAll() {
    try {
        const habits = await fetchHabits();
        allHabits = habits;
        const stats = await fetchStats(currentWeekOffset);
        document.getElementById('totalHabits').textContent = stats.total;
        document.getElementById('doneToday').textContent = stats.completed_today;
        const best = Math.max(...stats.habits.map(h => h.streak), 0);
        document.getElementById('bestStreak').textContent = best;

        let filtered = habits;
        if (selectedFilter !== 'all') {
            filtered = habits.filter(h => (h.category || 'Geral') === selectedFilter);
        }

        habitList.innerHTML = '';
        if (filtered.length === 0) {
            habitList.innerHTML = `<div class="empty-state"><i class="fas fa-inbox"></i><p>${t('no_habits')}</p></div>`;
        } else {
            filtered.forEach(habit => {
                const div = document.createElement('div');
                div.className = 'habit-item';
                div.dataset.id = habit.id;
                const checkIcon = habit.done_today ? '<i class="fas fa-check-circle"></i>' : '<i class="far fa-circle"></i>';
                const categoryBadge = habit.category ? `<span class="category-badge">${habit.category}</span>` : '';
                div.innerHTML = `
                    <div class="habit-info">
                        <span class="habit-name" data-id="${habit.id}">${habit.name}</span>
                        ${categoryBadge}
                        <span class="habit-streak"><i class="fas fa-fire" style="color: #f472b6;"></i> ${habit.streak}d</span>
                    </div>
                    <div class="habit-actions">
                        <button class="edit-btn" data-id="${habit.id}" title="${t('edit_name')}"><i class="fas fa-pen"></i></button>
                        <button class="check-btn ${habit.done_today ? 'done' : ''}" data-action="toggle" data-id="${habit.id}">${checkIcon}</button>
                        <button class="delete-btn" data-action="delete" data-id="${habit.id}"><i class="fas fa-trash"></i></button>
                    </div>
                `;
                habitList.appendChild(div);
            });
            if (window.Sortable) {
                new Sortable(habitList, {
                    animation: 150,
                    handle: '.habit-item',
                    onEnd: async function(evt) {
                        const items = habitList.querySelectorAll('.habit-item');
                        const newOrder = Array.from(items).map(el => parseInt(el.dataset.id));
                        try {
                            await reorderHabits(newOrder);
                            showSnackbar('Ordem atualizada!', 'success');
                        } catch (error) {
                            showSnackbar('Erro ao reordenar', 'error');
                            renderAll();
                        }
                    }
                });
            }
        }
        gsap.fromTo('.habit-item', { opacity: 0, y: 20, scale: 0.97 },
            { opacity: 1, y: 0, scale: 1, duration: 0.4, stagger: 0.06, ease: "power2.out", clearProps: "all" }
        );
        updateChart(stats.labels, stats.values);
        if (stats.week_start && stats.week_end) {
            const start = new Date(stats.week_start + 'T00:00:00');
            const end = new Date(stats.week_end + 'T00:00:00');
            weekLabel.textContent = `${start.toLocaleDateString(currentLanguage)} - ${end.toLocaleDateString(currentLanguage)}`;
        }
        renderCalendar();
    } catch (error) {
        console.error(error);
        habitList.innerHTML = `<div class="empty-state" style="color: #ef4444;"><i class="fas fa-exclamation-triangle"></i><p>${t('error')}</p></div>`;
        showSnackbar('Erro ao carregar dados', 'error');
    }
}

// ===== CHART =====
function updateChart(labels, values) {
    const ctx = document.getElementById('weeklyChart').getContext('2d');
    if (chartInstance) chartInstance.destroy();
    const days = [];
    for (let i = 0; i < 7; i++) {
        const date = new Date(labels[i] + 'T00:00:00');
        days.push(date.toLocaleDateString(currentLanguage, { weekday: 'short' }));
    }
    chartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: days,
            datasets: [{
                label: 'Concluídos',
                data: values,
                backgroundColor: 'rgba(168,85,247,0.55)',
                borderColor: '#a855f7',
                borderWidth: 2,
                borderRadius: 6,
                hoverBackgroundColor: 'rgba(168,85,247,0.8)'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: { legend: { display: false } },
            scales: {
                y: { beginAtZero: true, ticks: { stepSize: 1, color: '#64748b', font: { size: 10 } }, grid: { color: 'rgba(255,255,255,0.04)' } },
                x: { ticks: { color: '#94a3b8', font: { size: 10 } }, grid: { display: false } }
            }
        }
    });
}

// ===== CALENDAR =====
async function renderCalendar() {
    try {
        const data = await fetchCalendar(currentMonth, currentYear);
        const days = data.days;
        const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
        const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
        const today = new Date().toISOString().slice(0, 10);

        const monthName = new Date(currentYear, currentMonth).toLocaleDateString(currentLanguage, { month: 'long', year: 'numeric' });
        monthLabel.textContent = monthName;

        let html = '';
        const weekDays = [];
        for (let i = 0; i < 7; i++) {
            const d = new Date(2026, 0, i + 4);
            weekDays.push(d.toLocaleDateString(currentLanguage, { weekday: 'short' }));
        }
        weekDays.forEach(d => html += `<div class="calendar-day calendar-day-label">${d}</div>`);

        for (let i = 0; i < firstDayOfMonth; i++) html += `<div class="calendar-day other-month"></div>`;
        for (let d = 1; d <= daysInMonth; d++) {
            const dateStr = `${currentYear}-${String(currentMonth+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
            const isToday = dateStr === today;
            const isDone = days[dateStr] === true;
            let classes = 'calendar-day';
            if (isToday) classes += ' today';
            if (isDone) classes += ' done';
            html += `<div class="${classes}">${d}</div>`;
        }
        calendarGrid.innerHTML = html;
    } catch (error) {
        console.error(error);
        calendarGrid.innerHTML = '<p style="color: #ef4444;">Erro ao carregar calendário</p>';
    }
}

// ===== EXPORT =====
function handleExport(format) {
    exportData(format).then(() => {
        showSnackbar(`Dados exportados em ${format.toUpperCase()}!`, 'success');
    }).catch(error => {
        console.error(error);
        showSnackbar('Erro ao exportar', 'error');
    });
}

// ===== COMPARTILHAR =====
async function handleShare() {
    try {
        const canvas = document.getElementById('weeklyChart');
        const shareCanvas = document.createElement('canvas');
        shareCanvas.width = 800;
        shareCanvas.height = 600;
        const sCtx = shareCanvas.getContext('2d');
        sCtx.fillStyle = '#1a1a2e';
        sCtx.fillRect(0, 0, 800, 600);
        const chartImage = canvas.toDataURL('image/png');
        const img = new Image();
        img.src = chartImage;
        await new Promise(resolve => img.onload = resolve);
        sCtx.drawImage(img, 50, 100, 700, 350);
        sCtx.fillStyle = '#f1f5f9';
        sCtx.font = 'bold 32px Inter';
        sCtx.textAlign = 'center';
        sCtx.fillText('HabitFlow - Progresso Semanal', 400, 60);
        const stats = document.getElementById('totalHabits').textContent;
        sCtx.font = '20px Inter';
        sCtx.fillStyle = '#94a3b8';
        sCtx.fillText(`Total: ${stats} hábitos | Streak: ${document.getElementById('bestStreak').textContent} dias`, 400, 520);
        const blob = await new Promise(resolve => shareCanvas.toBlob(resolve, 'image/png'));
        if (navigator.share) {
            await navigator.share({
                title: 'Meu progresso no HabitFlow',
                text: `Completando meus hábitos! 🚀 ${stats} hábitos no total.`,
                files: [new File([blob], 'habitflow-progress.png', { type: 'image/png' })]
            });
            showSnackbar('Compartilhado!', 'success');
        } else {
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = 'habitflow-progress.png';
            a.click();
            URL.revokeObjectURL(a.href);
            showSnackbar('Imagem baixada!', 'success');
        }
    } catch (error) {
        if (error.name !== 'AbortError') {
            console.error(error);
            showSnackbar('Erro ao compartilhar', 'error');
        }
    }
}

// ===== AUTENTICAÇÃO =====
function showLogin() {
    loginScreen.style.display = 'flex';
    mainContent.style.display = 'none';
    loginError.style.display = 'none';
    loginForm.style.display = 'block';
    registerForm.style.display = 'none';
    document.getElementById('loginSubtitle').textContent = t('login_msg');
}

async function handleLogin() {
    const pin = pinInput.value.trim();
    if (!pin || pin.length !== 4 || !/^\d{4}$/.test(pin)) {
        loginError.textContent = 'Digite um PIN válido de 4 dígitos.';
        loginError.style.display = 'block';
        return;
    }
    try {
        const res = await fetch('/api/auth/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ pin })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error);
        localStorage.setItem('habitflow_pin', pin);
        currentUser = { pin, name: data.name };
        loginScreen.style.display = 'none';
        mainContent.style.display = 'block';
        userDisplay.textContent = `👤 ${data.name}`;
        applyTranslations();
        renderAll();
        navigateTo('dashboard');
        showSnackbar(`Bem-vindo de volta, ${data.name}!`, 'success');
        gsap.from('header h1', { opacity: 0, y: -40, duration: 0.7, ease: "back.out(1.7)" });
        gsap.from('header p', { opacity: 0, y: 20, duration: 0.5, delay: 0.2 });
        gsap.from('.stat-card', { opacity: 0, scale: 0.8, stagger: 0.12, delay: 0.3, ease: "elastic.out(1,0.4)" });
        gsap.from('.add-section', { opacity: 0, y: 15, delay: 0.5, duration: 0.4 });
        gsap.from('.filter-bar', { opacity: 0, y: 15, delay: 0.6, duration: 0.4 });
        gsap.from('.chart-container', { opacity: 0, y: 20, delay: 0.7, duration: 0.5 });
        gsap.from('.calendar-container', { opacity: 0, y: 20, delay: 0.9, duration: 0.5 });
    } catch (error) {
        loginError.textContent = error.message || 'Erro ao entrar. Tente novamente.';
        loginError.style.display = 'block';
    }
}

async function handleRegister() {
    const name = registerName.value.trim();
    const pin = registerPin.value.trim();
    if (!name || !pin || pin.length !== 4 || !/^\d{4}$/.test(pin)) {
        loginError.textContent = 'Preencha o nome e um PIN de 4 dígitos.';
        loginError.style.display = 'block';
        return;
    }
    try {
        const res = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, pin })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error);
        localStorage.setItem('habitflow_pin', pin);
        currentUser = { pin, name };
        loginScreen.style.display = 'none';
        mainContent.style.display = 'block';
        userDisplay.textContent = `👤 ${name}`;
        applyTranslations();
        renderAll();
        navigateTo('dashboard');
        showSnackbar(`Bem-vindo, ${name}!`, 'success');
        gsap.from('header h1', { opacity: 0, y: -40, duration: 0.7, ease: "back.out(1.7)" });
        gsap.from('header p', { opacity: 0, y: 20, duration: 0.5, delay: 0.2 });
        gsap.from('.stat-card', { opacity: 0, scale: 0.8, stagger: 0.12, delay: 0.3, ease: "elastic.out(1,0.4)" });
        gsap.from('.add-section', { opacity: 0, y: 15, delay: 0.5, duration: 0.4 });
        gsap.from('.filter-bar', { opacity: 0, y: 15, delay: 0.6, duration: 0.4 });
        gsap.from('.chart-container', { opacity: 0, y: 20, delay: 0.7, duration: 0.5 });
        gsap.from('.calendar-container', { opacity: 0, y: 20, delay: 0.9, duration: 0.5 });
    } catch (error) {
        loginError.textContent = error.message || 'Erro ao cadastrar. Tente outro PIN.';
        loginError.style.display = 'block';
    }
}

function toggleAuthForm() {
    const isLogin = loginForm.style.display !== 'none';
    loginForm.style.display = isLogin ? 'none' : 'block';
    registerForm.style.display = isLogin ? 'block' : 'none';
    toggleAuthBtn.textContent = isLogin ? 'Já tem conta? Entre' : 'Novo por aqui? Cadastre-se';
    document.getElementById('loginSubtitle').textContent = isLogin ? t('register_msg') : t('login_msg');
    loginError.style.display = 'none';
}

function logout() {
    localStorage.removeItem('habitflow_pin');
    currentUser = null;
    loginScreen.style.display = 'flex';
    mainContent.style.display = 'none';
    pinInput.value = '';
    registerName.value = '';
    registerPin.value = '';
    showSnackbar('Desconectado.', 'info');
}

// ===== NAVEGAÇÃO SIDEBAR =====
function navigateTo(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const target = document.getElementById(`page-${pageId}`);
    if (target) target.classList.add('active');
    document.querySelectorAll('.sidebar-nav a').forEach(link => link.classList.remove('active'));
    const activeLink = document.querySelector(`.sidebar-nav a[data-page="${pageId}"]`);
    if (activeLink) activeLink.classList.add('active');
    toggleSidebar(false);
    if (pageId === 'profile') loadProfile();
    if (pageId === 'settings') loadSettings();
}

// ===== CONTROLE DA SIDEBAR =====
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('sidebarOverlay');

function toggleSidebar(open) {
    const isOpen = open !== undefined ? open : menuToggle.checked;
    if (isOpen) {
        sidebar.classList.add('open');
        overlay.classList.add('active');
    } else {
        sidebar.classList.remove('open');
        overlay.classList.remove('active');
    }
    menuToggle.checked = isOpen;
}

if (menuToggle) {
    menuToggle.addEventListener('change', function() {
        toggleSidebar(this.checked);
    });
}
if (overlay) {
    overlay.addEventListener('click', function() {
        toggleSidebar(false);
    });
}
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        toggleSidebar(false);
        closeCategoryModal();
        closeFilterModal();
        closeLanguageModal();
    }
});
document.querySelector('.toggle')?.addEventListener('click', function(e) {
    setTimeout(() => {
        toggleSidebar(menuToggle.checked);
    }, 50);
});

// ===== PERFIL =====
async function loadProfile() {
    try {
        const user = await fetchUser();
        document.getElementById('profileName').value = user.name || '';
        document.getElementById('profileEmail').value = user.email || '';
        document.getElementById('profilePin').value = '';
        document.getElementById('profileMessage').textContent = '';
        document.getElementById('profileMessage').className = 'profile-message';
    } catch (error) {
        console.error(error);
    }
}

document.getElementById('profileForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const name = document.getElementById('profileName').value.trim();
    const email = document.getElementById('profileEmail').value.trim();
    const pin = document.getElementById('profilePin').value.trim();
    const msgDiv = document.getElementById('profileMessage');
    msgDiv.textContent = '';
    msgDiv.className = 'profile-message';

    if (!name) {
        msgDiv.textContent = 'O nome é obrigatório.';
        msgDiv.className = 'profile-message error';
        return;
    }
    try {
        await updateUser({ name, email });
        if (pin && pin.length === 4 && /^\d{4}$/.test(pin)) {
            const currentPin = localStorage.getItem('habitflow_pin');
            if (currentPin === pin) {
                msgDiv.textContent = 'O novo PIN deve ser diferente do atual.';
                msgDiv.className = 'profile-message error';
                return;
            }
            msgDiv.textContent = 'Alteração de PIN disponível em breve.';
            msgDiv.className = 'profile-message info';
            return;
        }
        userDisplay.textContent = `👤 ${name}`;
        msgDiv.textContent = 'Perfil atualizado com sucesso!';
        msgDiv.className = 'profile-message success';
        showSnackbar('Perfil atualizado!', 'success');
    } catch (error) {
        console.error(error);
        msgDiv.textContent = 'Erro ao atualizar perfil.';
        msgDiv.className = 'profile-message error';
        showSnackbar('Erro ao atualizar perfil', 'error');
    }
});

// ===== CONFIGURAÇÕES =====
function loadSettings() {
    const lang = localStorage.getItem('habitflow_lang') || 'pt-br';
    const langObj = LANGUAGES.find(l => l.id === lang);
    if (langObj) {
        selectedLanguageDisplay.textContent = langObj.label;
    }
}

languagePickerBtn.addEventListener('click', openLanguageModal);
languageModalCancel.addEventListener('click', closeLanguageModal);
languageModal.addEventListener('click', (e) => { if (e.target === languageModal) closeLanguageModal(); });

document.getElementById('themeToggle').addEventListener('click', function() {
    document.body.classList.toggle('light-theme');
    const icon = this.querySelector('i');
    const text = this.querySelector('span');
    if (document.body.classList.contains('light-theme')) {
        icon.className = 'fas fa-sun';
        text.textContent = 'Tema Claro';
    } else {
        icon.className = 'fas fa-moon';
        text.textContent = 'Alternar Tema';
    }
    showSnackbar('Tema alterado!', 'success');
});

// ===== SIDEBAR NAV =====
document.querySelectorAll('.sidebar-nav a[data-page]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const page = this.dataset.page;
        navigateTo(page);
    });
});

// ===== EVENT LISTENERS =====
habitList.addEventListener('click', function(e) {
    const toggleBtn = e.target.closest('.check-btn');
    const deleteBtn = e.target.closest('.delete-btn');
    const editBtn = e.target.closest('.edit-btn');
    if (toggleBtn) {
        const id = parseInt(toggleBtn.dataset.id);
        if (!isNaN(id)) handleToggle(id, toggleBtn);
        e.preventDefault();
    }
    if (deleteBtn) {
        const id = parseInt(deleteBtn.dataset.id);
        if (!isNaN(id)) showDeleteModal(id);
        e.preventDefault();
    }
    if (editBtn) {
        const id = parseInt(editBtn.dataset.id);
        const nameElement = editBtn.closest('.habit-item').querySelector('.habit-name');
        if (id && nameElement) enableEdit(id, nameElement);
        e.preventDefault();
    }
});

modalConfirmBtn.addEventListener('click', confirmDelete);
modalCancelBtn.addEventListener('click', hideDeleteModal);
confirmModal.addEventListener('click', (e) => { if (e.target === confirmModal) hideDeleteModal(); });

categoryPickerBtn.addEventListener('click', openCategoryModal);
categoryModalCancel.addEventListener('click', closeCategoryModal);
categoryModal.addEventListener('click', (e) => { if (e.target === categoryModal) closeCategoryModal(); });

filterPickerBtn.addEventListener('click', openFilterModal);
filterModalCancel.addEventListener('click', closeFilterModal);
filterModal.addEventListener('click', (e) => { if (e.target === filterModal) closeFilterModal(); });

loginBtn.addEventListener('click', handleLogin);
pinInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') handleLogin(); });
registerBtn.addEventListener('click', handleRegister);
registerPin.addEventListener('keypress', (e) => { if (e.key === 'Enter') handleRegister(); });
toggleAuthBtn.addEventListener('click', toggleAuthForm);

logoutBtn.addEventListener('click', logout);

addBtn.addEventListener('click', addHabit);
habitInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') addHabit(); });
checkAllBtn.addEventListener('click', handleCheckAll);

weekPrevBtn.addEventListener('click', () => { currentWeekOffset--; renderAll(); });
weekNextBtn.addEventListener('click', () => { currentWeekOffset++; renderAll(); });
monthPrevBtn.addEventListener('click', () => {
    currentMonth--;
    if (currentMonth < 0) { currentMonth = 11; currentYear--; }
    renderCalendar();
});
monthNextBtn.addEventListener('click', () => {
    currentMonth++;
    if (currentMonth > 11) { currentMonth = 0; currentYear++; }
    renderCalendar();
});

exportCsvBtn.addEventListener('click', () => handleExport('csv'));
exportXlsxBtn.addEventListener('click', () => handleExport('xlsx'));
shareBtn.addEventListener('click', handleShare);

// ===== FALLBACK: GARANTIR QUE O LOADER SUMA =====
setTimeout(function() {
    const loader = document.getElementById('loaderWrapper');
    const content = document.getElementById('mainContent');
    if (loader && !loader.classList.contains('hidden')) {
        loader.classList.add('hidden');
        if (content) content.style.display = 'block';
        const login = document.getElementById('loginScreen');
        if (login && login.style.display !== 'flex' && !localStorage.getItem('habitflow_pin')) {
            login.style.display = 'flex';
        }
    }
}, 5000);

// ===== INICIALIZAÇÃO =====
async function init() {
    try {
        const loader = document.getElementById('loaderWrapper');
        if (loader.classList.contains('hidden')) return;

        let lang = localStorage.getItem('habitflow_lang') || 'pt-br';
        currentLanguage = lang;

        try {
            locale = await loadLocale(lang);
        } catch (e) {
            console.warn('Falha ao carregar locale, usando pt-br', e);
            locale = await loadLocale('pt-br');
            currentLanguage = 'pt-br';
        }
        applyTranslations();

        const pin = localStorage.getItem('habitflow_pin');
        if (pin) {
            try {
                const res = await fetch('/api/auth/verify', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ pin })
                });
                const data = await res.json();
                if (res.ok) {
                    currentUser = { pin, name: data.name };
                    loginScreen.style.display = 'none';
                    mainContent.style.display = 'block';
                    userDisplay.textContent = `👤 ${data.name}`;
                    applyTranslations();
                    await renderAll();
                    navigateTo('dashboard');
                    loader.classList.add('hidden');
                    gsap.from('header h1', { opacity: 0, y: -40, duration: 0.7, ease: "back.out(1.7)" });
                    gsap.from('header p', { opacity: 0, y: 20, duration: 0.5, delay: 0.2 });
                    gsap.from('.stat-card', { opacity: 0, scale: 0.8, stagger: 0.12, delay: 0.3, ease: "elastic.out(1,0.4)" });
                    gsap.from('.add-section', { opacity: 0, y: 15, delay: 0.5, duration: 0.4 });
                    gsap.from('.filter-bar', { opacity: 0, y: 15, delay: 0.6, duration: 0.4 });
                    gsap.from('.chart-container', { opacity: 0, y: 20, delay: 0.7, duration: 0.5 });
                    gsap.from('.calendar-container', { opacity: 0, y: 20, delay: 0.9, duration: 0.5 });
                    return;
                }
            } catch (e) {
                console.warn('Sessão inválida', e);
                localStorage.removeItem('habitflow_pin');
            }
        }

        // Não autenticado
        loginScreen.style.display = 'flex';
        mainContent.style.display = 'none';
        loader.classList.add('hidden');
        document.getElementById('loginSubtitle').textContent = t('login_msg');
    } catch (error) {
        console.error('Erro na inicialização:', error);
        const loader = document.getElementById('loaderWrapper');
        if (loader) loader.classList.add('hidden');
        const login = document.getElementById('loginScreen');
        if (login) login.style.display = 'flex';
    }
}

document.addEventListener('DOMContentLoaded', init);