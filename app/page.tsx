const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
const img = (name: string) => `${base}/img/${name}`;

const links = {
  github: "https://github.com/drakishev",
  telegram: "https://t.me/drakishev",
  linkedin: "https://www.linkedin.com/in/dimash-rakishev/",
  email: "mailto:dimash.rakishevv@gmail.com",
  source: "https://github.com/drakishev/about-me",
};

const interests = [
  {
    title: "Медицинский ИИ",
    text: "Маммография, УЗИ и гистология молочной железы. Детекция, классификация и модели, которые объясняют своё решение языком врача.",
  },
  {
    title: "Цифровое наследие",
    text: "OCR для чагатайских рукописей: язык, для которого почти нет данных и готовых моделей.",
  },
  {
    title: "LLM и агенты",
    text: "RAG-системы, GPT с нуля, AI-агенты, которые решают реальные задачи. Каждый день работаю с Claude Code.",
  },
  {
    title: "Железо и автоматизация",
    text: "Raspberry Pi с Klipper для сбора данных с 3D-принтера, общий GPU-сервер лаборатории, старый Android TV, которому агент вернул скорость.",
  },
];

type Project = {
  title: string;
  text: string;
  tags: string[];
  href?: string;
  note?: string;
};

const projects: Project[] = [
  {
    title: "Concept-traceable отчёты по УЗИ",
    text: "Модель пишет заключение по УЗИ молочной железы только через предсказанные клинические признаки (BI-RADS), поэтому каждое слово отчёта можно проверить. Детекция YOLOv12L, классификация, генерация отчёта, контроль утечек между train и test.",
    tags: ["PyTorch", "VLM", "YOLO", "медицина"],
    href: "https://github.com/drakishev/concept-traceable-bus",
    note: "Статья на ревизии в Frontiers in Medicine",
  },
  {
    title: "Kassa Vision",
    text: "Локальный инструмент для анализа видео кассовых операций: загрузка записей, история проверок, просмотр кадров и отдельный разметчик объектов, зон и интервалов.",
    tags: ["Python", "backend", "frontend", "CV"],
    href: "https://github.com/drakishev/kassa-vision",
  },
  {
    title: "GPU Roster",
    text: "Дашборд для общего GPU-сервера: загрузка, память, чьи процессы и история за 31 день. Один сборщик метрик на все вкладки, демо-режим без GPU.",
    tags: ["Flask", "NVML", "SQLite", "Docker"],
    href: "https://github.com/drakishev/gpuroster",
  },
  {
    title: "Android TV AI Glow-Up",
    text: "Промпты и skill для AI-агента, который через adb без root чистит старый Android TV от рекламы и мусора, ставит адблок и новый лаунчер. С откатом для каждого шага.",
    tags: ["AI-агенты", "Claude Code", "adb"],
    href: "https://github.com/drakishev/android-tv-ai-glowup",
  },
  {
    title: "OCR для чагатайского языка",
    text: "Обучил и задеплоил end-to-end систему распознавания текста для чагатайских рукописей в лаборатории AITU.",
    tags: ["OCR", "low-resource", "deploy"],
  },
  {
    title: "Локальный LLM + RAG",
    text: "Офлайн-суммаризация и ответы на вопросы по документам: Llama 3.2, LangChain, Ollama, Chroma и интерфейс на Streamlit. Данные не уходят с компьютера.",
    tags: ["LangChain", "Ollama", "RAG"],
    href: "https://github.com/drakishev/summarization_with_llm_and_rag",
  },
  {
    title: "GPT с нуля",
    text: "Собрал и обучил маленький GPT своими руками, чтобы понимать трансформер изнутри, а не только через API.",
    tags: ["PyTorch", "transformers"],
    href: "https://github.com/drakishev/gpt_from_scratch",
  },
  {
    title: "Klipper Image Capture",
    text: "Raspberry Pi снимает 3D-печать по расписанию через макросы Klipper. Так собирался датасет для поиска дефектов печати.",
    tags: ["Raspberry Pi", "Klipper", "данные"],
    href: "https://github.com/drakishev/klipper_image_capture",
  },
];

const experience = [
  {
    role: "Junior Researcher",
    org: "Astana IT University, AI & Computer Vision Lab",
    when: "май 2025 — сейчас",
    points: [
      "Обучил и задеплоил OCR для чагатайского языка",
      "Исследую детекцию: YOLOv12L, MMDetection, RTMDet, RT-DETR, Cascade R-CNN",
      "Три статьи опубликованы, ещё одна на ревизии",
    ],
  },
  {
    role: "Machine Learning Engineer",
    org: "SpaceVela, компьютерное зрение для промышленности",
    when: "сен 2024 — апр 2025",
    points: [
      "≈96% точности сегментации на SAM и Detectron2 (Mask R-CNN)",
      "Инструмент на PyQt для отбора изображений сэкономил 20 часов ручной работы",
      "Менторил 9 стажёров по разметке и чистке датасетов",
    ],
  },
  {
    role: "Frontend Developer",
    org: "SaaDTrans, логистическая платформа",
    when: "мар — май 2024",
    points: [
      "Адаптивный сайт на HTML, CSS, JavaScript и PHP",
      "50+ новых клиентов после редизайна и ускорения загрузки",
    ],
  },
  {
    role: "Data Scientist Intern",
    org: "CSI KZ",
    when: "ноя — дек 2023",
    points: ["Парсинг HH.kz и PDF, статистика по госгрантам для студенческого сайта"],
  },
];

const education = [
  { degree: "PhD, искусственный интеллект", where: "Astana IT University", when: "2026 — 2029" },
  { degree: "MSc, Applied Data Analytics", where: "Astana IT University", when: "2024 — 2026" },
  { degree: "BSc, информационные технологии", where: "Astana IT University", when: "2021 — 2024" },
];

const papers = [
  {
    title: "Assessing CNNs and LoRA-Fine-Tuned Vision–Language Models for Breast Cancer Histopathology Image Classification",
    venue: "Journal of Imaging, 2025",
    href: "https://doi.org/10.3390/jimaging11090314",
  },
  {
    title: "From Mammogram Analysis to Clinical Integration with Deep Learning in Breast Cancer Diagnosis",
    venue: "Informatics, 2025",
    href: "https://doi.org/10.3390/informatics12040106",
  },
  {
    title: "Navigating the Digitization Gap: AI Methods for Low-Resource Chagatai Manuscripts",
    venue: "Information, 2026",
    href: "https://doi.org/10.3390/info17070681",
  },
];

const learn = [
  {
    title: "Продукт от идеи до прода",
    text: "Next.js и Vercel: выпускать фичи, которыми пользуются люди, а не только модели в ноутбуках.",
  },
  {
    title: "Инфраструктура SaaS",
    text: "Firebase, Stripe и Trigger.dev: авторизация, платежи, фоновые задачи в живом продукте.",
  },
  {
    title: "Работа в команде",
    text: "Ревью, pull request, работа с ментором в распределённой команде из разных стран.",
  },
  {
    title: "AI-first разработка",
    text: "Как давать агенту контекст, проверять его код и строить свои скиллы для Claude Code.",
  },
  {
    title: "Продуктовое мышление",
    text: "Метрики, эксперименты и локализация на 20+ языков. Цель: вырасти в AI Product Engineer.",
  },
];

export default function Page() {
  return (
    <main>
      <header className="hero wrap">
        <div className="hero-text">
          <p className="eyebrow">Астана · удалённо</p>
          <h1>Димаш Ракишев</h1>
          <p className="lead">
            ML-инженер и PhD-студент по искусственному интеллекту. Обучаю модели компьютерного зрения,
            строю RAG-системы и довожу исследования до работающих инструментов. Теперь хочу научиться
            делать продукты, которыми пользуются тысячи людей.
          </p>
          <div className="actions">
            <a className="btn primary" href={links.telegram}>Telegram</a>
            <a className="btn" href={links.github}>GitHub</a>
            <a className="btn" href={links.linkedin}>LinkedIn</a>
            <a className="btn" href={links.email}>Email</a>
          </div>
          <ul className="facts">
            <li><b>2+ года</b> в ML и компьютерном зрении</li>
            <li><b>3 статьи</b> в журналах, ещё одна на ревизии</li>
            <li><b>Гарвард</b>, доклад на воркшопе в ноябре 2026</li>
          </ul>
        </div>
        <img className="portrait" src={img("portrait.webp")} alt="Димаш Ракишев, портрет в костюме" width={320} height={320} />
      </header>

      <section className="wrap" id="interests">
        <h2>Чем я интересуюсь</h2>
        <div className="grid four">
          {interests.map((i) => (
            <article className="card" key={i.title}>
              <h3>{i.title}</h3>
              <p>{i.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap harvard">
        <div className="harvard-text">
          <p className="eyebrow">17–18 ноября 2026 · Harvard, Davis Center</p>
          <h2>Доклад в Гарварде</h2>
          <p>
            Выступал на воркшопе «AI Technologies for Multimodal Big Data Analysis in Breast Cancer Diagnosis
            and Prognosis», который Davis Center for Russian and Eurasian Studies провёл вместе с Astana IT University.
            Рассказывал про анализ УЗИ молочной железы: модель находит образование, оценивает риск и пишет
            заключение, которое врач может проверить по каждому признаку.
          </p>
          <figure className="pipeline">
            <img src={img("bus-pipeline.jpg")} alt="Схема: кадр УЗИ, детекция, вырезка, классификация, отчёт" />
            <figcaption>Пайплайн из доклада: от кадра УЗИ до текстового заключения</figcaption>
          </figure>
        </div>
        <div className="photos">
          <img src={img("harvard-talk.jpg")} alt="Доклад на воркшопе в Гарварде" />
          <img src={img("harvard-group.jpg")} alt="Участники воркшопа в Гарварде" />
        </div>
      </section>

      <section className="wrap" id="projects">
        <h2>Проекты</h2>
        <div className="grid two">
          {projects.map((p) => {
            const body = (
              <>
                <h3>
                  {p.title}
                  {p.href && <span className="arrow" aria-hidden>↗</span>}
                </h3>
                <p>{p.text}</p>
                {p.note && <p className="note">{p.note}</p>}
                <ul className="tags">
                  {p.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </>
            );
            return p.href ? (
              <a className="card project" href={p.href} key={p.title}>
                {body}
              </a>
            ) : (
              <article className="card project" key={p.title}>
                {body}
              </article>
            );
          })}
        </div>
      </section>

      <section className="wrap split">
        <div>
          <h2>Опыт</h2>
          <ol className="timeline">
            {experience.map((e) => (
              <li key={e.role + e.org}>
                <div className="when">{e.when}</div>
                <h3>{e.role}</h3>
                <p className="org">{e.org}</p>
                <ul>
                  {e.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h2>Обучение</h2>
          <ul className="edu">
            {education.map((e) => (
              <li key={e.degree}>
                <h3>{e.degree}</h3>
                <p>
                  {e.where} · {e.when}
                </p>
              </li>
            ))}
          </ul>
          <p className="muted small">
            На PhD ещё и преподаю: веду занятия по нейросетям для студентов.
          </p>

          <h2 className="mt">Публикации</h2>
          <ul className="papers">
            {papers.map((p) => (
              <li key={p.href}>
                <a href={p.href}>{p.title}</a>
                <span>{p.venue}</span>
              </li>
            ))}
          </ul>

          <h2 className="mt">Языки и стек</h2>
          <p className="muted">
            Казахский и русский родные, английский свободный.
            <br />
            Python, PyTorch, OpenCV, MMDetection, Detectron2, Ultralytics, LangChain, Ollama, HuggingFace,
            Docker, Git, PostgreSQL, SQL, JavaScript, HTML/CSS.
          </p>
        </div>
      </section>

      <section className="wrap learn">
        <h2>Чему хочу научиться</h2>
        <p className="lead small-lead">
          Я умею обучать модели и писать код вокруг них. Чего мне не хватает, так это опыта в живом продукте:
          когда твою фичу завтра откроют пользователи в двадцати странах.
        </p>
        <div className="grid five">
          {learn.map((l, i) => (
            <article className="card" key={l.title}>
              <span className="num">0{i + 1}</span>
              <h3>{l.title}</h3>
              <p>{l.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap made">
        <h2>Как сделана эта страница</h2>
        <p>
          Собрал с Claude Code: агент прочитал моё CV, репозитории на GitHub и папки с проектами на компьютере,
          нашёл фото с Гарварда, сверстал страницу на Next.js и задеплоил её. Я проверил факты и поправил текст.
          Код страницы открыт: <a href={links.source}>github.com/drakishev/about-me</a>.
        </p>
      </section>

      <footer className="wrap footer">
        <p>Димаш Ракишев · 2026</p>
        <div className="actions">
          <a href={links.telegram}>Telegram</a>
          <a href={links.github}>GitHub</a>
          <a href={links.linkedin}>LinkedIn</a>
          <a href={links.email}>Email</a>
        </div>
      </footer>
    </main>
  );
}
