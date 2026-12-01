import ThemeToggle from "./ThemeToggle";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
const img = (name: string) => `${base}/img/${name}`;

const links = {
  github: "https://github.com/drakishev",
  telegram: "https://t.me/drakishev",
  linkedin: "https://www.linkedin.com/in/dimash-rakishev/",
  email: "mailto:dimash.rakishevv@gmail.com",
};

const interests = [
  {
    title: "Компьютерное зрение",
    text: "Детекция, сегментация и классификация изображений и видео.",
  },
  {
    title: "Медицинский ИИ",
    text: "Анализ медицинских изображений и объяснимые модели для диагностики.",
  },
  {
    title: "Большие языковые модели",
    text: "RAG-системы, генерация текста и AI-агенты.",
  },
  {
    title: "MLOps",
    text: "Сбор данных, обучение, деплой и мониторинг моделей.",
  },
];

type Project = {
  title: string;
  text: string;
  tags: string[];
  href?: string;
};

const projects: Project[] = [
  {
    title: "Генерация медицинских отчётов",
    text: "Модель по снимку предсказывает клинические признаки и на их основе пишет заключение, которое можно проверить. Код к статье в Frontiers in Medicine (на ревизии).",
    tags: ["PyTorch", "VLM", "YOLO"],
    href: "https://github.com/drakishev/concept-traceable-bus",
  },
  {
    title: "Видеоаналитика",
    text: "Сервис для анализа видеозаписей: загрузка, история проверок, просмотр кадров и разметка объектов, зон и интервалов.",
    tags: ["Python", "Backend", "Frontend"],
    href: "https://github.com/drakishev/kassa-vision",
  },
  {
    title: "Мониторинг GPU",
    text: "Дашборд для общего GPU-сервера: загрузка, память, процессы пользователей и история за 31 день.",
    tags: ["Flask", "SQLite", "Docker"],
    href: "https://github.com/drakishev/gpuroster",
  },
  {
    title: "AI-агент для Smart TV",
    text: "Набор промптов и скилл, с которыми AI-агент оптимизирует Android TV: убирает лишние сервисы и рекламу, ставит новый лаунчер, с откатом каждого шага.",
    tags: ["AI-агенты", "Claude Code", "ADB"],
    href: "https://github.com/drakishev/android-tv-ai-glowup",
  },
  {
    title: "Распознавание текста (OCR)",
    text: "Обучение и деплой end-to-end системы распознавания текста на рукописных документах.",
    tags: ["OCR", "PyTorch", "Deploy"],
  },
  {
    title: "RAG на локальной LLM",
    text: "Суммаризация и ответы на вопросы по документам без отправки данных в облако.",
    tags: ["LangChain", "Ollama", "RAG"],
    href: "https://github.com/drakishev/summarization_with_llm_and_rag",
  },
  {
    title: "Языковая модель с нуля",
    text: "Реализация и обучение небольшой GPT-модели для понимания архитектуры трансформера.",
    tags: ["PyTorch", "Transformers"],
    href: "https://github.com/drakishev/gpt_from_scratch",
  },
  {
    title: "Автоматический сбор данных",
    text: "Сбор датасета изображений с производственного оборудования по расписанию на Raspberry Pi.",
    tags: ["Raspberry Pi", "Python", "Data"],
    href: "https://github.com/drakishev/klipper_image_capture",
  },
];

const experience = [
  {
    role: "Junior Researcher",
    org: "Astana IT University, AI & Computer Vision Lab",
    when: "май 2025 — сейчас",
    points: [
      "Обучил и задеплоил систему распознавания текста (OCR)",
      "Исследую детекцию: YOLOv12L, MMDetection, RTMDet, RT-DETR, Cascade R-CNN",
      "Четыре статьи в научных журналах",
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
  {
    title: "Concept-traceable breast ultrasound report generation: a leakage-controlled evaluation of accuracy and faithfulness",
    venue: "Frontiers in Medicine, 2026",
    href: "https://github.com/drakishev/concept-traceable-bus",
  },
];

export default function Page() {
  return (
    <main>
      <ThemeToggle />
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
            <li><b>4 статьи</b> в научных журналах</li>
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

      <footer className="wrap footer">
        <div className="footer-links">
          <a href={links.telegram}>Telegram</a>
          <a href={links.github}>GitHub</a>
          <a href={links.linkedin}>LinkedIn</a>
          <a href={links.email}>Email</a>
        </div>
      </footer>
    </main>
  );
}
