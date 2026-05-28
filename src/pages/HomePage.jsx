import { useState } from 'react';

export default function HomePage() {
  const [repoUrl, setRepoUrl] = useState('');
  const [branch, setBranch] = useState('main');
  const [filePath, setFilePath] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('/api/render', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ repoUrl, branch, filePath }),
      });

      // Проверка типа контента перед парсингом JSON
      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        const text = await response.text();
        console.error('Получен не JSON ответ:', text.substring(0, 200));
        throw new Error('Сервер вернул некорректный ответ. Убедитесь, что сервер запущен на порту 3000.');
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Произошла ошибка при обработке запроса');
      }

      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert('Ссылка скопирована в буфер обмена!');
  };

  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>Покажи свой код миру</h1>
          <p>
            Вставь ссылку на репозиторий и получи ссылку для демонстрации своего проекта.
            Поддержка GitHub, GitFlic, GitVerse и других платформ.
          </p>

          <div className="card" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="repoUrl">Ссылка на репозиторий</label>
                <input
                  type="url"
                  id="repoUrl"
                  className="input"
                  placeholder="https://github.com/username/repo"
                  value={repoUrl}
                  onChange={(e) => setRepoUrl(e.target.value)}
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div className="form-group">
                  <label htmlFor="branch">Ветка</label>
                  <input
                    type="text"
                    id="branch"
                    className="input"
                    placeholder="main"
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="filePath">Путь к файлу (опционально)</label>
                  <input
                    type="text"
                    id="filePath"
                    className="input"
                    placeholder="index.html или src/App.jsx"
                    value={filePath}
                    onChange={(e) => setFilePath(e.target.value)}
                  />
                </div>
              </div>

              <button type="submit" className="btn" style={{ width: '100%' }} disabled={loading}>
                {loading ? <span className="loading"></span> : 'Создать ссылку для демонстрации'}
              </button>
            </form>

            {error && (
              <div className="alert alert-error" style={{ marginTop: '20px' }}>
                {error}
              </div>
            )}

            {result && (
              <div className="alert alert-success" style={{ marginTop: '20px' }}>
                <p style={{ fontWeight: '600', marginBottom: '10px' }}>
                  ✅ Ссылка успешно создана!
                </p>
                <div className="share-url">
                  {result.shareUrl}
                </div>
                <button 
                  className="copy-btn"
                  onClick={() => copyToClipboard(result.shareUrl)}
                >
                  Копировать ссылку
                </button>
                <p style={{ marginTop: '15px', fontSize: '14px', color: '#94a3b8' }}>
                  Платформа: <strong>{result.platform}</strong> | 
                  Теперь вы можете поделиться этой ссылкой с кем угодно
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2 style={{ textAlign: 'center', fontSize: '36px', marginBottom: '20px' }}>
            Почему GitGG?
          </h2>
          <p style={{ textAlign: 'center', color: '#94a3b8', maxWidth: '600px', margin: '0 auto' }}>
            Мы поддерживаем все популярные Git платформы и современные языки программирования
          </p>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🚀</div>
              <h3>Все Git платформы</h3>
              <p>
                Поддержка GitHub, GitFlic, GitVerse и других. 
                Мы единственные, кто поддерживает все популярные Git хостинги.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">💻</div>
              <h3>Любые языки программирования</h3>
              <p>
                В отличие от аналогов, мы показываем код на React, Vue, Angular, 
                Python, Go, Rust и других современных технологиях.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🔗</div>
              <h3>Мгновенный шеринг</h3>
              <p>
                Получите ссылку за секунды и поделитесь своим проектом 
                с кем угодно. Никаких регистраций и настроек.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🛡️</div>
              <h3>Безопасность</h3>
              <p>
                Ваш код не модифицируется. Мы только предоставляем 
                прямой доступ к файлам из вашего репозитория.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Быстро и просто</h3>
              <p>
                Минималистичный интерфейс без лишнего. 
                Вставил ссылку — получил результат.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Адаптивность</h3>
              <p>
                Ваши проекты будут отлично выглядеть 
                на любых устройствах и экранах.
              </p>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '60px' }}>
            <h3 style={{ marginBottom: '20px' }}>Поддерживаемые платформы</h3>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', flexWrap: 'wrap' }}>
              <span className="platform-badge" style={{ fontSize: '16px', padding: '10px 20px' }}>
                GitHub
              </span>
              <span className="platform-badge" style={{ fontSize: '16px', padding: '10px 20px' }}>
                GitFlic
              </span>
              <span className="platform-badge" style={{ fontSize: '16px', padding: '10px 20px' }}>
                GitVerse
              </span>
              <span className="platform-badge" style={{ fontSize: '16px', padding: '10px 20px' }}>
                GitLab
              </span>
              <span className="platform-badge" style={{ fontSize: '16px', padding: '10px 20px' }}>
                Bitbucket
              </span>
              <span className="platform-badge" style={{ fontSize: '16px', padding: '10px 20px' }}>
                И другие...
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
