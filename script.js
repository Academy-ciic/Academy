// ===== Course Data =====
const courses = [
    {
        title: 'Python for Data Science',
        desc: 'Complete course from basics to machine learning and data visualization.',
        lessons: 48, hours: 36, students: '12,450', rating: '4.9',
        instructor: 'Dr. John Davis',
        gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/></svg>'
    },
    {
        title: 'Arduino & IoT Masterclass',
        desc: 'Build smart devices, sensors, and connected systems from scratch.',
        lessons: 42, hours: 30, students: '8,320', rating: '4.8',
        instructor: 'Prof. Sarah Chen',
        gradient: 'linear-gradient(135deg, #06b6d4, #0891b2)',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M9 9h.01M15 9h.01M9 15h6"/></svg>'
    },
    {
        title: 'Professional CAD Design',
        desc: 'Master industry-standard CAD software for product and mechanical design.',
        lessons: 56, hours: 42, students: '6,890', rating: '4.9',
        instructor: 'Alex Morgan',
        gradient: 'linear-gradient(135deg, #f59e0b, #d97706)',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/></svg>'
    },
    {
        title: '3D Printing Complete Guide',
        desc: 'From setup to advanced techniques, slicing, materials and post-processing.',
        lessons: 35, hours: 24, students: '5,120', rating: '4.7',
        instructor: 'Mike Rodriguez',
        gradient: 'linear-gradient(135deg, #10b981, #059669)',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="6" width="12" height="12" rx="1"/><path d="M6 18v3h12v-3M9 6V3h6v3"/></svg>'
    },
    {
        title: 'Executive Public Speaking',
        desc: 'Master the art of presenting with confidence to any audience size.',
        lessons: 28, hours: 18, students: '9,450', rating: '4.9',
        instructor: 'Dr. Lisa Park',
        gradient: 'linear-gradient(135deg, #ec4899, #be185d)',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8"/></svg>'
    },
    {
        title: 'Leadership & Team Management',
        desc: 'Develop essential skills to build and lead high-performing teams.',
        lessons: 32, hours: 22, students: '7,890', rating: '4.8',
        instructor: 'James Wilson',
        gradient: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>'
    }
];

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    renderCourses();
    initForms();
    initNavigation();
});

// ===== Render Courses =====
function renderCourses() {
    const grid = document.getElementById('coursesGrid');
    if (!grid) return;

    grid.innerHTML = courses.map((c, i) => `
        <div class="course-card" onclick="showCourseModal(${i})">
            <div class="course-icon" style="background: ${c.gradient}">
                ${c.icon}
            </div>
            <h3>${c.title}</h3>
            <p>${c.desc}</p>
            <div class="course-meta">
                <span>⭐ ${c.rating}</span>
                <span>${c.students} students</span>
                <span>${c.hours}h</span>
            </div>
            <button class="course-btn">View Course</button>
        </div>
    `).join('');
}

// ===== Navigation =====
function initNavigation() {
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
            e.preventDefault();
            const target = document.querySelector(a.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth' });
        });
    });
}

// ===== Forms =====
function initForms() {
    const form = document.getElementById('ctaForm');
    if (form) {
        form.addEventListener('submit', e => {
            e.preventDefault();
            showSuccessModal();
            form.reset();
        });
    }
}

// ===== Modal =====
function showCourseModal(index) {
    const c = courses[index];
    const modal = document.getElementById('modal');
    const content = document.getElementById('modalContent');
    content.innerHTML = `
        <div class="course-icon" style="background:${c.gradient};width:60px;height:60px;border-radius:14px;margin:0 auto 20px;display:flex;align-items:center;justify-content:center;">${c.icon.replace('currentColor', 'white')}</div>
        <h3 style="font-size:1.4rem;margin-bottom:12px;">${c.title}</h3>
        <p style="color:rgba(255,255,255,0.6);margin-bottom:20px;">${c.desc}</p>
        <div style="display:flex;justify-content:center;gap:20px;font-size:0.9rem;color:rgba(255,255,255,0.5);margin-bottom:24px;">
            <span>⭐ ${c.rating}</span>
            <span>${c.students} students</span>
            <span>${c.hours} hours</span>
        </div>
        <p style="color:rgba(255,255,255,0.5);font-size:0.9rem;margin-bottom:24px;">Instructor: ${c.instructor}</p>
        <button class="btn-glow" onclick="closeModal()" style="width:100%;">Join Waitlist</button>
    `;
    modal.classList.add('active');
}

function showSuccessModal() {
    const modal = document.getElementById('modal');
    const content = document.getElementById('modalContent');
    content.innerHTML = `
        <div class="modal-icon">🎉</div>
        <h3 style="font-size:1.5rem;margin-bottom:12px;">You're on the list!</h3>
        <p style="color:rgba(255,255,255,0.6);margin-bottom:24px;">We'll notify you when we launch.</p>
        <button class="btn-glow" onclick="closeModal()" style="width:100%;">Awesome!</button>
    `;
    modal.classList.add('active');
}

function closeModal() {
    document.getElementById('modal').classList.remove('active');
}

document.addEventListener('click', e => {
    if (e.target.classList.contains('modal')) closeModal();
});
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
});
