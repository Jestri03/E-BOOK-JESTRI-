const express = require('express');
const app = express();

const PROFILE_AVATAR_URL =
  process.env.PROFILE_AVATAR_URL ||
  'https://placehold.co/240x240/007AFF/FFFFFF?text=ANIMASI+JESTRI';

const PROFILE_TAGLINE = 'Kanal resmi animasi, konten kreatif & tautan utama';

const BIO_LINKS = [
  {
    title: 'YouTube',
    subtitle: 'Channel resmi ANIMASI JESTRI',
    url: 'https://youtube.com/@animasijestri?si=beyFNzzSRqM2I5dQ',
    icon: 'fa-brands fa-youtube',
  },
  {
    title: 'Instagram',
    subtitle: '@jestrianimasi',
    url: 'https://www.instagram.com/jestrianimasi?hvrq=aDBzYTZ1bHZpZGk2',
    icon: 'fa-brands fa-instagram',
  },
  {
    title: 'TikTok',
    subtitle: '@animasi.jestri',
    url: 'https://www.tiktok.com/@animasi.jestri?_r=1&_t=ZS-9CZkrkiiGCD',
    icon: 'fa-brands fa-tiktok',
  },
  {
    title: 'WhatsApp',
    subtitle: '089502183332',
    url: 'https://wa.me/6289502183332',
    icon: 'fa-brands fa-whatsapp',
  },
  {
    title: 'Saweria',
    subtitle: 'Dukungan lewat Saweria',
    url: 'https://saweria.co/ANIMASIJESTRI',
    icon: 'fa-solid fa-heart',
  },
  {
    title: 'Sociabuzz',
    subtitle: 'Dukungan lewat Sociabuzz',
    url: 'https://sociabuzz.com/jestrianimasi',
    icon: 'fa-solid fa-mug-hot',
  },
];

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(express.static('public'));
app.use('/uploads', express.static('uploads'));

app.get('/', (req, res) => {
  const linksHtml = BIO_LINKS.map(
    (item) => `
      <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="bio-btn">
        <span class="bio-icon"><i class="${item.icon}"></i></span>
        <span class="bio-text">
          <span class="bio-title">${item.title}</span>
          <span class="bio-sub">${item.subtitle}</span>
        </span>
        <span class="bio-arrow"><i class="fa-solid fa-arrow-up-right-from-square"></i></span>
      </a>
    `
  ).join('');

  res.send(`<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ANIMASI JESTRI</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800;900&display=swap');

    :root {
      --bg-main: #FFFFFF;
      --card-bg: #F8FAFC;
      --accent: #007AFF;
      --border-subtle: rgba(15, 23, 42, 0.12);
      --text-main: #0F172A;
      --text-muted: #475569;
    }

    body {
      font-family: 'Inter', sans-serif;
      background-color: var(--bg-main);
      color: var(--text-main);
      margin: 0;
      min-height: 100vh;
    }

    .bio-wrapper {
      max-width: 540px;
      margin: 0 auto;
      padding: 44px 20px 56px;
    }

    .avatar-ring {
      width: 112px;
      height: 112px;
      border-radius: 9999px;
      padding: 3px;
      background: #EFF6FF;
      border: 2px solid var(--accent);
      margin: 0 auto 16px;
      overflow: hidden;
      box-shadow: 0 8px 24px rgba(0, 122, 255, 0.12);
    }

    .avatar-ring img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 9999px;
      display: block;
    }

    .profile-tagline {
      font-size: 13px;
      color: var(--text-muted);
      margin-top: 6px;
      line-height: 1.45;
    }

    .bio-btn {
      display: flex;
      align-items: center;
      gap: 14px;
      width: 100%;
      background: var(--card-bg);
      border: 1px solid var(--border-subtle);
      border-radius: 18px;
      padding: 15px 18px;
      text-decoration: none;
      color: var(--text-main);
      transition: transform 0.2s ease, border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
    }

    .bio-btn:hover {
      transform: translateY(-2px);
      border-color: var(--accent);
      background: #FFFFFF;
      box-shadow: 0 8px 20px rgba(0, 122, 255, 0.08);
    }

    .bio-icon {
      width: 40px;
      height: 40px;
      border-radius: 12px;
      background: rgba(0, 122, 255, 0.12);
      color: var(--accent);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 18px;
      flex-shrink: 0;
    }

    .bio-text {
      display: flex;
      flex-direction: column;
      text-align: left;
      flex-grow: 1;
    }

    .bio-title {
      font-weight: 800;
      font-size: 15px;
      line-height: 1.25;
      color: var(--text-main);
    }

    .bio-sub {
      font-size: 12px;
      color: var(--text-muted);
      margin-top: 2px;
    }

    .bio-arrow {
      color: #64748B;
      font-size: 13px;
    }

    .footer-icons {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 24px;
      margin-top: 36px;
    }

    .footer-icons a {
      width: 46px;
      height: 46px;
      border-radius: 9999px;
      background: var(--card-bg);
      border: 1px solid var(--border-subtle);
      color: var(--text-main);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
      text-decoration: none;
      transition: border-color 0.2s ease, color 0.2s ease, background-color 0.2s ease;
    }

    .footer-icons a:hover {
      border-color: var(--accent);
      color: var(--accent);
      background: #FFFFFF;
    }
  </style>
</head>
<body>
  <main class="bio-wrapper">
    <header class="text-center mb-8">
      <div class="avatar-ring">
        <img src="${PROFILE_AVATAR_URL}" alt="ANIMASI JESTRI">
      </div>
      <h1 class="text-2xl font-black tracking-tight uppercase">ANIMASI JESTRI</h1>
      <p class="profile-tagline">${PROFILE_TAGLINE}</p>
    </header>

    <section class="space-y-3.5" aria-label="Tautan utama">
      ${linksHtml}
    </section>

    <footer class="footer-icons" aria-label="Media sosial bawah">
      <a href="https://youtube.com/@animasijestri?si=beyFNzzSRqM2I5dQ" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
        <i class="fa-brands fa-youtube"></i>
      </a>
      <a href="https://www.instagram.com/jestrianimasi?hvrq=aDBzYTZ1bHZpZGk2" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
        <i class="fa-brands fa-instagram"></i>
      </a>
      <a href="https://wa.me/6289502183332" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
        <i class="fa-brands fa-whatsapp"></i>
      </a>
    </footer>
  </main>
</body>
</html>`);
});

if (require.main === module) {
  app.listen(process.env.PORT || 3000, () => {
    console.log('Server berjalan');
  });
}

module.exports = app;
