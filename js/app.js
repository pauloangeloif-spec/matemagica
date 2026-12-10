const $ = id => document.getElementById(id);
const config = window.MATEMAGICA_CONFIG;
const db = config.url && config.key && window.supabase ? window.supabase.createClient(config.url, config.key) : null;
const worlds = [
    {
        name: 'Adição', symbol: '+', icon: '🍎', lesson: 'Somar é juntar quantidades.'
    },
    {
        name: 'Subtração', symbol: '−', icon: '🎈', lesson: 'Subtrair é retirar uma quantidade de outra.'
    },
    {
        name: 'Multiplicação', symbol: '×', icon: '🌟', lesson: 'Multiplicar é somar grupos iguais.'
    },
    {
        name: 'Divisão', symbol: '÷', icon: '🍕', lesson: 'Dividir é repartir em grupos iguais.'
    }
];
let world = 0, a, b, correct, solved = false, user = null;
let advanceTimer;
let questionId = 0;
let saveQueue = Promise.resolve();
let progress = {
    xp: 0, wins: 0
};
try {
    progress = {
        ...progress, ...JSON.parse(localStorage.getItem('mathGuest') || '{}')
    };
}
catch {
}
function renderProgress() {
    $('xp').textContent = progress.xp;
    $('wins').textContent = progress.wins;
    $('achievement').textContent = progress.wins >= 20 ? '🏆 Mestre dos números' : progress.wins >= 5 ? '🌟 Explorador matemático' : 'Acerte 5 desafios para ganhar sua primeira medalha!';
}
function rand(n) {
    return 1 + Math.floor(Math.random() * n);
}
function question() {
    clearTimeout(advanceTimer);
    questionId++;
    const level = Number($('level').value), max = [0, 5, 12, 30][level];
    a = rand(max);
    b = rand(max);
    solved = false;
    if (world === 0)
        correct = a + b;
    if (world === 1) {
        if (b > a)
            [a, b] = [b, a];
        correct = a - b;
    }
    if (world === 2)
        correct = a * b;
    if (world === 3) {
        correct = a;
        a = a * b;
    }
    $('gameTitle').textContent = worlds[world].name;
    $('lesson').textContent = worlds[world].lesson;
    $('question').textContent = `${a} ${worlds[world].symbol} ${b} = ?`;
    $('visual').textContent = world === 0 && level === 1 ? '🍎'.repeat(a) + ' + ' + '🍎'.repeat(b) : '';
    $('feedback').textContent = '';
    $('feedback').classList.remove('feedback-warning');
    $('next').disabled = true;
    const options = new Set([correct]);
    while (options.size < 4)
        options.add(Math.max(0, correct + rand(12) - 6));
    const shuffled = [...options];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    $('answers').replaceChildren();
    shuffled.forEach(n => {
        const col = document.createElement('div');
        col.className = 'col-6';
        const btn = document.createElement('button');
        btn.className = 'btn btn-outline-primary answer w-100';
        btn.textContent = n;
        btn.onclick = () => answer(n, btn);
        col.append(btn);
        $('answers').append(col);
    });
}
async function answer(n, btn) {
    if (solved)
        return;
    if (n !== correct) {
        $('feedback').textContent = 'Tente novamente! Você pode usar uma dica.';
        $('feedback').classList.add('feedback-warning');
        btn.classList.remove('btn-outline-primary');
        btn.classList.add('btn-danger', 'answer-wrong');
        btn.disabled = true;

        setTimeout(() => {
            if (!btn.isConnected) {
                return;
            }

            btn.classList.remove('btn-danger', 'answer-wrong');
            btn.classList.add('btn-outline-primary');
            btn.disabled = solved;
        }, 3000);

        return;
    }
    solved = true;
    btn.className = 'btn btn-success answer answer-correct w-100';
    $('answers').querySelectorAll('button').forEach(b => b.disabled = true);
    progress.xp += 10;
    progress.wins++;
    renderProgress();
    $('feedback').classList.remove('feedback-warning');
    $('feedback').textContent = '🎉 Muito bem! +10 pontos.';
    const currentQuestion = questionId;
    advanceTimer = setTimeout(() => {
        if (questionId === currentQuestion) {
            question();
        }
    }, 1500);
    if (user && db) {
        const record = {
            user_id: user.id,
            xp: progress.xp,
            wins: progress.wins
        };
        saveQueue = saveQueue.then(async () => {
            const { error } = await db.from('progress').upsert(record);
            if (error) {
                $('accountStatus').textContent = 'Não foi possível salvar na nuvem.';
            }
        }).catch(() => {
            $('accountStatus').textContent = 'Não foi possível salvar na nuvem.';
        });
    }
    else {
        localStorage.setItem('mathGuest', JSON.stringify(progress));
    }
}
worlds.forEach((w, i) => {
    const col = document.createElement('div');
    col.className = 'col-6 col-lg-3';
    const btn = document.createElement('button');
    btn.className = 'world';
    btn.innerHTML = `<span>${w.icon}</span><strong>${w.name}</strong><p class="mb-0">${w.lesson}</p>`;
    btn.onclick = () => {
        world = i;
        question();
        $('game').scrollIntoView({
            behavior: 'smooth'
        });
    };
    col.append(btn);
    $('worlds').append(col);
});
$('next').onclick = question;
$('level').onchange = question;
$('hint').onclick = () => {
    $('feedback').classList.remove('feedback-warning');
    $('feedback').textContent = [`Comece em ${a} e conte mais ${b}.`, `Comece em ${a} e retire ${b}.`, `Some ${a} um total de ${b} vezes.`, `Qual número multiplicado por ${b} resulta em ${a}?`][world];
};
function theme(t) {
    document.documentElement.dataset.bsTheme = t;
    localStorage.setItem('mathTheme', t);
}
theme(localStorage.getItem('mathTheme') === 'dark' ? 'dark' : 'light');
$('theme').onclick = () => theme(document.documentElement.dataset.bsTheme === 'dark' ? 'light' : 'dark');
async function loadUser(session) {
    user = session?.user || null;
    $('auth').hidden = !!user;
    $('logout').hidden = !user;
    if (user) {
        $('accountStatus').textContent = `${user.user_metadata.avatar || '⭐'} ${user.user_metadata.nickname || 'Estudante'}`;
        const { data, error } = await db.from('progress').select('xp,wins').eq('user_id', user.id).maybeSingle();
        progress = data || {
            xp: 0, wins: 0
        };
        if (error)
            $('accountStatus').textContent += ' — erro ao carregar progresso.';
    }
    else {
        progress = JSON.parse(localStorage.getItem('mathGuest') || '{"xp":0,"wins":0}');
        $('accountStatus').textContent = 'Você pode jogar sem conta.';
    }
    renderProgress();
    question();
}
async function authenticate(signup) {
    if (!db) {
        $('accountStatus').textContent = 'Configure o Supabase em js/config.js primeiro.';
        return;
    }
    if (!$('auth').reportValidity())
        return;
    const credentials = {
        email: $('email').value, password: $('password').value
    };
    const result = signup ? await db.auth.signUp({
        ...credentials, options: {
            data: {
                nickname: $('nickname').value, avatar: $('avatar').value
            }
        }
    }) : await db.auth.signInWithPassword(credentials);
    if (result.error) {
        $('accountStatus').textContent = result.error.message;
        return;
    }
    if (result.data.session)
        await loadUser(result.data.session);
    else
        $('accountStatus').textContent = 'Confira seu e-mail para confirmar o cadastro.';
}
$('auth').onsubmit = e => {
    e.preventDefault();
    authenticate(false);
};
$('signup').onclick = () => authenticate(true);
$('logout').onclick = async () => {
    await saveQueue;
    const { error } = await db.auth.signOut();
    if (!error)
        await loadUser(null);
};
renderProgress();
question();
if (db)
    db.auth.getSession().then(({ data }) => loadUser(data.session));
