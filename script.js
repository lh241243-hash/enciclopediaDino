// ========== DATOS DE DINOSAURIOS ==========
const dinoDetails = {
    trex: {
        name: 'Tyrannosaurus Rex',
        scientific: 'Tyrannosaurus rex',
        img: 'https://lh3.googleusercontent.com/d/1K9M49KgUlZAHzWkIg3_xwItTzTzBNaxV',
        period: 'Cretácico Tardío (68–66 M.a.)',
        location: 'Norteamérica',
        diet: 'Carnívoro',
        length: '12 metros',
        weight: '8 toneladas',
        speed: '~20 km/h',
        facts: 'Tenía la mordida más poderosa de cualquier animal terrestre: 6 toneladas de fuerza. Sus brazos, aunque pequeños, eran capaces de levantar 200 kg cada uno. Murió en la extinción del Cretácico–Paleógeno hace 66 millones de años.'
    },
    velociraptor: {
        name: 'Velociraptor',
        scientific: 'Velociraptor mongoliensis',
        img: 'https://lh3.googleusercontent.com/d/1qTR0tdR1PJ64Wq3gvhehXZWuVnLMGysa',
        period: 'Cretácico Tardío (75–71 M.a.)',
        location: 'Mongolia, Asia',
        diet: 'Carnívoro',
        length: '1.8 metros',
        weight: '15 kilogramos',
        speed: '~40 km/h',
        facts: 'Era mucho más pequeño que en Jurassic Park: del tamaño de un pavo. Tenía plumas y era un cazador inteligente que probablemente operaba en grupos. La garra en hoz de su segundo dedo se usaba para inmovilizar presas.'
    },
    spinosaurus: {
        name: 'Spinosaurus',
        scientific: 'Spinosaurus aegyptiacus',
        img: 'https://lh3.googleusercontent.com/d/12FblK-_sdNMnYGLQZu0WL1rWoIOFZU9C',
        period: 'Cretácico (112–93 M.a.)',
        location: 'Norte de África',
        diet: 'Carnívoro / Piscívoro',
        length: '15 metros',
        weight: '10 toneladas',
        speed: '~15 km/h',
        facts: 'El carnívoro terrestre más grande conocido, superando al T-Rex en longitud. Tenía una vela dorsal de hasta 2 metros y pasaba largos períodos en el agua cazando peces. Sus extremidades traseras cortas sugieren adaptación semiacuática.'
    },
    allosaurus: {
        name: 'Allosaurus',
        scientific: 'Allosaurus fragilis',
        img: 'https://lh3.googleusercontent.com/d/1tXUf0GAHHoMMuXoC2HrLkrfEiCYeMo7Y',
        period: 'Jurásico Tardío (155–145 M.a.)',
        location: 'Norteamérica y Europa',
        diet: 'Carnívoro',
        length: '8.5 metros',
        weight: '2.3 toneladas',
        speed: '~30 km/h',
        facts: 'El gran depredador del Jurásico tardío. Podía abrir sus mandíbulas extraordinariamente para impactar la presa como un hacha. Fósiles muestran evidencias de caza de grandes saurópodos.'
    },
    carnotaurus: {
        name: 'Carnotaurus',
        scientific: 'Carnotaurus sastrei',
        img: 'https://lh3.googleusercontent.com/d/15jppr1wQV044Hqa7dFQZfG3dCtg9u3fO',
        period: 'Cretácico Tardío (71–69 M.a.)',
        location: 'Patagonia, Argentina',
        diet: 'Carnívoro',
        length: '8 metros',
        weight: '2 toneladas',
        speed: '~50 km/h',
        facts: 'Poseía dos cuernos óseos sobre los ojos, únicos entre los terópodos. Su nombre significa "toro carnívoro". Con patas traseras extremadamente largas, era uno de los carnívoros bípedos más veloces del Cretácico.'
    },
    dilophosaurus: {
        name: 'Dilophosaurus',
        scientific: 'Dilophosaurus wetherilli',
        img: 'https://lh3.googleusercontent.com/d/1LA6bGfrM4fJHU3hSwRTRw1afrJXQxkZz',
        period: 'Jurásico Temprano (193 M.a.)',
        location: 'Norteamérica',
        diet: 'Carnívoro',
        length: '7 metros',
        weight: '400 kilogramos',
        speed: '~35 km/h',
        facts: 'Uno de los primeros grandes depredadores del Jurásico. Sus dos crestas paralelas eran probablemente para exhibición o reconocimiento. Contrario a Jurassic Park, no hay evidencia de que escupiera veneno ni tuviera una gola expandible.'
    },
    triceratops: {
        name: 'Triceratops',
        scientific: 'Triceratops horridus',
        img: 'https://lh3.googleusercontent.com/d/1D1_124oZTJFxh240TCiww49sNUA-TaJJ',
        period: 'Cretácico Tardío (68–66 M.a.)',
        location: 'Norteamérica',
        diet: 'Herbívoro',
        length: '9 metros',
        weight: '12 toneladas',
        speed: '~25 km/h',
        facts: 'Sus tres cuernos (dos sobre los ojos y uno en el hocico) podían medir hasta 1 metro. La enorme gola ósea servía para termorregulación, defensa y exhibición sexual. Convivió directamente con el T-Rex y era su presa más peligrosa.'
    },
    brachiosaurus: {
        name: 'Brachiosaurus',
        scientific: 'Brachiosaurus altithorax',
        img: 'https://lh3.googleusercontent.com/d/1tYjfVqxkoHvhMzXfjTkah2qGmY6t8x28',
        period: 'Jurásico Tardío (154–150 M.a.)',
        location: 'Norteamérica y África',
        diet: 'Herbívoro',
        length: '26 metros',
        weight: '56 toneladas',
        speed: '~10 km/h',
        facts: 'Sus patas delanteras eran más largas que las traseras, lo que le daba una postura inclinada hacia adelante como una jirafa. Podía alcanzar follaje a 13 metros de altura. Necesitaba consumir cientos de kilogramos de vegetación al día.'
    },
    stegosaurus: {
        name: 'Stegosaurus',
        scientific: 'Stegosaurus stenops',
        img: 'https://lh3.googleusercontent.com/d/1bcJBkS0YcX0-z6GzcgWFNs4LGHPlCh2f',
        period: 'Jurásico Tardío (155–150 M.a.)',
        location: 'Norteamérica y Europa',
        diet: 'Herbívoro',
        length: '9 metros',
        weight: '5 toneladas',
        speed: '~7 km/h',
        facts: 'Tenía un cerebro del tamaño de una nuez (80 gramos) para un cuerpo de 5 toneladas. Las 17 placas óseas dorsales cambiaban de color para comunicación y regulación térmica. Su cola de cuatro púas (thagomizer) era un arma formidable.'
    },
    ankylosaurus: {
        name: 'Ankylosaurus',
        scientific: 'Ankylosaurus magniventris',
        img: 'https://lh3.googleusercontent.com/d/1YS09mVBCTb7qT0b1-5io-xhdOKRaDR_B',
        period: 'Cretácico Tardío (68–66 M.a.)',
        location: 'Norteamérica',
        diet: 'Herbívoro',
        length: '8 metros',
        weight: '6 toneladas',
        speed: '~10 km/h',
        facts: 'El dinosaurio más blindado conocido: incluso sus párpados tenían huesos dérmicos. Su mazo caudal de hueso fundido pesaba más de 50 kg y podía fracturar los huesos de cualquier depredador que se acercara.'
    },
    diplodocus: {
        name: 'Diplodocus',
        scientific: 'Diplodocus carnegii',
        img: 'https://lh3.googleusercontent.com/d/16YDBd5gEgKjO4R7bKROKNyVrSu3StIRx',
        period: 'Jurásico Tardío (154–152 M.a.)',
        location: 'Norteamérica',
        diet: 'Herbívoro',
        length: '33 metros',
        weight: '15 toneladas',
        speed: '~15 km/h',
        facts: 'Uno de los dinosaurios más largos conocidos gracias a su extensísima cola, que representaba más de la mitad de su longitud total. Esta cola terminaba en un "látigo" que podía superar la barrera del sonido al agitarse.'
    },
    parasaurolophus: {
        name: 'Parasaurolophus',
        scientific: 'Parasaurolophus walkeri',
        img: 'https://lh3.googleusercontent.com/d/1y_weohBFYyFpvFCDhfednVog355t1j9u',
        period: 'Cretácico Tardío (76–73 M.a.)',
        location: 'Norteamérica',
        diet: 'Herbívoro',
        length: '10 metros',
        weight: '3.5 toneladas',
        speed: '~25 km/h',
        facts: 'Su cresta hueca de 1.8 metros funcionaba como una cámara de resonancia para emitir sonidos de baja frecuencia. Podía comunicarse a grandes distancias con su manada. El tono exacto de su "voz" fue reconstruido científicamente en 1997.'
    },
    pteranodon: {
        name: 'Pteranodon',
        scientific: 'Pteranodon longiceps',
        img: 'https://lh3.googleusercontent.com/d/11URSf9izfly41GyCfC8WLW-xC-Iz833G',
        period: 'Cretácico Tardío (86–84 M.a.)',
        location: 'Norteamérica (interior del mar de Niobrara)',
        diet: 'Piscívoro',
        length: 'Envergadura: 7 m',
        weight: '25 kilogramos',
        speed: '~90 km/h en vuelo',
        facts: 'Técnicamente no era un dinosaurio sino un pterosaurio estrechamente emparentado. Sin dientes en su largo pico, pescaba en vuelo rasante. Volaba largas distancias sobre océanos interiores, similar a las actuales fragatas.'
    },
    quetzalcoatlus: {
        name: 'Quetzalcoatlus',
        scientific: 'Quetzalcoatlus northropi',
        img: 'https://lh3.googleusercontent.com/d/1ASbvwV8EKd2sFEq6LrSfHlERpJLuGAGh',
        period: 'Cretácico Tardío (68–66 M.a.)',
        location: 'Norteamérica',
        diet: 'Carnívoro oportunista',
        length: 'Envergadura: 12 m',
        weight: '250 kilogramos',
        speed: '~110 km/h en vuelo',
        facts: 'El animal volador más grande de todos los tiempos. Al posarse, era tan alto como una jirafa (5 metros). Podía despegar desde el suelo mediante una impulsión cuadrúpeda y volar a más de 100 km/h en largas migraciones.'
    },
    mosasaurus: {
        name: 'Mosasaurus',
        scientific: 'Mosasaurus hoffmannii',
        img: 'https://lh3.googleusercontent.com/d/1VrU78FNoYIe37xUwogcMN_CtEKk5gmPl',
        period: 'Cretácico Tardío (70–66 M.a.)',
        location: 'Océanos globales',
        diet: 'Carnívoro marino',
        length: '17 metros',
        weight: '15 toneladas',
        speed: '~15 km/h en agua',
        facts: 'No era un dinosaurio sino un reptil marino emparentado con los lagartos y las serpientes actuales. Poseía dos filas de dientes en el paladar y una mandíbula doble articulada para engullir presas grandes enteras.'
    },
    plesiosaurus: {
        name: 'Plesiosaurus',
        scientific: 'Plesiosaurus dolichodeirus',
        img: 'https://lh3.googleusercontent.com/d/1PjKrgHKT7WjVIbbIEKiWnEQWKivB2tJ7',
        period: 'Jurásico Temprano (199–175 M.a.)',
        location: 'Europa',
        diet: 'Piscívoro',
        length: '3.5 metros',
        weight: '450 kilogramos',
        speed: '~10 km/h en agua',
        facts: 'Su cuello representaba más de la mitad de su longitud total, con hasta 40 vértebras. Las cuatro aletas le daban gran maniobrabilidad. Su silueta inspiró leyendas de monstruos lacustres en varias culturas europeas.'
    }
};

// ========== DATOS DEL QUIZ ==========
const quizData = [
    {
        question: "¿Cuál era el dinosaurio carnívoro terrestre más grande conocido?",
        options: ["Tyrannosaurus Rex", "Spinosaurus", "Allosaurus", "Velociraptor"],
        correct: 1,
        img: 'https://lh3.googleusercontent.com/d/1PjKrgHKT7WjVIbbIEKiWnEQWKivB2tJ7'
    },
    {
        question: "¿En qué período geológico vivió el Stegosaurus?",
        options: ["Triásico", "Jurásico", "Cretácico", "Devónico"],
        correct: 1,
        img: 'ttps://lh3.googleusercontent.com/d/16YDBd5gEgKjO4R7bKROKNyVrSu3StIRx'
    },
    {
        question: "¿Qué dinosaurio tenía tres cuernos en el rostro?",
        options: ["Ankylosaurus", "Parasaurolophus", "Triceratops", "Brachiosaurus"],
        correct: 2,
        img: 'https://lh3.googleusercontent.com/d/1YS09mVBCTb7qT0b1-5io-xhdOKRaDR_B'
    },
    {
        question: "¿Cuál fue la envergadura del Quetzalcoatlus?",
        options: ["5 metros", "8 metros", "12 metros", "20 metros"],
        correct: 2,
        img: 'https://lh3.googleusercontent.com/d/1tYjfVqxkoHvhMzXfjTkah2qGmY6t8x28'
    },
    {
        question: "¿Cuál es la teoría más aceptada sobre la extinción masiva de dinosaurios?",
        options: ["Solo erupción volcánica", "Solo impacto de meteorito", "Solo cambio climático", "Combinación de múltiples factores"],
        correct: 3,
        img: 'https://lh3.googleusercontent.com/d/15jppr1wQV044Hqa7dFQZfG3dCtg9u3fO'
    },
    {
        question: "¿El Velociraptor real era aproximadamente del tamaño de...?",
        options: ["Un pavo grande", "Un caballo", "Un elefante", "Un perro pequeño"],
        correct: 0,
        img: 'https://lh3.googleusercontent.com/d/1K9M49KgUlZAHzWkIg3_xwItTzTzBNaxV'
    },
    {
        question: "¿En qué continente se encontraron los primeros fósiles de Spinosaurus?",
        options: ["Norteamérica", "Asia", "África", "Europa"],
        correct: 2,
        img: 'https://lh3.googleusercontent.com/d/1y_weohBFYyFpvFCDhfednVog355t1j9u'
    },
    {
        question: "¿Qué dinosaurio poseía un mazo óseo al final de la cola?",
        options: ["Diplodocus", "Ankylosaurus", "Brachiosaurus", "Parasaurolophus"],
        correct: 1,
        img: 'hhttps://lh3.googleusercontent.com/d/1YS09mVBCTb7qT0b1-5io-xhdOKRaDR_B'
    }
];

let currentQuestion = 0;
let score = 0;

// ========== INICIALIZACIÓN ==========
document.addEventListener('DOMContentLoaded', () => {
    // Ocultar loader
    setTimeout(() => {
        const loader = document.getElementById('pageLoader');
        if (loader) loader.classList.add('hidden');
    }, 800);

    initNavigation();
    initDinoCards();
    initModal();
    loadQuestion();
    document.getElementById('totalQ').textContent = quizData.length;
    document.getElementById('nextBtn').addEventListener('click', nextQuestion);
});

// ========== NAVEGACIÓN ==========
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            const sectionId = link.dataset.section;
            document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    window.addEventListener('scroll', highlightNavOnScroll);
}

function highlightNavOnScroll() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    let current = '';

    sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 120) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.dataset.section === current) link.classList.add('active');
    });
}

// ========== TARJETAS ==========
function initDinoCards() {
    document.querySelectorAll('.dino-card').forEach(card => {
        card.addEventListener('click', () => {
            const key = card.dataset.dino;
            if (key && dinoDetails[key]) openDinoModal(key);
        });
    });
}

// ========== MODAL ==========
function initModal() {
    const modal   = document.getElementById('dinoModal');
    const closeBtn = document.getElementById('closeModal');

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
    });
}

function openDinoModal(key) {
    const dino  = dinoDetails[key];
    const modal = document.getElementById('dinoModal');

    // Imagen de cabecera
    document.getElementById('modalImg').src = dino.img;
    document.getElementById('modalImg').alt = dino.name;
    document.getElementById('modalTitle').textContent = dino.name;
    document.getElementById('modalScientific').textContent = dino.scientific;

    // Cuerpo
    document.getElementById('modalBody').innerHTML = `
        <div class="modal-stats-grid">
            <div class="modal-stat-item">
                <i class="fas fa-calendar-alt"></i>
                <div class="msi-label">Período</div>
                <div class="msi-value">${dino.period.split(' (')[0]}</div>
            </div>
            <div class="modal-stat-item">
                <i class="fas fa-globe-americas"></i>
                <div class="msi-label">Región</div>
                <div class="msi-value">${dino.location}</div>
            </div>
            <div class="modal-stat-item">
                <i class="fas fa-drumstick-bite"></i>
                <div class="msi-label">Dieta</div>
                <div class="msi-value">${dino.diet}</div>
            </div>
            <div class="modal-stat-item">
                <i class="fas fa-ruler-horizontal"></i>
                <div class="msi-label">Longitud</div>
                <div class="msi-value">${dino.length}</div>
            </div>
            <div class="modal-stat-item">
                <i class="fas fa-weight-hanging"></i>
                <div class="msi-label">Peso</div>
                <div class="msi-value">${dino.weight}</div>
            </div>
            <div class="modal-stat-item">
                <i class="fas fa-tachometer-alt"></i>
                <div class="msi-label">Velocidad</div>
                <div class="msi-value">${dino.speed}</div>
            </div>
        </div>
        <div class="modal-fact">
            <strong>Dato paleontológico</strong>
            ${dino.facts}
        </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('dinoModal').classList.remove('active');
    document.body.style.overflow = '';
}

// ========== QUIZ ==========
function loadQuestion() {
    const q = quizData[currentQuestion];

    document.getElementById('questionText').textContent = q.question;
    document.getElementById('currentQ').textContent = currentQuestion + 1;

    // Imagen del panel
    const panelImg = document.getElementById('quizPanelImg');
    if (panelImg && q.img) {
        panelImg.style.opacity = 0;
        setTimeout(() => {
            panelImg.src = q.img;
            panelImg.onload = () => { panelImg.style.opacity = 1; };
        }, 200);
    }

    // Barra de progreso
    const fill = document.getElementById('progressFill');
    if (fill) fill.style.width = ((currentQuestion / quizData.length) * 100) + '%';

    // Opciones
    const optionsHTML = q.options.map((opt, i) =>
        `<button class="option" data-index="${i}">${opt}</button>`
    ).join('');
    document.getElementById('optionsContainer').innerHTML = optionsHTML;

    document.getElementById('resultText').classList.remove('show');
    document.getElementById('nextBtn').style.display = 'none';

    document.querySelectorAll('.option').forEach(opt => {
        opt.addEventListener('click', function() {
            checkAnswer(parseInt(this.dataset.index));
        });
    });
}

function checkAnswer(selected) {
    const q = quizData[currentQuestion];
    const options = document.querySelectorAll('.option');

    options.forEach((opt, i) => {
        opt.style.pointerEvents = 'none';
        if (i === q.correct) opt.classList.add('correct');
        if (i === selected && selected !== q.correct) opt.classList.add('wrong');
    });

    const result = document.getElementById('resultText');
    result.classList.add('show');

    if (selected === q.correct) {
        result.textContent = 'Correcto — excelente conocimiento paleontológico.';
        result.style.color = '#2e7d32';
        result.style.background = '#e8f5e9';
        score++;
        document.getElementById('scoreDisplay').textContent = score;
    } else {
        result.innerHTML = `Incorrecto. La respuesta correcta es: <strong>${q.options[q.correct]}</strong>`;
        result.style.color = '#c0392b';
        result.style.background = '#fde8e8';
    }

    document.getElementById('nextBtn').style.display = 'inline-flex';
}

function nextQuestion() {
    currentQuestion++;
    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showQuizResults();
    }
}

function showQuizResults() {
    const fill = document.getElementById('progressFill');
    if (fill) fill.style.width = '100%';

    let grade, message;
    if (score >= 7) {
        grade = 'Paleontólogo Experto';
        message = 'Dominas la biología y la historia de los dinosaurios con precisión científica.';
    } else if (score >= 5) {
        grade = 'Explorador del Mesozoico';
        message = 'Buen conocimiento general. Sigue leyendo para perfeccionar tu expertise.';
    } else if (score >= 3) {
        grade = 'Aficionado Prometedor';
        message = 'Base sólida. Explora las fichas de cada especie para aprender más.';
    } else {
        grade = 'Principiante Curioso';
        message = 'El mundo del Mesozoico te espera. Revisa la enciclopedia y vuelve a intentarlo.';
    }

    const quiz = document.querySelector('.quiz');
    quiz.innerHTML = `
        <div style="text-align:center; padding: 1rem 0;">
            <div style="font-family:var(--font-display); font-size:0.75rem; letter-spacing:0.25em; text-transform:uppercase; color:var(--terracotta); margin-bottom:0.6rem;">Resultado final</div>
            <div style="font-family:var(--font-title); font-size:3rem; color:var(--earth); font-weight:900; line-height:1; margin-bottom:0.5rem;">${score}<span style="font-size:1.5rem; color:var(--text-muted);">/${quizData.length}</span></div>
            <div style="font-family:var(--font-title); font-size:1.4rem; color:var(--earth); font-weight:700; margin-bottom:0.8rem;">${grade}</div>
            <p style="color:var(--text-muted); font-style:italic; max-width:380px; margin:0 auto 2rem;">${message}</p>
            <button class="btn" onclick="resetQuiz()">
                <i class="fas fa-redo"></i> Reintentar Quiz
            </button>
        </div>
    `;
}

function resetQuiz() {
    currentQuestion = 0;
    score = 0;

    const quiz = document.querySelector('.quiz');
    quiz.innerHTML = `
        <div class="quiz-progress-bar"><div class="quiz-progress-fill" id="progressFill"></div></div>
        <p class="question" id="questionText"></p>
        <div class="options" id="optionsContainer"></div>
        <p class="result" id="resultText"></p>
        <div class="quiz-footer">
            <span class="quiz-counter">Pregunta <span id="currentQ">1</span> / <span id="totalQ">${quizData.length}</span></span>
            <button class="btn" id="nextBtn" style="display:none;">Siguiente <i class="fas fa-arrow-right"></i></button>
        </div>
    `;

    document.getElementById('scoreDisplay').textContent = 0;
    document.getElementById('nextBtn').addEventListener('click', nextQuestion);
    loadQuestion();
}
// ========================================
// MEJORAS DIDÁCTICAS - NUEVAS FUNCIONES
// (Agregar al final del archivo JS existente)
// ========================================

// Datos curiosos rotativos (manteniendo los mismos dinosaurios)
const curiosities = [
    "🦖 El Tyrannosaurus Rex vivió más cerca en el tiempo de los humanos que del Stegosaurus. ¡Hay 65 millones de años entre ellos!",
    "🦕 El Brachiosaurus necesitaba comer cientos de kilogramos de plantas al día para sobrevivir.",
    "🧠 El Stegosaurus tenía un cerebro del tamaño de una nuez, ¡solo 80 gramos para 5 toneladas de cuerpo!",
    "🏃 El Velociraptor era mucho más pequeño que en las películas: ¡del tamaño de un pavo!",
    "🌊 El Mosasaurus no era un dinosaurio, sino un reptil marino emparentado con los lagartos actuales.",
    "🎵 El Parasaurolophus usaba su cresta como un instrumento musical para comunicarse con su manada.",
    "🛡️ El Ankylosaurus tenía párpados blindados, ¡era un tanque viviente!",
    "🦅 El Quetzalcoatlus era el animal volador más grande de la historia, ¡tan alto como una jirafa!",
    "🔪 El Carnotaurus corría a 50 km/h, uno de los dinosaurios carnívoros más veloces.",
    "👁️ El Tyrannosaurus Rex tenía visión excelente, mejor que la de un águila moderna."
];

// Datos para la barra educativa flotante
const educationalFacts = [
    "🦖 El T-Rex tenía la mordida más poderosa de cualquier animal terrestre",
    "🦕 El Brachiosaurus medía 26 metros, ¡como una cancha de tenis!",
    "🦅 El Quetzalcoatlus era tan alto como una jirafa en tierra",
    "🧠 El Stegosaurus tenía un cerebro de solo 80 gramos",
    "🌊 El Mosasaurus dominaba los océanos del Cretácico",
    "🎵 El Parasaurolophus podía emitir sonidos de baja frecuencia",
    "🏃 El Velociraptor era muy ágil y cazaba en manada",
    "🔪 El Carnotaurus era uno de los carnívoros más veloces",
    "🛡️ El Ankylosaurus era un dinosaurio acorazado",
    "📏 El Diplodocus medía hasta 33 metros de largo"
];

let factIndex = 0;
let curiosityIndex = 0;

// Rotar datos en la barra educativa
function rotateEducationalFact() {
    const factElement = document.getElementById('rotatingFact');
    if (factElement) {
        factIndex = (factIndex + 1) % educationalFacts.length;
        factElement.style.opacity = '0';
        setTimeout(() => {
            factElement.textContent = educationalFacts[factIndex];
            factElement.style.opacity = '1';
        }, 500);
    }
}

// Rotar curiosidades en el panel
function rotateCuriosity() {
    const curiosityElement = document.getElementById('curiosityText');
    if (curiosityElement) {
        curiosityIndex = (curiosityIndex + 1) % curiosities.length;
        curiosityElement.style.opacity = '0';
        setTimeout(() => {
            curiosityElement.textContent = curiosities[curiosityIndex];
            curiosityElement.style.opacity = '1';
        }, 500);
    }
}

// Iniciar rotaciones si los elementos existen
document.addEventListener('DOMContentLoaded', () => {
    // Iniciar rotación de datos educativos (cada 8 segundos)
    if (document.getElementById('rotatingFact')) {
        setInterval(rotateEducationalFact, 8000);
    }
    
    // Iniciar rotación de curiosidades (cada 12 segundos)
    if (document.getElementById('curiosityText')) {
        setInterval(rotateCuriosity, 12000);
    }
});