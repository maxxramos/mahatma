/* ============================================================
   MAHATMA CENTRO ESTÉTICO — script.js
   ============================================================ */

/* ======================== SERVICE DATA ======================== */
const serviceData = {
    masaje_terapeutico: {
        icon: '<i class="fa-solid fa-hand-sparkles"></i>',
        title: 'Masaje Terapéutico',
        desc: `El masaje terapéutico es una técnica manual especializada orientada al alivio del dolor, la recuperación muscular y el bienestar general del cuerpo.

A través de maniobras específicas de presión, fricción y movilización, se trabaja sobre contracturas, tensiones acumuladas y puntos gatillo, logrando resultados notables desde las primeras sesiones.

<strong>¿Qué tratamos?</strong>
• Contracturas cervicales, dorsales y lumbares
• Dolor crónico y agudo de origen muscular
• Rigidez articular y limitación de movilidad
• Estrés físico acumulado
• Migrañas y cefaleas tensionales
• Recuperación post-esfuerzo

<strong>¿Cómo funciona?</strong>
Cada sesión comienza con una evaluación del estado muscular, adaptando las técnicas a tus necesidades específicas para garantizar el mayor alivio posible.

El resultado: un cuerpo más libre, liviano y en equilibrio.`
    },
    masaje_descontracturante: {
        icon: '<i class="fa-solid fa-hands"></i>',
        title: 'Masaje Descontracturante',
        desc: `El masaje descontracturante actúa directamente sobre las contracturas musculares, esas tensiones profundas que se acumulan en espalda, cuello y hombros debido al estrés, la mala postura o el sobresfuerzo.

Mediante técnicas de presión profunda y trabajo sobre puntos gatillo, se logra liberar la tensión muscular, restaurar la circulación y devolver al cuerpo su movilidad natural.

<strong>Beneficios:</strong>
• Liberación de contracturas profundas
• Alivio inmediato del dolor muscular
• Mejora de la movilidad articular
• Reducción de la inflamación
• Relajación del sistema nervioso
• Bienestar duradero desde las primeras sesiones

<strong>¿Para quién es ideal?</strong>
Para personas que pasan largas horas sentadas, quienes trabajan con carga física o cualquier persona que siente rigidez y dolor muscular persistente.

Una sesión puede cambiar cómo te sentís el resto de la semana.`
    },
    masaje_relajante: {
        icon: '<i class="fa-solid fa-spa"></i>',
        title: 'Masaje Relajante',
        desc: `El masaje relajante es una experiencia de bienestar total. Diseñado para desconectar del ritmo acelerado del día a día, trabaja sobre todo el cuerpo con movimientos suaves, rítmicos y envolventes que invitan a la calma.

Más que un tratamiento físico, es un momento de reconexión con vos mismo/a: un espacio donde el cuerpo y la mente encuentran el equilibrio que tanto necesitan.

<strong>¿Qué produce?</strong>
• Reducción del estrés y la ansiedad
• Liberación de endorfinas naturales
• Mejora de la calidad del sueño
• Disminución de la tensión muscular general
• Sensación de ligereza y bienestar profundo
• Equilibrio del sistema nervioso

<strong>¿Cuándo ir?</strong>
Cuando sentís que necesitás un momento para vos, cuando el ritmo de vida te supera o simplemente porque te lo merecés.

Salís renovada. Siempre.`
    },
    piedras_calientes: {
        icon: '<i class="fa-solid fa-fire"></i>',
        title: 'Masaje con Piedras Calientes',
        desc: `El masaje con piedras calientes es una de las técnicas más completas y envolventes que existen. Las piedras volcánicas basálticas, calentadas a temperatura óptima, se aplican sobre los puntos de tensión del cuerpo y se utilizan como extensión de las manos para trabajar los tejidos en profundidad.

El calor penetra en los músculos de forma progresiva, liberando tensiones que el masaje convencional difícilmente alcanza.

<strong>Beneficios:</strong>
• Relajación muscular profunda y duradera
• Mejora de la circulación sanguínea
• Alivio del dolor articular y muscular crónico
• Reducción del estrés y la fatiga
• Activación del metabolismo celular
• Sensación de calma total

<strong>Experiencia única:</strong>
La combinación del calor, el aroma del espacio y las técnicas aplicadas crea una experiencia sensorial inigualable. Perfecta para un mimo especial o para tratar dolores crónicos con delicadeza.`
    },
    drenaje_linfatico: {
        icon: '<i class="fa-solid fa-droplet"></i>',
        title: 'Drenaje Linfático',
        desc: `El drenaje linfático manual es una técnica suave y rítmica que estimula el sistema linfático para facilitar la eliminación de toxinas, exceso de líquidos y desechos metabólicos del organismo.

A través de movimientos precisos y de baja presión que siguen el recorrido del sistema linfático, se activa la circulación de la linfa, favoreciendo la desinflamación y el bienestar general.

<strong>¿Para qué sirve?</strong>
• Reducción de la retención de líquidos y el edema
• Desinflamación post-cirugía o post-parto
• Mejora de la piel (celulitis, piel de naranja)
• Refuerzo del sistema inmune
• Alivio de la pesadez en piernas
• Detox del organismo

<strong>¿Quién puede beneficiarse?</strong>
Cualquier persona, especialmente quienes sufren retención de líquidos, personas en recuperación post-operatoria, o quienes buscan un tratamiento detoxificante y suavizante.`
    },
    masaje_hawaiano: {
        icon: '<i class="fa-solid fa-water"></i>',
        title: 'Masaje Hawaiano (Lomi Lomi)',
        desc: `El Lomi Lomi es el masaje tradicional hawaiano, una técnica ancestral que trabaja el cuerpo como un todo: físico, emocional y espiritual. Sus movimientos son amplios, fluidos y ondulantes, inspirados en el movimiento de las olas del océano.

Más que un masaje, el Lomi Lomi es una ceremonia de liberación. Se trabaja con los antebrazos, las palmas y los codos en largos deslizamientos que abarcan todo el cuerpo de forma continua.

<strong>¿Qué trabajamos?</strong>
• Tensiones físicas acumuladas en todo el cuerpo
• Bloqueos emocionales y energéticos
• Estrés profundo y agotamiento mental
• Rigidez en espalda, hombros y caderas

<strong>Beneficios:</strong>
• Relajación profunda y liberación emocional
• Mejora de la circulación y flexibilidad
• Sensación de ligereza y fluidez corporal
• Reconexión con el propio cuerpo
• Bienestar holístico desde la primera sesión

Una experiencia transformadora para quienes buscan algo más que un simple masaje.`
    },
    masaje_deportivo: {
        icon: '<i class="fa-solid fa-person-running"></i>',
        title: 'Masaje Deportivo',
        desc: `El masaje deportivo es una herramienta fundamental para el rendimiento y la integridad física del deportista, tanto en la preparación previa como en la recuperación posterior al esfuerzo.

Diseñado para quienes practican deporte de forma regular, trabaja directamente sobre los grupos musculares más exigidos según la actividad física de cada persona.

<strong>Beneficios:</strong>
• Preparación muscular óptima pre-entrenamiento
• Reducción del tiempo de recuperación post-esfuerzo
• Prevención de lesiones musculares y tendinosas
• Mejora de la flexibilidad y rango de movimiento
• Eliminación de metabolitos (ácido láctico)
• Activación de la circulación y oxigenación muscular

<strong>¿Para quién es?</strong>
Para deportistas amateur y de alto rendimiento que quieren maximizar su desempeño físico y cuidar su cuerpo a largo plazo.

Invertir en tu recuperación es invertir en tu rendimiento.`
    },
    depilacion_laser: {
        icon: '<i class="fa-solid fa-bolt"></i>',
        title: 'Depilación Láser',
        desc: `La depilación láser es la solución definitiva para eliminar el vello de forma permanente y segura. Utilizamos tecnología de última generación que actúa sobre el folículo piloso, inhibiendo su crecimiento de manera progresiva y definitiva.

Es un tratamiento seguro, eficaz y con resultados visibles desde las primeras sesiones.

<strong>Zonas disponibles:</strong>
• Rostro (labio, mentón, patillas)
• Axilas y brazos
• Piernas completas o parciales
• Bikini y zona íntima completa
• Espalda y pecho
• Todas las zonas incluidas en nuestra promo especial

<strong>¿Cuántas sesiones se necesitan?</strong>
El número varía según el tipo de piel y vello, pero generalmente entre 6 y 10 sesiones son suficientes para una reducción permanente del 80 al 95% del vello.

Sin dolor, sin irritación, con resultados que duran toda la vida.`
    },
    electrodos: {
        icon: '<i class="fa-solid fa-plug"></i>',
        title: 'Electrodos (Electroterapia)',
        desc: `La electroterapia es una técnica terapéutica que utiliza corrientes eléctricas de baja y media frecuencia para tratar el dolor, estimular los músculos y acelerar la recuperación de tejidos.

Es una herramienta muy utilizada en fisioterapia y estética por su eficacia y versatilidad.

<strong>Aplicaciones terapéuticas:</strong>
• Alivio del dolor crónico y agudo
• Reducción de la inflamación
• Estimulación y rehabilitación muscular
• Tratamiento de contracturas profundas
• Aceleración de la recuperación post-lesión

<strong>Aplicaciones estéticas:</strong>
• Tonificación y definición muscular
• Reducción de celulitis y flacidez
• Mejora de la circulación localizada

Una técnica no invasiva, indolora y de alta efectividad que complementa perfectamente los tratamientos de masajes y estética corporal.`
    },
    ventosas: {
        icon: '<i class="fa-solid fa-circle-dot"></i>',
        title: 'Ventosas (Cupping)',
        desc: `Las ventosas o cupping therapy es una técnica milenaria de la medicina tradicional china que utiliza copas de succión para crear presión negativa sobre la piel. Este efecto de vacío eleva los tejidos, mejora la circulación y libera tensiones en profundidad.

Es especialmente efectiva para tratar dolores musculares y fasciales que no responden fácilmente a otras técnicas.

<strong>Beneficios:</strong>
• Liberación de adherencias en fascias y músculos
• Mejora notable de la circulación sanguínea y linfática
• Alivio del dolor crónico (espalda, cuello, ciática)
• Relajación profunda del sistema nervioso
• Efecto detoxificante sobre los tejidos
• Reducción de la celulitis

<strong>¿Es doloroso?</strong>
No. La sensación es de presión y ligero tirón. Las marcas circulares que pueden quedar son completamente normales y desaparecen en pocos días.

Una técnica poderosa con miles de años de historia y respaldo actual.`
    },
    reflexologia: {
        icon: '<i class="fa-solid fa-shoe-prints"></i>',
        title: 'Reflexología',
        desc: `La reflexología es una terapia holística que trabaja sobre los pies, donde se encuentran mapeados todos los órganos, glándulas y sistemas del cuerpo. A través de la estimulación de estos puntos reflejos, se promueve el equilibrio y la autocuración natural del organismo.

Es una técnica suave, profundamente relajante y con beneficios que van mucho más allá de los pies.

<strong>¿Qué beneficios tiene?</strong>
• Estimulación y equilibrio de órganos internos
• Reducción del estrés y la ansiedad
• Mejora del sueño y la energía vital
• Alivio de dolores de cabeza y migrañas
• Mejora del sistema digestivo y hormonal
• Activación de la circulación general

<strong>¿Para quién es?</strong>
Para cualquier persona que busque un tratamiento suave, relajante y holístico. Es especialmente recomendada para quienes tienen dolencias crónicas que no responden bien a tratamientos convencionales.

Cuidar los pies es cuidar todo el cuerpo.`
    },
    cosmetologia: {
        icon: '<i class="fa-solid fa-face-smile"></i>',
        title: 'Cosmetología',
        desc: `La cosmetología en Mahatma comprende una gama de tratamientos faciales y corporales con cosmética profesional, diseñados para mejorar la salud y apariencia de tu piel.

Trabajamos con productos de alta calidad, adaptados a cada tipo de piel y necesidad.

<strong>Tratamientos faciales:</strong>
• Limpieza facial profunda
• Hidratación intensiva y nutritiva
• Tratamiento antienvejecimiento
• Mejora de manchas y tono desigual
• Control del acné y poros dilatados
• Exfoliación y renovación celular

<strong>Tratamientos corporales:</strong>
• Hidratación corporal profunda
• Tratamientos reafirmantes
• Peeling y exfoliación corporal
• Aromaterapia con aceites esenciales

Cada tratamiento comienza con un análisis de tu tipo de piel para personalizar completamente la experiencia.

Tu piel merece el mejor cuidado. Nosotras te lo damos.`
    },
    auriculoterapia: {
        icon: '<i class="fa-solid fa-ear-listen"></i>',
        title: 'Auriculoterapia',
        desc: `La auriculoterapia es una técnica terapéutica que trabaja con puntos específicos ubicados en el pabellón auricular (la oreja). Basada en la medicina tradicional china, considera que la oreja contiene una representación completa del cuerpo humano desde donde es posible influir en el estado de diferentes órganos y funciones.

<strong>¿Para qué sirve?</strong>
• Manejo del dolor (crónico, articular, muscular)
• Ansiedad, insomnio y estrés
• Control del apetito y apoyo en dietas
• Dejar de fumar
• Equilibrio hormonal
• Dolores de cabeza y migrañas

<strong>¿Es doloroso?</strong>
No. La estimulación es muy suave y la mayoría de las personas lo viven como una experiencia muy relajante.

Una puerta pequeña con efectos grandes.`
    },
    reiki: {
        icon: '<i class="fa-solid fa-hands-praying"></i>',
        title: 'Reiki',
        desc: `El Reiki es una técnica de sanación energética de origen japonés que trabaja con la energía vital universal. A través de la imposición de manos sobre o cerca del cuerpo, la practicante canaliza energía hacia el receptor, favoreciendo el flujo natural de la energía vital y promoviendo la autocuración.

Es una práctica profundamente relajante y reconfortante, que actúa en los planos físico, emocional, mental y espiritual.

<strong>Beneficios:</strong>
• Reducción del estrés, la ansiedad y el agotamiento
• Alivio de dolores físicos y tensiones
• Liberación de bloqueos emocionales
• Mejora del sueño y la calidad de vida
• Sensación de paz, claridad y bienestar interior
• Equilibrio energético general

<strong>¿Qué esperar?</strong>
Una sesión tranquila, en un ambiente relajado. Muchas personas experimentan calor, hormigueos suaves o una profunda sensación de paz. Cada experiencia es única.

Cuando la energía fluye, el cuerpo sana.`
    },
    registros_akashicos: {
        icon: '<i class="fa-solid fa-book-open"></i>',
        title: 'Registros Akáshicos',
        desc: `Los Registros Akáshicos son, según la tradición espiritual, la memoria energética del alma: el registro de todo lo que ha sido, es y podría ser en el viaje de una persona a través del tiempo. Acceder a ellos permite comprender patrones repetitivos, bloqueos profundos y el propósito de vida desde una perspectiva más amplia.

<strong>¿Qué podés descubrir?</strong>
• Patrones de comportamiento repetitivos y su origen
• Bloqueos emocionales o energéticos profundos
• Propósito de vida y talentos del alma
• Relaciones kármicas y contratos del alma
• Claridad ante decisiones importantes
• Sanación de heridas emocionales antiguas

<strong>¿Para quién es?</strong>
Para quienes buscan respuestas más profundas, claridad en momentos de transición o quieren trabajar su desarrollo espiritual y personal.

Una lectura que puede cambiar la forma en que te ves a vos misma.`
    }
};

/* ======================== DOM REFERENCES ======================== */
const hamburger     = document.getElementById('hamburger');
const navLinks      = document.getElementById('navLinks');
const navbar        = document.getElementById('navbar');
const modalOverlay  = document.getElementById('modalOverlay');
const modalClose    = document.getElementById('modalClose');
const modalIcon     = document.getElementById('modalIcon');
const modalTitle    = document.getElementById('modalTitle');
const modalDesc     = document.getElementById('modalDesc');
const carouselTrack = document.getElementById('carouselTrack');
const prevBtn       = document.getElementById('prevBtn');
const nextBtn       = document.getElementById('nextBtn');
const dotsContainer = document.getElementById('carouselDots');

/* ======================== HAMBURGER MENU ======================== */
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
    });
});

/* ======================== NAVBAR ON SCROLL ======================== */
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

/* ======================== ACTIVE NAV LINK ON SCROLL ======================== */
const sections   = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 100;
    sections.forEach(section => {
        const top    = section.offsetTop;
        const height = section.offsetHeight;
        const id     = section.getAttribute('id');
        if (scrollY >= top && scrollY < top + height) {
            navAnchors.forEach(a => {
                a.classList.remove('active');
                if (a.getAttribute('href') === `#${id}`) a.classList.add('active');
            });
        }
    });
}, { passive: true });

/* ======================== SCROLL REVEAL ======================== */
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.08 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ======================== SERVICE MODALS ======================== */
function openModal(key) {
    const data = serviceData[key];
    if (!data) return;
    modalIcon.innerHTML    = data.icon;
    modalTitle.textContent = data.title;
    modalDesc.innerHTML    = data.desc.replace(/\n/g, '<br>');
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    modalClose.focus();
}

function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

document.querySelectorAll('.service-card[data-service]').forEach(card => {
    card.addEventListener('click', () => openModal(card.dataset.service));
});

modalClose.addEventListener('click', closeModal);

modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

/* ======================== REVIEWS CAROUSEL ======================== */
const cards       = Array.from(carouselTrack.querySelectorAll('.review-card'));
const totalSlides = cards.length;
let current = 0;
let autoplayInterval;

// Generate dots
cards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.classList.add('dot');
    dot.setAttribute('aria-label', `Ir a reseña ${i + 1}`);
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => {
        goToSlide(i);
        resetAutoplay();
    });
    dotsContainer.appendChild(dot);
});

const dots = Array.from(dotsContainer.querySelectorAll('.dot'));

function goToSlide(index) {
    const normalized = ((index % totalSlides) + totalSlides) % totalSlides;
    cards[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = normalized;
    cards[current].classList.add('active');
    dots[current].classList.add('active');
}

function startAutoplay() {
    autoplayInterval = setInterval(() => goToSlide(current + 1), 5000);
}

function resetAutoplay() {
    clearInterval(autoplayInterval);
    startAutoplay();
}

if (prevBtn) prevBtn.addEventListener('click', () => { goToSlide(current - 1); resetAutoplay(); });
if (nextBtn) nextBtn.addEventListener('click', () => { goToSlide(current + 1); resetAutoplay(); });

startAutoplay();

// Pause on hover
const carouselWrap = document.querySelector('.carousel-track-wrap');
if (carouselWrap) {
    carouselWrap.addEventListener('mouseenter', () => clearInterval(autoplayInterval));
    carouselWrap.addEventListener('mouseleave', () => startAutoplay());
}

// Touch / swipe support
let touchStartX = 0;
carouselTrack.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
}, { passive: true });

carouselTrack.addEventListener('touchend', (e) => {
    const delta = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(delta) > 40) {
        goToSlide(delta > 0 ? current + 1 : current - 1);
        resetAutoplay();
    }
}, { passive: true });

/* ======================== SMOOTH SCROLL (offset navbar) ======================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (href === '#') return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        const top = target.offsetTop - 72;
        window.scrollTo({ top, behavior: 'smooth' });
    });
});
