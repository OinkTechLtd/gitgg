import { useState } from 'react';

export default function DocsPage() {
  const [activeSection, setActiveSection] = useState('intro');

  const sections = [
    { id: 'intro', title: 'Введение' },
    { id: 'quickstart', title: 'Быстрый старт' },
    { id: 'platforms', title: 'Поддерживаемые платформы' },
    { id: 'api', title: 'API' },
    { id: 'examples', title: 'Примеры' },
    { id: 'faq', title: 'FAQ' }
  ];

  return (
    <div className="page-content">
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '40px' }}>
          <nav className="docs-nav">
            <h3 style={{ marginBottom: '20px', fontSize: '18px' }}>Навигация</h3>
            <ul>
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className={activeSection === section.id ? 'active' : ''}
                    onClick={() => setActiveSection(section.id)}
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="docs-content">
            <section id="intro">
              <h1>Документация GitGG</h1>
              <p>
                GitGG — это современный сервис для демонстрации кода из ваших Git репозиториев. 
                В отличие от аналогов, мы поддерживаем все популярные Git платформы и любые языки программирования.
              </p>
              
              <div className="alert alert-success" style={{ marginTop: '20px' }}>
                <strong>🚀 Новое:</strong> Теперь поддерживаются GitFlic и GitVerse!
              </div>
            </section>

            <section id="quickstart">
              <h2>Быстрый старт</h2>
              <p>Начать работу с GitGG очень просто:</p>
              
              <ol style={{ marginLeft: '20px', lineHeight: '2', color: '#94a3b8' }}>
                <li>Скопируйте ссылку на ваш репозиторий (GitHub, GitFlic, GitVerse и др.)</li>
                <li>Вставьте ссылку в поле на главной странице</li>
                <li>Укажите ветку (по умолчанию "main")</li>
                <li>При необходимости укажите путь к файлу</li>
                <li>Нажмите "Создать ссылку для демонстрации"</li>
                <li>Получите уникальную ссылку и поделитесь ею</li>
              </ol>

              <h3>Форматы ссылок</h3>
              <pre><code>{`GitHub:    https://github.com/username/repo
GitFlic:   https://gitflic.ru/user/username/repo
GitVerse:  https://gitverse.ru/username/repo
GitLab:    https://gitlab.com/username/repo`}</code></pre>
            </section>

            <section id="platforms">
              <h2>Поддерживаемые платформы</h2>
              <p>GitGG поддерживает следующие Git хостинги:</p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px', marginTop: '20px' }}>
                <div className="card">
                  <h4 style={{ marginBottom: '10px' }}>🐙 GitHub</h4>
                  <p style={{ color: '#94a3b8', fontSize: '14px' }}>
                    Полная поддержка всех публичных репозиториев
                  </p>
                </div>

                <div className="card">
                  <h4 style={{ marginBottom: '10px' }}>🇷🇺 GitFlic</h4>
                  <p style={{ color: '#94a3b8', fontSize: '14px' }}>
                    Российская платформа, полная поддержка
                  </p>
                </div>

                <div className="card">
                  <h4 style={{ marginBottom: '10px' }}>⭐ GitVerse</h4>
                  <p style={{ color: '#94a3b8', fontSize: '14px' }}>
                    Децентрализованная платформа
                  </p>
                </div>

                <div className="card">
                  <h4 style={{ marginBottom: '10px' }}>🦊 GitLab</h4>
                  <p style={{ color: '#94a3b8', fontSize: '14px' }}>
                    GitLab.com и самохостированные версии
                  </p>
                </div>
              </div>
            </section>

            <section id="api">
              <h2>API</h2>
              <p>GitGG предоставляет REST API для интеграции:</p>

              <h3>POST /api/render</h3>
              <p style={{ color: '#94a3b8' }}>Создаёт новую ссылку для демонстрации</p>

              <pre><code>{`{
  "repoUrl": "https://github.com/username/repo",
  "branch": "main",
  "filePath": "index.html"
}`}</code></pre>

              <h4>Ответ:</h4>
              <pre><code>{`{
  "shareId": "abc123xyz",
  "shareUrl": "http://localhost:3000/view/abc123xyz",
  "rawUrl": "https://raw.githubusercontent.com/...",
  "platform": "github"
}`}</code></pre>

              <h3>GET /api/view/:shareId</h3>
              <p style={{ color: '#94a3b8' }}>Получить информацию о созданной ссылке</p>

              <h3>GET /view/:shareId</h3>
              <p style={{ color: '#94a3b8' }}>Просмотр содержимого файла</p>
            </section>

            <section id="examples">
              <h2>Примеры использования</h2>

              <h3>Пример 1: HTML страница</h3>
              <pre><code>{`Ссылка: https://github.com/user/my-site
Ветка: main
Файл: index.html

Результат: Страница отображается в браузере`}</code></pre>

              <h3>Пример 2: React компонент</h3>
              <pre><code>{`Ссылка: https://github.com/user/react-app
Ветка: main
Файл: src/App.jsx

Результат: Исходный код компонента`}</code></pre>

              <h3>Пример 3: Python скрипт</h3>
              <pre><code>{`Ссылка: https://gitflic.ru/user/python-script
Ветка: master
Файл: main.py

Результат: Исходный код Python`}</code></pre>
            </section>

            <section id="faq">
              <h2>Частые вопросы</h2>
              
              <h4>Можно ли показывать приватные репозитории?</h4>
              <p style={{ color: '#94a3b8' }}>
                Нет, только публичные репозитории. Для приватных потребуется авторизация 
                (функция в разработке).
              </p>

              <h4>Как долго хранятся ссылки?</h4>
              <p style={{ color: '#94a3b8' }}>
                Ссылки хранятся 90 дней после последнего доступа.
              </p>

              <h4>Есть ли ограничения?</h4>
              <p style={{ color: '#94a3b8' }}>
                Максимальный размер файла — 10 МБ. Для больших файлов используйте 
                прямые ссылки на репозиторий.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
