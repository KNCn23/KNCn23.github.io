/* ===================== i18n ===================== */
const I18N = {
  en: {
    "nav.about": "About",
    "nav.experience": "Experience",
    "nav.projects": "Projects",
    "nav.skills": "Skills",
    "nav.contact": "Contact",

    "hero.hello": "Hi, my name is",
    "hero.title": "Turning ideas into <em>working software.</em>",
    "hero.desc": "Final-year Computer Engineering student at Başkent University, focused on building system architectures: I design operating systems, databases and distributed systems from their parts up and make them run. I interned in the Turkish defense industry on radar software and edge AI. I also work as a freelance web developer.",
    "hero.tag2": "Embedded Systems",
    "hero.tag3": "Systems Programming",
    "hero.tag4": "Optimization",
    "hero.email": "Email me",
    "hero.country": "Türkiye",
    "hero.doc": "Systems architecture · Embedded · Freelance web",
    "hero.cta1": "See the work",
    "hero.cv": "Download CV",
    "now.label": "Last worked on",
    "proj.showall": "Show all {n}",
    "proj.showless": "Show fewer",
    "live.run": "Run it here",
    "live.stop": "Turn off",
    "live.loading": "Loading the machine…",
    "live.fail": "The demo could not be loaded.",
    "live.spin": "Start a busy task",
    "live.crash": "Crash a task",
    "live.kill": "Stop a busy task",
    "live.free": "free",
    "live.idle": "This is a real kernel, running now at 1/8 speed so you can follow it. It has nothing to do yet: start a busy task.",
    "live.one": "One busy task has the CPU to itself. Start another and they take turns, 10 ms each.",
    "live.many": "{n} busy tasks share the CPU, 10 ms at a time.",
    "live.crashed": "That task read an address with no memory behind it. The kernel killed it and carried on.",
    "live.chart": "CPU time of each task, live",
    "tape.t1": "System architecture",
    "tape.t2": "Embedded software",
    "tape.t3": "Distributed systems",
    "tape.t4": "Edge AI",
    "tape.t5": "Web development",
    "tape.t6": "Open to internships",
    "tape.t7": "Ankara, TR",
    "tape.t8": "Class of 2027",
    "tape.t9": "Let's build something",
    "fig.cap": "Fig. 1 — Portrait",

    "spec.k1": "Focus",
    "spec.v1": "Systems architecture",
    "spec.k2": "Languages",
    "spec.k3": "Graduation",
    "spec.v3": "Jan 2027",
    "spec.k4": "Status",
    "spec.v4": "Open to internships",

    "metric.riscv": "Official RISC-V tests passed; the other two need hardware it leaves out",
    "metric.db": "Databases put through random power cuts, no committed row lost",
    "metric.cnn": "Neural network that reads handwritten digits, 97.9% right; it was 21 KB before INT8",
    "metric.maxy": "Unit tests, plus 97 end-to-end, behind a site in production",

    "statement": "I build the parts and <em>the system they form</em>, from the processor to the kernel and from the disk to the network.",
    "about.title": "About Me",
    "about.p1": "I'm a final-year computer engineering student focused on building system architectures. I like building the whole thing myself: a RISC-V computer and the small operating system it boots, a SQL database that survives power cuts, a key-value store that keeps working when servers crash, and a language model that runs in plain C.",
    "about.p2": "I developed CFAR radar applications at Meteksan Savunma and an edge-AI project at BİTES. Since July 2026 I have also been a freelance web developer: with Görkem Varna I built maxytrip.com and took it to production.",
    "about.p3": "Current focus areas:",
    "about.p4": "Before university, I played basketball at a professional level — a background that taught me discipline and teamwork.",
    "about.l1": "Operating systems, databases & distributed systems",
    "about.l2": "Embedded software & RTOS (AArch64, RISC-V)",
    "about.l3": "Edge AI & model quantization (INT8, ONNX)",
    "about.l4": "Freelance web development",
    "about.s1": "Public repos",
    "about.s2": "Internships",
    "about.s3": "Demos in your browser",
    "about.s4": "Graduation",

    "exp.title": "Experience",
    "exp.intern": "— Intern", "exp.intern2": "— Intern", "exp.intern3": "— Intern", "exp.intern4": "— Intern",
    "exp.f1name": "Freelance <span class=\"t-role\">— Web Developer</span>",
    "exp.f1date": "Jul 2026 – present · Remote",
    "exp.f1sub": "Self-employed · Web development",
    "exp.f1desc": "Building websites and web applications for clients. Built and shipped maxytrip.com from scratch with Görkem Varna: a four-language tour, activity and car-rental platform with a multi-tour cart, coupon and pricing rules, QR-coded e-tickets, an admin panel and a CRM, covered by 553 unit and 97 end-to-end tests.",
    "exp.b1date": "Jan – Feb 2025 · Ankara",
    "exp.b1sub": "Defence & Aerospace Technologies",
    "exp.b1desc": "Researched edge AI and developed an edge-AI project. The work was for the defense industry, so I can't share its details.",
    "exp.m1date": "Aug 2024 · Ankara",
    "exp.m1sub": "Defense Technologies",
    "exp.m1desc": "Developed CFAR (constant false alarm rate) radar applications: a system that takes raw radar data from MATLAB and finds the anomalies in it, written in C++.",
    "exp.k1date": "Jul – Aug 2023 · Ankara",
    "exp.k1sub": "Software Development",
    "exp.k1desc": "Built a movie recommendation system in Python on the public Netflix titles dataset, using content similarity. Took part in code reviews. I later rebuilt the project as CineMatch, which runs live in the browser.",
    "exp.n1date": "Jul – Aug 2023",
    "exp.n1sub": "Web Development",
    "exp.n1desc": "Developed websites: design, implementation, testing, debugging and documentation.",
    "exp.eduname": "Başkent University",
    "exp.edudate": "Sept 2019 – Jan 2027 · Ankara",
    "exp.edusub": "B.Sc. Computer Engineering",
    "exp.edudesc": "Coursework and lab projects covering data structures, algorithms, operating systems, computer networks, cryptography, embedded systems and AI/ML. Languages: Turkish (native), English (professional working proficiency).",

    "proj.title": "Projects",
    "proj.featured": "Featured",
    "proj.all": "More Projects",
    "proj.viewall": "View all on GitHub →",
    "proj.demo": "Live demo",
    "proj.code": "Code",
    "proj.prod": "In production",
    "proj.private": "Private repo",
    "proj.with": "Co-developer:",

    "skills.title": "Skills & Tools",
    "skills.g1": "Languages",
    "skills.g2": "Embedded & Systems",
    "skills.g3": "AI & Optimization",
    "skills.g4": "Backend & Tools",

    "contact.kicker": "05 — Contact",
    "contact.title": "Always building, <em>always learning.</em>",
    "contact.desc": "I'm open to internship and entry-level roles in systems, embedded software and edge AI, and to freelance web projects. Whether you have a question or just want to say hi, my inbox is open.",
    "contact.cta": "Say Hello",
    "contact.cv": "Download CV (PDF)",

    "footer.built": "Designed & built by",
    "footer.src": "Source on GitHub",

    "rail.top": "Home",

    "meta.desc": "Portfolio of Ata Kaan Can Olcay, a final-year Computer Engineering student who builds system architectures and works as a freelance web developer. Operating systems, databases, distributed systems and embedded software.",
    "gh.title": "Live from GitHub",
    "gh.stars": "total stars",
    "gh.push": "last push",

    "filter.all": "All",
    "filter.systems": "Embedded & Systems",
    "filter.ai": "AI & ML",
    "filter.security": "Security & Crypto",
    "filter.opt": "Optimization",
    "filter.web": "Web & Backend",
    "filter.game": "Games"
  },

  tr: {
    "nav.about": "Hakkımda",
    "nav.experience": "Deneyim",
    "nav.projects": "Projeler",
    "nav.skills": "Yetenekler",
    "nav.contact": "İletişim",

    "hero.hello": "Merhaba, ben",
    "hero.title": "Fikirleri <em>çalışan yazılıma</em> dönüştürüyorum.",
    "hero.desc": "Başkent Üniversitesi Bilgisayar Mühendisliği son sınıf öğrencisiyim ve sistem mimarileri kurmaya odaklanıyorum: işletim sistemlerini, veritabanlarını ve dağıtık sistemleri parçalarından başlayarak tasarlayıp çalışır hâle getiriyorum. Türk savunma sanayisinde radar yazılımı ve edge AI stajları yaptım. Aynı zamanda serbest web geliştiriciyim.",
    "hero.tag2": "Gömülü Sistemler",
    "hero.tag3": "Sistem Programlama",
    "hero.tag4": "Optimizasyon",
    "hero.email": "E-posta gönder",
    "hero.country": "Türkiye",
    "hero.doc": "Sistem mimarisi · Gömülü yazılım · Serbest web",
    "hero.cta1": "Projelere göz at",
    "hero.cv": "CV'yi indir",
    "now.label": "Son çalıştığım proje:",
    "proj.showall": "Tümünü göster ({n})",
    "proj.showless": "Daha az göster",
    "live.run": "Burada çalıştır",
    "live.stop": "Kapat",
    "live.loading": "Makine yükleniyor…",
    "live.fail": "Demo yüklenemedi.",
    "live.spin": "Meşgul görev başlat",
    "live.crash": "Bir görevi çökert",
    "live.kill": "Meşgul görevi durdur",
    "live.free": "boş",
    "live.idle": "Bu gerçek bir çekirdek ve şu an çalışıyor; izleyebilmen için 8 kat yavaşlatıldı. Henüz işi yok: meşgul bir görev başlat.",
    "live.one": "Tek meşgul görev işlemciyi tek başına kullanıyor. Bir tane daha başlat, 10 ms'lik sıralarla paylaşsınlar.",
    "live.many": "{n} meşgul görev işlemciyi 10 ms'lik sıralarla paylaşıyor.",
    "live.crashed": "Görev, arkasında bellek olmayan bir adresi okudu. Çekirdek onu öldürdü ve çalışmaya devam etti.",
    "live.chart": "Her görevin işlemci süresi, canlı",
    "tape.t1": "Sistem mimarisi",
    "tape.t2": "Gömülü yazılım",
    "tape.t3": "Dağıtık sistemler",
    "tape.t4": "Edge AI",
    "tape.t5": "Web geliştirme",
    "tape.t6": "Staja açık",
    "tape.t7": "Ankara",
    "tape.t8": "2027 mezunu",
    "tape.t9": "Birlikte bir şey yapalım",
    "fig.cap": "Şek. 1 — Portre",

    "spec.k1": "Odak",
    "spec.v1": "Sistem mimarisi",
    "spec.k2": "Diller",
    "spec.k3": "Mezuniyet",
    "spec.v3": "Ocak 2027",
    "spec.k4": "Durum",
    "spec.v4": "Staja açık",

    "metric.riscv": "Resmî RISC-V testi geçti; kalan ikisi bu makinede olmayan donanımı deniyor",
    "metric.db": "Veritabanında rastgele elektrik kesintisi denendi, kaydedilmiş tek satır kaybolmadı",
    "metric.cnn": "El yazısı rakamları %97,9 doğrulukla okuyan sinir ağı; INT8'den önce 21 KB'tı",
    "metric.maxy": "Birim testi, ayrıca 97 uçtan uca test; yayındaki bir ürünün arkasında",

    "statement": "Parçaları tek tek kurup <em>bütün bir sisteme</em> dönüştürüyorum: işlemciden çekirdeğe, diskten ağa.",
    "about.title": "Hakkımda",
    "about.p1": "Sistem mimarileri kurmaya odaklanan son sınıf bilgisayar mühendisliği öğrencisiyim. Bir şeyi baştan sona kendim kurmayı seviyorum: bir RISC-V bilgisayarı ve üzerinde açılan küçük işletim sistemi, elektrik kesintisinden sağ çıkan bir SQL veritabanı, sunucular çökse de çalışan bir anahtar-değer deposu ve saf C ile çalışan bir dil modeli.",
    "about.p2": "Meteksan Savunma'da CFAR radar uygulamaları, BİTES'te bir edge AI projesi geliştirdim. Temmuz 2026'dan beri serbest web geliştirici olarak da çalışıyorum; Görkem Varna ile birlikte maxytrip.com'u kurup yayına aldık.",
    "about.p3": "Odaklandığım alanlar:",
    "about.p4": "Üniversite öncesinde profesyonel düzeyde basketbol oynadım; bu deneyim bana disiplin ve takım çalışması kazandırdı.",
    "about.l1": "İşletim sistemleri, veritabanları ve dağıtık sistemler",
    "about.l2": "Gömülü yazılım ve RTOS (AArch64, RISC-V)",
    "about.l3": "Edge AI ve model nicemleme (INT8, ONNX)",
    "about.l4": "Serbest web geliştirme",
    "about.s1": "Açık repo",
    "about.s2": "Staj",
    "about.s3": "Tarayıcıda demo",
    "about.s4": "Mezuniyet",

    "exp.title": "Deneyim",
    "exp.intern": "— Stajyer", "exp.intern2": "— Stajyer", "exp.intern3": "— Stajyer", "exp.intern4": "— Stajyer",
    "exp.f1name": "Serbest Çalışan <span class=\"t-role\">— Web Geliştirici</span>",
    "exp.f1date": "Tem 2026 – günümüz · Uzaktan",
    "exp.f1sub": "Freelance · Web geliştirme",
    "exp.f1desc": "Müşteriler için web siteleri ve web uygulamaları geliştiriyorum. Görkem Varna ile maxytrip.com'u sıfırdan geliştirip yayına aldık: çok turlu sepet, kupon ve fiyat kuralları, QR kodlu e-bilet, yönetim paneli ve CRM içeren dört dilli tur, aktivite ve araç kiralama platformu; 553 birim ve 97 uçtan uca testle korunuyor.",
    "exp.b1date": "Oca – Şub 2025 · Ankara",
    "exp.b1sub": "Savunma ve Havacılık Teknolojileri",
    "exp.b1desc": "Edge AI üzerine araştırma yaptım ve bir edge AI projesi geliştirdim. Çalışma savunma sanayisi kapsamında olduğu için ayrıntılarını paylaşamıyorum.",
    "exp.m1date": "Ağu 2024 · Ankara",
    "exp.m1sub": "Savunma Teknolojileri",
    "exp.m1desc": "CFAR (sabit yanlış alarm oranı) radar uygulamaları geliştirdim: ham radar verisini MATLAB'den alıp içindeki anomalileri bulan, C++ ile yazdığım bir sistem.",
    "exp.k1date": "Tem – Ağu 2023 · Ankara",
    "exp.k1sub": "Yazılım Geliştirme",
    "exp.k1desc": "Herkese açık Netflix katalog verisiyle, içerik benzerliğine dayanan bir film öneri sistemi kurdum (Python). Kod incelemelerine katıldım. Projeyi sonradan CineMatch adıyla yeniledim; tarayıcıda canlı çalışıyor.",
    "exp.n1date": "Tem – Ağu 2023",
    "exp.n1sub": "Web Geliştirme",
    "exp.n1desc": "Web siteleri geliştirdim: tasarım, kodlama, test, hata ayıklama ve dokümantasyon.",
    "exp.eduname": "Başkent Üniversitesi",
    "exp.edudate": "Eyl 2019 – Oca 2027 · Ankara",
    "exp.edusub": "Bilgisayar Mühendisliği (Lisans)",
    "exp.edudesc": "Veri yapıları, algoritmalar, işletim sistemleri, bilgisayar ağları, kriptografi, gömülü sistemler ve yapay zekâ/ML üzerine dersler ve laboratuvar projeleri. Diller: Türkçe (ana dil), İngilizce (profesyonel düzey).",

    "proj.title": "Projeler",
    "proj.featured": "Öne Çıkanlar",
    "proj.all": "Diğer Projeler",
    "proj.viewall": "Tümünü GitHub'da gör →",
    "proj.demo": "Canlı demo",
    "proj.code": "Kod",
    "proj.prod": "Yayında",
    "proj.private": "Kapalı repo",
    "proj.with": "Ortak geliştirici:",

    "skills.title": "Yetenekler ve Araçlar",
    "skills.g1": "Diller",
    "skills.g2": "Gömülü ve Sistemler",
    "skills.g3": "Yapay Zekâ ve Optimizasyon",
    "skills.g4": "Backend ve Araçlar",

    "contact.kicker": "05 — İletişim",
    "contact.title": "Hep geliştiriyorum, <em>hep öğreniyorum.</em>",
    "contact.desc": "Sistem yazılımı, gömülü yazılım ve edge AI alanlarında staj ve yeni mezun pozisyonlarına, ayrıca serbest web projelerine açığım. Bir sorunuz varsa ya da sadece merhaba demek isterseniz kutum açık.",
    "contact.cta": "Merhaba De",
    "contact.cv": "CV'yi İndir (PDF)",

    "footer.built": "Tasarım ve geliştirme:",
    "footer.src": "Kaynak kodu GitHub'da",

    "rail.top": "Başlangıç",

    "meta.desc": "Ata Kaan Can Olcay'ın portfolyosu: sistem mimarileri kuran ve serbest web geliştiricilik yapan bilgisayar mühendisliği son sınıf öğrencisi. İşletim sistemleri, veritabanları, dağıtık sistemler ve gömülü yazılım.",
    "gh.title": "GitHub'dan Canlı",
    "gh.stars": "toplam yıldız",
    "gh.push": "son push",

    "filter.all": "Tümü",
    "filter.systems": "Gömülü ve Sistemler",
    "filter.ai": "Yapay Zekâ ve ML",
    "filter.security": "Güvenlik ve Kripto",
    "filter.opt": "Optimizasyon",
    "filter.web": "Web ve Backend",
    "filter.game": "Oyunlar"
  }
};

/* ===================== Projects data ===================== */
const GH = "https://github.com/KNCn23/";

/* Small thematic illustrations for the featured cards (inline SVG,
   themed via CSS custom properties). */
const ART = {
  maxy: `<svg viewBox="0 0 1000 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <g font-family="monospace" text-anchor="middle">
      <line x1="150" y1="98" x2="925" y2="98" stroke="var(--border)" stroke-dasharray="4 5"/>
      <g class="stage" style="--d:0s"><rect class="stage-box" x="70" y="30" width="160" height="48" fill="var(--paper-2)" stroke="var(--ink)"/><text x="150" y="52" font-size="12" fill="var(--ink)">SEARCH</text><text x="150" y="67" font-size="9" fill="var(--text-dim)">tours · cars</text></g>
      <g class="stage" style="--d:1.32s"><rect class="stage-box" x="270" y="30" width="160" height="48" fill="var(--paper-2)" stroke="var(--ink)"/><text x="350" y="52" font-size="12" fill="var(--ink)">CART</text><text x="350" y="67" font-size="9" fill="var(--text-dim)">multi-tour · tiered</text></g>
      <g class="stage" style="--d:2.52s"><rect class="stage-box" x="470" y="30" width="160" height="48" fill="var(--accent-soft)" stroke="var(--accent)"/><text x="550" y="52" font-size="12" fill="var(--accent)">CHECKOUT</text><text x="550" y="67" font-size="9" fill="var(--text-dim)">coupon · EUR/TRY</text></g>
      <g class="stage" style="--d:3.72s"><rect class="stage-box" x="670" y="30" width="160" height="48" fill="var(--paper-2)" stroke="var(--ink)"/><text x="750" y="52" font-size="12" fill="var(--ink)">E-TICKET</text><text x="750" y="67" font-size="9" fill="var(--text-dim)">PDF · QR</text></g>
      <g class="stage" style="--d:4.92s"><rect class="stage-box" x="870" y="30" width="110" height="48" fill="var(--ink)" stroke="var(--ink)"/><text x="925" y="52" font-size="12" fill="var(--paper)">ADMIN</text><text x="925" y="67" font-size="9" fill="#9c958a">CRM · audit</text></g>
      <rect class="mx-token" x="146" y="94" width="8" height="8" fill="var(--accent)"/>
      <g font-size="9" fill="var(--text-dim)">
        <text x="70" y="18" text-anchor="start">TR · EN · DE · PL</text>
        <text x="980" y="18" text-anchor="end">553 unit · 97 e2e</text>
      </g>
    </g>
  </svg>`,

  tcp: `<svg viewBox="0 0 400 96" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <g font-family="monospace" font-size="9" text-anchor="middle">
      <rect x="30" y="8" width="58" height="18" fill="none" stroke="var(--ink)"/>
      <text x="59" y="21" fill="var(--ink)">ETH</text>
      <rect x="88" y="8" width="58" height="18" fill="none" stroke="var(--ink)"/>
      <text x="117" y="21" fill="var(--ink)">IPv4</text>
      <rect x="146" y="8" width="58" height="18" fill="var(--accent-soft)" stroke="var(--accent)"/>
      <text x="175" y="21" fill="var(--accent)">TCP</text>
      <rect x="204" y="8" width="166" height="18" fill="none" stroke="var(--border)" stroke-dasharray="3 3"/>
      <text x="287" y="21" fill="var(--text-dim)">PAYLOAD</text>
    </g>
    <line x1="60" y1="34" x2="60" y2="92" stroke="var(--border)"/>
    <line x1="340" y1="34" x2="340" y2="92" stroke="var(--border)"/>
    <g font-family="monospace" font-size="8" fill="var(--text-dim)">
      <line class="msg-line" style="--d:0s" pathLength="1" x1="66" y1="46" x2="330" y2="52" stroke="var(--accent)"/>
      <g class="msg-head" style="--d:0s"><polygon points="334,52 325,48 326,55" fill="var(--accent)"/><text x="200" y="42">SYN</text></g>
      <line class="msg-line" style="--d:.8s" pathLength="1" x1="334" y1="62" x2="70" y2="68" stroke="var(--ink)"/>
      <g class="msg-head" style="--d:.8s"><polygon points="66,68 75,64 74,71" fill="var(--ink)"/><text x="200" y="59">SYN-ACK</text></g>
      <line class="msg-line" style="--d:1.6s" pathLength="1" x1="66" y1="78" x2="330" y2="84" stroke="var(--accent)"/>
      <g class="msg-head" style="--d:1.6s"><polygon points="334,84 325,80 326,87" fill="var(--accent)"/><text x="200" y="75">ACK</text></g>
    </g>
  </svg>`,



  btree: `<svg viewBox="0 0 800 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" font-family="monospace">
    <g fill="none" stroke="var(--border)">
      <path d="M147 32C147 52 60 46 60 66"/><path d="M185 32C185 52 160 46 160 66"/><path d="M223 32C223 52 260 46 260 66"/>
    </g>
    <path d="M261 32C261 52 360 46 360 66" fill="none" stroke="var(--accent)"/>
    <g class="stage" style="--d:0s">
      <rect class="stage-box" x="128" y="8" width="164" height="24" fill="var(--paper-2)" stroke="var(--ink)"/>
      <text x="147" y="24" font-size="10" fill="var(--ink)" text-anchor="middle">27</text>
      <text x="185" y="24" font-size="10" fill="var(--ink)" text-anchor="middle">51</text>
      <text x="223" y="24" font-size="10" fill="var(--ink)" text-anchor="middle">78</text>
    </g>
    <g class="stage" style="--d:0.4s">
      <rect class="stage-box" x="18" y="66" width="84" height="46" fill="var(--paper-2)" stroke="var(--ink)"/>
      <text x="34" y="93" font-size="10" fill="var(--ink)" text-anchor="middle">3</text>
      <text x="60" y="93" font-size="10" fill="var(--ink)" text-anchor="middle">15</text>
      <text x="86" y="93" font-size="10" fill="var(--ink)" text-anchor="middle">27</text>
    </g>
    <g class="stage" style="--d:0.4s">
      <rect class="stage-box" x="118" y="66" width="84" height="46" fill="var(--paper-2)" stroke="var(--ink)"/>
      <text x="134" y="93" font-size="10" fill="var(--ink)" text-anchor="middle">30</text>
      <text x="160" y="93" font-size="10" fill="var(--ink)" text-anchor="middle">42</text>
      <text x="186" y="93" font-size="10" fill="var(--ink)" text-anchor="middle">51</text>
    </g>
    <g class="stage" style="--d:0.4s">
      <rect class="stage-box" x="218" y="66" width="84" height="46" fill="var(--paper-2)" stroke="var(--ink)"/>
      <text x="234" y="93" font-size="10" fill="var(--ink)" text-anchor="middle">54</text>
      <text x="260" y="93" font-size="10" fill="var(--ink)" text-anchor="middle">66</text>
      <text x="286" y="93" font-size="10" fill="var(--ink)" text-anchor="middle">78</text>
    </g>
    <g class="stage" style="--d:0.8s">
      <rect class="stage-box" x="318" y="66" width="84" height="46" fill="var(--accent-soft)" stroke="var(--accent)"/>
      <text x="334" y="93" font-size="10" fill="var(--accent)" text-anchor="middle">81</text>
      <text x="360" y="93" font-size="10" fill="var(--accent)" text-anchor="middle">90</text>
      <text x="386" y="93" font-size="10" fill="var(--accent)" text-anchor="middle">96</text>
    </g>
    <text x="430" y="64" font-size="12" fill="var(--text-dim)">→</text>
    <g class="stage" style="--d:1.4s">
      <rect class="stage-box" x="462" y="40" width="104" height="38" fill="var(--accent-soft)" stroke="var(--accent)"/>
      <text x="514" y="57" font-size="11" fill="var(--accent)" text-anchor="middle">log + fsync</text>
      <text x="514" y="70" font-size="8" fill="var(--text-dim)" text-anchor="middle">write-ahead</text>
    </g>
    <text x="582" y="64" font-size="12" fill="var(--text-dim)">→</text>
    <g class="stage" style="--d:2s">
      <rect class="stage-box" x="612" y="40" width="88" height="38" fill="var(--paper-2)" stroke="var(--ink)"/>
      <text x="656" y="57" font-size="11" fill="var(--ink)" text-anchor="middle">data file</text>
      <text x="656" y="70" font-size="8" fill="var(--text-dim)" text-anchor="middle">4 KiB pages</text>
    </g>
    <text x="722" y="57" font-size="9" fill="var(--accent)">power cut</text>
    <text x="722" y="70" font-size="9" fill="var(--accent)">0 rows lost</text>
  </svg>`,

  llm: `<svg viewBox="0 0 400 96" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" font-family="monospace">
    <g class="stage" style="--d:0.0s"><rect class="stage-box" x="14" y="10" width="66" height="20" fill="var(--paper-2)" stroke="var(--ink)"/><text x="47" y="24" font-size="10" fill="var(--ink)" text-anchor="middle">Once</text></g>
    <path d="M80 20C104 20 104 48 128 48" fill="none" stroke="var(--border)"/>
    <g class="stage" style="--d:0.3s"><rect class="stage-box" x="14" y="38" width="66" height="20" fill="var(--paper-2)" stroke="var(--ink)"/><text x="47" y="52" font-size="10" fill="var(--ink)" text-anchor="middle">upon</text></g>
    <path d="M80 48C104 48 104 48 128 48" fill="none" stroke="var(--border)"/>
    <g class="stage" style="--d:0.6s"><rect class="stage-box" x="14" y="66" width="66" height="20" fill="var(--paper-2)" stroke="var(--ink)"/><text x="47" y="80" font-size="10" fill="var(--ink)" text-anchor="middle">a</text></g>
    <path d="M80 76C104 76 104 48 128 48" fill="none" stroke="var(--border)"/>
    <g class="stage" style="--d:1.0s"><rect class="stage-box" x="128" y="16" width="24" height="64" fill="var(--accent-soft)" stroke="var(--accent)"/></g>
    <g class="stage" style="--d:1.3s"><rect class="stage-box" x="162" y="16" width="24" height="64" fill="var(--accent-soft)" stroke="var(--accent)"/></g>
    <g class="stage" style="--d:1.6s"><rect class="stage-box" x="196" y="16" width="24" height="64" fill="var(--accent-soft)" stroke="var(--accent)"/></g>
    <g class="stage" style="--d:1.9s"><rect class="stage-box" x="230" y="16" width="24" height="64" fill="var(--accent-soft)" stroke="var(--accent)"/></g>
    <text x="191" y="93" font-size="8" fill="var(--text-dim)" text-anchor="middle">4 transformer layers</text>
    <path d="M254 48H292" stroke="var(--accent)" fill="none"/>
    <g class="stage" style="--d:2.3s"><rect class="stage-box" x="292" y="36" width="92" height="24" fill="var(--accent-soft)" stroke="var(--accent)"/><text x="338" y="52" font-size="11" fill="var(--accent)" text-anchor="middle">time, ...</text></g>
  </svg>`,

  raft: `<svg viewBox="0 0 800 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" font-family="monospace">
    <circle cx="140" cy="28" r="7" fill="var(--accent)" stroke="var(--accent)"/>
    <text x="120" y="32" font-size="10" fill="var(--accent)" text-anchor="end">node 1</text><text x="158" y="32" font-size="10" fill="var(--accent)">leader</text>
    <g class="stage" style="--d:0.0s"><rect class="stage-box" x="250" y="18" width="28" height="20" fill="var(--paper-2)" stroke="var(--ink)"/><rect class="stage-box" x="284" y="18" width="28" height="20" fill="var(--paper-2)" stroke="var(--ink)"/><rect class="stage-box" x="318" y="18" width="28" height="20" fill="var(--paper-2)" stroke="var(--ink)"/><rect class="stage-box" x="352" y="18" width="28" height="20" fill="var(--paper-2)" stroke="var(--ink)"/><rect class="stage-box" x="386" y="18" width="28" height="20" fill="var(--paper-2)" stroke="var(--ink)"/><rect class="stage-box" x="420" y="18" width="28" height="20" fill="var(--paper-2)" stroke="var(--ink)"/><rect class="stage-box" x="454" y="18" width="28" height="20" fill="var(--accent-soft)" stroke="var(--accent)"/><rect class="stage-box" x="488" y="18" width="28" height="20" fill="var(--accent-soft)" stroke="var(--accent)"/><rect class="stage-box" x="522" y="18" width="28" height="20" fill="var(--accent-soft)" stroke="var(--accent)"/><rect class="stage-box" x="556" y="18" width="28" height="20" fill="var(--accent-soft)" stroke="var(--accent)"/></g>
    <circle cx="140" cy="60" r="7" fill="none" stroke="var(--ink)"/>
    <text x="120" y="64" font-size="10" fill="var(--ink)" text-anchor="end">node 2</text><text x="158" y="64" font-size="10" fill="var(--ink)">follower</text>
    <g class="stage" style="--d:0.6s"><rect class="stage-box" x="250" y="50" width="28" height="20" fill="var(--paper-2)" stroke="var(--ink)"/><rect class="stage-box" x="284" y="50" width="28" height="20" fill="var(--paper-2)" stroke="var(--ink)"/><rect class="stage-box" x="318" y="50" width="28" height="20" fill="var(--paper-2)" stroke="var(--ink)"/><rect class="stage-box" x="352" y="50" width="28" height="20" fill="var(--paper-2)" stroke="var(--ink)"/><rect class="stage-box" x="386" y="50" width="28" height="20" fill="var(--paper-2)" stroke="var(--ink)"/><rect class="stage-box" x="420" y="50" width="28" height="20" fill="var(--paper-2)" stroke="var(--ink)"/><rect class="stage-box" x="454" y="50" width="28" height="20" fill="var(--accent-soft)" stroke="var(--accent)"/><rect class="stage-box" x="488" y="50" width="28" height="20" fill="var(--accent-soft)" stroke="var(--accent)"/><rect class="stage-box" x="522" y="50" width="28" height="20" fill="var(--accent-soft)" stroke="var(--accent)"/><rect class="stage-box" x="556" y="50" width="28" height="20" fill="var(--accent-soft)" stroke="var(--accent)"/></g>
    <circle cx="140" cy="92" r="7" fill="none" stroke="var(--text-dim)" stroke-dasharray="2 3"/>
    <text x="120" y="96" font-size="10" fill="var(--text-dim)" text-anchor="end">node 3</text><text x="158" y="96" font-size="10" fill="var(--text-dim)">crashed</text>
    <rect x="250" y="82" width="28" height="20" fill="none" stroke="var(--text-dim)" stroke-dasharray="2 3"/><rect x="284" y="82" width="28" height="20" fill="none" stroke="var(--text-dim)" stroke-dasharray="2 3"/><rect x="318" y="82" width="28" height="20" fill="none" stroke="var(--text-dim)" stroke-dasharray="2 3"/><rect x="352" y="82" width="28" height="20" fill="none" stroke="var(--text-dim)" stroke-dasharray="2 3"/><rect x="386" y="82" width="28" height="20" fill="none" stroke="var(--text-dim)" stroke-dasharray="2 3"/><rect x="420" y="82" width="28" height="20" fill="none" stroke="var(--text-dim)" stroke-dasharray="2 3"/>
    <text x="622" y="44" font-size="11" fill="var(--ink)">2 of 3 agree,</text>
    <text x="622" y="60" font-size="11" fill="var(--accent)">writing goes on</text>
    <text x="622" y="96" font-size="9" fill="var(--text-dim)">node 3 catches up later</text>
  </svg>`,

  lanes: `<svg viewBox="0 0 800 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" font-family="monospace">
    <path d="M18 3H600M18 26H600M18 49H600M18 72H600M18 95H600M18 118H600" stroke="var(--border)"/>
    <text x="18" y="18" font-size="10" fill="var(--ink)">idle</text>
    <text x="18" y="41" font-size="10" fill="var(--ink)">shell</text>
    <text x="18" y="64" font-size="10" fill="var(--ink)">spin</text>
    <text x="18" y="87" font-size="10" fill="var(--ink)">spin</text>
    <text x="18" y="110" font-size="10" fill="var(--accent)">crash</text>
    <path d="M78 23v-16h6v16zM87 23v-16h6v16zM96 23v-16h6v16zM105 23v-16h6v16zM114 23v-16h6v16zM123 23v-16h6v16zM132 23v-16h6v16zM141 23v-16h6v16zM150 23v-16h6v16z" fill="var(--border)"/>
    <path d="M78 46v-2h6v2zM87 46v-2h6v2zM96 46v-2h6v2zM105 46v-2h6v2zM114 46v-2h6v2zM123 46v-2h6v2zM132 46v-2h6v2zM141 46v-2h6v2zM150 46v-2h6v2zM159 46v-2h6v2zM168 46v-2h6v2zM177 46v-2h6v2zM186 46v-2h6v2zM195 46v-2h6v2zM204 46v-2h6v2zM213 46v-2h6v2zM222 46v-2h6v2zM231 46v-2h6v2zM240 46v-2h6v2zM249 46v-2h6v2zM258 46v-2h6v2zM276 46v-2h6v2zM294 46v-2h6v2zM312 46v-2h6v2zM330 46v-2h6v2zM348 46v-2h6v2zM366 46v-2h6v2zM384 46v-2h6v2zM402 46v-2h6v2zM420 46v-2h6v2zM438 46v-2h6v2zM456 46v-2h6v2zM474 46v-2h6v2zM492 46v-2h6v2zM510 46v-2h6v2zM528 46v-2h6v2zM546 46v-2h6v2zM564 46v-2h6v2zM582 46v-2h6v2z" fill="var(--text-dim)"/>
    <path d="M159 69v-16h6v16zM168 69v-16h6v16zM177 69v-16h6v16zM186 69v-16h6v16zM195 69v-16h6v16zM204 69v-16h6v16zM213 69v-16h6v16zM222 69v-16h6v16zM231 69v-16h6v16zM240 69v-16h6v16zM249 69v-16h6v16zM258 69v-16h6v16zM276 69v-16h6v16zM294 69v-16h6v16zM312 69v-16h6v16zM330 69v-16h6v16zM348 69v-16h6v16zM366 69v-16h6v16zM384 69v-16h6v16zM402 69v-16h6v16zM420 69v-16h6v16zM438 69v-16h6v16zM456 69v-16h6v16zM474 69v-16h6v16zM492 69v-16h6v16zM510 69v-16h6v16zM528 69v-16h6v16zM546 69v-16h6v16zM564 69v-16h6v16zM582 69v-16h6v16z" fill="var(--ink)"/>
    <path d="M267 92v-16h6v16zM285 92v-16h6v16zM303 92v-16h6v16zM321 92v-16h6v16zM339 92v-16h6v16zM357 92v-16h6v16zM375 92v-16h6v16zM393 92v-16h6v16zM411 92v-16h6v16zM429 92v-16h6v16zM447 92v-16h6v16zM465 92v-16h6v16zM483 92v-16h6v16zM501 92v-16h6v16zM519 92v-16h6v16zM537 92v-16h6v16zM555 92v-16h6v16zM573 92v-16h6v16zM591 92v-16h6v16z" fill="var(--text-dim)"/>
    <g class="stage" style="--d:1s"><rect class="stage-box" x="447" y="99" width="6" height="16" fill="var(--accent)" stroke="var(--accent)"/></g>
    <text x="626" y="44" font-size="9" fill="var(--text-dim)">1 column = 10 ms</text>
    <text x="626" y="72" font-size="11" fill="var(--ink)">one task crashes,</text>
    <text x="626" y="88" font-size="11" fill="var(--accent)">the others go on</text>
  </svg>`,

  whatif: `<svg viewBox="0 0 800 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" font-family="monospace">
    <g>
      <rect x="18" y="6" width="130" height="6" fill="var(--paper-2)" stroke="var(--border)"/>
      <rect x="151" y="6" width="196" height="6" fill="var(--paper-2)" stroke="var(--border)"/>
      <rect x="350" y="6" width="205" height="6" fill="var(--paper-2)" stroke="var(--border)"/>
      <g class="stage" style="--d:0s"><rect class="stage-box" x="18" y="17" width="130" height="15" fill="var(--accent-soft)" stroke="var(--accent)"/><text x="83" y="28" font-size="9" fill="var(--accent)" text-anchor="middle">S</text></g>
      <g class="stage" style="--d:0.6s"><rect class="stage-box" x="151" y="17" width="177" height="15" fill="var(--accent-soft)" stroke="var(--accent)"/><text x="239" y="28" font-size="9" fill="var(--accent)" text-anchor="middle">H</text></g>
      <g class="stage" style="--d:1.2s"><rect class="stage-box" x="331" y="17" width="224" height="15" fill="var(--accent-soft)" stroke="var(--accent)"/><text x="443" y="28" font-size="9" fill="var(--accent)" text-anchor="middle">H</text></g>
    </g>
    <polyline points="27,76 37,71 46,66 56,61 65,59 75,56 84,55 94,54 103,53 113,50 122,49 132,47 141,44 151,49 160,106 170,101 179,94 189,89 198,84 207,79 217,75 226,71 236,67 245,63 255,60 264,57 274,54 283,53 293,51 302,50 312,49 321,49 331,48 340,48 350,56 359,112 369,109 378,105 387,100 397,96 406,92 416,89 425,85 435,81 444,78 454,75 463,73 473,71 482,70 492,69 501,69 511,68 520,68 530,68 539,69 549,69 558,70" fill="none" stroke="var(--text-dim)" stroke-width="1.5" stroke-dasharray="3 4"/>
    <polyline points="321,49 331,55 340,112 350,107 359,101 369,98 378,94 387,89 397,84 406,81 416,79 425,76 435,72 444,70 454,68 463,66 473,65 482,65 492,65 501,66 511,66 520,66 530,67 539,69 549,70 558,72" fill="none" stroke="var(--accent)" stroke-width="2"/>
    <text x="582" y="28" font-size="9" fill="var(--text-dim)">SAI, stop 2: lap 35 → 33</text>
    <text x="582" y="72" font-size="26" fill="var(--ink)">P3 → <tspan fill="var(--accent)">P2?</tspan></text>
    <text x="582" y="94" font-size="10" fill="var(--accent)">53% chance</text>
  </svg>`,





  swarm: `<svg viewBox="0 0 400 96" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <ellipse cx="200" cy="48" rx="150" ry="38" fill="none" stroke="var(--border)"/>
    <ellipse cx="200" cy="48" rx="100" ry="25" fill="none" stroke="var(--border)"/>
    <ellipse cx="206" cy="46" rx="130" ry="30" fill="none" stroke="#e2693f" opacity=".4" transform="rotate(-10 200 48)"/>
    <circle cx="200" cy="48" r="6" fill="#ffb648"/>
    <g fill="#e2693f" opacity=".85">
      <circle cx="92" cy="62" r="1.5"/><circle cx="128" cy="30" r="1.3"/><circle cx="158" cy="74" r="1.5"/>
      <circle cx="246" cy="22" r="1.3"/><circle cx="282" cy="68" r="1.5"/><circle cx="318" cy="38" r="1.3"/>
      <circle cx="116" cy="48" r="1.3"/><circle cx="350" cy="54" r="1.5"/><circle cx="68" cy="38" r="1.3"/>
      <circle cx="222" cy="78" r="1.5"/><circle cx="176" cy="18" r="1.3"/><circle cx="264" cy="44" r="1.3"/>
    </g>
    <g fill="#ff7a5c">
      <circle cx="142" cy="58" r="1.8"/><circle cx="296" cy="28" r="1.8"/><circle cx="238" cy="62" r="1.8"/>
      <circle cx="84" cy="26" r="1.8"/><circle cx="332" cy="70" r="1.8"/>
    </g>
    <circle cx="300" cy="48" r="3.4" fill="#4f9df7"/>
    <circle cx="300" cy="48" r="11" fill="none" stroke="var(--accent)" stroke-dasharray="2 3" opacity=".8"/>
    <text x="316" y="38" font-family="monospace" font-size="8" fill="var(--accent)">1 LD</text>
  </svg>`,

};

const FEATURED = [
  {
    repo: "MaxyTrip", title: "MaxyTrip", art: ART.maxy, cat: "web", lang: "JavaScript", langColor: "#f1e05a",
    wide: true, private: true, site: "https://maxytrip.com",
    credit: { name: "Görkem Varna", user: "MrHypno" },
    tags: ["Vanilla JS", "Supabase", "Cloudflare Workers", "PWA", "Playwright"],
    spec: {
      en: [["Languages", "TR · EN · DE · PL"], ["Unit tests", "553 passing"], ["End-to-end", "97 Playwright"],
           ["Stack", "Supabase · Cloudflare"], ["Period", "Jul 2026 – present"]],
      tr: [["Diller", "TR · EN · DE · PL"], ["Birim testi", "553 geçiyor"], ["Uçtan uca", "97 Playwright"],
           ["Altyapı", "Supabase · Cloudflare"], ["Dönem", "Tem 2026 – günümüz"]]
    },
    en: "A tour, activity and car-rental platform that Görkem Varna and I built from scratch and shipped to production. Framework-free vanilla JS: a four-language UI, a multi-tour cart, a coupon and pricing-rule engine, a payment abstraction, QR-coded PDF e-tickets, an admin panel with roles and an audit log, a CRM and live EUR/TRY rates. It runs on Supabase and Cloudflare Workers and installs as an offline-capable PWA.",
    tr: "Görkem Varna ile birlikte sıfırdan geliştirip yayına aldığımız tur, aktivite ve araç kiralama platformu. Framework'süz vanilla JS: dört dilli arayüz, çok turlu sepet, kupon ve fiyat kuralı motoru, ödeme soyutlaması, QR kodlu PDF e-bilet, rol ve denetim kaydı olan yönetim paneli, CRM ve canlı EUR/TRY kuru. Supabase ve Cloudflare Workers üzerinde çalışıyor; PWA olarak çevrimdışı da açılıyor."
  },
  {
    repo: "riscv-emu", art: ART.lanes, cat: "systems", lang: "C", langColor: "#555555",
    wide: true, live: true,
    tags: ["RISC-V", "Emulator", "Kernel", "WebAssembly"],
    demo: "https://kncn23.github.io/riscv-emu/",
    spec: {
      en: [["CPU", "RV32IMA, machine mode"], ["riscv-tests", "75 of 77, 2 not applicable"], ["Kernel", "preemptive, 10 ms tick"],
           ["Fuzzed", "30,000 programs per CI run"], ["In the browser", "11 KB WebAssembly"]],
      tr: [["İşlemci", "RV32IMA, makine modu"], ["riscv-tests", "77'de 75, 2'si kapsam dışı"], ["Çekirdek", "preemptif, 10 ms aralık"],
           ["Fuzz testi", "CI başına 30.000 program"], ["Tarayıcıda", "11 KB WebAssembly"]]
    },
    en: "A RISC-V computer written from scratch, and the small operating system that boots on it. The kernel shares the CPU between tasks with a timer interrupt and survives the ones that crash. The live demo runs the same C code in your browser: start tasks, crash one, watch who has the CPU, and step through single instructions.",
    tr: "Sıfırdan yazılmış bir RISC-V bilgisayarı ve üzerinde açılan küçük işletim sistemi. Çekirdek, işlemciyi zamanlayıcı kesmesiyle görevler arasında paylaştırır ve çöken görevlerden etkilenmeden çalışmayı sürdürür. Canlı demo aynı C kodunu tarayıcında çalıştırıyor: görev başlat, birini çökert, işlemcinin kimde olduğunu izle ve komutları tek tek ilerlet."
  },
  {
    repo: "mini-db", art: ART.btree, cat: "systems", lang: "C", langColor: "#555555",
    wide: true,
    tags: ["B+tree", "Write-ahead log", "SQL", "WebAssembly"],
    demo: "https://kncn23.github.io/mini-db/",
    spec: {
      en: [["Code", "~2,600 lines of C11"], ["Dependencies", "none"], ["SQLite comparison", "18,000 statements"],
           ["Crash test", "1,000 databases"], ["In the browser", "55 KB WebAssembly"]],
      tr: [["Kod", "~2.600 satır C11"], ["Bağımlılık", "yok"], ["SQLite karşılaştırması", "18.000 komut"],
           ["Kesinti testi", "1.000 veritabanı"], ["Tarayıcıda", "55 KB WebAssembly"]]
    },
    en: "A SQL database written from scratch: a disk-backed B+tree, transactions, and a write-ahead log that recovers after a crash. Every change is tested against SQLite and on a simulated disk that loses power at random moments. The live demo runs the same C code in your browser: insert rows, watch the tree split and merge, then cut the power.",
    tr: "Sıfırdan yazılmış bir SQL veritabanı: disk üzerinde B+tree, transaction'lar ve çökmeden sonra veriyi kurtaran bir ön yazma günlüğü (WAL). Her değişiklik SQLite ile karşılaştırılarak ve rastgele anlarda elektriği kesilen sahte bir diskte test ediliyor. Canlı demo aynı C kodunu tarayıcında çalıştırıyor: satır ekle, ağacın bölünüp birleşmesini izle, sonra elektriği kes."
  },
  {
    repo: "raft-kv", art: ART.raft, cat: "systems", lang: "Go", langColor: "#00ADD8",
    wide: true,
    tags: ["Raft", "Distributed systems", "Linearizability", "WebAssembly"],
    demo: "https://kncn23.github.io/raft-kv/",
    spec: {
      en: [["Algorithm", "Raft, from scratch"], ["Dependencies", "none"], ["Simulated clusters", "2,000 per test run"],
           ["Planted mistakes", "16 of 16 caught"], ["Checked for", "linearizability"]],
      tr: [["Algoritma", "sıfırdan Raft"], ["Bağımlılık", "yok"], ["Simüle edilen küme", "her testte 2.000"],
           ["Bilerek konan hata", "16'da 16 yakalandı"], ["Denetlenen", "doğrusallaştırılabilirlik"]]
    },
    en: "A key-value store copied across several servers that keeps working when some of them crash. The servers agree through the Raft algorithm, written from scratch in Go and tested in a simulation that loses messages, splits the network and cuts the power. In the live demo you crash the leader and watch the others elect a new one.",
    tr: "Birkaç sunucuya kopyalanan ve bazıları çökse de çalışmayı sürdüren bir anahtar-değer deposu. Sunucular, Go ile sıfırdan yazılmış Raft algoritmasıyla anlaşıyor; mesajları kaybeden, ağı bölen ve elektriği kesen bir simülasyonda test ediliyor. Canlı demoda lideri çökertip diğerlerinin yenisini seçmesini izleyebilirsin."
  },
  {
    repo: "f1-race-simulator", art: ART.whatif, cat: "opt", lang: "TypeScript", langColor: "#3178c6",
    wide: true,
    tags: ["Monte Carlo", "Strategy", "OpenF1", "Real lap times"],
    demo: "https://kncn23.github.io/f1-race-simulator/",
    spec: {
      en: [["Race", "Bahrain 2024"], ["Data", "20 drivers · 1,129 laps"], ["Real stops replayed", "exact, 20 of 20"],
           ["Mean error", "2.9 s (in simulation)"], ["Dependencies", "none"]],
      tr: [["Yarış", "Bahreyn 2024"], ["Veri", "20 sürücü · 1.129 tur"], ["Gerçek pitlerle tekrar", "birebir, 20/20"],
           ["Ortalama hata", "2,9 s (simülasyonda)"], ["Bağımlılık", "yok"]]
    },
    en: "What if they had pitted two laps earlier? Replays the real 2024 Bahrain Grand Prix with one driver's stops changed and estimates the time and finishing place it would have brought, traffic included. Tyre wear and fuel are fitted on the 2023 race. In the live demo you drag a pit stop and see the odds change.",
    tr: "İki tur erken pite girselerdi ne olurdu? Gerçek 2024 Bahreyn Grand Prix'sini bir sürücünün pitlerini değiştirerek yeniden oynatır; kazanacağı ya da kaybedeceği süreyi ve sırayı trafiği de hesaba katarak tahmin eder. Lastik aşınması ve yakıt etkisi 2023 yarışından hesaplandı. Canlı demoda pit stopu sürükleyip ihtimallerin değişmesini izleyebilirsin."
  },
  {
    repo: "micro-llm", art: ART.llm, cat: "ai", lang: "C", langColor: "#555555",
    tags: ["Transformer", "INT8", "NumPy", "C99"],
    en: "A small language model trained from scratch in NumPy and run by a C99 runtime with no dependencies. It writes short children's stories. The C output matches an independent NumPy version bit for bit, and INT8 makes the 935k-parameter model 3.7x smaller and 3.4x faster.",
    tr: "NumPy ile sıfırdan eğitilen ve bağımlılıksız bir C99 programıyla çalışan küçük bir dil modeli. Kısa çocuk hikâyeleri yazıyor. C çıktısı, ayrı yazılmış NumPy sürümüyle bit bit aynı; INT8, 935 bin parametreli modeli 3,7 kat küçültüp 3,4 kat hızlandırıyor."
  },
  {
    repo: "mini-tcp-stack", icon: "🌐", art: ART.tcp, cat: "systems", lang: "C", langColor: "#555555",
    tags: ["Ethernet", "ARP", "TCP", "Linux TAP"],
    en: "A small, readable TCP/IP stack written from scratch in C — Ethernet, ARP, IPv4, ICMP and a full TCP state machine, with unit tests and a Linux TAP demo.",
    tr: "C ile sıfırdan yazılmış küçük ve okunabilir bir TCP/IP yığını — Ethernet, ARP, IPv4, ICMP ve tam bir TCP durum makinesi; birim testleri ve Linux TAP demosu ile."
  },
  {
    repo: "neo-swarm", icon: "☄️", art: ART.swarm, cat: "web", lang: "JavaScript", langColor: "#f1e05a",
    tags: ["NASA/JPL", "Kepler", "Canvas 2D", "41k stars"],
    demo: "https://kncn23.github.io/neo-swarm/",
    en: "The near-Earth asteroid swarm, live — 6,800+ real orbits from NASA/JPL's Small-Body Database, a close-approach watch mode, JPL Sentry risk data, a discovery timeline and the real night sky: 41k stars, 88 constellations.",
    tr: "Yakın-Dünya asteroit sürüsü, canlı — NASA/JPL Küçük Cisimler Veritabanı'ndan 6.800+ gerçek yörünge, yakın geçiş izleme modu, JPL Sentry risk verisi, keşif zaman çizelgesi ve gerçek gökyüzü: 41 bin yıldız, 88 takımyıldız."
  }
];

const PROJECTS = [
  {
    repo: "micro-cnn", cat: "ai", lang: "C", langColor: "#555555",
    tags: ["INT8", "Quantization", "Cortex-M"],
    en: "From-scratch INT8 CNN inference engine — a NumPy CNN trained on MNIST, TFLite-style quantization, and a ~250-line pure-C runtime that reproduces the reference bit-for-bit. 5.2 KB model, integer-only, no malloc.",
    tr: "Sıfırdan INT8 CNN çıkarım motoru — MNIST üzerinde eğitilmiş NumPy CNN, TFLite tarzı nicemleme ve referansı birebir (bit-exact) yeniden üreten ~250 satırlık saf-C çalışma zamanı. 5,2 KB model, yalnızca tamsayı, malloc yok."
  },
  {
    repo: "mini-rtos", cat: "systems", lang: "C", langColor: "#555555",
    tags: ["AArch64", "Scheduler", "QEMU"],
    en: "Cooperative + preemptive RTOS for AArch64 — round-robin and priority scheduling, context switching and semaphores, running on QEMU virt.",
    tr: "AArch64 için kooperatif + preemptif RTOS — round-robin ve öncelikli zamanlama, bağlam değiştirme ve semaforlar; QEMU virt üzerinde çalışıyor."
  },
  {
    repo: "rtos-net", cat: "systems", lang: "C", langColor: "#555555",
    en: "mini-rtos and mini-tcp-stack joined into one image with a new virtio-net driver. Ping works end to end on QEMU; the TCP echo server is still being debugged.",
    tr: "mini-rtos ile mini-tcp-stack'i yeni bir virtio-net sürücüsüyle tek imajda birleştirir. QEMU'da ping uçtan uca çalışıyor; TCP echo sunucusunda hata ayıklama sürüyor."
  },
  {
    repo: "tinyml-keyword-spotting", cat: "ai", lang: "C", langColor: "#555555",
    tags: ["TinyML", "INT8", "DSP"],
    en: "End-to-end TinyML keyword spotting — log-mel features, a NumPy MLP, INT8 quantization and a pure-C inference engine that matches the Python model exactly.",
    tr: "Uçtan uca TinyML anahtar kelime tanıma — log-mel öznitelikler, NumPy ile MLP, INT8 nicemleme ve Python modeliyle birebir aynı sonucu veren saf C çıkarım motoru."
  },
  {
    repo: "movie-recommendation", cat: "ai", lang: "Python", langColor: "#3572A5",
    tags: ["TF-IDF", "Cosine", "9.5k films", "EN/TR"],
    demo: "https://kncn23.github.io/movie-recommendation/",
    en: "Content-based movie recommender over 9,500+ films, live — TF-IDF over each plot plus a genre signal, with cosine similarity precomputed offline and served as a fully static site. Instant search, posters, genre browsing and an EN/TR UI, with no backend.",
    tr: "9.500+ film üzerinde içerik tabanlı film öneri sistemi, canlı — her konu için TF-IDF artı bir tür sinyali; kosinüs benzerliği çevrimdışı hesaplanıp tamamen statik site olarak sunulur. Anında arama, posterler, türe göre keşif ve EN/TR arayüz; sunucu yok."
  },
  {
    repo: "OptiSchedule", private: true, cat: "opt", lang: "TypeScript", langColor: "#3178c6",
    tags: ["CP-SAT", "OR-Tools", "PostgreSQL"],
    en: "Constraint-programming based university course scheduler using Google OR-Tools CP-SAT, with PostgreSQL persistence and Excel export.",
    tr: "Google OR-Tools CP-SAT kullanan, kısıt programlama tabanlı üniversite ders programı oluşturucu; PostgreSQL ve Excel dışa aktarımı ile."
  },
  {
    repo: "f1-telemetry-dashboard", cat: "web", lang: "JavaScript", langColor: "#f1e05a",
    tags: ["FastAPI", "FastF1", "Vite"],
    demo: "https://f1-telemetry-dashboard-sepia.vercel.app",
    en: "F1 telemetry visualization dashboard built with FastAPI, FastF1 and Vite — track maps, driver telemetry and race standings.",
    tr: "FastAPI, FastF1 ve Vite ile geliştirilen F1 telemetri görselleştirme paneli — pist haritaları, sürücü telemetrisi ve yarış sıralamaları."
  },
  {
    repo: "aes-sca-sim", cat: "security", lang: "C", langColor: "#555555",
    tags: ["AES-128", "CPA", "Side-channel"],
    en: "AES-128 side-channel attack simulator — generates synthetic power traces and recovers the key with Correlation Power Analysis.",
    tr: "AES-128 yan kanal saldırı simülatörü — sentetik güç izleri üretir ve Korelasyon Güç Analizi (CPA) ile anahtarı geri kazanır."
  },
  {
    repo: "mini-arm-os", cat: "systems", lang: "C", langColor: "#555555",
    en: "Minimal bare-metal AArch64 OS for QEMU virt — boot assembly, PL011 UART driver, system timer, bump allocator and an interactive shell.",
    tr: "QEMU virt için minimal bare-metal AArch64 işletim sistemi — boot assembly, PL011 UART sürücüsü, sistem zamanlayıcısı, bump allocator ve etkileşimli kabuk."
  },
  {
    repo: "cshell", cat: "systems", lang: "C", langColor: "#555555",
    en: "A Unix shell written in C — pipes, I/O redirection, background jobs and built-in commands.",
    tr: "C ile yazılmış bir Unix kabuğu — pipe'lar, G/Ç yönlendirme, arka plan işleri ve yerleşik komutlar."
  },
  {
    repo: "packet-analyzer", cat: "systems", lang: "C", langColor: "#555555",
    en: "PCAP file analyzer: a C parser for Ethernet/IPv4/TCP/UDP plus a Python TUI dashboard with live statistics.",
    tr: "PCAP dosya analizörü: Ethernet/IPv4/TCP/UDP için C ayrıştırıcı ve canlı istatistikler sunan Python TUI paneli."
  },
  {
    repo: "cnn-layer-profiler", cat: "ai", lang: "C", langColor: "#555555",
    en: "CNN layer-by-layer profiler in C — measures execution time, memory and FLOPs per layer, with Python visualization.",
    tr: "C ile katman katman CNN profilleyici — katman başına çalışma süresi, bellek ve FLOP ölçümü; Python görselleştirmesi ile."
  },
  {
    repo: "onnx-quant-benchmark", cat: "ai", lang: "Python", langColor: "#3572A5",
    en: "Compares FP32 / FP16 / INT8 ONNX models for edge deployment — latency, size and accuracy across quantization modes.",
    tr: "Uç nokta dağıtımı için FP32 / FP16 / INT8 ONNX modellerini karşılaştırır — nicemleme modlarına göre gecikme, boyut ve doğruluk."
  },
  {
    repo: "object-tracker", cat: "ai", lang: "Python", langColor: "#3572A5",
    en: "Real-time multi-object tracker with Kalman filter and Hungarian assignment (SORT-style).",
    tr: "Kalman filtresi ve Macar algoritması ile gerçek zamanlı çoklu nesne takibi (SORT tarzı)."
  },
  {
    repo: "AR-Virtual-Painter", cat: "ai", lang: "Python", langColor: "#3572A5",
    en: "Augmented-reality drawing app using OpenCV and MediaPipe — draw in the air with hand tracking.",
    tr: "OpenCV ve MediaPipe kullanan artırılmış gerçeklik çizim uygulaması — el takibiyle havada çizim yapın."
  },
  {
    repo: "present-hw-sim", cat: "security", lang: "C", langColor: "#555555",
    en: "Bit-level hardware simulator for the PRESENT-80 lightweight block cipher — gate count, clock cycles and energy estimation.",
    tr: "PRESENT-80 hafif blok şifresi için bit düzeyinde donanım simülatörü — kapı sayısı, saat çevrimi ve enerji tahmini."
  },
  {
    repo: "Cryptography", cat: "security", lang: "C", langColor: "#555555",
    en: "PRESENT lightweight block cipher — C implementation with a Python Streamlit UI.",
    tr: "PRESENT hafif blok şifresi — C implementasyonu ve Python Streamlit arayüzü."
  },
  {
    repo: "jwt-auth-api", cat: "web", lang: "Java", langColor: "#b07219",
    en: "Spring Boot 3 JWT authentication API — BCrypt, access + refresh tokens, role-based access control.",
    tr: "Spring Boot 3 JWT kimlik doğrulama API'si — BCrypt, access + refresh token'lar, rol tabanlı erişim kontrolü."
  },
  {
    repo: "vehicle-routing-solver", cat: "opt", lang: "Python", langColor: "#3572A5",
    en: "Capacitated VRP / VRPTW solver built on Google OR-Tools — capacity, time windows, haversine maps and route plots.",
    tr: "Google OR-Tools üzerine kurulu kapasiteli ARP / VRPTW çözücüsü — kapasite, zaman pencereleri, haversine haritalar ve rota grafikleri."
  },
  {
    repo: "f1-pit-strategy-optimizer", cat: "opt", lang: "Python", langColor: "#3572A5",
    en: "Race strategy optimizer using OR-Tools CP-SAT — finds optimal pit-stop laps and tire compounds.",
    tr: "OR-Tools CP-SAT kullanan yarış stratejisi optimize edici — en uygun pit-stop turlarını ve lastik bileşimlerini bulur."
  },
  {
    repo: "csp-visualizer", cat: "opt", lang: "Python", langColor: "#3572A5",
    en: "Interactive Streamlit visualizer for constraint-satisfaction algorithms: backtracking, AC-3 and forward checking.",
    tr: "Kısıt sağlama algoritmaları için etkileşimli Streamlit görselleştiricisi: geri izleme, AC-3 ve ileri kontrol."
  },
  {
    repo: "Network-Project", cat: "web", lang: "Python", langColor: "#3572A5",
    en: "Real-time multi-user chat app with Flask and WebSocket (SocketIO).",
    tr: "Flask ve WebSocket (SocketIO) ile gerçek zamanlı çok kullanıcılı sohbet uygulaması."
  },
  {
    repo: "SaveTheKing-PyGame-2D", cat: "game", lang: "Python", langColor: "#3572A5",
    en: "Top-down 2D RPG built with Pygame — escort the King through enemies, riddles and dungeons.",
    tr: "Pygame ile geliştirilmiş tepeden bakışlı 2D RPG — Kral'ı düşmanlar, bilmeceler ve zindanlar arasından geçirin."
  }
];

const FILTERS = ["all", "systems", "ai", "security", "opt", "web", "game"];

/* ===================== State ===================== */
let currentLang = localStorage.getItem("lang")
  || (navigator.language && navigator.language.toLowerCase().startsWith("tr") ? "tr" : "en");
let currentFilter = "all";
const FIRST_PROJECTS = 8;
let showAllProjects = false;

function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
}

// 5.2 in English, 5,2 in Turkish
function countText(el, value) {
  const text = Number(value).toFixed(parseInt(el.dataset.dec || "0", 10));
  return currentLang === "tr" ? text.replace(".", ",") : text;
}

/* ===================== Rendering ===================== */
function renderFeatured() {
  const grid = document.getElementById("featured-grid");
  grid.innerHTML = FEATURED.map((p, i) => {
    const home = p.site || (p.private ? "" : `${GH}${p.repo}`);
    const name = p.title || p.repo;
    const spec = p.spec && (p.spec[currentLang] || p.spec.en);
    return `
    <article id="prj-${p.repo}" class="f-card${p.wide ? " f-card-wide" : ""}" style="--i:${i}">
      ${p.art ? `<div class="f-art">${p.art}</div>` : ""}
      <div class="f-top">
        <span class="f-index">PRJ-${String(i + 1).padStart(2, "0")}${p.site ? ` <span class="f-status">${t("proj.prod")}</span>` : ""}</span>
        <div class="f-links">
          ${p.private ? `<span class="f-private">${t("proj.private")}</span>` : ""}
          ${p.site ? `<a href="${p.site}" target="_blank" rel="noopener">${p.site.replace(/^https?:\/\//, "")} ↗</a>` : ""}
          ${p.live ? `<button class="f-run" type="button" data-live="${p.repo}">${t("live.run")}</button>` : ""}
          ${p.demo ? `<a href="${p.demo}" target="_blank" rel="noopener">${t("proj.demo")} ↗</a>` : ""}
          ${p.private ? "" : `<a href="${GH}${p.repo}" target="_blank" rel="noopener">${t("proj.code")} ↗</a>`}
        </div>
      </div>
      <div class="f-body">
        <div class="f-main">
          <h3>${home ? `<a href="${home}" target="_blank" rel="noopener">${name}</a>` : name}</h3>
          ${p.credit ? `<p class="f-credit">${t("proj.with")} <a href="https://github.com/${p.credit.user}" target="_blank" rel="noopener"><b>${p.credit.name}</b> · @${p.credit.user} ↗</a></p>` : ""}
          <p class="f-desc">${p[currentLang] || p.en}</p>
          <div class="f-meta">
            <span><span class="dot" style="background:${p.langColor}"></span>${p.lang}</span>
            ${p.tags.map(tag => `<span>${tag}</span>`).join("")}
          </div>
        </div>
        ${spec ? `<dl class="f-spec">${spec.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>` : ""}
      </div>
    </article>`;
  }).join("");
}

function renderFilters() {
  const bar = document.getElementById("filter-bar");
  bar.innerHTML = FILTERS.map(f => `
    <button class="filter-btn ${f === currentFilter ? "active" : ""}" data-filter="${f}">
      ${t("filter." + f)}
    </button>
  `).join("");
  bar.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      currentFilter = btn.dataset.filter;
      renderFilters();
      renderProjects();
    });
  });
}

function renderProjects() {
  const grid = document.getElementById("project-grid");
  const matching = PROJECTS.filter(p => currentFilter === "all" || p.cat === currentFilter);
  const list = showAllProjects ? matching : matching.slice(0, FIRST_PROJECTS);
  const toggle = document.getElementById("proj-toggle");
  toggle.hidden = matching.length <= FIRST_PROJECTS;
  toggle.textContent = showAllProjects ? t("proj.showless") : t("proj.showall").replace("{n}", matching.length);
  grid.innerHTML = list.map((p, i) => `
    <article id="prj-${p.repo}" class="p-card" style="--i:${i}">
      <span class="p-no">${String(i + 1).padStart(2, "0")}</span>
      <h4>${p.private ? p.repo : `<a href="${GH}${p.repo}" target="_blank" rel="noopener">${p.repo}</a>`}</h4>
      <p class="p-desc">${p[currentLang] || p.en}</p>
      <div class="f-meta">
        <span><span class="dot" style="background:${p.langColor}"></span>${p.lang}</span>
        <span class="p-stars" data-repo="${p.repo}"></span>
        ${p.private ? `<span class="f-private">${t("proj.private")}</span>` : ""}
        ${p.demo ? `<a class="p-demo" href="${p.demo}" target="_blank" rel="noopener">${t("proj.demo")} ↗</a>` : ""}
      </div>
    </article>
  `).join("");
  applyStars();
}

/* ===================== Language ===================== */
function setLang(lang) {
  currentLang = lang;
  localStorage.setItem("lang", lang);
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const val = t(el.dataset.i18n);
    if (val) el.innerHTML = val;
  });

  document.querySelectorAll('a[href^="assets/cv/"]').forEach(a => {
    a.setAttribute("href", `assets/cv/Ata-Kaan-Can-Olcay-CV${lang === "tr" ? "-TR" : ""}.pdf`);
  });

  document.getElementById("lang-en").classList.toggle("active", lang === "en");
  document.getElementById("lang-tr").classList.toggle("active", lang === "tr");

  document.title = lang === "tr"
    ? "Ata Kaan Can Olcay — Bilgisayar Mühendisi"
    : "Ata Kaan Can Olcay — Computer Engineer";

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", t("meta.desc"));
  if (ghRepos) { renderGhPanel(); renderNow(); }
  document.querySelectorAll(".count[data-to]").forEach(el => { el.textContent = countText(el, el.dataset.to); });

  renderFeatured();
  mountLive();
  renderFilters();
  renderProjects();

  if (railDots.length) {
    computeRailPositions();
    onScrollFX();
  }
}

document.getElementById("proj-toggle").addEventListener("click", () => {
  showAllProjects = !showAllProjects;
  renderProjects();
  if (!showAllProjects) document.getElementById("filter-bar").scrollIntoView({ block: "center" });
});

/* ===================== Live demo inside a card ===================== */
// The machine (assets/live.js, then riscv-emu's own files) is fetched on the
// first click only. It outlives the card, which a language switch re-renders.
let live = null;

function mountLive() {
  if (live) live.mount(document.getElementById("prj-riscv-emu"), t);
}

document.getElementById("featured-grid").addEventListener("click", async e => {
  const button = e.target.closest("[data-live]");
  if (!button) return;
  if (live) { live.stop(); live = null; renderFeatured(); return; }
  button.disabled = true;
  button.textContent = t("live.loading");
  try {
    live = await (await import("./live.js?v=20261231d")).start();
    mountLive();
  } catch {
    button.textContent = t("live.fail");
  }
});

/* ===================== GitHub stats (live, best-effort) ===================== */
let starMap = null;
let ghRepos = null;

const LANG_COLORS = {
  "C": "#555555", "C++": "#f34b7d", "Python": "#3572A5", "Java": "#b07219",
  "JavaScript": "#f1e05a", "TypeScript": "#3178c6", "HTML": "#e34c26",
  "CSS": "#563d7c", "Go": "#00ADD8", "Shell": "#89e051"
};

function renderGhPanel() {
  if (!ghRepos) return;
  const counts = {};
  ghRepos.forEach(r => { if (r.language) counts[r.language] = (counts[r.language] || 0) + 1; });
  const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const top = entries.slice(0, 5);
  const otherCount = entries.slice(5).reduce((s, e) => s + e[1], 0);
  if (otherCount) top.push([currentLang === "tr" ? "Diğer" : "Other", otherCount]);
  const total = top.reduce((s, e) => s + e[1], 0);
  if (!total) return;

  document.getElementById("gh-bar").innerHTML = top.map(([l, c]) =>
    `<span style="width:${(c / total * 100).toFixed(1)}%;background:${LANG_COLORS[l] || "#8b9bb4"}"></span>`
  ).join("");
  document.getElementById("gh-legend").innerHTML = top.map(([l, c]) =>
    `<span><span class="dot" style="background:${LANG_COLORS[l] || "#8b9bb4"}"></span>${l} ${(c / total * 100).toFixed(0)}%</span>`
  ).join("");

  const stars = ghRepos.reduce((s, r) => s + (r.stargazers_count || 0), 0);
  const last = new Date(Math.max(...ghRepos.map(r => +new Date(r.pushed_at || 0))));
  const dateStr = last.toLocaleDateString(currentLang === "tr" ? "tr-TR" : "en-US",
    { year: "numeric", month: "short", day: "numeric" });
  document.getElementById("gh-meta").textContent =
    `★ ${stars} ${t("gh.stars")} · ${ghRepos.length} repo · ${t("gh.push")}: ${dateStr}`;

  document.getElementById("gh-panel").hidden = false;
}

// The project with the newest push, leaving out the profile and this site
function renderNow() {
  const repo = ghRepos.filter(r => !r.fork && !["kncn23", "kncn23.github.io"].includes(r.name.toLowerCase()))
    .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))[0];
  if (!repo) return;
  const hours = (new Date(repo.pushed_at) - Date.now()) / 36e5;
  const ago = new Intl.RelativeTimeFormat(currentLang, { numeric: "auto" });
  const when = hours > -24 ? ago.format(Math.round(hours), "hour") : ago.format(Math.round(hours / 24), "day");
  const link = document.createElement("a");
  link.href = repo.html_url;
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = repo.name;
  const el = document.getElementById("hero-now");
  el.replaceChildren(t("now.label") + " ", link, ` · ${when}`);
  el.hidden = false;
}

function applyStars() {
  if (!starMap) return;
  document.querySelectorAll(".p-stars").forEach(el => {
    const count = starMap[el.dataset.repo];
    if (count) el.textContent = `★ ${count}`;
  });
}

function fetchStars() {
  fetch("https://api.github.com/users/KNCn23/repos?per_page=100")
    .then(r => (r.ok ? r.json() : Promise.reject()))
    .then(repos => {
      ghRepos = repos;
      starMap = {};
      repos.forEach(r => { if (r.stargazers_count > 0) starMap[r.name] = r.stargazers_count; });
      ["stat-repos"].forEach(id => {
        const el = document.getElementById(id);
        if (el) { el.textContent = repos.length; el.dataset.to = repos.length; }
      });
      applyStars();
      renderGhPanel();
      renderNow();
    })
    .catch(() => { /* rate-limited or offline — static content still works */ });
}

/* ===================== Scroll rail & progress ===================== */
const RAIL_SECTIONS = [
  { id: "top",        key: "rail.top" },
  { id: "about",      key: "nav.about" },
  { id: "experience", key: "nav.experience" },
  { id: "projects",   key: "nav.projects" },
  { id: "skills",     key: "nav.skills" },
  { id: "contact",    key: "nav.contact" }
];

const railDots = [];

function docTop(el) {
  let y = 0;
  while (el) { y += el.offsetTop; el = el.offsetParent; }
  return y;
}

function maxScroll() {
  return Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
}

function buildRail() {
  const track = document.getElementById("rail-track");
  if (!track) return;
  RAIL_SECTIONS.forEach(s => {
    const dot = document.createElement("button");
    dot.className = "rail-dot";
    dot.dataset.section = s.id;
    dot.setAttribute("aria-label", s.id);

    const label = document.createElement("span");
    label.className = "rail-label";
    label.dataset.i18n = s.key;
    label.textContent = t(s.key);
    dot.appendChild(label);

    dot.addEventListener("click", () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (window.__lenis) window.__lenis.scrollTo(dot._target || 0);
      else window.scrollTo({ top: dot._target || 0, behavior: reduce ? "auto" : "smooth" });
    });

    track.appendChild(dot);
    railDots.push(dot);
  });
  computeRailPositions();
}

/* Align each dot with the scroll position where its section lands
   (nav height + scroll padding ≈ 80px), so the glowing head meets
   the dot exactly when the section is reached. */
function computeRailPositions() {
  const max = maxScroll();
  railDots.forEach(dot => {
    const el = document.getElementById(dot.dataset.section);
    if (!el) return;
    const target = dot.dataset.section === "top"
      ? 0
      : Math.min(max, Math.max(0, docTop(el) - 80));
    dot._target = target;
    dot.style.top = (target / max * 100) + "%";
  });
  if (spineTicks.length) computeSpinePositions();
}

function updateRail() {
  const pct = Math.min(1, Math.max(0, window.scrollY / maxScroll())) * 100 + "%";
  document.getElementById("rail-fill").style.height = pct;
  document.getElementById("rail-head").style.top = pct;
  document.getElementById("scroll-progress-fill").style.width = pct;

  let active = 0;
  railDots.forEach((dot, i) => {
    const passed = window.scrollY >= (dot._target || 0) - 2;
    dot.classList.toggle("passed", passed);
    if (passed) active = i;
  });
  railDots.forEach((dot, i) => dot.classList.toggle("active", i === active));

  const activeSection = railDots[active] ? railDots[active].dataset.section : "";
  document.querySelectorAll(".nav-links a").forEach(a => {
    a.classList.toggle("active", a.getAttribute("href") === "#" + activeSection);
  });
}

function updateTimelineFill() {
  const fill = document.getElementById("t-fill");
  const timeline = document.querySelector(".timeline");
  if (!fill || !timeline) return;
  const rect = timeline.getBoundingClientRect();
  const trigger = window.innerHeight * 0.55;
  // with the GSAP layer on, a scrubbed ScrollTrigger draws the line (assets/fx.js)
  if (!document.documentElement.classList.contains("gsap-on")) {
    fill.style.height = Math.min(rect.height - 16, Math.max(0, trigger - rect.top - 8)) + "px";
  }
  timeline.querySelectorAll(".t-item").forEach(item => {
    item.classList.toggle("lit", item.getBoundingClientRect().top + 32 < trigger);
  });
}

/* ===================== Background spine ===================== */
const SPINE_TICK_SECTIONS = ["about", "experience", "projects", "skills", "contact"];
const spineTicks = [];
let spineSections = []; // cached {el, top} pairs, refreshed on resize/lang change
let spinePathLen = 0;
let spineLenTable = []; // sampled {len, x, y} along the path, y is monotonic

function buildSpine() {
  const wrap = document.getElementById("spine-ticks");
  if (!wrap) return;
  SPINE_TICK_SECTIONS.forEach((id, i) => {
    const tick = document.createElement("span");
    tick.className = "spine-tick";
    tick.dataset.section = id;
    tick.textContent = "0" + (i + 1);
    wrap.appendChild(tick);
    spineTicks.push(tick);
  });
  computeSpinePositions();
}

/* Generate a winding path: smooth cubic curves swinging left and
   right around the page center, with vertical tangents at each turn
   so the line always flows downward. */
function buildSpinePath() {
  const svg = document.getElementById("spine-svg");
  if (!svg) return;
  const docH = document.documentElement.scrollHeight;
  const W = document.documentElement.clientWidth;
  svg.setAttribute("viewBox", "0 0 " + W + " " + docH);
  svg.setAttribute("width", W);
  svg.setAttribute("height", docH);

  const cx = W / 2;
  const amp = Math.max(60, Math.min(W * 0.2, 240));
  const seg = 620;
  let d = "M " + cx + " 0";
  let px = cx, y = 0, side = 1, i = 0;
  while (y < docH) {
    const ny = Math.min(docH, y + seg);
    const wob = 0.6 + 0.4 * Math.abs(Math.sin(i * 2.4)); // deterministic amplitude variation
    const nx = ny >= docH ? cx : Math.round(cx + side * amp * wob);
    const my = Math.round(y + (ny - y) / 2);
    d += " C " + px + " " + my + ", " + nx + " " + my + ", " + nx + " " + ny;
    px = nx; y = ny; side = -side; i++;
  }

  ["spine-path-track", "spine-path-under", "spine-path-fill"].forEach(id => {
    document.getElementById(id).setAttribute("d", d);
  });

  const fill = document.getElementById("spine-path-fill");
  spinePathLen = fill.getTotalLength();
  [fill, document.getElementById("spine-path-under")].forEach(p => {
    p.style.strokeDasharray = spinePathLen;
    p.style.strokeDashoffset = spinePathLen;
  });

  spineLenTable = [];
  const samples = Math.max(80, Math.round(spinePathLen / 24));
  for (let s = 0; s <= samples; s++) {
    const len = spinePathLen * s / samples;
    const pt = fill.getPointAtLength(len);
    spineLenTable.push({ len, x: pt.x, y: pt.y });
  }
}

function spinePointAtY(yTarget) {
  const tb = spineLenTable;
  if (!tb.length) return null;
  if (yTarget <= tb[0].y) return tb[0];
  if (yTarget >= tb[tb.length - 1].y) return tb[tb.length - 1];
  let lo = 0, hi = tb.length - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (tb[mid].y < yTarget) lo = mid; else hi = mid;
  }
  const a = tb[lo], b = tb[hi];
  const f = b.y === a.y ? 0 : (yTarget - a.y) / (b.y - a.y);
  return { len: a.len + f * (b.len - a.len), x: a.x + f * (b.x - a.x), y: yTarget };
}

function computeSpinePositions() {
  buildSpinePath();
  spineTicks.forEach(tick => {
    const el = document.getElementById(tick.dataset.section);
    if (el) {
      tick._top = docTop(el);
      tick.style.top = tick._top + "px";
      const pt = spinePointAtY(tick._top);
      if (pt) tick.style.left = Math.round(pt.x + 18) + "px";
    }
  });
  spineSections = [...document.querySelectorAll("main .section")]
    .map(el => ({ el, top: docTop(el) }));
}

function updateSpine() {
  const docH = document.documentElement.scrollHeight;
  /* the light head travels slightly above mid-viewport */
  const headY = Math.min(docH - 8, window.scrollY + window.innerHeight * 0.45);
  const pt = spinePointAtY(headY);
  if (!pt) return;

  const offset = Math.max(0, spinePathLen - pt.len);
  document.getElementById("spine-path-fill").style.strokeDashoffset = offset;
  document.getElementById("spine-path-under").style.strokeDashoffset = offset;

  const glow = document.getElementById("spine-glow");
  glow.style.top = headY + "px";
  glow.style.left = Math.round(pt.x) + "px";

  spineTicks.forEach(tick => tick.classList.toggle("passed", headY >= (tick._top || 0)));
  spineSections.forEach(s => s.el.classList.toggle("spine-lit", headY >= s.top + 60));
}

let scrollTicking = false;
function onScrollFX() {
  if (scrollTicking) return;
  scrollTicking = true;
  requestAnimationFrame(() => {
    updateRail();
    updateTimelineFill();
    updateSpine();
    scrollTicking = false;
  });
}

function initScrollFX() {
  window.addEventListener("scroll", onScrollFX, { passive: true });
  window.addEventListener("resize", () => { computeRailPositions(); onScrollFX(); });
  window.addEventListener("load", () => { computeRailPositions(); onScrollFX(); });
  onScrollFX();
}

/* ===================== Misc UI ===================== */
function setupReveal() {
  if (!("IntersectionObserver" in window)) {
    document.querySelectorAll(".reveal").forEach(el => el.classList.add("visible"));
    return;
  }
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll(".reveal").forEach(el => obs.observe(el));
}

function setupBurger() {
  const burger = document.getElementById("nav-burger");
  const links = document.querySelector(".nav-links");
  burger.addEventListener("click", () => links.classList.toggle("open"));
  links.querySelectorAll("a").forEach(a =>
    a.addEventListener("click", () => links.classList.remove("open"))
  );
}

/* ===================== Local clock ===================== */
function startClock() {
  const el = document.getElementById("clock");
  if (!el) return;
  const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Istanbul", hour: "2-digit", minute: "2-digit", second: "2-digit" });
  const tick = () => { el.textContent = fmt.format(new Date()) + " GMT+3"; };
  tick();
  setInterval(tick, 1000);
}

/* ===================== Init ===================== */
startClock();
buildSpine();
buildRail();
setLang(currentLang);
setupReveal();
setupBurger();
initScrollFX();
fetchStars();
