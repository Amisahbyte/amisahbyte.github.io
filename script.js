/* =========================================================
   AMI WEB STUDIO — script.js
   ========================================================= */

// =====================================================
// TRANSLATIONS
// =====================================================
const translations = {
  en: {
    "nav.brand": "AMI <span>WEB STUDIO</span>",
    "nav.home": "Home", "nav.about": "About", "nav.skills": "Skills",
    "nav.projects": "Projects", "nav.experience": "Experience", "nav.education": "Education",
    "nav.services": "Services", "nav.journey": "Journey", "nav.contact": "Contact",
    "nav.cta": "Let's Talk",

    "hero.badge": "Available for Opportunities 🌍",
    "hero.greeting": "Hello, I'm Amisah 👋",
    "hero.role": "Web Developer & Front-End Developer",
    "hero.desc1": "I build modern, responsive, user-friendly websites that combine clean design, meaningful content, and practical functionality.",
    "hero.desc2": "My journey into technology started with curiosity, persistence, and a willingness to learn. Today, I continue building real-world web projects while developing my skills for a professional international career.",
    "hero.cta1": "View My Projects", "hero.cta2": "Download CV", "hero.cta3": "Let's Work Together",
    "hero.responsive": "Responsive Design",

    "stats.projects": "Web Projects", "stats.core": "Core Technology",
    "stats.responsive": "Responsive Design", "stats.interactive": "Interactive Web",

    "about.eyebrow": "WHO I AM", "about.title": "About Me",
    "about.p1": "I am a motivated Web Developer with an academic background in Law and Educational Administration and a growing professional focus on web development.",
    "about.p2": "Although I did not come from a traditional IT background, I chose to step into technology through self-learning, structured training, and continuous hands-on practice.",
    "about.p3": "I enjoy building websites that are visually engaging, responsive, accessible, and practical for users.",
    "about.p4": "My goal is to continue developing my technical capabilities and contribute to a professional international team where I can learn, collaborate, solve problems, and create meaningful digital solutions.",

    "value.learner.title": "Continuous Learner",
    "value.learner.desc": "Always willing to learn new technologies and improve through practice.",
    "value.detail.title": "Detail Oriented",
    "value.detail.desc": "Careful with structure, content, visual details, and user experience.",
    "value.purpose.title": "Purpose Driven",
    "value.purpose.desc": "Interested in creating technology that is useful, meaningful, and accessible.",

    "journey.eyebrow": "TIMELINE", "journey.title": "My Journey",
    "journey.t1.title": "Bachelor of Laws", "journey.t1.desc": "Completed undergraduate education in Law.",
    "journey.t2.title": "Master of Education", "journey.t2.desc": "Completed Master's degree in Educational Administration at International Islamic University Malaysia.",
    "journey.t3.year": "Self-Learning", "journey.t3.title": "Discovering Web Development", "journey.t3.desc": "Started learning web development independently through online resources and practical experimentation.",
    "journey.t4.year": "Perempuan Inovasi", "journey.t4.title": "Structured Learning & Mentorship", "journey.t4.desc": "Strengthened practical web development knowledge through structured learning, mentoring, and project-based practice.",
    "journey.t5.year": "Today", "journey.t5.title": "Building & Growing", "journey.t5.desc": "Developing real-world projects, improving technical skills, and preparing for international career opportunities.",

    "skills.eyebrow": "CAPABILITIES", "skills.title": "My Technical Skills",
    "skills.core": "Core", "skills.developing": "Developing", "skills.learning": "Learning",
    "skills.cat1.title": "Front-End Development",
    "skills.cat2.title": "Responsive Design", "skills.cat2.item5": "Responsive Layout",
    "skills.cat3.title": "JavaScript", "skills.cat3.item1": "DOM Manipulation", "skills.cat3.item2": "Events",
    "skills.cat3.item3": "Interactive UI", "skills.cat3.item5": "Form Validation",
    "skills.cat4.title": "Programming",
    "skills.cat5.title": "Tools", "skills.cat5.item4": "Browser DevTools",
    "skills.cat6.title": "Development Practices", "skills.cat6.item1": "Semantic HTML",
    "skills.cat6.item2": "Responsive Design", "skills.cat6.item3": "Reusable CSS",
    "skills.cat6.item4": "Clean Code", "skills.cat6.item5": "UI/UX Awareness",

    "projects.eyebrow": "PORTFOLIO", "projects.title": "Featured Projects",
    "projects.subtitle": "A selection of websites and digital projects I have designed and developed while continuing my journey in web development.",
    "filter.all": "All", "filter.websites": "Websites", "filter.educational": "Educational",
    "filter.business": "Business", "filter.restaurant": "Restaurant", "filter.webapp": "Web App", "filter.personal": "Personal",
    "project.viewProject": "View Project →", "project.liveDemo": "Live Demo", "project.github": "GitHub",
    "project.caseStudy": "View Case Study",
    "modal.overview": "Project Overview", "modal.challenge": "The Challenge", "modal.approach": "My Approach",
    "modal.features": "Key Features", "modal.tech": "Technologies", "modal.decisions": "Design Decisions",
    "modal.learned": "What I Learned", "modal.future": "Future Improvements",
    "modal.demo": "Live Demo", "modal.repo": "GitHub Repository",

    "experience.eyebrow": "CAREER PATH", "experience.title": "Professional Experience",
    "experience.e1.title": "Content Reviewer", "experience.e1.duration": "3+ Years",
    "experience.e1.t1": "Reviewed user-generated content", "experience.e1.t2": "Evaluated digital listings",
    "experience.e1.t3": "Identified potentially counterfeit listings", "experience.e1.t4": "Followed quality guidelines",
    "experience.e1.t5": "Maintained accuracy and consistency",
    "experience.e1.s1": "Attention to Detail", "experience.e1.s2": "Quality Control",
    "experience.e1.s3": "Analytical Thinking", "experience.e1.s4": "Digital Content Review",
    "experience.e2.title": "Customer Service",
    "experience.e2.t1": "Customer assistance", "experience.e2.t2": "Digital transactions",
    "experience.e2.t3": "Problem solving", "experience.e2.t4": "Customer communication",
    "experience.e2.t5": "Handling customer requests", "experience.e2.t6": "Administrative accuracy",
    "experience.e2.s1": "Communication", "experience.e2.s2": "Customer Focus",
    "experience.e2.s3": "Problem Solving", "experience.e2.s4": "Responsibility",
    "experience.e3.title": "Founder & Advisory Board",
    "experience.e3.t1": "Community education", "experience.e3.t2": "Children's education",
    "experience.e3.t3": "Social initiatives", "experience.e3.t4": "Community support", "experience.e3.t5": "Program coordination",
    "experience.e3.s1": "Leadership", "experience.e3.s2": "Responsibility", "experience.e3.s3": "Planning", "experience.e3.s4": "Community Engagement",

    "transfer.title": "Skills Beyond Coding",
    "transfer.s1": "Problem Solving", "transfer.s2": "Communication", "transfer.s3": "Attention to Detail",
    "transfer.s4": "Adaptability", "transfer.s5": "Continuous Learning", "transfer.s6": "Time Management",
    "transfer.s7": "Responsibility", "transfer.s8": "Team Collaboration",

    "education.eyebrow": "ACADEMIC BACKGROUND", "education.title": "Education",
    "education.e1.title": "Bachelor of Laws", "education.e1.sub": "S1 Hukum",
    "education.e2.title": "Master of Education", "education.e2.sub": "Educational Administration — International Islamic University Malaysia",

    "learning.title": "Learning & Development",
    "learning.item1": "Web development training", "learning.item2": "Coding programs & certificates",
    "learning.item3": "Workshops", "learning.item4": "Online learning", "learning.item5": "Professional development",

    "services.eyebrow": "WHAT I OFFER", "services.title": "What I Can Build",
    "services.s1.title": "Business Websites", "services.s1.desc": "Modern websites for businesses and organizations.",
    "services.s2.title": "Portfolio Websites", "services.s2.desc": "Professional portfolios for individuals and professionals.",
    "services.s3.title": "Educational Websites", "services.s3.desc": "Interactive websites for educational programs.",
    "services.s4.title": "Restaurant Websites", "services.s4.desc": "Modern websites for restaurants, cafés, and food businesses.",
    "services.s5.title": "Landing Pages", "services.s5.desc": "Clean and conversion-focused landing pages.",
    "services.s6.title": "Responsive Web Design", "services.s6.desc": "Websites optimized for desktop, tablet, and mobile.",

    "why.eyebrow": "STRENGTHS", "why.title": "Why Work With Me?",
    "why.w1.title": "I Keep Learning", "why.w1.desc": "Technology changes quickly, and I am committed to continuous learning.",
    "why.w2.title": "I Pay Attention to Details", "why.w2.desc": "My previous experience trained me to work carefully and consistently.",
    "why.w3.title": "I Care About Users", "why.w3.desc": "I aim to create websites that are useful, intuitive, and enjoyable to use.",
    "why.w4.title": "I Am Adaptable", "why.w4.desc": "I am willing to learn new tools, technologies, and workflows.",
    "why.w5.title": "I Bring a Different Perspective", "why.w5.desc": "My academic and professional background gives me perspectives beyond traditional coding.",
    "why.w6.title": "I Am Ready to Grow", "why.w6.desc": "I am looking for an environment where I can contribute, learn, and grow with the team.",

    "career.title": "From Learning to Global Opportunities 🌍",
    "career.p1": "My goal is to grow into a reliable professional Web Developer and contribute to a reputable international company.",
    "career.p2": "I want to work in an environment where I can collaborate with talented people, solve real-world problems, learn modern technologies, and contribute to meaningful digital products.",
    "career.p3": "I am open to international opportunities, remote work, and relocation opportunities.",
    "career.path.learning": "LEARNING", "career.path.building": "BUILDING", "career.path.growing": "GROWING",
    "career.openTo": "Open to:",
    "career.t1": "International Opportunities", "career.t2": "Web Developer Roles", "career.t3": "Front-End Development",
    "career.t4": "Technology Companies", "career.t5": "Remote Opportunities", "career.t6": "Relocation Opportunities",

    "principles.eyebrow": "HOW I WORK", "principles.title": "My Working Principles",
    "principles.p1": "Learn continuously", "principles.p2": "Communicate clearly", "principles.p3": "Respect deadlines",
    "principles.p4": "Pay attention to details", "principles.p5": "Take responsibility", "principles.p6": "Keep improving",

    "contact.eyebrow": "GET IN TOUCH", "contact.title": "Let's Build Something Meaningful Together.",
    "contact.desc": "Are you looking for someone who is willing to learn, adapt, and contribute? Let's connect.",
    "contact.form.name": "Full Name", "contact.form.email": "Email", "contact.form.company": "Company",
    "contact.form.subject": "Subject", "contact.form.message": "Message", "contact.form.send": "Send Message",
    "contact.form.success": "Thank you! Your message has been noted.",
    "contact.errors.required": "This field is required.", "contact.errors.email": "Please enter a valid email address.",
    "contact.info.email": "Email", "contact.info.linkedin": "LinkedIn", "contact.info.github": "GitHub",
    "contact.info.whatsapp": "WhatsApp", "contact.info.location": "Location",
    "contact.info.locationDesc": "Open to International Opportunities",

    "cv.title": "Download My CV", "cv.text": "Want to know more about my experience and skills?", "cv.button": "Download CV ↓",

    "footer.tagline": "Creating digital experiences with creativity, technology, and purpose.",
    "music.label": "Music", "music.playing": "Playing", "music.muted": "Muted",

    "empty.noProjects": "No projects found in this category yet."
  },

  id: {
    "nav.brand": "AMI <span>WEB STUDIO</span>",
    "nav.home": "Beranda", "nav.about": "Tentang", "nav.skills": "Keahlian",
    "nav.projects": "Project", "nav.experience": "Pengalaman", "nav.education": "Pendidikan",
    "nav.services": "Layanan", "nav.journey": "Perjalanan", "nav.contact": "Kontak",
    "nav.cta": "Hubungi Saya",

    "hero.badge": "Terbuka untuk Peluang Kerja 🌍",
    "hero.greeting": "Halo, saya Amisah 👋",
    "hero.role": "Web Developer & Front-End Developer",
    "hero.desc1": "Saya membangun website modern, responsif, mudah digunakan, dan menarik dengan menggabungkan desain, teknologi, kreativitas, dan kebutuhan pengguna.",
    "hero.desc2": "Perjalanan saya di dunia teknologi dimulai dari rasa ingin tahu, ketekunan, dan kemauan untuk terus belajar. Saat ini saya terus membangun berbagai project website nyata sambil mengembangkan kemampuan untuk berkarier secara profesional di lingkungan internasional.",
    "hero.cta1": "Lihat Project", "hero.cta2": "Download CV", "hero.cta3": "Hubungi Saya",
    "hero.responsive": "Desain Responsif",

    "stats.projects": "Project Website", "stats.core": "Teknologi Utama",
    "stats.responsive": "Desain Responsif", "stats.interactive": "Website Interaktif",

    "about.eyebrow": "TENTANG SAYA", "about.title": "Tentang Saya",
    "about.p1": "Saya adalah seorang Web Developer yang memiliki latar belakang pendidikan di bidang Hukum dan Administrasi Pendidikan, dengan fokus yang terus berkembang di bidang web development.",
    "about.p2": "Meskipun saya tidak berasal dari latar belakang pendidikan IT, saya memilih untuk memasuki dunia teknologi melalui pembelajaran mandiri, pelatihan terstruktur, dan praktik langsung melalui berbagai project.",
    "about.p3": "Saya menikmati proses membangun website yang menarik secara visual, responsif, mudah digunakan, dan bermanfaat bagi pengguna.",
    "about.p4": "Target saya adalah terus mengembangkan kemampuan teknis dan berkontribusi dalam tim profesional internasional, belajar dari lingkungan baru, bekerja sama dengan orang-orang berbakat, memecahkan masalah, dan menciptakan solusi digital yang bermakna.",

    "value.learner.title": "Terus Belajar",
    "value.learner.desc": "Selalu terbuka untuk mempelajari teknologi baru dan meningkatkan kemampuan melalui praktik.",
    "value.detail.title": "Teliti pada Detail",
    "value.detail.desc": "Memperhatikan struktur, isi, detail visual, dan pengalaman pengguna.",
    "value.purpose.title": "Berorientasi Tujuan",
    "value.purpose.desc": "Tertarik menciptakan teknologi yang bermanfaat, bermakna, dan mudah digunakan.",

    "journey.eyebrow": "LINI WAKTU", "journey.title": "Perjalanan Saya",
    "journey.t1.title": "Sarjana Hukum", "journey.t1.desc": "Menyelesaikan pendidikan S1 di bidang Hukum.",
    "journey.t2.title": "Magister Pendidikan", "journey.t2.desc": "Menyelesaikan gelar Magister di bidang Administrasi Pendidikan di International Islamic University Malaysia.",
    "journey.t3.year": "Belajar Mandiri", "journey.t3.title": "Menemukan Web Development", "journey.t3.desc": "Mulai belajar web development secara mandiri melalui sumber online dan praktik langsung.",
    "journey.t4.year": "Perempuan Inovasi", "journey.t4.title": "Pembelajaran Terstruktur & Mentoring", "journey.t4.desc": "Memperkuat kemampuan web development melalui pembelajaran terstruktur, mentoring, dan praktik berbasis project.",
    "journey.t5.year": "Sekarang", "journey.t5.title": "Membangun & Berkembang", "journey.t5.desc": "Mengembangkan project nyata, meningkatkan kemampuan teknis, dan mempersiapkan diri untuk peluang karier internasional.",

    "skills.eyebrow": "KEMAMPUAN", "skills.title": "Keahlian Teknis Saya",
    "skills.core": "Utama", "skills.developing": "Berkembang", "skills.learning": "Belajar",
    "skills.cat1.title": "Front-End Development",
    "skills.cat2.title": "Desain Responsif", "skills.cat2.item5": "Layout Responsif",
    "skills.cat3.title": "JavaScript", "skills.cat3.item1": "Manipulasi DOM", "skills.cat3.item2": "Event",
    "skills.cat3.item3": "UI Interaktif", "skills.cat3.item5": "Validasi Form",
    "skills.cat4.title": "Pemrograman",
    "skills.cat5.title": "Tools", "skills.cat5.item4": "Browser DevTools",
    "skills.cat6.title": "Praktik Pengembangan", "skills.cat6.item1": "Semantic HTML",
    "skills.cat6.item2": "Desain Responsif", "skills.cat6.item3": "CSS yang Dapat Digunakan Kembali",
    "skills.cat6.item4": "Kode Bersih", "skills.cat6.item5": "Kepedulian UI/UX",

    "projects.eyebrow": "PORTFOLIO", "projects.title": "Project Unggulan",
    "projects.subtitle": "Pilihan website dan project digital yang saya desain dan kembangkan dalam perjalanan belajar dan pengembangan kemampuan web development.",
    "filter.all": "Semua", "filter.websites": "Website", "filter.educational": "Edukasi",
    "filter.business": "Bisnis", "filter.restaurant": "Restoran", "filter.webapp": "Web App", "filter.personal": "Personal",
    "project.viewProject": "Lihat Project →", "project.liveDemo": "Live Demo", "project.github": "GitHub",
    "project.caseStudy": "Lihat Studi Kasus",
    "modal.overview": "Gambaran Project", "modal.challenge": "Tantangan", "modal.approach": "Pendekatan Saya",
    "modal.features": "Fitur Utama", "modal.tech": "Teknologi", "modal.decisions": "Keputusan Desain",
    "modal.learned": "Yang Saya Pelajari", "modal.future": "Pengembangan Selanjutnya",
    "modal.demo": "Live Demo", "modal.repo": "Repositori GitHub",

    "experience.eyebrow": "JALUR KARIER", "experience.title": "Pengalaman Profesional",
    "experience.e1.title": "Content Reviewer", "experience.e1.duration": "3+ Tahun",
    "experience.e1.t1": "Meninjau konten buatan pengguna", "experience.e1.t2": "Mengevaluasi listing digital",
    "experience.e1.t3": "Mengidentifikasi listing yang berpotensi palsu", "experience.e1.t4": "Mengikuti pedoman kualitas",
    "experience.e1.t5": "Menjaga akurasi dan konsistensi",
    "experience.e1.s1": "Ketelitian", "experience.e1.s2": "Kontrol Kualitas",
    "experience.e1.s3": "Berpikir Analitis", "experience.e1.s4": "Tinjauan Konten Digital",
    "experience.e2.title": "Customer Service",
    "experience.e2.t1": "Membantu pelanggan", "experience.e2.t2": "Transaksi digital",
    "experience.e2.t3": "Pemecahan masalah", "experience.e2.t4": "Komunikasi dengan pelanggan",
    "experience.e2.t5": "Menangani permintaan pelanggan", "experience.e2.t6": "Akurasi administratif",
    "experience.e2.s1": "Komunikasi", "experience.e2.s2": "Fokus pada Pelanggan",
    "experience.e2.s3": "Pemecahan Masalah", "experience.e2.s4": "Tanggung Jawab",
    "experience.e3.title": "Pendiri & Dewan Penasihat",
    "experience.e3.t1": "Pendidikan komunitas", "experience.e3.t2": "Pendidikan anak-anak",
    "experience.e3.t3": "Inisiatif sosial", "experience.e3.t4": "Dukungan komunitas", "experience.e3.t5": "Koordinasi program",
    "experience.e3.s1": "Kepemimpinan", "experience.e3.s2": "Tanggung Jawab", "experience.e3.s3": "Perencanaan", "experience.e3.s4": "Keterlibatan Komunitas",

    "transfer.title": "Kemampuan di Luar Coding",
    "transfer.s1": "Pemecahan Masalah", "transfer.s2": "Komunikasi", "transfer.s3": "Ketelitian",
    "transfer.s4": "Adaptabilitas", "transfer.s5": "Belajar Berkelanjutan", "transfer.s6": "Manajemen Waktu",
    "transfer.s7": "Tanggung Jawab", "transfer.s8": "Kolaborasi Tim",

    "education.eyebrow": "LATAR BELAKANG AKADEMIK", "education.title": "Pendidikan",
    "education.e1.title": "Sarjana Hukum", "education.e1.sub": "S1 Hukum",
    "education.e2.title": "Magister Pendidikan", "education.e2.sub": "Administrasi Pendidikan — International Islamic University Malaysia",

    "learning.title": "Pembelajaran & Pengembangan",
    "learning.item1": "Pelatihan web development", "learning.item2": "Program coding & sertifikat",
    "learning.item3": "Workshop", "learning.item4": "Pembelajaran online", "learning.item5": "Pengembangan profesional",

    "services.eyebrow": "LAYANAN SAYA", "services.title": "Yang Bisa Saya Buat",
    "services.s1.title": "Website Bisnis", "services.s1.desc": "Website modern untuk bisnis dan organisasi.",
    "services.s2.title": "Website Portfolio", "services.s2.desc": "Portfolio profesional untuk individu dan profesional.",
    "services.s3.title": "Website Edukasi", "services.s3.desc": "Website interaktif untuk program edukasi.",
    "services.s4.title": "Website Restoran", "services.s4.desc": "Website modern untuk restoran, kafe, dan bisnis kuliner.",
    "services.s5.title": "Landing Page", "services.s5.desc": "Landing page yang bersih dan berfokus pada konversi.",
    "services.s6.title": "Desain Web Responsif", "services.s6.desc": "Website yang dioptimalkan untuk desktop, tablet, dan mobile.",

    "why.eyebrow": "KEUNGGULAN", "why.title": "Mengapa Bekerja Sama dengan Saya?",
    "why.w1.title": "Saya Terus Belajar", "why.w1.desc": "Teknologi berkembang dengan cepat, dan saya berkomitmen untuk terus belajar.",
    "why.w2.title": "Saya Teliti pada Detail", "why.w2.desc": "Pengalaman sebelumnya melatih saya untuk bekerja secara cermat dan konsisten.",
    "why.w3.title": "Saya Peduli pada Pengguna", "why.w3.desc": "Saya bertujuan menciptakan website yang bermanfaat, intuitif, dan menyenangkan digunakan.",
    "why.w4.title": "Saya Adaptif", "why.w4.desc": "Saya bersedia mempelajari tools, teknologi, dan alur kerja baru.",
    "why.w5.title": "Saya Membawa Perspektif Berbeda", "why.w5.desc": "Latar belakang akademik dan profesional saya memberikan perspektif di luar coding tradisional.",
    "why.w6.title": "Saya Siap Berkembang", "why.w6.desc": "Saya mencari lingkungan di mana saya bisa berkontribusi, belajar, dan berkembang bersama tim.",

    "career.title": "Dari Belajar Menuju Peluang Global 🌍",
    "career.p1": "Target saya adalah berkembang menjadi Web Developer profesional yang andal dan berkontribusi di perusahaan internasional yang terpercaya.",
    "career.p2": "Saya ingin bekerja di lingkungan yang memungkinkan saya berkolaborasi dengan orang-orang berbakat, menyelesaikan masalah nyata, mempelajari teknologi modern, dan memberikan kontribusi terhadap produk digital yang bermanfaat.",
    "career.p3": "Saya terbuka terhadap kesempatan internasional, pekerjaan remote, maupun peluang relokasi.",
    "career.path.learning": "BELAJAR", "career.path.building": "MEMBANGUN", "career.path.growing": "BERKEMBANG",
    "career.openTo": "Terbuka untuk:",
    "career.t1": "Peluang Internasional", "career.t2": "Peran Web Developer", "career.t3": "Front-End Development",
    "career.t4": "Perusahaan Teknologi", "career.t5": "Peluang Remote", "career.t6": "Peluang Relokasi",

    "principles.eyebrow": "CARA SAYA BEKERJA", "principles.title": "Prinsip Kerja Saya",
    "principles.p1": "Terus belajar", "principles.p2": "Berkomunikasi dengan jelas", "principles.p3": "Menghargai tenggat waktu",
    "principles.p4": "Memperhatikan detail", "principles.p5": "Bertanggung jawab", "principles.p6": "Terus memperbaiki diri",

    "contact.eyebrow": "HUBUNGI SAYA", "contact.title": "Mari Membangun Sesuatu yang Bermakna Bersama.",
    "contact.desc": "Apakah Anda mencari seseorang yang mau belajar, beradaptasi, dan memberikan kontribusi? Mari terhubung.",
    "contact.form.name": "Nama Lengkap", "contact.form.email": "Email", "contact.form.company": "Perusahaan",
    "contact.form.subject": "Subjek", "contact.form.message": "Pesan", "contact.form.send": "Kirim Pesan",
    "contact.form.success": "Terima kasih! Pesan Anda telah kami catat.",
    "contact.errors.required": "Kolom ini wajib diisi.", "contact.errors.email": "Masukkan alamat email yang valid.",
    "contact.info.email": "Email", "contact.info.linkedin": "LinkedIn", "contact.info.github": "GitHub",
    "contact.info.whatsapp": "WhatsApp", "contact.info.location": "Lokasi",
    "contact.info.locationDesc": "Terbuka untuk Peluang Internasional",

    "cv.title": "Download CV Saya", "cv.text": "Ingin tahu lebih banyak tentang pengalaman dan kemampuan saya?", "cv.button": "Download CV ↓",

    "footer.tagline": "Menciptakan pengalaman digital dengan kreativitas, teknologi, dan tujuan yang bermakna.",
    "music.label": "Musik", "music.playing": "Diputar", "music.muted": "Senyap",

    "empty.noProjects": "Belum ada project pada kategori ini."
  }
};

// =====================================================
// PROJECT DATA (bilingual, easy to extend)
// =====================================================
const projects = [
  {
    id: "ami-web-studio",
    image: "images/project-1.png",
    category: "personal",
    filterTags: ["websites", "personal"],
    technologies: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    demo: "#", github: "#",
    title: { en: "AMI Web Studio", id: "AMI Web Studio" },
    categoryLabel: { en: "Personal Portfolio", id: "Portfolio Pribadi" },
    description: {
      en: "A modern personal portfolio website designed to present my skills, projects, services, learning journey, and professional goals.",
      id: "Website portfolio pribadi modern yang dirancang untuk menampilkan keahlian, project, layanan, perjalanan belajar, dan tujuan profesional saya."
    },
    features: {
      en: ["Responsive design", "Bilingual interface", "Dark/light mode", "Project showcase", "Contact section", "Interactive UI", "Smooth animations"],
      id: ["Desain responsif", "Antarmuka dwibahasa", "Mode gelap/terang", "Showcase project", "Bagian kontak", "UI interaktif", "Animasi halus"]
    },
    caseStudy: {
      overview: { en: "A personal portfolio built to present my skills and projects clearly to international recruiters.", id: "Portfolio pribadi yang dibangun untuk menampilkan keahlian dan project saya secara jelas kepada recruiter internasional." },
      challenge: { en: "Presenting a non-traditional career path as a strength while keeping the design fully professional.", id: "Menampilkan jalur karier yang tidak konvensional sebagai kekuatan, sambil menjaga desain tetap profesional." },
      approach: { en: "I planned the content structure first (storytelling from background to career goal), then designed a bilingual, component-based layout.", id: "Saya merencanakan struktur konten terlebih dahulu (storytelling dari latar belakang hingga tujuan karier), lalu mendesain layout dwibahasa berbasis komponen." },
      decisions: { en: "Used a data-driven project structure in JavaScript so new projects can be added without rewriting HTML.", id: "Menggunakan struktur project berbasis data di JavaScript agar project baru bisa ditambahkan tanpa menulis ulang HTML." },
      learned: { en: "How to structure a bilingual translation system and manage theme/language state with localStorage.", id: "Cara menyusun sistem translasi dwibahasa dan mengelola state tema/bahasa dengan localStorage." },
      future: { en: "Add more completed projects and a blog section documenting my learning process.", id: "Menambahkan lebih banyak project yang selesai dan bagian blog yang mendokumentasikan proses belajar saya." }
    }
  },
  {
    id: "kids-learning",
    image: "images/project-2.png",
    category: "educational",
    filterTags: ["educational", "websites"],
    technologies: ["HTML", "CSS", "JavaScript"],
    demo: "#", github: "#",
    title: { en: "Interactive Kids Learning Website", id: "Website Belajar Interaktif untuk Anak" },
    categoryLabel: { en: "Educational Website", id: "Website Edukasi" },
    description: {
      en: "A colorful educational website designed to make basic learning more engaging and interactive for children.",
      id: "Website edukasi penuh warna yang dirancang untuk membuat pembelajaran dasar lebih menarik dan interaktif bagi anak-anak."
    },
    features: {
      en: ["Alphabet learning", "Numbers", "Counting practice", "Interactive learning", "Colorful interface", "Child-friendly design", "Responsive layout", "Multilingual content"],
      id: ["Belajar alfabet", "Angka", "Latihan berhitung", "Pembelajaran interaktif", "Antarmuka penuh warna", "Desain ramah anak", "Layout responsif", "Konten multibahasa"]
    },
    caseStudy: {
      overview: { en: "An educational site aimed at making early learning concepts fun and interactive for young children.", id: "Situs edukasi yang bertujuan membuat konsep belajar dasar menyenangkan dan interaktif bagi anak-anak." },
      challenge: { en: "Keeping the interface simple enough for young children while still covering multiple learning topics.", id: "Menjaga antarmuka tetap sederhana untuk anak-anak namun tetap mencakup berbagai topik pembelajaran." },
      approach: { en: "Built modular activity sections (alphabet, numbers, counting) with large touch-friendly buttons and instant feedback.", id: "Membangun bagian aktivitas modular (alfabet, angka, berhitung) dengan tombol besar yang ramah sentuhan dan umpan balik instan." },
      decisions: { en: "Chose bright, high-contrast colors and simple sound cues to keep young users engaged.", id: "Memilih warna cerah dan kontras tinggi serta isyarat suara sederhana untuk menjaga perhatian anak-anak." },
      learned: { en: "How to design UI specifically for a young audience rather than a general one.", id: "Cara mendesain UI khusus untuk audiens anak-anak, bukan audiens umum." },
      future: { en: "Add a simple progress tracker so parents can see completed activities.", id: "Menambahkan pelacak progres sederhana agar orang tua dapat melihat aktivitas yang telah diselesaikan." }
    }
  },
  {
    id: "thai-restaurant",
    image: "images/project-3.png",
    category: "restaurant",
    filterTags: ["restaurant", "business", "websites"],
    technologies: ["HTML", "CSS", "JavaScript"],
    demo: "#", github: "#",
    title: { en: "Thai Heritage Restaurant", id: "Thai Heritage Restaurant" },
    categoryLabel: { en: "Restaurant Website", id: "Website Restoran" },
    description: {
      en: "A modern restaurant website concept designed to present Thai cuisine through an elegant and engaging digital experience.",
      id: "Konsep website restoran modern yang dirancang untuk menampilkan kuliner Thailand melalui pengalaman digital yang elegan dan menarik."
    },
    features: {
      en: ["Restaurant presentation", "Food menu", "Food gallery", "About restaurant", "Contact", "Responsive layout", "Attractive visual design"],
      id: ["Presentasi restoran", "Menu makanan", "Galeri makanan", "Tentang restoran", "Kontak", "Layout responsif", "Desain visual menarik"]
    },
    caseStudy: {
      overview: { en: "A concept restaurant website presenting Thai cuisine with an elegant, appetite-driven visual style.", id: "Konsep website restoran yang menampilkan kuliner Thailand dengan gaya visual elegan yang menggugah selera." },
      challenge: { en: "Presenting a tabbed menu and photo gallery in a way that stays fast and simple on mobile.", id: "Menampilkan menu bertab dan galeri foto dengan cara yang tetap cepat dan sederhana di perangkat mobile." },
      approach: { en: "Built a tabbed menu system and a lightbox gallery, with a bilingual English/Malay toggle for the target audience.", id: "Membangun sistem menu bertab dan galeri lightbox, dengan toggle dwibahasa Inggris/Melayu untuk audiens target." },
      decisions: { en: "Used warm, food-inspired tones and a three-file architecture to keep the codebase clean.", id: "Menggunakan warna hangat bernuansa kuliner dan arsitektur tiga berkas untuk menjaga kode tetap bersih." },
      learned: { en: "How to structure a tabbed content system in vanilla JavaScript without a framework.", id: "Cara menyusun sistem konten bertab dalam vanilla JavaScript tanpa framework." },
      future: { en: "Add an online reservation form and customer review section.", id: "Menambahkan formulir reservasi online dan bagian ulasan pelanggan." }
    }
  },
  {
    id: "environmental-education",
    image: "images/project-4.png",
    category: "educational",
    filterTags: ["educational", "websites"],
    technologies: ["HTML", "CSS", "JavaScript"],
    demo: "#", github: "#",
    title: { en: "Environmental Education & Sustainability", id: "Edukasi Lingkungan & Keberlanjutan" },
    categoryLabel: { en: "Education / Environment", id: "Edukasi / Lingkungan" },
    description: {
      en: "A website concept focused on environmental awareness, sustainability, and educating users about responsible resource use.",
      id: "Konsep website yang berfokus pada kesadaran lingkungan, keberlanjutan, dan edukasi pengguna tentang penggunaan sumber daya yang bertanggung jawab."
    },
    features: {
      en: ["Environmental education", "Sustainability", "Circular economy", "Informational sections", "Interactive components", "Responsive design"],
      id: ["Edukasi lingkungan", "Keberlanjutan", "Ekonomi sirkular", "Bagian informasi", "Komponen interaktif", "Desain responsif"]
    },
    caseStudy: {
      overview: { en: "A bilingual educational site explaining waste management and the circular economy in an accessible way.", id: "Situs edukasi dwibahasa yang menjelaskan pengelolaan sampah dan ekonomi sirkular dengan cara yang mudah dipahami." },
      challenge: { en: "Explaining a technical topic like the circular economy in simple, engaging language.", id: "Menjelaskan topik teknis seperti ekonomi sirkular dengan bahasa yang sederhana dan menarik." },
      approach: { en: "Broke the content into clear informational sections with supporting visuals and interactive elements.", id: "Memecah konten menjadi bagian informasi yang jelas dengan visual pendukung dan elemen interaktif." },
      decisions: { en: "Chose green and turquoise tones to reflect the environmental theme.", id: "Memilih nuansa hijau dan turquoise untuk merefleksikan tema lingkungan." },
      learned: { en: "How to translate a dense topic into accessible, scannable web content.", id: "Cara menerjemahkan topik yang padat menjadi konten web yang mudah diakses dan dipindai." },
      future: { en: "Add a simple interactive quiz to reinforce key concepts.", id: "Menambahkan kuis interaktif sederhana untuk memperkuat konsep utama." }
    }
  },
  {
    id: "family-finance",
    image: "images/project-5.png",
    category: "webapp",
    filterTags: ["webapp", "personal"],
    technologies: ["HTML", "CSS", "JavaScript", "LocalStorage"],
    demo: "#", github: "#",
    title: { en: "My Family Finance", id: "My Family Finance" },
    categoryLabel: { en: "Web Application", id: "Aplikasi Web" },
    description: {
      en: "A colorful personal finance web application concept designed to help families organize income, expenses, savings, investments, charity, and monthly financial goals.",
      id: "Konsep aplikasi web keuangan pribadi penuh warna yang dirancang untuk membantu keluarga mengatur pemasukan, pengeluaran, tabungan, investasi, donasi, dan target keuangan bulanan."
    },
    features: {
      en: ["Income tracking", "Expense tracking", "Monthly budget", "Savings target", "Investment allocation", "Charity allocation", "Financial goals", "Dashboard", "Charts", "Dark mode", "LocalStorage"],
      id: ["Pelacakan pemasukan", "Pelacakan pengeluaran", "Anggaran bulanan", "Target tabungan", "Alokasi investasi", "Alokasi donasi", "Target keuangan", "Dashboard", "Grafik", "Mode gelap", "LocalStorage"]
    },
    caseStudy: {
      overview: { en: "A personal finance dashboard concept helping families track income, spending, and savings goals in one place.", id: "Konsep dashboard keuangan pribadi yang membantu keluarga melacak pemasukan, pengeluaran, dan target tabungan dalam satu tempat." },
      challenge: { en: "Keeping a data-heavy dashboard simple to read while storing everything locally without a backend.", id: "Menjaga dashboard yang padat data tetap mudah dibaca, sambil menyimpan semuanya secara lokal tanpa backend." },
      approach: { en: "Used LocalStorage to persist all entries and built simple chart visualizations for spending categories.", id: "Menggunakan LocalStorage untuk menyimpan semua entri dan membangun visualisasi grafik sederhana untuk kategori pengeluaran." },
      decisions: { en: "Added dark mode and a card-based dashboard layout to make daily use more comfortable.", id: "Menambahkan mode gelap dan layout dashboard berbasis kartu agar penggunaan sehari-hari lebih nyaman." },
      learned: { en: "How to structure client-side data persistence and keep it reliable across sessions.", id: "Cara menyusun penyimpanan data sisi klien dan menjaganya tetap andal antar sesi." },
      future: { en: "Add data export/import so users can back up their financial records.", id: "Menambahkan ekspor/impor data agar pengguna dapat mencadangkan catatan keuangan mereka." }
    }
  }
];

// =====================================================
// STATE
// =====================================================
let currentLang = localStorage.getItem("lang") || "en";
let currentFilter = "all";

// =====================================================
// LANGUAGE SWITCHER
// =====================================================
function applyTranslations(){
  const dict = translations[currentLang];
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if(dict[key] !== undefined){
      el.innerHTML = dict[key];
    }
  });
  document.documentElement.lang = currentLang;
  document.querySelectorAll(".lang-option").forEach(el => {
    el.classList.toggle("active", el.dataset.lang === currentLang);
  });
  renderProjects();
}

function setLanguage(lang){
  currentLang = lang;
  localStorage.setItem("lang", lang);
  applyTranslations();
}

document.getElementById("langToggle").addEventListener("click", () => {
  setLanguage(currentLang === "en" ? "id" : "en");
});

// =====================================================
// DARK MODE
// =====================================================
const themeToggle = document.getElementById("themeToggle");
function applyTheme(theme){
  document.documentElement.setAttribute("data-theme", theme);
  themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
  localStorage.setItem("theme", theme);
}
const savedTheme = localStorage.getItem("theme") || "light";
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  applyTheme(current === "dark" ? "light" : "dark");
});

// =====================================================
// MOBILE NAVIGATION
// =====================================================
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");

hamburger.addEventListener("click", () => {
  const isOpen = mobileMenu.classList.toggle("open");
  hamburger.classList.toggle("open", isOpen);
  hamburger.setAttribute("aria-expanded", isOpen);
});

document.querySelectorAll(".mobile-link").forEach(link => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
    hamburger.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
  });
});

// Navbar scroll state + active link
const navbar = document.getElementById("navbar");
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 40);

  let currentSection = "";
  sections.forEach(sec => {
    const top = sec.offsetTop - 140;
    if(window.scrollY >= top){ currentSection = sec.id; }
  });
  navLinks.forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === `#${currentSection}`);
  });

  // Back to top visibility
  document.getElementById("backToTop").classList.toggle("show", window.scrollY > 500);
});

// =====================================================
// TYPING ANIMATION
// =====================================================
const typingWordsMap = {
  en: ["Web Developer", "Front-End Developer", "Responsive Web Designer", "Creative Problem Solver", "Digital Creator"],
  id: ["Web Developer", "Front-End Developer", "Desainer Web Responsif", "Pemecah Masalah Kreatif", "Digital Creator"]
};
const typingEl = document.getElementById("typingText");
let typingIndex = 0, charIndex = 0, deleting = false;

function typeLoop(){
  const words = typingWordsMap[currentLang];
  const word = words[typingIndex % words.length];

  if(!deleting){
    charIndex++;
    typingEl.textContent = word.substring(0, charIndex);
    if(charIndex === word.length){
      deleting = true;
      setTimeout(typeLoop, 1400);
      return;
    }
  } else {
    charIndex--;
    typingEl.textContent = word.substring(0, charIndex);
    if(charIndex === 0){
      deleting = false;
      typingIndex++;
    }
  }
  setTimeout(typeLoop, deleting ? 40 : 90);
}
typeLoop();

// =====================================================
// SCROLL REVEAL (IntersectionObserver)
// =====================================================
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

function observeReveals(){
  document.querySelectorAll(".reveal:not(.visible)").forEach(el => revealObserver.observe(el));
}

// =====================================================
// ANIMATED COUNTERS
// =====================================================
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      let count = 0;
      const step = Math.max(1, Math.round(target / 40));
      const tick = () => {
        count += step;
        if(count >= target){ el.textContent = target; }
        else { el.textContent = count; requestAnimationFrame(tick); }
      };
      tick();
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll(".stat-number").forEach(el => counterObserver.observe(el));

// =====================================================
// PROJECT RENDERING + FILTER
// =====================================================
const projectsGrid = document.getElementById("projectsGrid");

function projectImageMarkup(project){
  return `<div class="img-placeholder" style="background: var(--grad-purple-blue);">${project.title[currentLang]}</div>`;
}

function renderProjects(){
  const dict = translations[currentLang];
  const filtered = currentFilter === "all"
    ? projects
    : projects.filter(p => p.filterTags.includes(currentFilter));

  if(filtered.length === 0){
    projectsGrid.innerHTML = `<p class="empty-state">${dict["empty.noProjects"]}</p>`;
    return;
  }

  projectsGrid.innerHTML = filtered.map(project => `
    <article class="project-card" data-id="${project.id}">
      <div class="project-image" data-action="open-image" data-id="${project.id}">
        ${projectImageMarkup(project)}
        <div class="project-overlay"><span>${dict["project.viewProject"]}</span></div>
      </div>
      <div class="project-body">
        <span class="project-category">${project.categoryLabel[currentLang]}</span>
        <h3 class="project-title">${project.title[currentLang]}</h3>
        <p class="project-desc">${project.description[currentLang]}</p>
        <div class="project-tech">
          ${project.technologies.map(t => `<span class="tech-badge">${t}</span>`).join("")}
        </div>
        <div class="project-actions">
          <a href="${project.demo}" class="btn btn-secondary" target="_blank" rel="noopener">${dict["project.liveDemo"]}</a>
          <a href="${project.github}" class="btn btn-secondary" target="_blank" rel="noopener">${dict["project.github"]}</a>
          <button class="btn btn-primary" data-action="open-case" data-id="${project.id}">${dict["project.caseStudy"]}</button>
        </div>
      </div>
    </article>
  `).join("");

  observeReveals();
}

document.getElementById("projectFilters").addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if(!btn) return;
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  currentFilter = btn.dataset.filter;
  renderProjects();
});

// =====================================================
// PROJECT / CASE STUDY MODAL
// =====================================================
const projectModal = document.getElementById("projectModal");
const projectModalContent = document.getElementById("projectModalContent");

function openCaseStudy(id){
  const project = projects.find(p => p.id === id);
  if(!project) return;
  const dict = translations[currentLang];
  const cs = project.caseStudy;

  projectModalContent.innerHTML = `
    <span class="project-category">${project.categoryLabel[currentLang]}</span>
    <h2>${project.title[currentLang]}</h2>
    <h3>${dict["modal.overview"]}</h3><p>${cs.overview[currentLang]}</p>
    <h3>${dict["modal.challenge"]}</h3><p>${cs.challenge[currentLang]}</p>
    <h3>${dict["modal.approach"]}</h3><p>${cs.approach[currentLang]}</p>
    <h3>${dict["modal.features"]}</h3><ul>${project.features[currentLang].map(f => `<li>${f}</li>`).join("")}</ul>
    <h3>${dict["modal.tech"]}</h3><p>${project.technologies.join(", ")}</p>
    <h3>${dict["modal.decisions"]}</h3><p>${cs.decisions[currentLang]}</p>
    <h3>${dict["modal.learned"]}</h3><p>${cs.learned[currentLang]}</p>
    <h3>${dict["modal.future"]}</h3><p>${cs.future[currentLang]}</p>
    <div class="modal-actions">
      <a href="${project.demo}" class="btn btn-primary" target="_blank" rel="noopener">${dict["modal.demo"]}</a>
      <a href="${project.github}" class="btn btn-secondary" target="_blank" rel="noopener">${dict["modal.repo"]}</a>
    </div>
  `;
  projectModal.classList.add("open");
  projectModal.setAttribute("aria-hidden", "false");
}

function closeProjectModal(){
  projectModal.classList.remove("open");
  projectModal.setAttribute("aria-hidden", "true");
}

document.getElementById("closeProjectModal").addEventListener("click", closeProjectModal);
projectModal.addEventListener("click", (e) => { if(e.target === projectModal) closeProjectModal(); });

// =====================================================
// PROJECT IMAGE MODAL
// =====================================================
const imageModal = document.getElementById("imageModal");
const imageModalImg = document.getElementById("imageModalImg");

function openImageModal(id){
  const project = projects.find(p => p.id === id);
  if(!project) return;
  imageModalImg.src = project.image;
  imageModalImg.alt = project.title[currentLang];
  imageModalImg.onerror = () => { imageModalImg.style.display = "none"; };
  imageModal.classList.add("open");
  imageModal.setAttribute("aria-hidden", "false");
}

function closeImageModal(){
  imageModal.classList.remove("open");
  imageModal.setAttribute("aria-hidden", "true");
  imageModalImg.style.display = "block";
}

document.getElementById("closeImageModal").addEventListener("click", closeImageModal);
imageModal.addEventListener("click", (e) => { if(e.target === imageModal) closeImageModal(); });

// Delegate clicks for dynamically rendered project cards
projectsGrid.addEventListener("click", (e) => {
  const caseBtn = e.target.closest('[data-action="open-case"]');
  const imgBtn = e.target.closest('[data-action="open-image"]');
  if(caseBtn) openCaseStudy(caseBtn.dataset.id);
  else if(imgBtn) openImageModal(imgBtn.dataset.id);
});

// ESC closes any open modal
document.addEventListener("keydown", (e) => {
  if(e.key === "Escape"){
    closeProjectModal();
    closeImageModal();
  }
});

// =====================================================
// CONTACT FORM VALIDATION
// =====================================================
const contactForm = document.getElementById("contactForm");
const formSuccess = document.getElementById("formSuccess");

function validateField(id, isEmail){
  const field = document.getElementById(id);
  const errorEl = document.getElementById(`err-${id}`);
  const group = field.closest(".form-group");
  const dict = translations[currentLang];
  let message = "";

  if(!field.value.trim()){
    message = dict["contact.errors.required"];
  } else if(isEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim())){
    message = dict["contact.errors.email"];
  }

  errorEl.textContent = message;
  group.classList.toggle("invalid", !!message);
  return !message;
}

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const validName = validateField("fullName", false);
  const validEmail = validateField("email", true);
  const validSubject = validateField("subject", false);
  const validMessage = validateField("message", false);

  if(validName && validEmail && validSubject && validMessage){
    formSuccess.classList.add("show");
    contactForm.reset();
    setTimeout(() => formSuccess.classList.remove("show"), 5000);
  }
});

["fullName","email","subject","message"].forEach(id => {
  document.getElementById(id).addEventListener("blur", () => validateField(id, id === "email"));
});

// =====================================================
// MUSIC CONTROL
// =====================================================
const musicToggle = document.getElementById("musicToggle");
const musicIcon = document.getElementById("musicIcon");
const musicLabel = document.getElementById("musicLabel");
const bgMusic = document.getElementById("bgMusic");
let musicPlaying = false;

musicToggle.addEventListener("click", () => {
  const dict = translations[currentLang];
  if(!musicPlaying){
    bgMusic.play().catch(() => {});
    musicIcon.textContent = "🎶";
    musicLabel.textContent = dict["music.playing"];
    musicPlaying = true;
  } else {
    bgMusic.pause();
    musicIcon.textContent = "🔇";
    musicLabel.textContent = dict["music.muted"];
    musicPlaying = false;
  }
});

// =====================================================
// BACK TO TOP
// =====================================================
document.getElementById("backToTop").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// =====================================================
// SMOOTH SCROLLING FOR ANCHOR LINKS
// =====================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e){
    const targetId = this.getAttribute("href");
    if(targetId.length > 1){
      const target = document.querySelector(targetId);
      if(target){
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  });
});

// =====================================================
// INIT
// =====================================================
applyTranslations();
observeReveals();
