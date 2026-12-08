import { ASSETS } from "../config/assets";
import type { LocalizedText } from "../context/LanguageContext";

export type ProjectCategory = "all" | "web" | "ml" | "gis" | "other";
export type CertificateCategory = "all" | "programming" | "web" | "data-ai" | "language";

export type ProjectFeature = {
  title: LocalizedText;
  description: LocalizedText;
};

export type ProjectItem = {
  id: string;
  assetSrc: string;
  title: LocalizedText;
  shortDesc: LocalizedText;
  description: LocalizedText;
  category: Exclude<ProjectCategory, "all">;
  technologies: string[];
  features: ProjectFeature[];
  githubLink?: string;
  demoLink?: string;
};

export type CertificateItem = {
  id: string;
  assetSrc: string;
  title: string;
  category: Exclude<CertificateCategory, "all">;
  issuer?: string;
  desc: LocalizedText;
};

export type EducationItem = {
  name: string;
  years: string;
  current: boolean;
  level: LocalizedText;
  major?: LocalizedText;
};

export type SkillItem = {
  name: string;
  tag: string;
};

export type SkillGroup = {
  id: string;
  title: LocalizedText;
  badge: string;
  items: SkillItem[];
};

export type ActivityItem = {
  id: string;
  images: readonly string[];
  title: LocalizedText;
  desc: LocalizedText;
};

export const PROFILE_INFO = {
  name: "Imam Mahatir Hasibuan",
  brandName: "IMAM MAHATIR HASIBUAN",
  siteTitle: "Imam Mahatir Hasibuan | Personal Portfolio",
  university: "Binus University",
  gpa: "3.04",
  location: "Indonesia",
  email: "imamahatir@gmail.com",
  role: {
    en: "Computer Science · Software Engineering",
    id: "Ilmu Komputer · Rekayasa Perangkat Lunak",
  },
  contacts: {
    github: "https://github.com/ImamMahatirHasibuan",
    linkedin:
      "https://www.linkedin.com/in/imam-mahatir-75169a2a8?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
    email: "https://mail.google.com/mail/?view=cm&fs=1&to=imamahatir@gmail.com",
    whatsapp: "https://wa.me/6289513730840",
    instagram:
      "https://www.instagram.com/imamahatir?igsh=MWVyNjlwcDhpZWRxMQ%3D%3D&utm_source=qr",
  },
} as const;

export const PROJECT_CATEGORIES: { key: ProjectCategory; label: LocalizedText }[] = [
  { key: "all", label: { en: "All", id: "Semua" } },
  { key: "web", label: { en: "Web Apps", id: "Aplikasi Web" } },
  { key: "ml", label: { en: "Machine Learning", id: "Machine Learning" } },
  { key: "gis", label: { en: "Web GIS", id: "Web GIS" } },
  { key: "other", label: { en: "Networking", id: "Jaringan" } },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "project1",
    assetSrc: ASSETS.projects[0],
    title: { en: "Web E-Commerce", id: "Web E-Commerce" },
    shortDesc: {
      en: "Responsive e-commerce front end with product catalog and interactive cart.",
      id: "Front-end website e-commerce responsif dengan katalog produk dan keranjang interaktif.",
    },
    description: {
      en: "A simple e-commerce website designed to display and sell various products like clothes, shoes, and accessories. Built using HTML, CSS, and JavaScript without frameworks, focusing on clean structure, visual hierarchy, and responsive interactions.",
      id: "Website e-commerce yang dirancang untuk menampilkan dan menjual berbagai produk seperti baju, sepatu, dan aksesoris. Dibangun menggunakan HTML, CSS, dan JavaScript tanpa framework, berfokus pada struktur bersih, tampilan, dan interaksi responsif.",
    },
    category: "web",
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
    features: [
      {
        title: { en: "Product Catalog", id: "Katalog Produk" },
        description: {
          en: "Dynamic product display with categories, search functionality, and detailed product pages.",
          id: "Tampilan produk dinamis dengan kategori, pencarian, dan halaman detail produk.",
        },
      },
      {
        title: { en: "Shopping Cart", id: "Keranjang Belanja" },
        description: {
          en: "Interactive shopping cart with add/remove items, quantity adjustment, and total calculation.",
          id: "Keranjang belanja interaktif dengan tambah/hapus item, ubah jumlah, dan kalkulasi total.",
        },
      },
      {
        title: { en: "Responsive Design", id: "Desain Responsif" },
        description: {
          en: "Mobile-first layout that adapts smoothly across desktop, tablet, and mobile devices.",
          id: "Tata letak mobile-first yang bekerja mulus di desktop, tablet, dan ponsel.",
        },
      },
    ],
    githubLink: "https://github.com/ImamMahatirHasibuan/Web-Ecommerce",
    demoLink: "https://web-ecommerce-beta.vercel.app/AboutPage.html",
  },
  {
    id: "project2",
    assetSrc: ASSETS.projects[1],
    title: { en: "LearnHub", id: "LearnHub" },
    shortDesc: {
      en: "Online learning platform with course dashboards, video lessons, and quizzes.",
      id: "Platform pembelajaran online dengan dashboard kursus, video materi, dan kuis interaktif.",
    },
    description: {
      en: "LearnHub is a web-based online learning platform that allows users to join interactive courses, track learning progress, earn certificates, and engage through discussion features.",
      id: "LearnHub adalah platform pembelajaran online berbasis web yang memungkinkan pengguna mengikuti kursus interaktif, melacak progres belajar, memperoleh sertifikat, serta berdiskusi.",
    },
    category: "web",
    technologies: ["React", "Tailwind CSS"],
    features: [
      {
        title: { en: "Learning Dashboard", id: "Dashboard LearnHub" },
        description: {
          en: "Overview of enrolled courses, learning hours, certificates, and streaks.",
          id: "Ringkasan kursus aktif, jam belajar, sertifikat, dan learning streak.",
        },
      },
      {
        title: { en: "Video Player & Quizzes", id: "Pemutar Video & Kuis" },
        description: {
          en: "Interactive video lessons paired with knowledge evaluation quizzes.",
          id: "Materi video interaktif dilengkapi kuis evaluasi pemahaman.",
        },
      },
    ],
    githubLink: "https://github.com/ImamMahatirHasibuan/LearnHub",
    demoLink: "https://hci-kelas.vercel.app/",
  },
  {
    id: "project3",
    assetSrc: ASSETS.projects[2],
    title: { en: "Emotion Detection", id: "Pendeteksi Emosi" },
    shortDesc: {
      en: "Deep learning web app classifying facial expressions from webcam or image uploads.",
      id: "Aplikasi web deep learning untuk mengklasifikasikan ekspresi wajah dari webcam atau foto.",
    },
    description: {
      en: "A web-based application that detects human emotions from images or webcam captures using a deep learning model to classify facial expressions such as Happy, Sad, Surprise, Angry, and Neutral.",
      id: "Aplikasi berbasis web yang mendeteksi emosi manusia dari gambar atau tangkapan webcam menggunakan model deep learning untuk mengklasifikasikan ekspresi wajah seperti Happy, Sad, Surprise, Angry, dan Neutral.",
    },
    category: "ml",
    technologies: ["Python", "Flask", "TensorFlow", "HTML", "CSS"],
    features: [
      {
        title: { en: "Webcam & Upload Analysis", id: "Analisis Webcam & Unggah Foto" },
        description: {
          en: "Capture live frames directly from webcam or upload photos for classification.",
          id: "Ambil gambar langsung dari kamera atau unggah foto untuk analisis emosi.",
        },
      },
      {
        title: { en: "Real-Time Emotion Prediction", id: "Prediksi Emosi Real-Time" },
        description: {
          en: "Displays predicted emotion label alongside the captured preview image.",
          id: "Menampilkan label prediksi emosi bersama pratinjau foto.",
        },
      },
    ],
    githubLink: "https://github.com/ImamMahatirHasibuan/EmotionDetection",
  },
  {
    id: "project4",
    assetSrc: ASSETS.projects[3],
    title: { en: "Fake News Detection", id: "Deteksi Berita Palsu" },
    shortDesc: {
      en: "NLP machine learning web app analyzing linguistic patterns to classify news authenticity.",
      id: "Aplikasi machine learning NLP untuk menganalisis pola bahasa dan mendeteksi keaslian berita.",
    },
    description: {
      en: "FakeNewsDetection is a machine learning project that classifies news articles as fake or real using an NLP model to analyze linguistic patterns and output confidence scores.",
      id: "FakeNewsDetection adalah proyek machine learning yang mengklasifikasikan artikel berita sebagai palsu atau asli menggunakan model NLP lengkap dengan skor keyakinan.",
    },
    category: "ml",
    technologies: ["Python", "Flask", "Scikit-learn", "TensorFlow/Keras", "Pandas"],
    features: [
      {
        title: { en: "NLP Text Classification", id: "Klasifikasi Teks NLP" },
        description: {
          en: "Evaluates headline and article body to predict Fake vs Real news with confidence.",
          id: "Menganalisis judul dan isi berita untuk memprediksi berita palsu atau asli beserta confidence score.",
        },
      },
      {
        title: { en: "Sample Testing & Visualization", id: "Contoh Data & Visualisasi" },
        description: {
          en: "Includes built-in sample articles and clear probability bars for instant verification.",
          id: "Dilengkapi contoh berita siap uji dan visualisasi persentase probabilitas.",
        },
      },
    ],
    githubLink: "https://github.com/ImamMahatirHasibuan/EmotionDetection",
  },
  {
    id: "project5",
    assetSrc: ASSETS.projects[4],
    title: { en: "Facial Attendance System", id: "Absensi Wajah" },
    shortDesc: {
      en: "Computer vision attendance system with real-time face recognition and automated logging.",
      id: "Sistem absensi computer vision dengan pengenalan wajah real-time dan pencatatan otomatis.",
    },
    description: {
      en: "AbsensiWajah is a machine learning application designed to automatically record student attendance using camera-based face recognition and persistent attendance history.",
      id: "AbsensiWajah adalah aplikasi berbasis machine learning untuk mencatat kehadiran mahasiswa secara otomatis menggunakan pengenalan wajah lewat kamera dan riwayat kehadiran.",
    },
    category: "ml",
    technologies: ["Python", "Flask", "OpenCV", "TensorFlow"],
    features: [
      {
        title: { en: "Real-Time Face Recognition", id: "Pengenalan Wajah Real-Time" },
        description: {
          en: "Detects and identifies registered faces directly through the camera feed.",
          id: "Mendeteksi dan mengenali wajah terdaftar secara langsung dari kamera.",
        },
      },
      {
        title: { en: "Automated Attendance Logs", id: "Pencatatan Kehadiran Otomatis" },
        description: {
          en: "Records attendance timestamps automatically into the database without manual input.",
          id: "Menyimpan data kehadiran otomatis ke basis data tanpa input manual.",
        },
      },
    ],
    githubLink: "https://github.com/ImamMahatirHasibuan/EmotionDetection",
  },
  {
    id: "project6",
    assetSrc: ASSETS.projects[5],
    title: { en: "FoodBridge", id: "FoodBridge" },
    shortDesc: {
      en: "Role-based food donation management platform connecting donors, volunteers, and recipients.",
      id: "Platform manajemen donasi makanan berbasis peran yang menghubungkan donatur, relawan, dan penerima.",
    },
    description: {
      en: "A web-based food donation platform connecting surplus food from donors with charities and orphanages while coordinating volunteer pickups to reduce food waste.",
      id: "Platform manajemen donasi makanan berbasis web yang menghubungkan kelebihan makanan dari donatur dengan penerima donasi serta penugasan sukarelawan untuk mengurangi pemborosan pangan.",
    },
    category: "web",
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    features: [
      {
        title: { en: "Role-Based Access", id: "Akses Berbasis Peran" },
        description: {
          en: "Dedicated dashboards for Food Donors, Recipients, Volunteers, and Administrators.",
          id: "Dashboard terpisah untuk Donatur, Penerima, Sukarelawan, dan Admin.",
        },
      },
      {
        title: { en: "Donation Claim & Dispatch", id: "Klaim Donasi & Pengantaran" },
        description: {
          en: "End-to-end status lifecycle from publishing surplus food to volunteer delivery.",
          id: "Alur status lengkap mulai dari publikasi donasi hingga pengantaran oleh relawan.",
        },
      },
    ],
    githubLink: "https://github.com/ImamMahatirHasibuan/FoodBridge",
  },
  {
    id: "project7",
    assetSrc: ASSETS.projects[6],
    title: { en: "Campus Router & Network Design", id: "Perancangan Jaringan Router Cisco" },
    shortDesc: {
      en: "Multi-department Cisco network topology, VLAN segmentation, and subnetting for BINUS Bekasi.",
      id: "Topologi jaringan Cisco, konfigurasi VLAN, dan subnetting untuk kampus BINUS Bekasi.",
    },
    description: {
      en: "A network infrastructure design project using Cisco Packet Tracer for BINUS Bekasi campus, covering detailed topologies, router/switch configuration, VLAN segmentation, and subnetting.",
      id: "Proyek perancangan infrastruktur jaringan menggunakan Cisco Packet Tracer untuk kampus BINUS Bekasi, mencakup topologi jaringan, konfigurasi router dan switch, VLAN, dan subnetting.",
    },
    category: "other",
    technologies: ["Cisco Packet Tracer", "VLAN", "Subnetting", "Routing Protocols"],
    features: [
      {
        title: { en: "Segmented VLAN Topology", id: "Topologi VLAN Tersegmentasi" },
        description: {
          en: "Separates departmental network traffic for improved security and scalability.",
          id: "Memisahkan lalu lintas antar departemen untuk keamanan dan skalabilitas jaringan.",
        },
      },
      {
        title: { en: "Optimized IP Subnetting", id: "Subnetting IP Teroptimasi" },
        description: {
          en: "Efficient IP address allocation across campus units with inter-VLAN routing.",
          id: "Alokasi alamat IP efisien di seluruh unit kampus dengan routing antar subnet.",
        },
      },
    ],
  },
  {
    id: "project8",
    assetSrc: ASSETS.projects[7],
    title: { en: "B-DRAIN Web GIS", id: "B-DRAIN Web GIS" },
    shortDesc: {
      en: "Interactive Bekasi flood & drainage spatial geodashboard built with React, Leaflet, and GeoJSON.",
      id: "Geodashboard Web GIS interaktif analisis titik banjir & drainase Kota Bekasi dengan React dan Leaflet.",
    },
    description: {
      en: "A web-based geographic information system (Web GIS) geodashboard designed to visualize and analyze flood-prone points and drainage infrastructure in Bekasi City with multilayer spatial filters, buffer analysis, and proximity analysis.",
      id: "Geodashboard Sistem Informasi Geografis berbasis web (Web GIS) untuk memvisualisasikan dan menganalisis titik rawan banjir serta infrastruktur drainase di Kota Bekasi dengan filter spasial multilayer, analisis buffer, dan kedekatan.",
    },
    category: "gis",
    technologies: ["React.js", "Leaflet.js", "GeoJSON"],
    features: [
      {
        title: { en: "Multilayer Spatial Map", id: "Peta Spasial Multilayer" },
        description: {
          en: "Visualizes flood-prone points, drainage networks, and Bekasi administrative boundaries.",
          id: "Menampilkan titik rawan banjir, jaringan drainase, dan batas kecamatan Kota Bekasi.",
        },
      },
      {
        title: { en: "Buffer & Proximity Analysis", id: "Analisis Buffer & Kedekatan" },
        description: {
          en: "Identifies priority maintenance zones directly in the browser without desktop GIS.",
          id: "Mengidentifikasi area prioritas pemeliharaan langsung di browser tanpa software GIS desktop.",
        },
      },
    ],
    githubLink: "https://github.com/ImamMahatirHasibuan/B-DRAIN",
    demoLink: "https://b-drain.vercel.app",
  },
  {
    id: "project9",
    assetSrc: ASSETS.projects[8],
    title: { en: "Tripnesia", id: "Tripnesia" },
    shortDesc: {
      en: "Open trip booking platform with Laravel 11, automated PDF tickets, and Midtrans payments.",
      id: "Platform reservasi open trip dengan Laravel 11, tiket PDF otomatis, dan pembayaran Midtrans.",
    },
    description: {
      en: "A full-stack web-based open trip booking platform built with Laravel 11, Bootstrap, and JavaScript featuring destination search, dynamic departure schedules, automated PDF ticketing, and Midtrans payment gateway integration.",
      id: "Platform reservasi open trip berbasis web dengan Laravel 11, Bootstrap, dan JavaScript dilengkapi pencarian destinasi, jadwal keberangkatan dinamis, pembuatan tiket PDF otomatis, dan integrasi pembayaran Midtrans.",
    },
    category: "web",
    technologies: ["Laravel 11", "Bootstrap", "JavaScript", "Midtrans"],
    features: [
      {
        title: { en: "Booking & Midtrans Checkout", id: "Alur Pemesanan & Midtrans" },
        description: {
          en: "Structured open-trip booking flow integrated with Midtrans payment gateway.",
          id: "Alur pemesanan terstruktur yang terintegrasi dengan payment gateway Midtrans.",
        },
      },
      {
        title: { en: "Automated PDF Tickets", id: "Tiket PDF Otomatis" },
        description: {
          en: "Generates downloadable booking tickets automatically after payment confirmation.",
          id: "Menghasilkan tiket PDF secara otomatis setelah pembayaran terkonfirmasi.",
        },
      },
    ],
    githubLink: "https://github.com/ImamMahatirHasibuan/Tripnesia",
  },
  {
    id: "project10",
    assetSrc: ASSETS.projects[9],
    title: { en: "PMS — Property Management System", id: "PMS — Sistem Manajemen Properti" },
    shortDesc: {
      en: "Enterprise building operations suite unifying React frontend, Laravel API, KPIs, and SLAs.",
      id: "Aplikasi manajemen operasional gedung dengan React, Laravel API, KPI kinerja, dan SLA tiket.",
    },
    description: {
      en: "An enterprise web application engineered to automate and centralize daily building operations across Security Patrols, Cleaning Logs, Engineering Tasks, and Tenant Complaints with real-time KPI dashboards and SLA tracking.",
      id: "Aplikasi perusahaan berbasis web untuk mengotomatisasi dan memusatkan operasi harian gedung lintas departemen (Keamanan, Kebersihan, Teknik, Keluhan Penyewa) lengkap dengan dasbor KPI dan pelacakan SLA.",
    },
    category: "web",
    technologies: ["Laravel 11", "React", "JavaScript", "Bootstrap"],
    features: [
      {
        title: { en: "Cross-Department Workflows", id: "Alur Kerja Lintas Departemen" },
        description: {
          en: "Orchestrates Security Patrols, Cleaning Logs, Engineering Tasks, and Tenant Complaints.",
          id: "Mengelola Patroli Keamanan, Catatan Kebersihan, Tugas Teknik, dan Keluhan Penyewa.",
        },
      },
      {
        title: { en: "KPI & Ticket SLA Dashboard", id: "Dasbor KPI & SLA Tiket" },
        description: {
          en: "Unified operational feed tracking real-time KPIs and continuous carry-over tasks.",
          id: "Umpan operasional terpadu untuk memantau KPI, SLA tiket, dan daftar carry-over.",
        },
      },
    ],
    githubLink: "https://github.com/ImamMahatirHasibuan/PMS",
  },
];

export const CERTIFICATE_CATEGORIES: { key: CertificateCategory; label: LocalizedText }[] = [
  { key: "all", label: { en: "All", id: "Semua" } },
  { key: "programming", label: { en: "Programming", id: "Pemrograman" } },
  { key: "web", label: { en: "Web", id: "Web" } },
  { key: "data-ai", label: { en: "Data & AI", id: "Data & AI" } },
  { key: "language", label: { en: "Language", id: "Bahasa" } },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "cert-beelingua-a",
    assetSrc: ASSETS.certificates[0],
    title: "Beelingua Course A Certification",
    category: "language",
    issuer: "BINUS Beelingua",
    desc: {
      en: "English language course completion — Basic User (CEFR A2.2).",
      id: "Penyelesaian kursus bahasa Inggris — Basic User (CEFR A2.2).",
    },
  },
  {
    id: "cert-beelingua-b",
    assetSrc: ASSETS.certificates[1],
    title: "Beelingua Course B Certification",
    category: "language",
    issuer: "BINUS Beelingua",
    desc: {
      en: "English language course completion — Independent User level.",
      id: "Penyelesaian kursus bahasa Inggris — tingkat Independent User.",
    },
  },
  {
    id: "cert-meta-ai",
    assetSrc: ASSETS.certificates[2],
    title: "Meta AI Seminar Certification",
    category: "data-ai",
    issuer: "Meta & BINUS",
    desc: {
      en: "Exploring The Possibilities of Meta AI Seminar — BINUS International Week.",
      id: "Partisipasi seminar Exploring The Possibilities of Meta AI — BINUS International Week.",
    },
  },
  {
    id: "cert-java-basic",
    assetSrc: ASSETS.certificates[3],
    title: "Java Basic Certification",
    category: "programming",
    desc: {
      en: "Fundamentals of object-oriented programming with Java.",
      id: "Dasar-dasar pemrograman berorientasi objek dengan bahasa Java.",
    },
  },
  {
    id: "cert-csharp-basic",
    assetSrc: ASSETS.certificates[4],
    title: "C# Basic Certification",
    category: "programming",
    desc: {
      en: "Fundamentals of programming with the C# language.",
      id: "Dasar-dasar pemrograman dengan bahasa C#.",
    },
  },
  {
    id: "cert-python-basic",
    assetSrc: ASSETS.certificates[5],
    title: "Python Basic Certification",
    category: "programming",
    desc: {
      en: "Fundamentals of programming with Python.",
      id: "Dasar-dasar pemrograman dengan bahasa Python.",
    },
  },
  {
    id: "cert-sql-basic",
    assetSrc: ASSETS.certificates[6],
    title: "SQL Basic Certification",
    category: "data-ai",
    desc: {
      en: "Fundamentals of querying and managing relational data with SQL.",
      id: "Dasar-dasar kueri dan pengelolaan data relasional dengan SQL.",
    },
  },
  {
    id: "cert-js-basic",
    assetSrc: ASSETS.certificates[7],
    title: "JavaScript Basic Certification",
    category: "web",
    desc: {
      en: "Fundamentals of interactive web programming with JavaScript.",
      id: "Dasar-dasar pemrograman web interaktif dengan JavaScript.",
    },
  },
  {
    id: "cert-english",
    assetSrc: ASSETS.certificates[8],
    title: "English Intermediate Certification",
    category: "language",
    issuer: "Jago Bahasa",
    desc: {
      en: "English Intermediate Level proficiency certification (Value: Excellent).",
      id: "Sertifikasi kemampuan bahasa Inggris tingkat Intermediate (Predikat: Excellent).",
    },
  },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    name: "Binus University",
    years: "2023 – Present",
    current: true,
    level: { en: "Undergraduate Degree (S1)", id: "Pendidikan Tinggi (S1)" },
    major: {
      en: "Computer Science — Software Engineering",
      id: "Teknik Informatika — Software Engineering",
    },
  },
  {
    name: "SMAS Cendana",
    years: "2020 – 2023",
    current: false,
    level: { en: "Senior High School", id: "Sekolah Menengah Atas" },
    major: {
      en: "Science / Mathematics & Natural Sciences",
      id: "MIPA (Matematika & IPA)",
    },
  },
  {
    name: "SMPS IT Mutiara",
    years: "2017 – 2019",
    current: false,
    level: { en: "Junior High School", id: "Sekolah Menengah Pertama" },
  },
  {
    name: "SDS IT Mutiara",
    years: "2011 – 2016",
    current: false,
    level: { en: "Primary School", id: "Sekolah Dasar" },
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "languages",
    title: { en: "Programming Languages", id: "Bahasa Pemrograman" },
    badge: "CODE",
    items: [
      { name: "JavaScript", tag: "Core" },
      { name: "TypeScript", tag: "Typed JS" },
      { name: "Python", tag: "Data & AI" },
      { name: "Java", tag: "OOP" },
      { name: "PHP", tag: "Backend" },
      { name: "C / C++", tag: "Systems" },
    ],
  },
  {
    id: "frameworks",
    title: { en: "Frameworks", id: "Framework" },
    badge: "CORE",
    items: [
      { name: "Laravel 11", tag: "Fullstack" },
      { name: "Flask", tag: "Python API" },
    ],
  },
  {
    id: "libraries",
    title: { en: "Libraries & Tools", id: "Library & Tools" },
    badge: "TOOLS",
    items: [
      { name: "React", tag: "UI Library" },
      { name: "Tailwind CSS", tag: "Styling" },
      { name: "Bootstrap", tag: "UI Kit" },
      { name: "Leaflet.js", tag: "Web GIS" },
      { name: "Git", tag: "VCS" },
      { name: "Figma", tag: "UI/UX" },
      { name: "Cisco Packet Tracer", tag: "Network" },
    ],
  },
  {
    id: "web-db",
    title: { en: "Web & Databases", id: "Teknologi Web & Basis Data" },
    badge: "DATA",
    items: [
      { name: "HTML5", tag: "Markup" },
      { name: "CSS3", tag: "Styling" },
      { name: "MySQL", tag: "Database" },
      { name: "GeoJSON", tag: "Spatial" },
    ],
  },
];

export const ACTIVITIES: ActivityItem[] = [
  {
    id: "volleyball",
    images: [ASSETS.activities[0], ASSETS.activities[5]],
    title: { en: "Volleyball Team Coordinator", id: "Koordinator Tim Voli" },
    desc: {
      en: "Coordinated volleyball training sessions, ensuring well-structured drills, steady skill progression, and strong team cohesion.",
      id: "Mengkoordinasikan latihan tim voli, memastikan setiap sesi berjalan teratur, meningkatkan keterampilan, serta menjaga kekompakan tim.",
    },
  },
  {
    id: "jrc",
    images: [ASSETS.activities[1], ASSETS.activities[6]],
    title: { en: "Jakarta Recycle Center", id: "Jakarta Recycle Center" },
    desc: {
      en: "Volunteered in plastic waste recycling initiatives to reduce waste and build public awareness around environmental sustainability.",
      id: "Berkontribusi dalam pengolahan sampah plastik menjadi produk berguna guna mendukung pengurangan limbah dan kesadaran lingkungan.",
    },
  },
  {
    id: "biopore",
    images: [ASSETS.activities[2], ASSETS.activities[7]],
    title: { en: "Recyclub Biopore Initiative", id: "Pembuatan Biopori Recyclub" },
    desc: {
      en: "Initiated biopore infiltration hole programs to reduce waterlogging, manage organic waste, and encourage community eco-action.",
      id: "Menginisiasi program lubang biopori untuk mengurangi genangan air, mengelola sampah organik, dan meningkatkan kepedulian lingkungan.",
    },
  },
  {
    id: "values-interview",
    images: [ASSETS.activities[3], ASSETS.activities[8]],
    title: { en: "Educator & Spiritual Values Interview", id: "Wawancara Nilai Spiritual Guru" },
    desc: {
      en: "Interviewed educators to study how spiritual values shape workplace discipline, ethics, and collaborative organizational culture.",
      id: "Melakukan wawancara dengan para guru mengenai peran nilai spiritual dalam membentuk disiplin kerja dan budaya organisasi positif.",
    },
  },
  {
    id: "pancasila",
    images: [ASSETS.activities[4], ASSETS.activities[9]],
    title: { en: "Pancasila Character Building in Schools", id: "Sosialisasi Nilai Pancasila di Sekolah" },
    desc: {
      en: "Delivered interactive character-building sessions for school students on practicing Pancasila values, unity, and civic responsibility.",
      id: "Memberikan sosialisasi interaktif kepada siswa sekolah mengenai penerapan nilai-nilai Pancasila, persatuan, dan tanggung jawab sosial.",
    },
  },
];
