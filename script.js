// ===== Translations =====
const translations = {
    en: {
        nav_home: "Home", nav_skills: "Skills", nav_exp: "Experience", nav_edu: "Education", nav_contact: "Contact",
        hero_greeting: "Hello, I'm", hero_iam: "I'm a ",
        hero_desc: "Full-Stack Web Developer specializing in Frontend and Backend development with real-world experience from freelance projects and internships.",
        hero_contact: "Contact Me", hero_work: "View My Work",
        stat_projects: "Projects", stat_intern: "Internships", stat_tech: "Technologies",
        skills_title: "Technical Skills", skills_hardware: "Hardware & Services",
        hw1_t: "Hardware Troubleshooting", hw1_d: "Inspect, diagnose, repair PCs, Notebooks, peripherals and install CCTV systems.",
        hw2_t: "Network Installation", hw2_d: "Design and maintain LAN/Network infrastructure, troubleshoot connectivity issues.",
        hw3_t: "Printer & Peripherals", hw3_d: "Maintain and repair printers (Inkjet, Laser) including driver troubleshooting.",
        hw4_t: "IT Consultation & Sales", hw4_d: "Provide technical consultation on computer specifications and IT equipment.",
        exp_title: "Work Experience",
        exp1_t: "Electronic Salary Slip System", exp1_1: "Developed Excel upload function for direct database import, reducing errors and saving time.",
        exp1_2: "Designed RBAC user permission system with Audit Logs.", exp1_3: "Built Self-Service web portal and real-time Dashboard for reporting.",
        exp1_4: "Set up automated backup system and configured Server via Plesk/SSH.",
        exp2_t: "Frontend Developer", exp2_1: "Converted Figma designs to pixel-perfect Web & Mobile Apps.",
        exp2_2: "Developed cross-platform systems using Next.js (Web) and Expo.js for Mobile App (iOS/Android).",
        exp2_3: "Integrated frontend with Backend via RESTful API, tested with Postman.",
        exp2_4: "Managed Staging deployments on Vercel for pre-production testing.",
        exp3_t: "After-Sales Service & Field Service Management System",
        exp3_1: "Developed end-to-end service management system from order to job assignment to completion.",
        exp3_2: "Designed 3-level role-based system (Admin/Technician/IT) with real-time Dashboard.",
        exp3_3: "Built field service recording system with Before/After photo upload support.",
        exp3_4: "Automated work order PDF generation with email delivery and Audit Logs.",
        exp4_t: "Parcel Tracking System", exp4_1: "Digitized legacy parcel tracking system with real-time status updates.",
        exp4_2: "Implemented 3-level user permission system with audit trail.",
        exp4_3: "Developed customer self-service portal for shipment status checking.",
        exp4_4: "Designed overview Dashboard and managed Server via Plesk.",
        exp5_t: "Computer Technician & Sales", exp5_1: "Installed and maintained PCs, Notebooks, and Printers.",
        exp5_2: "Diagnosed and resolved technical issues for both Hardware and Software.",
        exp5_3: "Provided technical consultation on computer specs and IT equipment.",
        exp6_t: "Student Competency System (MCPS)",
        exp6_1: "Developed frontend with Angular 16 (SPA) focusing on fast data exchange.",
        exp6_2: "Designed role-based access control between students and staff.",
        exp6_3: "Built PDF document upload system with Approval Workflow.",
        exp6_4: "Wrote backend with PHP (mysqli) for MySQL database management.",
        exp7_t: "IT Support Staff", exp7_1: "Maintained and repaired officers' computers and notebooks.",
        exp7_2: "Inspected and resolved internet/network issues within the station.",
        exp7_3: "Managed and repaired printers and peripheral devices.",
        exp7_4: "Analyzed equipment specs and estimated procurement budgets.",
        edu_title: "Education",
        edu1_name: "Rajamangala University of Technology Srivijaya", edu1_fac: "Faculty of Engineering, Computer Engineering",
        edu2_name: "Phatthalung Technical College", edu2_fac: "Department: Computer Technology",
        contact_title: "Contact", contact_phone: "Phone", contact_loc: "Location", contact_addr: "Wichit, Mueang Phuket, Phuket, Thailand",
        footer_text: "Built with ❤️"
    },
    th: {
        nav_home: "หน้าแรก", nav_skills: "ทักษะ", nav_exp: "ประสบการณ์", nav_edu: "การศึกษา", nav_contact: "ติดต่อ",
        hero_greeting: "สวัสดีครับ, ผมชื่อ", hero_iam: "ผมเป็น ",
        hero_desc: "นักพัฒนาเว็บ Junior Full-Stack ที่มีความรู้ความเข้าใจด้าน Frontend และ Backend พร้อมประสบการณ์จริงจากโปรเจกต์ Freelance และการฝึกงาน",
        hero_contact: "ติดต่อผม", hero_work: "ดูผลงาน",
        stat_projects: "โปรเจกต์", stat_intern: "ฝึกงาน", stat_tech: "เทคโนโลยี",
        skills_title: "ทักษะด้านเทคนิค", skills_hardware: "Hardware & Services",
        hw1_t: "Hardware Troubleshooting", hw1_d: "ตรวจเช็ก วิเคราะห์ ซ่อมบำรุง PC, Notebook, อุปกรณ์ต่อพ่วง และติดตั้ง CCTV",
        hw2_t: "Network Installation", hw2_d: "วางระบบและดูแลโครงสร้างพื้นฐาน LAN/Network แก้ไขปัญหาการเชื่อมต่อ",
        hw3_t: "Printer & Peripherals", hw3_d: "ดูแลรักษาและซ่อมแซมเครื่องพิมพ์ (Inkjet, Laser) รวมถึงแก้ปัญหา Driver",
        hw4_t: "IT Consultation & Sales", hw4_d: "ให้คำปรึกษาเชิงเทคนิคเกี่ยวกับสเปกคอมพิวเตอร์และอุปกรณ์ไอที",
        exp_title: "ประสบการณ์ทำงาน",
        exp1_t: "ระบบบริหารจัดการสลิปเงินเดือนอิเล็กทรอนิกส์ (Salary Slip System)",
        exp1_1: "พัฒนาฟังก์ชันอัปโหลดไฟล์ Excel เข้าสู่ฐานข้อมูลโดยตรง เพื่อลดความผิดพลาดและประหยัดเวลา",
        exp1_2: "ออกแบบระบบจำแนกสิทธิ์ผู้ใช้งาน (RBAC) พร้อมระบบ Audit Logs",
        exp1_3: "พัฒนาหน้าเว็บ Self-Service และ Dashboard รายงานสรุปผลแบบ Real-time",
        exp1_4: "วางระบบสำรองข้อมูลอัตโนมัติ และปรับแต่ง Server ผ่าน Plesk/SSH",
        exp2_t: "Frontend Developer", exp2_1: "เปลี่ยนดีไซน์จาก Figma เป็น Web & Mobile App แบบ Pixel-perfect",
        exp2_2: "พัฒนาระบบด้วย Next.js (Web) และ Expo.js สำหรับ Mobile App (iOS/Android)",
        exp2_3: "เชื่อมต่อระบบหน้าบ้านกับ Backend ผ่าน RESTful API พร้อมทดสอบด้วย Postman",
        exp2_4: "บริหารจัดการ Staging บน Vercel เพื่อทดสอบระบบก่อนขึ้นจริง",
        exp3_t: "ระบบจัดการงานบริการและดูแลหลังการขาย (After-Sales Service)",
        exp3_1: "พัฒนาระบบบริหารจัดการงานบริการครบวงจร ตั้งแต่ออเดอร์ มอบหมายงาน จนถึงปิดงาน",
        exp3_2: "ออกแบบระบบแยกสิทธิ์ 3 ระดับ (ธุรการ/ช่าง/IT) พร้อม Dashboard แบบ Real-time",
        exp3_3: "ระบบให้ช่างบันทึกผลงานหน้างานจริง รองรับอัปโหลดรูป Before/After",
        exp3_4: "ระบบออกใบสั่งงานเป็น PDF ส่งเข้าอีเมลลูกค้าทันที พร้อม Audit Logs",
        exp4_t: "ระบบติดตามพัสดุ (Parcel Tracking System)",
        exp4_1: "เปลี่ยนระบบติดตามพัสดุแบบเดิมสู่ดิจิทัลเต็มรูปแบบ รองรับ Real-time",
        exp4_2: "ระบบจัดการสิทธิ์ผู้ใช้ 3 ระดับ พร้อม Audit Logs ตรวจสอบย้อนหลัง",
        exp4_3: "พัฒนา Portal ให้ลูกค้าเช็กสถานะการจัดส่งได้เอง",
        exp4_4: "ออกแบบ Dashboard สรุปภาพรวม และบริหารจัดการ Server ผ่าน Plesk",
        exp5_t: "ช่างเทคนิคและงานขายคอมพิวเตอร์",
        exp5_1: "ติดตั้งและซ่อมบำรุง PC, Notebook และ Printer ครบวงจร",
        exp5_2: "วินิจฉัยและแก้ปัญหาทางเทคนิคทั้งด้าน Hardware และ Software",
        exp5_3: "ให้คำปรึกษาด้านสเปกคอมพิวเตอร์และอุปกรณ์ไอที",
        exp6_t: "ระบบสมรรถนะนักศึกษา (MCPS)",
        exp6_1: "พัฒนาส่วนหน้าด้วย Angular 16 (SPA) เน้นการรับ-ส่งข้อมูลที่รวดเร็ว",
        exp6_2: "ออกแบบระบบแยกสิทธิ์ระหว่างนักศึกษาและเจ้าหน้าที่",
        exp6_3: "พัฒนาระบบอัปโหลดเอกสาร PDF พร้อมฟังก์ชันอนุมัติ (Approval Workflow)",
        exp6_4: "เขียนระบบหลังบ้านด้วย PHP (mysqli) เพื่อจัดการฐานข้อมูล MySQL",
        exp7_t: "พนักงานเทคนิคสารสนเทศ",
        exp7_1: "ดูแลและซ่อมบำรุงคอมพิวเตอร์และโน้ตบุ๊กของเจ้าหน้าที่",
        exp7_2: "ตรวจสอบและแก้ไขปัญหาระบบอินเทอร์เน็ต/โครงข่ายภายในสถานี",
        exp7_3: "บริหารจัดการและซ่อมแซมเครื่องพิมพ์ รวมถึงอุปกรณ์ต่อพ่วงต่างๆ",
        exp7_4: "วิเคราะห์สเปกอุปกรณ์และประเมินงบประมาณในการจัดซื้อ",
        edu_title: "การศึกษา",
        edu1_name: "มหาวิทยาลัยเทคโนโลยีราชมงคลศรีวิชัย", edu1_fac: "คณะวิศวกรรมศาสตร์ สาขา : วิศวกรรมคอมพิวเตอร์",
        edu2_name: "วิทยาลัยเทคนิคพัทลุง", edu2_fac: "แผนกวิชา : เทคนิคคอมพิวเตอร์",
        contact_title: "ติดต่อ", contact_phone: "โทรศัพท์", contact_loc: "ที่อยู่", contact_addr: "ต.วิชิต อ.เมืองภูเก็ต จ.ภูเก็ต",
        footer_text: "สร้างด้วย ❤️"
    }
};

const typewriterRoles = ["Web Developer", "Frontend Developer", "Full-Stack Developer", "UI/UX Enthusiast"];

// ===== DOM Ready =====
document.addEventListener('DOMContentLoaded', () => {
    // --- Theme ---
    const themeBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const body = document.body;
    const saved = localStorage.getItem('theme');
    if (saved === 'light') { body.classList.remove('dark-theme'); themeIcon.className = 'bx bx-moon'; }
    else { body.classList.add('dark-theme'); themeIcon.className = 'bx bx-sun'; }

    themeBtn.addEventListener('click', () => {
        body.classList.toggle('dark-theme');
        if (body.classList.contains('dark-theme')) {
            themeIcon.className = 'bx bx-sun'; localStorage.setItem('theme', 'dark');
        } else {
            themeIcon.className = 'bx bx-moon'; localStorage.setItem('theme', 'light');
        }
    });

    // --- Language ---
    let currentLang = localStorage.getItem('lang') || 'th';
    const langBtn = document.getElementById('lang-toggle');
    const langText = document.getElementById('lang-text');

    function applyLanguage(lang) {
        currentLang = lang;
        langText.textContent = lang === 'th' ? 'EN' : 'TH';
        document.documentElement.lang = lang;
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang][key]) el.textContent = translations[lang][key];
        });
        localStorage.setItem('lang', lang);
    }
    applyLanguage(currentLang);

    langBtn.addEventListener('click', () => {
        applyLanguage(currentLang === 'th' ? 'en' : 'th');
    });

    // --- Typewriter ---
    const twEl = document.getElementById('typewriter');
    let roleIdx = 0, charIdx = 0, isDeleting = false;
    function typewrite() {
        const word = typewriterRoles[roleIdx];
        if (isDeleting) {
            twEl.textContent = word.substring(0, charIdx--);
            if (charIdx < 0) { isDeleting = false; roleIdx = (roleIdx + 1) % typewriterRoles.length; }
            setTimeout(typewrite, 40);
        } else {
            twEl.textContent = word.substring(0, charIdx++);
            if (charIdx > word.length) { isDeleting = true; setTimeout(typewrite, 1800); }
            else setTimeout(typewrite, 80);
        }
    }
    typewrite();

    // --- Scroll animations ---
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    document.querySelectorAll('.anim').forEach(el => observer.observe(el));

    // --- Navbar scroll ---
    const navbar = document.getElementById('navbar');
    const scrollTopBtn = document.getElementById('scroll-top');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
        scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
        // Active nav link
        const sections = document.querySelectorAll('.section');
        let current = '';
        sections.forEach(sec => {
            if (window.scrollY >= sec.offsetTop - 120) current = sec.getAttribute('id');
        });
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + current);
        });
    });

    scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // --- Mobile menu ---
    const menuToggle = document.getElementById('menu-toggle');
    const menuIcon = document.getElementById('menu-icon');
    const navLinks = document.getElementById('nav-links');
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
        menuIcon.className = navLinks.classList.contains('open') ? 'bx bx-x' : 'bx bx-menu';
    });
    navLinks.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            menuIcon.className = 'bx bx-menu';
        });
    });
});
