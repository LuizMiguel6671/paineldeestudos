const tabs = document.querySelectorAll('.tab');
const topLinks = document.querySelectorAll('.top-link');
const sideItems = document.querySelectorAll('.side-item');
const pages = document.querySelectorAll('.page');
const subjectTabs = document.querySelectorAll('.subject-tab');
const subjectGrid = document.querySelector('[data-subject-grid]');
const videoInputs = document.querySelectorAll('.video-input');
const videoTriggers = document.querySelectorAll('[data-trigger]');

function setActive(list, target) {
    list.forEach(item => item.classList.remove('active'));
    target.classList.add('active');
}

function showPage(pageId) {
    pages.forEach(page => {
        page.hidden = page.dataset.page !== pageId;
    });
}

tabs.forEach(tab => {
    tab.addEventListener('click', () => setActive(tabs, tab));
});

topLinks.forEach(link => {
    link.addEventListener('click', () => {
        setActive(topLinks, link);
        const pageId = link.dataset.page;
        if (pageId) {
            showPage(pageId);
        }
    });
});

sideItems.forEach(item => {
    item.addEventListener('click', () => {
        setActive(sideItems, item);
        const pageId = item.dataset.page;
        if (pageId) {
            showPage(pageId);
        }
    });
});

const subjectData = {
    matematica: [
        'Fundamentos da Matemática',
        'Frações',
        'MMC e MDC',
        'Potenciação e Radiciação',
        'Razão e Proporção',
        'Regra de Três',
        'Porcentagem',
        'Notação Científica',
        'Unidades de Medida e Conversões',
        'Vazão',
        'Escalas',
        'Gráficos e Tabelas',
        'Matemática Financeira Básica',
        'Fundamentos da Álgebra',
        'Equações',
        'Sistemas de Equações',
        'Conjuntos',
        'Estatística',
        'Função do Primeiro Grau',
        'Progressão Aritmética',
        'Função do Segundo Grau',
        'Geometria Plana',
        'Trigonometria',
        'Geometria Espacial',
        'Projeção Ortogonal',
        'Análise Combinatória',
        'Probabilidade',
        'Geometria Analítica',
        'Logaritmos',
        'Matemática Financeira Avançada',
        'Funções Trigonométricas',
        'Função Exponencial',
        'Função Logarítmica',
        'Matrizes'
    ],
    biologia: [
        'Citologia e Moléculas da Vida',
        'Metabolismo Energético',
        'Biologia Molecular e Biotecnologia',
        'Evolução e Adaptação',
        'Ecologia',
        'Impactos Ambientais',
        'Fisiologia Humana',
        'Classificação dos Seres Vivos e Taxonomia',
        'Fisiomorfologia Comparada',
        'Botânica',
        'Genética',
        'Doenças'
    ],
    fisica: [
        'Energia e suas Transformações',
        'Ondulatória',
        'Termologia I',
        'Vetores',
        'Cinemática I',
        'Dinâmica I',
        'Cinemática II',
        'Eletrostática',
        'Eletrodinâmica I',
        'Termologia II',
        'Eletrodinâmica II',
        'Dinâmica II',
        'Dinâmica III (Trabalho e Energia Mecânica)',
        'Potência e Eficiência',
        'Estática',
        'Gravitação',
        'Hidrostática',
        'Magnetismo e Eletromagnetismo',
        'Óptica Geométrica'
    ],
    quimica: [
        'Propriedades da Matéria',
        'Separação de Misturas',
        'Atomística',
        'Tabela Periódica',
        'Ligações Químicas e Polaridade',
        'Química Inorgânica',
        'Estequiometria',
        'Radioatividade',
        'Química Orgânica I',
        'Termoquímica',
        'Gases',
        'Propriedades Coligativas',
        'Soluções',
        'Equilíbrio Químico',
        'Cinética Química',
        'Reações Químicas',
        'Eletroquímica',
        'Química Orgânica II',
        'Polímeros'
    ],
    linguagens: [
        'Funções da Linguagem',
        'Figuras de Linguagem',
        'Publicidade e Persuasão',
        'Literatura',
        'Lirismo',
        'Crítica Social, Cultural e Artística',
        'Progressão Temática e Organização Textual',
        'Gêneros Textuais'
    ],
    historia: [
        'Idade Antiga',
        'Idade Média',
        'Idade Moderna',
        'Expansão Marítima e Brasil Colônia',
        'Brasil Império',
        'Idade Contemporânea',
        'Século XX na Europa'
    ],
    geografia: [
        'Geografia Econômica',
        'Geografia Urbana e Demografia',
        'Geografia Física',
        'Hidrografia',
        'Climatologia',
        'Geopolítica',
        'Geografia Agrária'
    ],
    filosofia: [
        'Filosofia Pré-Socrática',
        'Filósofos Clássicos',
        'Helenismo',
        'Filosofia Religiosa',
        'Filosofia Política',
        'Filosofia Moderna',
        'Filosofia Contemporânea'
    ],
    sociologia: [
        'Sociólogos Clássicos',
        'Sociologia do Trabalho',
        'Sociologia Política e Democracia',
        'Cultura e Identidade',
        'Movimentos Sociais',
        'Indústria Cultural, Consumo e Influência',
        'Sociologia Brasileira'
    ]
};

const subjectIcons = ['cube', 'bars', 'calc', 'prism', 'graph'];
const subjectIconMap = {
    matematica: 'calc',
    biologia: 'leaf',
    fisica: 'atom',
    quimica: 'flask',
    linguagens: 'book',
    historia: 'temple',
    geografia: 'globe',
    filosofia: 'owl',
    sociologia: 'people'
};

function renderSubject(subjectKey) {
    if (!subjectGrid) return;
    subjectGrid.innerHTML = '';
    const items = subjectData[subjectKey] || [];
    const normalizedItems = items.map((item, index) => {
        if (typeof item === 'string') {
            return {
                title: item,
                progress: 0,
                icon: subjectIconMap[subjectKey] || subjectIcons[index % subjectIcons.length],
                lessons: [
                    {
                        title: 'Resumo do módulo',
                        content: `Conceitos essenciais de ${item} com exemplos guiados.`,
                        duration: '20 min'
                    },
                    {
                        title: 'Exercícios aplicados',
                        content: `Lista prática para fixar ${item} com resolução comentada.`,
                        duration: '15 min'
                    },
                    {
                        title: 'Revisão rápida',
                        content: `Pontos-chave de ${item} para revisão antes da prova.`,
                        duration: '10 min'
                    }
                ]
            };
        }
        return item;
    });
    normalizedItems.forEach(item => {
        const card = document.createElement('article');
        card.className = 'subject-card';
        const moduleCount = item.lessons ? item.lessons.length : item.modules;
        card.innerHTML = `
            <div class="subject-icon ${item.icon}"></div>
            <h4>${item.title}</h4>
            <span class="pill" data-progress>Progresso: ${item.progress}%</span>
            <div class="progress-track">
                <span class="progress-fill" data-progress-fill></span>
            </div>
            <p class="muted"><span data-module-count>${moduleCount}</span> módulos</p>
            <div class="subject-actions">
                <button class="subject-btn">Ver módulos</button>
                <label class="subject-check">
                    <input type="checkbox" />
                    <span>Concluído</span>
                </label>
            </div>
            <div class="module-list" hidden></div>
        `;
        const btnModules = card.querySelector('.subject-btn');
        const moduleList = card.querySelector('.module-list');
        btnModules.addEventListener('click', () => {
            const willOpen = moduleList.hidden;
            moduleList.hidden = !willOpen;
            btnModules.textContent = moduleList.hidden ? 'Ver módulos' : 'Fechar módulos';
            card.classList.toggle('expanded', willOpen);
        });

        if (item.lessons && item.lessons.length) {
            moduleList.innerHTML = item.lessons
                .map(
                    (lesson, index) => `
                    <div class="module-item">
                        <div class="module-info">
                            <h5>${index + 1}. ${lesson.title}</h5>
                            <p>${lesson.content}</p>
                        </div>
                        <div class="module-actions">
                            <span class="module-time">${lesson.duration}</span>
                            <label class="module-check">
                                <input type="checkbox" data-module-check />
                                <span>OK</span>
                            </label>
                        </div>
                    </div>
                `
                )
                .join('');
        }

        const progressEl = card.querySelector('[data-progress]');
        const progressFill = card.querySelector('[data-progress-fill]');
        const moduleChecks = card.querySelectorAll('[data-module-check]');

        function updateProgress() {
            const total = moduleChecks.length;
            const done = Array.from(moduleChecks).filter(input => input.checked).length;
            const percent = total ? Math.round((done / total) * 100) : 0;
            progressEl.textContent = `Progresso: ${percent}%`;
            if (progressFill) {
                progressFill.style.width = `${percent}%`;
            }
        }

        moduleChecks.forEach(input => {
            input.addEventListener('change', updateProgress);
        });

        updateProgress();
        subjectGrid.appendChild(card);
    });
}

subjectTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        setActive(subjectTabs, tab);
        const key = tab.dataset.subject;
        renderSubject(key);
    });
});

renderSubject('matematica');

videoTriggers.forEach(button => {
    button.addEventListener('click', () => {
        const key = button.dataset.trigger;
        const input = document.querySelector(`.video-input[data-subject="${key}"]`);
        if (input) {
            input.click();
        }
    });
});

videoInputs.forEach(input => {
    input.addEventListener('change', () => {
        const key = input.dataset.subject;
        const list = document.querySelector(`[data-list="${key}"]`);
        if (!list) return;
        list.innerHTML = '';
        Array.from(input.files).forEach(file => {
            const li = document.createElement('li');
            li.textContent = file.name;
            list.appendChild(li);
        });
    });
});
