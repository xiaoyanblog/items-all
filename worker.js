// Cloudflare Workers project hub.
// Paste this file into a Worker and deploy it as a simple project directory.

const copy = {
  siteTitle: '\u5c0f\u9e45\u9879\u76ee\u6c47\u603b\u9875',
  eyebrow: 'XIAO E PROJECTS',
  heroText:
    '\u5e38\u7528\u9879\u76ee\u7edf\u4e00\u653e\u5728\u8fd9\u91cc\uff0c\u5c11\u7ffb\u94fe\u63a5\uff0c\u591a\u505a\u6b63\u4e8b\u3002\u4ec5\u4f9b\u9879\u76ee\u4f5c\u8005\u548c\u670b\u53cb\u8bbf\u95ee\u3002',
  quickText:
    '\u4f18\u5148\u5165\u53e3\u653e\u5728\u6700\u524d\u9762\uff0c\u540e\u7eed\u65b0\u589e\u9879\u76ee\u65f6\u76f4\u63a5\u590d\u5236\u4e00\u4e2a\u5361\u7247\u5373\u53ef\u3002',
  openMusic: '\u6253\u5f00\u97f3\u4e50',
  openVideo: '\u6253\u5f00\u89c6\u9891',
  open: '\u6253\u5f00',
  enterNow: '\u7acb\u5373\u8fdb\u5165',
  footer: '\u00a9 2026 \u5c0f\u9e45\u9879\u76ee\u6c47\u603b\u9875',
}

const projects = [
  {
    title: '\u5c0f\u9e45\u97f3\u4e50',
    description:
      '\u5728\u7ebf\u542c\u6b4c\u3001\u641c\u7d22\u97f3\u4e50\u3001\u5feb\u901f\u8fdb\u5165\u5e38\u7528\u64ad\u653e\u5165\u53e3\u3002',
    url: 'https://music.xiaoeu.de5.net',
    image:
      'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=80',
    tag: 'Music',
  },
  {
    title: '\u5c0f\u9e45\u89c6\u9891',
    description:
      '\u7535\u5f71\u3001\u5267\u96c6\u548c\u89c6\u9891\u5185\u5bb9\u5165\u53e3\uff0c\u6253\u5f00\u5c31\u80fd\u5f00\u59cb\u89c2\u770b\u3002',
    url: 'https://videos.xiaoeu.de5.net',
    image:
      'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=900&q=80',
    tag: 'Video',
  },
  {
    title: '\u7ba1\u7406\u5de5\u5177',
    description:
      '\u9884\u7559\u7ed9\u540e\u53f0\u3001\u4eea\u8868\u76d8\u3001\u6570\u636e\u7ef4\u62a4\u548c\u4e2a\u4eba\u7ba1\u7406\u5165\u53e3\u3002',
    url: 'https://example.com',
    image:
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80',
    tag: 'Admin',
  },
  {
    title: '\u9884\u7559\u9879\u76ee',
    description:
      '\u65b0\u9879\u76ee\u4e0a\u7ebf\u540e\uff0c\u628a\u5730\u5740\u6362\u6210\u771f\u5b9e\u94fe\u63a5\u5c31\u80fd\u4f7f\u7528\u3002',
    url: 'https://example.com',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
    tag: 'Next',
  },
]

function renderProject(project) {
  return `
      <article class="project-card">
        <a class="project-link" href="${project.url}" target="_blank" rel="noopener noreferrer" aria-label="${copy.open}${project.title}">
          <img src="${project.image}" alt="${project.title}" loading="lazy" />
          <div class="project-copy">
            <span>${project.tag}</span>
            <h2>${project.title}</h2>
            <p>${project.description}</p>
            <strong>${copy.enterNow}</strong>
          </div>
        </a>
      </article>`
}

export default {
  async fetch() {
    return new Response(`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${copy.siteTitle}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap" rel="stylesheet">
  <style>
    :root {
      color-scheme: light;
      --ink: #151515;
      --muted: #646464;
      --line: #d7d7d7;
      --paper: #f7f8fb;
      --panel: #ffffff;
      --green: #18a058;
      --red: #d83b35;
      --yellow: #f2c94c;
      --shadow: 0 18px 45px rgba(22, 22, 22, 0.12);
    }

    * {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      min-height: 100vh;
      font-family: Inter, "PingFang SC", "Microsoft YaHei", sans-serif;
      background:
        linear-gradient(90deg, rgba(24, 160, 88, 0.08) 0 1px, transparent 1px 100%),
        linear-gradient(0deg, rgba(216, 59, 53, 0.06) 0 1px, transparent 1px 100%),
        var(--paper);
      background-size: 48px 48px;
      color: var(--ink);
    }

    a {
      color: inherit;
    }

    .page {
      width: min(1180px, calc(100% - 40px));
      margin: 0 auto;
      padding: 32px 0 28px;
    }

    .hero {
      min-height: clamp(360px, 58vh, 560px);
      display: grid;
      align-items: end;
      padding: clamp(24px, 5vw, 56px);
      background:
        linear-gradient(90deg, rgba(10, 10, 10, 0.82), rgba(10, 10, 10, 0.36)),
        url("https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1800&q=80") center/cover;
      color: #fff;
      border: 1px solid rgba(255, 255, 255, 0.26);
      border-radius: 8px;
      box-shadow: var(--shadow);
      overflow: hidden;
    }

    .eyebrow {
      width: fit-content;
      margin: 0 0 16px;
      padding: 8px 12px;
      border: 1px solid rgba(255, 255, 255, 0.42);
      border-radius: 999px;
      font-size: 13px;
      font-weight: 700;
      background: rgba(255, 255, 255, 0.12);
    }

    h1 {
      max-width: 760px;
      margin: 0;
      font-size: clamp(42px, 7vw, 82px);
      line-height: 0.98;
      letter-spacing: 0;
    }

    .hero p {
      max-width: 620px;
      margin: 22px 0 0;
      font-size: clamp(16px, 2vw, 20px);
      line-height: 1.7;
      color: rgba(255, 255, 255, 0.86);
    }

    .quick-bar {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      align-items: center;
      justify-content: space-between;
      margin: 22px 0 18px;
      padding: 18px 0;
      border-bottom: 1px solid var(--line);
    }

    .quick-bar p {
      margin: 0;
      color: var(--muted);
      line-height: 1.6;
    }

    .quick-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }

    .quick-actions a {
      display: inline-flex;
      min-height: 42px;
      align-items: center;
      justify-content: center;
      padding: 0 16px;
      border: 1px solid var(--ink);
      border-radius: 8px;
      text-decoration: none;
      font-weight: 800;
      background: var(--ink);
      color: #fff;
      transition: transform 180ms ease, background 180ms ease;
    }

    .quick-actions a:last-child {
      background: transparent;
      color: var(--ink);
    }

    .quick-actions a:hover {
      transform: translateY(-2px);
      background: var(--green);
      border-color: var(--green);
      color: #fff;
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 18px;
      margin-top: 26px;
    }

    .project-card {
      min-width: 0;
      border-radius: 8px;
      background: var(--panel);
      border: 1px solid var(--line);
      box-shadow: 0 10px 28px rgba(21, 21, 21, 0.08);
      overflow: hidden;
      transition: transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease;
    }

    .project-card:hover {
      transform: translateY(-5px);
      border-color: rgba(24, 160, 88, 0.5);
      box-shadow: var(--shadow);
    }

    .project-link {
      display: grid;
      height: 100%;
      grid-template-rows: 168px 1fr;
      text-decoration: none;
    }

    .project-card img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      background: #eceef2;
    }

    .project-copy {
      display: grid;
      min-height: 220px;
      grid-template-rows: auto auto 1fr auto;
      gap: 10px;
      padding: 20px;
    }

    .project-copy span {
      width: fit-content;
      padding: 5px 9px;
      border-radius: 999px;
      background: rgba(242, 201, 76, 0.32);
      color: #3b2b00;
      font-size: 12px;
      font-weight: 800;
    }

    .project-copy h2 {
      margin: 0;
      font-size: 22px;
      line-height: 1.25;
      letter-spacing: 0;
    }

    .project-copy p {
      margin: 0;
      color: var(--muted);
      font-size: 14px;
      line-height: 1.7;
    }

    .project-copy strong {
      color: var(--red);
      font-size: 14px;
    }

    footer {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      justify-content: space-between;
      margin-top: 36px;
      padding-top: 20px;
      border-top: 1px solid var(--line);
      color: var(--muted);
      font-size: 13px;
    }

    @media (max-width: 980px) {
      .grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    @media (max-width: 640px) {
      .page {
        width: min(100% - 24px, 1180px);
        padding-top: 12px;
      }

      .hero {
        min-height: 430px;
        padding: 24px;
      }

      .quick-bar {
        align-items: stretch;
      }

      .quick-actions,
      .quick-actions a {
        width: 100%;
      }

      .grid {
        grid-template-columns: 1fr;
      }

      .project-link {
        grid-template-rows: 190px 1fr;
      }
    }
  </style>
</head>
<body>
  <main class="page">
    <section class="hero" aria-label="${copy.siteTitle}">
      <div>
        <p class="eyebrow">${copy.eyebrow}</p>
        <h1>${copy.siteTitle}</h1>
        <p>${copy.heroText}</p>
      </div>
    </section>

    <section class="quick-bar" aria-label="${copy.open}">
      <p>${copy.quickText}</p>
      <div class="quick-actions">
        <a href="https://music.xiaoeu.de5.net" target="_blank" rel="noopener noreferrer">${copy.openMusic}</a>
        <a href="https://videos.xiaoeu.de5.net" target="_blank" rel="noopener noreferrer">${copy.openVideo}</a>
      </div>
    </section>

    <section class="grid" aria-label="${copy.siteTitle}">
      ${projects.map(renderProject).join('')}
    </section>

    <footer>
      <span>${copy.footer}</span>
      <span>Powered by Cloudflare Workers</span>
    </footer>
  </main>
</body>
</html>`, {
      headers: {
        'content-type': 'text/html; charset=UTF-8',
      },
    })
  },
}
