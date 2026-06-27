const MEDIA = "https://www.seecto.org/static/media/";
const API = "https://seect.backend.hurairaconsultancy.com/api/v1";

const media = (file) => `${MEDIA}${file}`;

const assets = {
  logo: media("seeco.b0a03cb59a66b417606c.png"),
  footerLogo: media("seeco.b0a03cb59a66b417606c.png"),
  hero: media("hero-bg.7d06dd8a1cf86f92feb8.avif"),
  lcoyHero: media("slider2bg.29b9627bd012dc4122ea.avif"),
  aboutHero: media("arunno.df5f5dea179784b3fa98.png"),
  founder: media("founder.39f5563d3243f58092c7.png"),
  national: media("national.2d2f31ae6f571a08d94e.avif"),
  programBg: media("ab-bg.0830876b7eb014b3b499.webp"),
  stats: {
    projects: media("bag.bc7619c3ca9600120ad0b0b5de120435.svg"),
    reach: media("connect.4a21c2b0d19560e755d317881617d267.svg"),
    volunteers: media("love.db32bee48d94e4fcb1efbb787f1f80f1.svg"),
    divisions: media("decision.0bf8663df1f0c0e10c19b7dc93c9d367.svg"),
  },
  moments: [
    media("moment1.8f4c48b6d2090d7cb614.png"),
    media("moment2.80be0ab819f8a43b681b.png"),
    media("moment3.9f4dd9208af9c773b052.png"),
    media("moment4.4c163d1911a2ca6d462a.png"),
  ],
  team: [
    media("tamim.62433b91a33a754033bf.jpeg"),
    media("habiba.5e367a2a37ba1b9185c7.jpeg"),
    media("istiaque.7e604a7570b99c838f84.jpeg"),
  ],
  partners: {
    featured: ["icccad.e041913dac4ec1403c83.png", "undp.9b33d08ff5cebacb31e5.png", "youthnet.5d6757c259460c22bb7d.png", "prothomalo.b56de84017a5cbd935d5.png", "nextgen.b6d5d793ea0d523ff1b9.png", "bu.85fc8080b6526f6e2031.png"].map(media),
    all: [
      "tong.2f9da6ae65ea515a6bec.png", "bu.85fc8080b6526f6e2031.png", "nextgen.b6d5d793ea0d523ff1b9.png", "wya.49c9433825d32821188f.png",
      "sheraa.19e288ef7c96cdb7ccbf.png", "sundarban.01365d291977b0da3e86.png", "shbboo.0bfd1fd4dc93c6e64ccf.png", "renew.09428d15809e6dcbf001.png",
      "youth.11b8932b8c7df596bd46.png", "shishuk.dd160d39b6f0bfb5c504.png", "stepup.312c80392403d6faf767.png", "cure.eadd7054107e030954ec.png",
      "footstep.7316ffa1d6be383ae3a9.png", "dsb.2caaf37d203fa1237e0c.png", "icccad.e041913dac4ec1403c83.png", "scf.bcf19b9fdd9f7c788ac8.png",
      "yia.ac876d8d65abd03ce66d.png", "prottasha.79fe1d4f64704692176e.png", "soil.06d2da9030c2c8ad6b17.png", "c3er.aa3f45db635c5905dd9a.png",
      "rys.4932517b2da6fc658b90.png", "greenman.77c91b30d9cc508e91c1.png", "youthfornextgen.9e7c8082a5293b2c1155.png", "djs.0524890c92f139a023f6.png",
      "bmss.cf6a57ae17510220ecef.png", "shopno.80b546bda21f90cfa59c.png", "youthvoice.f8e048dd39aca1b6d075.png", "cayda.cbfef1e837a25e0bab63.png",
      "achieve.d1370749ae4280d95587.png", "arise.92bd5d7de450872779a3.png", "abuf.d0673aee95e37594ec42.png", "envclub.a895fe2d59c5422295b7.png",
      "panchaneel.953225e937dfb5e0a539.png", "yhu.672d4b3ed38532a8e918.png", "yff.a027dc2633d6e73db000.png", "ycsbd.b3f24ccc7965b56008e9.png",
      "tarunyer.4cab9aa8b49034b84f49.png", "nirvoy.54f60a181256482f59f2.png", "parichay.d47de4f0422ae710d731.png", "youreach.b65da12c3fa5c3692763.png",
      "voice.48d356b94797f3ce0a38.png", "towards.4c8d95f1476a652a0a22.png", "common.cf168179072bf03e3e34.png", "unity.42b640d911bd218c6e8b.png",
      "yecap.744e0e6d83acc9b73427.png", "shbo.b5fcb9a5132fd45635fe.png", "kaathpencil.911f215449137d244522.png", "ylca.275ed6b2ffd912a4cd48.png",
      "fff.429898155778ae6ffe82.png", "nci.fe4121ae4f7316b4c65c.png", "student.965d4a62cec462257a50.png", "shurjodoy.f89176de5d3d21755399.png",
      "plantk.583bc8a5c5609885abe6.png", "unlora.fcd3f729b6f0c3117c5a.png", "bonnisikha.0dd9df118f1510b2e7f0.png", "asd.0fd319ca4ed9e2d00317.png",
      "goup.a54fb6ce02fd34ffa39b.png", "lamppost.c61d3f0cb555ead1ee6d.png", "snus.e02b7c738fa28cd46702.png", "ycn.257d0c6d0c751cc9514f.png",
      "shadhin.29203b59aaaa4da9182f.png", "mgb.ac713a2f8a9513170a7f.png", "utshorgo.0792f061a2cd49bd8a43.png", "chinho.1c01d3f9d7f93993f210.png",
      "green.5d5d4155ecc4e5535929.png", "eco.e89ecc151868f907b155.png", "usharalo.4cddff06580a59ccdc49.png", "ceo.e2352baa30abcf8ae406.png",
      "asdf.8297487ebc85b044f009.png", "buldf.b9983d8957cb1f37cf17.png", "jfclr.64659f652f94fd97d79f.png", "pyf.db7b89e3703934824c53.png",
      "yeh.3f0c8c78808c7b2d67c5.png", "shopnochowa.affd1fbd4ff6b3ef695b.png", "protissa.1cee370d27c3dd0e4658.png", "sl.ba5c4eee1d8d5d1f3f21.png",
      "kingdom.73ef579088d90e3dad8a.png", "prohlekha.2d7061b41a01dcdad5b7.png", "tree.75042867089fee79fc25.png", "buenc.33b0daeb10bc2b55f32e.png",
      "asia.9ae0dae78d042a01a39a.png",
    ].map(media),
  },
};

const impactStats = [
  ["8,400+", "Actions, activities, and project touchpoints documented by SEECTO.", assets.stats.projects],
  ["75,000", "People reached through campaigns, consultations, and community programs.", assets.stats.reach],
  ["1,000", "Volunteers mobilized through youth-led climate initiatives.", assets.stats.volunteers],
  ["8", "Divisions covered through advocacy, training, and local engagement.", assets.stats.divisions],
];

const coreValues = [
  ["Climate Justice", "Advocating for fair solutions for marginalized communities.", "CJ"],
  ["Youth Empowerment", "Strengthening the role of young people in climate leadership.", "YE"],
  ["Sustainability", "Promoting renewable energy and responsible practices.", "SU"],
  ["Inclusivity & Equity", "Ensuring diverse voices are represented in decision-making.", "IE"],
  ["Community-Centered", "Creating impactful, grassroots-driven climate solutions.", "CC"],
  ["Innovation", "Embracing new technologies to tackle climate challenges.", "IN"],
];

const activities = [
  "GND Boot Camp", "GND Hub Kushtia", "Climate Adda/Cafe", "Biogas Project", "Training Programs", "Climate Strike",
  "Sustainable Embankment", "Women Empowerment", "School Campaigns", "Plastic Free Campaign", "Renewable Energy Week", "Promote Eco Tourism",
];

const programs = [
  {
    slug: "climate-justice-governance",
    title: "Climate Justice & Governance",
    category: "Policy and advocacy",
    location: "National and local consultations",
    image: assets.lcoyHero,
    summary: "Youth participation, accountability, NDC engagement, and community voices in climate governance.",
    objective: "Institutionalize youth participation in climate commitments and public decision-making.",
    problem: "Climate decisions often exclude young people and frontline communities.",
    approach: "SEECTO organizes consultations, youth statements, policy dialogues, and public advocacy.",
    beneficiaries: "Youth leaders, marginalized communities, policy stakeholders, and climate-affected local groups.",
    outcomes: "Youth demands translated into statements, recommendations, and local action agendas.",
  },
  {
    slug: "renewable-energy-green-new-deal",
    title: "Renewable Energy & Green New Deal",
    category: "Clean energy",
    location: "Bangladesh",
    image: assets.programBg,
    summary: "Campaigns and education for renewable energy, green jobs, and ending fossil fuel dependency.",
    objective: "Advance clean energy awareness, green jobs, and just transition advocacy.",
    problem: "Fossil fuel dependency limits a just and sustainable development pathway.",
    approach: "Training, public campaigns, and youth mobilization for clean energy policy and practice.",
    beneficiaries: "Young climate advocates, students, women, and local communities.",
    outcomes: "More young people prepared to advocate for renewable energy and green employment.",
  },
  {
    slug: "youth-leadership-training",
    title: "Youth Leadership & Training",
    category: "Capacity building",
    location: "Campuses and communities",
    image: assets.moments[0],
    summary: "Boot camps, climate cafes, school campaigns, and leadership development for youth climate action.",
    objective: "Build a durable pipeline of youth leaders for climate action.",
    problem: "Young people need practical platforms, mentorship, and skills to lead action.",
    approach: "SEECTO runs trainings, boot camps, climate adda/cafe sessions, and youth-led campaigns.",
    beneficiaries: "Students, volunteers, emerging youth organizers, and campus groups.",
    outcomes: "A stronger pipeline of youth leaders across divisions and communities.",
  },
  {
    slug: "women-empowerment",
    title: "Women Empowerment",
    category: "Equity",
    location: "Community programs",
    image: assets.moments[1],
    summary: "Inclusive programming that strengthens women and marginalized youth as climate leaders.",
    objective: "Ensure women and marginalized youth shape local climate solutions.",
    problem: "Women and marginalized groups face higher climate risks and lower decision access.",
    approach: "Inclusive consultations, leadership roles, local training, and equity-centered project design.",
    beneficiaries: "Women, marginalized youth, local organizers, and climate-vulnerable families.",
    outcomes: "Broader representation in local climate solutions and advocacy.",
  },
  {
    slug: "community-resilience-embankment",
    title: "Community Resilience & Embankment",
    category: "Adaptation",
    location: "Daulatpur, Kushtia and vulnerable areas",
    image: assets.aboutHero,
    summary: "Grassroots advocacy for resilient infrastructure, embankments, and community-led adaptation.",
    objective: "Support climate-vulnerable communities through youth-led resilience advocacy.",
    problem: "River erosion, floods, and weak infrastructure threaten frontline communities.",
    approach: "Community mobilization, public advocacy, and youth-led campaigns for resilient infrastructure.",
    beneficiaries: "River-adjacent communities, youth volunteers, and local households.",
    outcomes: "Local issues receive stronger public visibility and youth-backed policy attention.",
  },
  {
    slug: "plastic-free-eco-tourism",
    title: "Plastic-Free & Eco Tourism Campaigns",
    category: "Sustainable practice",
    location: "Schools and public spaces",
    image: assets.hero,
    summary: "Behavior-change campaigns around plastic reduction, school awareness, and responsible tourism.",
    objective: "Shift everyday behavior toward cleaner, more responsible environmental practice.",
    problem: "Plastic pollution and unsustainable practices damage community environments.",
    approach: "School campaigns, awareness drives, volunteer mobilization, and local clean-up actions.",
    beneficiaries: "Students, local communities, tourists, and public-space users.",
    outcomes: "More communities and students engaged in practical sustainability habits.",
  },
];

const team = [
  ["Md Mahabul Alam Tamim", "Executive Director", assets.team[0]],
  ["Habiba Jahan Bithi", "Assistant Director", assets.team[1]],
  ["Istiaque Ahmed", "Project Coordinator", assets.team[2]],
];

const fallbackPosts = [
  {
    _id: "national-youth-statement",
    title: "National Youth Statement from LCOY Bangladesh 2025",
    category: "Statements",
    publishDate: "2025-08-30",
    bannerImage: assets.national,
    content: "LCOY Bangladesh 2025 produced a youth-led policy statement around NDCs, just transition, and climate governance.",
  },
  {
    _id: "red-spirit-climate-governance",
    title: "Youth Climate Governance and the Red Spirit",
    category: "Publications",
    publishDate: "2025-08-22",
    bannerImage: assets.lcoyHero,
    content: "Young people called for institutionalized participation in national climate commitments and policy implementation.",
  },
  {
    _id: "community-resilience",
    title: "Community Resilience Begins with Local Leadership",
    category: "News",
    publishDate: "2025-07-12",
    bannerImage: assets.aboutHero,
    content: "SEECTO continues to connect local knowledge, youth leadership, and climate-resilient community action.",
  },
];

const routes = {
  "/": homePage,
  "/about": aboutPage,
  "/programs": programsPage,
  "/lcoy-bangladesh": lcoyPage,
  "/lcoy-bangladesh/2025": lcoyArchivePage,
  "/news": newsPage,
  "/partners": partnersPage,
  "/get-involved": getInvolvedPage,
  "/donate": donatePage,
  "/documents": documentsPage,
  "/contact": contactPage,
  "/payment_response": paymentResponsePage,
};

const redirects = {
  "/mainaboutpage": "/about",
  "/landing2": "/lcoy-bangladesh",
  "/allnews": "/news",
  "/donor-info": "/donate",
};

function h(strings, ...values) {
  return strings.reduce((out, str, i) => out + str + (values[i] ?? ""), "");
}

function routeHref(path) {
  return `#${path}`;
}

function heroStyle(url) {
  return `style="--hero-image: url('${url}')"`;
}

function pageHero(title, text, image, eyebrow = "SEECTO Bangladesh") {
  return h`
    <section class="page-hero" ${heroStyle(image)}>
      <div class="page-hero-inner">
        <p class="eyebrow">${eyebrow}</p>
        <h1>${title}</h1>
        <p>${text}</p>
      </div>
    </section>
  `;
}

function homePage() {
  return h`
    <section class="hero" ${heroStyle(assets.hero)}>
      <div class="hero-inner">
        <div class="hero-copy">
          <p class="eyebrow">Youth-led climate action</p>
          <h1>SEECTO Bangladesh</h1>
          <p>
            Sustainable Environment, Empowerment and Community Transformation Organization advances climate justice,
            renewable energy, and inclusive community resilience across Bangladesh.
          </p>
          <div class="hero-actions">
            <a class="button button-secondary" href="${routeHref("/programs")}" data-link>Explore Programs</a>
            <a class="button button-red" href="${routeHref("/lcoy-bangladesh")}" data-link>Read National Youth Statement</a>
          </div>
          <div class="impact-strip">${impactStats.map(([value, label]) => `<div class="impact-pill"><strong>${value}</strong><span>${label.split(".")[0]}</span></div>`).join("")}</div>
        </div>
        <aside class="proof-panel hero-visual">
          <img src="${assets.moments[0]}" alt="Youth climate leaders participating in SEECTO and LCOY activities" />
          <div class="proof-panel-body">
            <h2>Transformation Begins with Youth-Led Action</h2>
            <p>SEECTO connects grassroots campaigns, policy advocacy, and youth leadership into practical climate action.</p>
          </div>
        </aside>
      </div>
    </section>
    ${missionVisionSection()}
    ${impactSection()}
    ${coreValuesSection()}
    ${featuredProgramsSection()}
    ${activitiesSection()}
    ${lcoyFeatureSection()}
    ${latestNewsSection()}
    ${partnersSection(false)}
    ${joinDonateBand()}
  `;
}

function missionVisionSection() {
  return h`
    <section class="section soft-band">
      <div class="section-inner split">
        <div>
          <p class="eyebrow">Mission and vision</p>
          <h2 class="section-title">Local expertise, inclusive action, and climate justice.</h2>
          <p class="section-lede">
            SEECTO Bangladesh is a youth-led organization dedicated to advancing Equity and Justice and sustainable development through local expertise, innovation, and inclusive action.
          </p>
        </div>
        <div class="card-grid" style="grid-template-columns: 1fr; margin-top: 0">
          <article class="info-card"><h3>Our Mission</h3><p>We empower youth and women to drive transformative change by promoting clean energy solutions, equitable policies, and community-driven initiatives that strengthen climate resilience.</p></article>
          <article class="info-card"><h3>Our Vision</h3><p>We envision a just, equitable, and climate-resilient world where youth lead transformative actions toward sustainability and social justice.</p></article>
        </div>
      </div>
    </section>
  `;
}

function impactSection() {
  return h`
    <section class="section compact">
      <div class="section-inner">
        <p class="eyebrow">Impact snapshot</p>
        <h2 class="section-title">Evidence-led climate action across Bangladesh.</h2>
        <div class="stat-grid">
          ${impactStats.map(([value, label, icon]) => `<div class="stat-card"><img src="${icon}" alt="" /><div><span class="stat-value">${value}</span><span>${label}</span></div></div>`).join("")}
        </div>
      </div>
    </section>
  `;
}

function coreValuesSection() {
  return h`
    <section class="section">
      <div class="section-inner">
        <p class="eyebrow">Core values</p>
        <h2 class="section-title">Principles that guide every action.</h2>
        <p class="section-lede">Our work is designed to be impactful, fair, and transformative for youth and frontline communities.</p>
        <div class="value-grid">
          ${coreValues.map(([title, text, icon]) => `<article class="value-card"><div class="value-icon">${icon}</div><h3>${title}</h3><p>${text}</p></article>`).join("")}
        </div>
      </div>
    </section>
  `;
}

function featuredProgramsSection() {
  return h`
    <section class="section soft-band">
      <div class="section-inner">
        <p class="eyebrow">Programs & projects</p>
        <h2 class="section-title">Six focused workstreams, grounded in real community action.</h2>
        <p class="section-lede">SEECTO's work is organized around climate governance, clean energy, youth leadership, equity, resilience, and sustainable practice.</p>
        <div class="program-grid">
          ${programs.map((program, index) => programCard(program, index === 0)).join("")}
        </div>
      </div>
    </section>
  `;
}

function programCard(program, featured = false) {
  return h`
    <article class="program-card ${featured ? "featured" : ""}">
      <img src="${program.image}" alt="${program.title}" />
      <div class="program-body">
        <div class="meta-row"><span>${program.category}</span><span>${program.location}</span></div>
        <h3>${program.title}</h3>
        <p>${program.summary}</p>
        <a class="link-arrow" href="${routeHref(`/programs/${program.slug}`)}" data-link>View program details</a>
      </div>
    </article>
  `;
}

function activitiesSection() {
  return h`
    <section class="section">
      <div class="section-inner">
        <p class="eyebrow">Activities & campaigns</p>
        <h2 class="section-title">The original SEECTO activity portfolio, now easier to scan.</h2>
        <div class="activity-grid">
          ${activities.map((title, index) => `<article class="activity-card"><div class="activity-icon">${String(index + 1).padStart(2, "0")}</div><h3>${title}</h3><p>Part of SEECTO's youth-led climate and community transformation work.</p></article>`).join("")}
        </div>
      </div>
    </section>
  `;
}

function lcoyFeatureSection() {
  return h`
    <section class="section band">
      <div class="section-inner split">
        <div>
          <p class="eyebrow">LCOY Bangladesh</p>
          <h2 class="section-title">A permanent hub for youth climate governance.</h2>
          <p class="section-lede">LCOY Bangladesh consolidates youth demands around NDCs, just transition, climate finance, and governance reform.</p>
          <blockquote class="quote-block">Youth are not just beneficiaries. They must be co-leaders in national climate action.</blockquote>
          <div class="hero-actions">
            <a class="button button-secondary" href="${routeHref("/lcoy-bangladesh")}" data-link>LCOY Hub</a>
            <a class="button button-red" href="${API}/uploadpdf">Download Report</a>
          </div>
        </div>
        <article class="report-card">
          <img src="${assets.national}" alt="National Youth Statement 2025 cover" />
          <div><h3>National Youth Statement 2025</h3><p>Conference outcome document from LCOY Bangladesh 2025.</p></div>
        </article>
      </div>
    </section>
  `;
}

function latestNewsSection() {
  return h`
    <section class="section">
      <div class="section-inner">
        <p class="eyebrow">News & publications</p>
        <h2 class="section-title">Latest from SEECTO.</h2>
        <div id="latest-news" class="news-grid">${fallbackPosts.map(newsCard).join("")}</div>
        <div class="hero-actions"><a class="button button-primary" href="${routeHref("/news")}" data-link>See all news</a></div>
      </div>
    </section>
  `;
}

function aboutPage() {
  return h`
    ${pageHero("About SEECTO Bangladesh", "A youth-led platform where climate justice, community transformation, and inclusive governance meet.", assets.aboutHero)}
    <section class="section">
      <div class="section-inner split">
        <div>
          <p class="eyebrow">Who we are</p>
          <h2 class="section-title">Sustainable Environment, Empowerment, and Community Transformation Organization.</h2>
          <p class="section-lede">SEECTO is a youth-led, non-profit organization promoting sustainable practices, empowering communities, and facilitating transformative initiatives across Bangladesh. Since 2020, we have worked to advance climate justice, renewable energy, and inclusive climate governance.</p>
          <div class="pill-list">${coreValues.map(([title]) => `<span class="pill">${title}</span>`).join("")}</div>
        </div>
        <img class="photo-frame" src="${assets.founder}" alt="Founder speaking at a youth climate event" />
      </div>
    </section>
    ${impactSection()}
    <section class="section soft-band">
      <div class="section-inner">
        <p class="eyebrow">Origin story</p>
        <h2 class="section-title">The journey of SEECTO.</h2>
        <p class="section-lede">Md Mahabul Alam Tamim founded SEECTO Bangladesh with a vision to empower youth and communities to lead transformative climate action and advance environmental and social justice. His journey began through grassroots campaigns, including the demand for a Sustainable Embankment on the Padma River in Daulatpur, Kushtia, the Youth-Led Social Movement, and advocacy for ending fossil fuel reliance and advancing a Green New Deal in Bangladesh.</p>
        <div class="card-grid">
          <article class="info-card"><h3>Community-led foundation</h3><p>SEECTO grew from youth engagement, local advocacy, and practical climate-resilience demands.</p></article>
          <article class="info-card"><h3>Climate governance</h3><p>The organization connects grassroots voices with policy advocacy and inclusive climate governance.</p></article>
          <article class="info-card"><h3>Legal and trust documents</h3><p>Registration, governance, privacy, and donation policy documents should be maintained in the Documents library.</p></article>
        </div>
      </div>
    </section>
    ${missionVisionSection()}
    ${coreValuesSection()}
    <section class="section">
      <div class="section-inner">
        <p class="eyebrow">Team & governance</p>
        <h2 class="section-title">Leadership team.</h2>
        <div class="team-grid">${team.map(([name, role, image]) => `<article class="team-card"><img src="${image}" alt="${name}" /><h3>${name}</h3><p class="muted">${role}</p></article>`).join("")}</div>
      </div>
    </section>
    ${contactSummarySection()}
  `;
}

function programsPage() {
  return h`
    ${pageHero("Programs & Projects", "A clearer structure for SEECTO's field campaigns, policy work, training, and community transformation initiatives.", assets.programBg)}
    ${featuredProgramsSection()}
    ${activitiesSection()}
    ${joinDonateBand()}
  `;
}

function programDetailPage(slug) {
  const program = programs.find((item) => item.slug === slug);
  if (!program) return notFoundPage();
  return h`
    ${pageHero(program.title, program.summary, program.image, program.category)}
    <section class="section">
      <div class="section-inner card-grid">
        <article class="info-card"><h3>Objective</h3><p>${program.objective}</p></article>
        <article class="info-card"><h3>Problem</h3><p>${program.problem}</p></article>
        <article class="info-card"><h3>Approach</h3><p>${program.approach}</p></article>
        <article class="info-card"><h3>Beneficiaries</h3><p>${program.beneficiaries}</p></article>
        <article class="info-card"><h3>Outcomes</h3><p>${program.outcomes}</p></article>
        <article class="info-card"><h3>Related activities</h3><p>${activities.slice(0, 5).join(", ")}.</p></article>
      </div>
    </section>
    ${joinDonateBand()}
  `;
}

function lcoyPage() {
  return h`
    ${pageHero("LCOY Bangladesh", "A permanent national youth climate platform connecting consultations, policy demands, and action toward COP processes.", assets.lcoyHero)}
    <section class="section">
      <div class="section-inner split">
        <div>
          <p class="eyebrow">Current focus</p>
          <h2 class="section-title">From 2025 outcomes to future youth participation.</h2>
          <p class="section-lede">The redesigned hub supports LCOY Bangladesh 2026 while keeping the 2025 National Youth Statement as a public archive. Youth can join consultations, contribute recommendations, and help carry demands into national policy.</p>
          <div class="hero-actions">
            <a class="button button-primary" href="${routeHref("/lcoy-bangladesh/2025")}" data-link>View 2025 archive</a>
            <a class="button button-outline" href="${routeHref("/get-involved")}" data-link>Join future consultations</a>
          </div>
        </div>
        <img class="photo-frame" src="${assets.moments[2]}" alt="Youth climate leaders at LCOY Bangladesh" />
      </div>
    </section>
    ${lcoyArchiveContent()}
  `;
}

function lcoyArchivePage() {
  return h`
    ${pageHero("LCOY Bangladesh 2025 Archive", "The National Youth Statement, core themes, recommendations, and moments from LCOY Bangladesh 2025.", assets.lcoyHero)}
    ${lcoyArchiveContent()}
  `;
}

function lcoyArchiveContent() {
  const themes = [
    ["Nationally Determined Contributions", "Meaningful youth engagement in Bangladesh's 3rd NDC, youth clauses, and participation in tracking."],
    ["Just Transition", "Social equity, green jobs, and inclusive skill-building so no one is left behind."],
    ["Climate Governance", "Transparency, accountability, and institutional reforms to make youth equal stakeholders."],
  ];
  const recs = [
    "Establish Climate Youth Councils", "Integrate Climate Education", "Develop Region-Specific Strategies", "Enhance Resilient Infrastructure",
    "Targeted Green Job Training", "Ensure Fair Climate Funds", "Strengthen NDC Implementation", "Make Climate Finance Accessible", "Integrate Health into Adaptation",
  ];
  return h`
    <section class="section band">
      <div class="section-inner">
        <p class="eyebrow">Our stand</p>
        <h2 class="section-title">The voice of a generation.</h2>
        <blockquote class="quote-block">Recalling the 2024 July Movement's Red Spirit, youth of Bangladesh call for justice, governance reforms, and institutionalized youth participation in all national climate commitments.</blockquote>
      </div>
    </section>
    <section class="section">
      <div class="section-inner split">
        <div>
          <p class="eyebrow">Conference outcome</p>
          <h2 class="section-title">National Youth Statement 2025.</h2>
          <p class="section-lede">The statement reflects consolidated demands and solutions from diverse youth groups, including marginalized communities such as Harijon, Bihari, Hijra, and persons with disabilities.</p>
          <div class="hero-actions"><a class="button button-red" href="${API}/uploadpdf">Download the full report</a></div>
        </div>
        <article class="report-card"><img src="${assets.national}" alt="National Youth Statement 2025" /><div><h3>Conference Outcome</h3><p>Policy-facing report and recommendations for climate governance reform.</p></div></article>
      </div>
    </section>
    <section class="section soft-band"><div class="section-inner"><p class="eyebrow">Core themes</p><h2 class="section-title">Policy priorities.</h2><div class="card-grid">${themes.map(([title, text]) => `<article class="info-card"><h3>${title}</h3><p>${text}</p></article>`).join("")}</div></div></section>
    <section class="section"><div class="section-inner"><p class="eyebrow">Recommendations</p><h2 class="section-title">Actionable demands.</h2><div class="card-grid">${recs.map((rec) => `<article class="info-card"><h3>${rec}</h3><p>Designed to move Bangladesh toward a climate-resilient, equitable, youth-inclusive future.</p></article>`).join("")}</div></div></section>
    <section class="section soft-band"><div class="section-inner"><p class="eyebrow">Moments</p><h2 class="section-title">Youth climate leadership in action.</h2><div class="card-grid">${assets.moments.map((img, index) => `<img class="photo-frame" src="${img}" alt="Moment ${index + 1} from LCOY Bangladesh 2025" />`).join("")}</div></div></section>
  `;
}

function partnersSection(full = true) {
  return h`
    <section class="section ${full ? "" : "soft-band"}">
      <div class="section-inner">
        <p class="eyebrow">${full ? "Partners & collaborators" : "Worked with"}</p>
        <h2 class="section-title">${full ? "The broader SEECTO collaboration network." : "Featured partners and collaborators."}</h2>
        <p class="section-lede">A more credible partner system: selected high-recognition partners first, then the full logo wall from the original site.</p>
        <div class="featured-partners">${assets.partners.featured.map((src, index) => `<div class="partner-logo"><img src="${src}" alt="Featured SEECTO partner ${index + 1}" /></div>`).join("")}</div>
        ${full ? `<div class="partner-wall">${assets.partners.all.map((src, index) => `<div class="partner-small"><img src="${src}" alt="SEECTO partner logo ${index + 1}" loading="lazy" /></div>`).join("")}</div>` : `<div class="hero-actions"><a class="button button-primary" href="${routeHref("/partners")}" data-link>View full network</a></div>`}
      </div>
    </section>
  `;
}

function partnersPage() {
  return h`${pageHero("Partners & Collaborators", "A cleaner, more credible way to present SEECTO's organizational network.", assets.hero)}${partnersSection(true)}${joinDonateBand()}`;
}

function getInvolvedPage() {
  const options = [
    ["Join as Volunteer", "Support campaigns, consultations, school programs, and community action."],
    ["Partner with Us", "Collaborate on training, policy dialogue, research, field work, or campaigns."],
    ["Start a Campus or Local Chapter", "Organize youth-led climate action in your institution or community."],
    ["Contact Program Team", "Discuss internship, fellowship, media, and institutional opportunities."],
  ];
  return h`
    ${pageHero("Get Involved", "Join SEECTO as a volunteer, partner, chapter organizer, campaign supporter, or institutional collaborator.", assets.moments[0])}
    <section class="section"><div class="section-inner"><p class="eyebrow">Participation pathways</p><h2 class="section-title">Choose how you want to contribute.</h2><div class="card-grid">${options.map(([title, text]) => `<article class="info-card"><h3>${title}</h3><p>${text}</p></article>`).join("")}</div><div class="hero-actions"><a class="button button-primary" href="https://forms.gle/SSqshmgf47ZQnYbV7">Open joining form</a><a class="button button-outline" href="${routeHref("/contact")}" data-link>Contact team</a></div></div></section>
  `;
}

function donatePage() {
  return h`
    ${pageHero("Donate to SEECTO", "Your contribution supports youth-led climate action, community resilience, and inclusive policy advocacy.", assets.aboutHero)}
    <section class="section">
      <div class="section-inner donate-layout">
        <aside class="donate-card">
          <p class="eyebrow">Where your donation goes</p>
          <h2 class="section-title" style="font-size: clamp(30px, 4vw, 44px)">Field action, youth leadership, and public-interest advocacy.</h2>
          <p class="muted">Donations help fund trainings, community campaigns, youth consultations, materials, travel, documentation, and policy outreach.</p>
          <div class="card-grid" style="grid-template-columns: 1fr; margin-top: 22px">
            <article class="trust-card"><h3>Secure payment</h3><p>Supports BDT and USD through the existing SEECTO payment flow.</p></article>
            <article class="trust-card"><h3>Receipt after payment</h3><p>Payment responses generate a confirmation view with transaction details.</p></article>
            <article class="trust-card"><h3>Institutional donations</h3><p>For institutional giving, contact <a href="mailto:info.seecto@gmail.com">info.seecto@gmail.com</a>.</p></article>
          </div>
        </aside>
        <form class="donate-card form-grid" data-donate-form>
          <h2>Make a Donation</h2>
          <div class="field"><label for="currency">Currency</label><select id="currency" name="currency" required><option value="">Please select one</option><option>BDT</option><option>USD</option></select></div>
          <div class="amount-grid"><button class="amount-button" type="button" data-amount="500">500</button><button class="amount-button" type="button" data-amount="1000">1,000</button><button class="amount-button" type="button" data-amount="5000">5,000</button></div>
          <div class="field"><label for="amount">Donation Amount</label><input id="amount" name="amount" type="number" min="1" placeholder="Enter amount" required /></div>
          <div class="field"><label for="customer_name">Full Name</label><input id="customer_name" name="customer_name" placeholder="Your full name" required /></div>
          <div class="field"><label for="customer_phone">Phone Number</label><input id="customer_phone" name="customer_phone" type="tel" placeholder="+880 1XXX-XXXXXX" required /></div>
          <div class="field"><label for="customer_email">Email Address</label><input id="customer_email" name="customer_email" type="email" placeholder="you@example.com" required /></div>
          <div class="field"><label for="customer_city">City</label><input id="customer_city" name="customer_city" placeholder="Dhaka" required /></div>
          <div class="field"><label for="customer_address">Address</label><input id="customer_address" name="customer_address" placeholder="Street address" required /></div>
          <button class="button button-red" type="submit">Proceed to Payment</button>
          <p class="muted" data-donate-message>Payment will be processed through SEECTO's secure payment endpoint.</p>
        </form>
      </div>
    </section>
  `;
}

function documentsPage() {
  const docs = [
    ["National Youth Statement 2025", "LCOY Bangladesh outcome document focused on NDCs, just transition, and climate governance.", `${API}/uploadpdf`],
    ["Annual Report", "Add SEECTO annual reports here for public transparency.", "#"],
    ["Policy Briefs", "Publish advocacy briefs, consultation notes, and recommendations.", "#"],
    ["Registration & Governance Documents", "Add registration, governance, privacy, and donation policies.", "#"],
  ];
  return h`
    ${pageHero("Documents & Policy Library", "A public home for statements, reports, policy documents, and organizational transparency materials.", assets.national)}
    <section class="section"><div class="section-inner"><p class="eyebrow">Reports and statements</p><h2 class="section-title">Make evidence easy to find.</h2><div class="document-grid">${docs.map(([title, text, link]) => `<article class="document-card"><h3>${title}</h3><p>${text}</p><div class="hero-actions"><a class="button button-primary" href="${link}">Open document</a></div></article>`).join("")}</div></div></section>
  `;
}

function contactSummarySection() {
  return h`
    <section class="section band compact">
      <div class="section-inner split">
        <div><p class="eyebrow">Offices</p><h2 class="section-title">Dhaka and Kushtia presence.</h2><p class="section-lede">SEECTO works from Dhaka and Kushtia while engaging communities and youth networks across Bangladesh.</p></div>
        <div class="info-card"><p><strong>Dhaka Office:</strong> Salimuddin Market, Paikpara, Mirpur - 1, Dhaka - 1216</p><p><strong>Kushtia Office:</strong> Ananta House, College Road, Daulatpur-7050, Kushtia</p><p><a href="mailto:info.seecto@gmail.com">info.seecto@gmail.com</a> · <a href="tel:+8801758068640">+880 1758 068640</a></p></div>
      </div>
    </section>
  `;
}

function contactPage() {
  return h`
    ${pageHero("Contact SEECTO", "Reach the Dhaka or Kushtia office, contact the program team, or connect through social channels.", assets.hero)}
    <section class="section">
      <div class="section-inner contact-layout">
        <div class="contact-card">
          <h2>Offices</h2>
          <p><strong>Dhaka Office</strong><br />Salimuddin Market, Paikpara, Mirpur - 1, Dhaka - 1216</p>
          <p><strong>Kushtia Office</strong><br />Ananta House, College Road, Daulatpur-7050, Kushtia</p>
          <p><a href="mailto:info.seecto@gmail.com">info.seecto@gmail.com</a></p>
          <p><a href="tel:+8801758068640">+880 1758 068640</a></p>
          <div class="pill-list"><span class="pill">Facebook</span><span class="pill">Instagram</span><span class="pill">LinkedIn</span><span class="pill">X</span></div>
        </div>
        <form class="contact-card form-grid" data-contact-form>
          <h2>Send a message</h2>
          <div class="field"><label for="contact_name">Name</label><input id="contact_name" required /></div>
          <div class="field"><label for="contact_email">Email</label><input id="contact_email" type="email" required /></div>
          <div class="field"><label for="contact_topic">Topic</label><select id="contact_topic"><option>General inquiry</option><option>Partnership</option><option>Volunteer</option><option>Media</option><option>Donation</option></select></div>
          <div class="field"><label for="contact_message">Message</label><textarea id="contact_message" required></textarea></div>
          <button class="button button-primary" type="submit">Prepare email</button>
          <p class="muted">This form opens your email client until a backend contact endpoint is available.</p>
        </form>
      </div>
    </section>
  `;
}

function newsPage() {
  return h`
    ${pageHero("News & Publications", "Updates, statements, reports, event stories, and publication highlights from SEECTO Bangladesh.", assets.hero)}
    <section class="section">
      <div class="section-inner">
        <p class="eyebrow">Content library</p>
        <h2 class="section-title">Filter by content type.</h2>
        <div class="filters" data-filters>${["All", "News", "Publications", "Statements", "Events", "Reports"].map((item) => `<button class="filter-button ${item === "All" ? "active" : ""}" type="button" data-filter="${item}">${item}</button>`).join("")}</div>
        <div id="news-status" class="state-box">Loading news and publications...</div>
        <div id="news-list" class="news-grid"></div>
      </div>
    </section>
  `;
}

function newsDetailPage(id) {
  const post = fallbackPosts.find((item) => item._id === id);
  if (!post) {
    return h`${pageHero("News detail", "This article is loaded dynamically from SEECTO's news API.", assets.hero)}<section class="section"><div class="section-inner"><div id="article-detail" class="state-box">Loading article...</div></div></section>`;
  }
  return renderArticle(post);
}

function renderArticle(post) {
  const image = normalizeImage(post.bannerImage);
  return h`
    ${pageHero(post.title, stripHtml(post.content).slice(0, 150), image, post.category || "News")}
    <section class="section"><div class="section-inner"><a class="button button-primary" href="${routeHref("/news")}" data-link>Back to News</a><article class="info-card" style="margin-top: 24px"><div class="meta-row"><span>${formatDate(post.publishDate)}</span><span>${post.category || "News"}</span></div><div style="margin-top: 18px; color: var(--muted); line-height: 1.8">${post.content}</div></article></div></section>
  `;
}

function paymentResponsePage() {
  const params = currentParams();
  const orderId = params.get("order_id");
  if (!orderId) {
    return h`
      ${pageHero("Payment Response", "No payment order ID was provided. This page verifies donation transactions when a payment gateway redirects back to SEECTO.", assets.aboutHero)}
      <section class="section"><div class="section-inner"><div class="state-box">Missing order ID. Return to the donation page to start a new donation.</div><div class="hero-actions"><a class="button button-primary" href="${routeHref("/donate")}" data-link>Return to Donate</a></div></div></section>
    `;
  }
  return h`
    ${pageHero("Verifying Payment", "Checking donation transaction status for order ${orderId}.", assets.aboutHero)}
    <section class="section"><div class="section-inner receipt-layout"><aside class="trust-card"><p class="eyebrow">Donation receipt</p><h2>Secure payment verification</h2><p class="muted">The receipt will show donor and transaction details when the payment API responds.</p></aside><div id="payment-status" class="receipt-card">Verifying payment...</div></div></section>
  `;
}

function renderPaymentReceipt(response) {
  const success = response.sp_code === "1000" && response.bank_status === "Success";
  const rows = [
    ["Order ID", response.customer_order_id],
    ["Transaction ID", response.order_id],
    ["Payment Method", response.method],
    ["Amount Paid", `${response.amount || ""} ${response.currency || ""}`],
    ["Name", response.name],
    ["Email", response.email || "N/A"],
    ["Phone", response.phone_no],
    ["Address", [response.address, response.city].filter(Boolean).join(", ")],
    ["Date & Time", response.date_time],
    ["Message", response.sp_message],
  ];
  return h`
    <h2>${success ? "Payment Successful" : `Payment ${response.bank_status || "Status"}`}</h2>
    <span class="status-badge ${success ? "status-success" : "status-failed"}">${response.bank_status || "Unknown"}</span>
    <div class="receipt-list">${rows.map(([label, value]) => `<div class="receipt-row"><span>${label}</span><strong>${value || "N/A"}</strong></div>`).join("")}</div>
    <div class="hero-actions"><button class="button button-primary" type="button" onclick="window.print()">Print Receipt</button><a class="button button-outline" href="${routeHref("/")}" data-link>Back Home</a></div>
  `;
}

function newsCard(post) {
  const image = normalizeImage(post.bannerImage);
  const id = post._id || post.id || "article";
  return h`
    <article class="news-card" data-category="${post.category || "News"}">
      <img src="${image}" alt="${post.title}" />
      <div class="news-body">
        <div class="meta-row"><span>${formatDate(post.publishDate)}</span><span>${post.category || "News"}</span></div>
        <h3>${post.title}</h3>
        <p>${stripHtml(post.content).slice(0, 130)}...</p>
        <a class="link-arrow" href="${routeHref(`/news/${id}`)}" data-link>Read full article</a>
      </div>
    </article>
  `;
}

function joinDonateBand() {
  return h`
    <section class="section band">
      <div class="section-inner split">
        <div><p class="eyebrow">Join the movement</p><h2 class="section-title">Support youth-led climate transformation.</h2><p class="section-lede">Volunteer, partner, or donate to help SEECTO expand field action, consultations, and policy advocacy.</p></div>
        <div class="hero-actions"><a class="button button-secondary" href="${routeHref("/get-involved")}" data-link>Join SEECTO</a><a class="button button-red" href="${routeHref("/donate")}" data-link>Donate</a></div>
      </div>
    </section>
  `;
}

async function loadNews(targetId = "news-list", statusId = "news-status", limit = null) {
  const list = document.getElementById(targetId);
  const status = statusId ? document.getElementById(statusId) : null;
  if (!list) return;
  try {
    const response = await fetch(`${API}/post`);
    if (!response.ok) throw new Error("News API unavailable");
    const data = await response.json();
    const posts = (Array.isArray(data) ? data : []).map((post) => ({ ...post, category: post.category || "News" }));
    const visible = limit ? posts.slice(0, limit) : posts;
    if (!visible.length) throw new Error("No news posts available");
    list.innerHTML = visible.map(newsCard).join("");
    if (status) status.remove();
    bindLinks();
    initAnimations(list);
  } catch (error) {
    const visible = limit ? fallbackPosts.slice(0, limit) : fallbackPosts;
    list.innerHTML = visible.map(newsCard).join("");
    if (status) status.textContent = "News is temporarily unavailable from the live API. Showing curated fallback items.";
    bindLinks();
    initAnimations(list);
  }
}

async function loadArticle(id) {
  const target = document.getElementById("article-detail");
  if (!target) return;
  try {
    const response = await fetch(`${API}/post/${id}`);
    if (!response.ok) throw new Error("Article unavailable");
    const post = await response.json();
    document.querySelector("main").innerHTML = renderArticle({ ...post, category: post.category || "News" });
    bindLinks();
    initAnimations();
  } catch (error) {
    target.textContent = "This article is temporarily unavailable. Please return to News & Publications.";
    initAnimations(target);
  }
}

async function loadPayment(orderId) {
  const target = document.getElementById("payment-status");
  if (!target) return;
  try {
    const response = await fetch(`${API}/verify-payment/${orderId}`, { method: "POST", headers: { "Content-Type": "application/json" } });
    const data = await response.json();
    if (!response.ok || data.error) throw new Error(data.error || "Payment verification failed");
    target.innerHTML = renderPaymentReceipt(Array.isArray(data) ? data[0] : data);
    bindLinks();
    initAnimations(target);
  } catch (error) {
    target.innerHTML = `<h2>Payment verification unavailable</h2><p class="muted">We could not verify this payment right now. Please contact info.seecto@gmail.com with order ID <strong>${orderId}</strong>.</p><div class="hero-actions"><a class="button button-primary" href="${routeHref("/contact")}" data-link>Contact SEECTO</a></div>`;
    bindLinks();
    initAnimations(target);
  }
}

function bindFilters() {
  const filters = document.querySelector("[data-filters]");
  const list = document.getElementById("news-list");
  if (!filters || !list) return;
  filters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    filters.querySelectorAll(".filter-button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    list.querySelectorAll(".news-card").forEach((card) => {
      card.style.display = filter === "All" || card.dataset.category === filter ? "" : "none";
    });
  });
}

function bindDonationForm() {
  const form = document.querySelector("[data-donate-form]");
  if (!form) return;
  form.querySelectorAll("[data-amount]").forEach((button) => {
    button.addEventListener("click", () => {
      form.elements.amount.value = button.dataset.amount;
    });
  });
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const message = form.querySelector("[data-donate-message]");
    const data = Object.fromEntries(new FormData(form).entries());
    message.textContent = "Processing donation request...";
    try {
      const confirm = await fetch(`${API}/confirm-order`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const confirmData = await confirm.json();
      const orderId = confirmData.data?.[0]?.my_order_id;
      if (!orderId) throw new Error("Failed to confirm order");
      const payment = await fetch(`${API}/take-payment/${orderId}`, { method: "POST", headers: { "Content-Type": "application/json" } });
      const paymentData = await payment.json();
      if (!paymentData.checkout_url) throw new Error("Payment link unavailable");
      window.location.href = paymentData.checkout_url;
    } catch (error) {
      message.textContent = "Payment is temporarily unavailable. Please contact info.seecto@gmail.com for donation support.";
    }
  });
}

function bindContactForm() {
  const form = document.querySelector("[data-contact-form]");
  if (!form) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`SEECTO inquiry: ${document.getElementById("contact_topic").value}`);
    const body = encodeURIComponent(`${document.getElementById("contact_message").value}\n\nFrom: ${document.getElementById("contact_name").value}\nEmail: ${document.getElementById("contact_email").value}`);
    window.location.href = `mailto:info.seecto@gmail.com?subject=${subject}&body=${body}`;
  });
}

function normalizeImage(image) {
  if (!image) return assets.hero;
  if (image.startsWith("http")) return image;
  if (image.startsWith("/")) return `https://seect.backend.hurairaconsultancy.com${image}`;
  if (image.includes(".")) return `${API.replace("/api/v1", "")}/uploads/${image}`;
  return assets.hero;
}

function stripHtml(value = "") {
  const div = document.createElement("div");
  div.innerHTML = value;
  return div.textContent || div.innerText || "";
}

function formatDate(value) {
  if (!value) return "Undated";
  return new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function currentRoute() {
  const cleanPath = window.location.protocol === "file:" ? "/" : `${window.location.pathname}${window.location.search || ""}`;
  const raw = window.location.hash.replace(/^#/, "") || cleanPath || "/";
  const [path, query = ""] = raw.split("?");
  return { path: path.startsWith("/") ? path : `/${path}`, query };
}

function currentParams() {
  return new URLSearchParams(currentRoute().query);
}

function navigate(path) {
  window.location.hash = routeHref(path);
}

function bindLinks() {
  document.querySelectorAll("[data-link]").forEach((link) => {
    link.addEventListener("click", () => closeMenu());
  });
}

function bindMenu() {
  const button = document.querySelector("[data-menu-button]");
  const nav = document.querySelector("[data-nav]");
  const actions = document.querySelector(".header-actions");
  if (!button || !nav || !actions) return;
  nav.setAttribute("aria-hidden", "true");
  actions.setAttribute("aria-hidden", "true");
  button.addEventListener("click", () => {
    const open = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("open", open);
    actions.classList.toggle("open", open);
    nav.setAttribute("aria-hidden", String(!open));
    actions.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("nav-open", open);
  });
}

function closeMenu() {
  const button = document.querySelector("[data-menu-button]");
  const nav = document.querySelector("[data-nav]");
  const actions = document.querySelector(".header-actions");
  if (!button || !nav || !actions) return;
  button.setAttribute("aria-expanded", "false");
  nav.classList.remove("open");
  actions.classList.remove("open");
  nav.setAttribute("aria-hidden", "true");
  actions.setAttribute("aria-hidden", "true");
  document.body.classList.remove("nav-open");
}

const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const revealSelector = [
  ".section",
  ".hero-copy",
  ".hero-visual",
  ".page-hero-inner",
  ".proof-panel",
  ".stat-card",
  ".value-card",
  ".program-card",
  ".activity-card",
  ".news-card",
  ".team-card",
  ".document-card",
  ".trust-card",
  ".partner-logo",
  ".partner-small",
  ".photo-frame",
  ".report-card",
  ".receipt-card",
  ".contact-card",
  ".impact-pill",
  ".cta-panel",
  ".donation-panel",
  ".info-card",
  ".donate-card",
  ".state-box",
].join(",");

let revealObserver = null;

function revealImmediately(elements) {
  elements.forEach((element) => {
    element.classList.add("is-visible");
    element.style.removeProperty("--reveal-delay");
  });
}

function initAnimations(scope = document) {
  document.documentElement.classList.add("reveal-ready");
  document.documentElement.classList.toggle("reduce-motion", reduceMotionQuery.matches);

  const root = scope instanceof Element ? scope : document;
  const elements = Array.from(root.querySelectorAll(revealSelector));
  if (root instanceof Element && root.matches(revealSelector)) elements.unshift(root);
  const uniqueElements = [...new Set(elements)];
  if (!uniqueElements.length) return;

  uniqueElements.forEach((element, index) => {
    element.classList.remove("is-visible");
    element.style.setProperty("--reveal-delay", `${Math.min(index % 8, 7) * 55}ms`);
  });

  if (reduceMotionQuery.matches || !("IntersectionObserver" in window)) {
    revealImmediately(uniqueElements);
    return;
  }

  if (revealObserver && (root === document || root.tagName === "MAIN")) revealObserver.disconnect();
  if (!revealObserver || root === document || root.tagName === "MAIN") {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
  }

  uniqueElements.forEach((element) => revealObserver.observe(element));
}

function render() {
  const main = document.querySelector("main");
  let { path } = currentRoute();
  if (redirects[path]) {
    window.location.hash = routeHref(redirects[path]);
    return;
  }

  let content;
  if (path.startsWith("/programs/")) content = programDetailPage(path.split("/").pop());
  else if (path.startsWith("/news/")) content = newsDetailPage(path.split("/").pop());
  else content = (routes[path] || notFoundPage)();

  main.innerHTML = content;
  main.focus({ preventScroll: true });
  window.scrollTo(0, 0);
  updateActiveNav(path);
  updateMeta(path);
  bindLinks();
  bindFilters();
  bindDonationForm();
  bindContactForm();
  initAnimations(main);

  if (path === "/news") loadNews();
  if (path === "/") loadNews("latest-news", null, 3);
  if (path.startsWith("/news/") && !fallbackPosts.some((post) => post._id === path.split("/").pop())) loadArticle(path.split("/").pop());
  if (path === "/payment_response") {
    const orderId = currentParams().get("order_id");
    if (orderId) loadPayment(orderId);
  }
}

function updateActiveNav(path) {
  document.querySelectorAll(".site-nav a").forEach((link) => {
    const linkPath = link.getAttribute("href").replace(/^#/, "");
    link.classList.toggle("active", path === linkPath || (linkPath !== "/" && path.startsWith(linkPath)));
  });
}

function updateMeta(path) {
  const titles = {
    "/": "SEECTO Bangladesh | Youth-Led Climate Action",
    "/about": "About SEECTO Bangladesh",
    "/programs": "Programs & Projects | SEECTO Bangladesh",
    "/lcoy-bangladesh": "LCOY Bangladesh | SEECTO",
    "/lcoy-bangladesh/2025": "LCOY Bangladesh 2025 Archive | SEECTO",
    "/news": "News & Publications | SEECTO Bangladesh",
    "/documents": "Documents & Policy Library | SEECTO",
    "/donate": "Donate | SEECTO Bangladesh",
    "/contact": "Contact | SEECTO Bangladesh",
    "/payment_response": "Payment Response | SEECTO Bangladesh",
  };
  document.title = titles[path] || "SEECTO Bangladesh";
}

function notFoundPage() {
  return h`${pageHero("Page not found", "The page you requested does not exist in the redesigned SEECTO sitemap.", assets.hero)}<section class="section"><div class="section-inner"><a class="button button-primary" href="${routeHref("/")}" data-link>Return home</a></div></section>`;
}

window.addEventListener("hashchange", render);
if (reduceMotionQuery.addEventListener) reduceMotionQuery.addEventListener("change", () => initAnimations());
else reduceMotionQuery.addListener(() => initAnimations());
bindMenu();
if (!window.location.hash && window.location.protocol === "file:") window.location.hash = "#/";
else render();
