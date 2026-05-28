import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

export default function ViewPage() {
  const { shareId } = useParams();
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchContent() {
      try {
        const response = await fetch(`/api/view/${shareId}`);
        
        if (!response.ok) {
          throw new Error('Страница не найдена или срок действия ссылки истёк');
        }

        const data = await response.json();
        setContent(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchContent();
  }, [shareId]);

  if (loading) {
    return (
      <div className="page-content" style={{ textAlign: 'center' }}>
        <div className="loading" style={{ width: 40, height: 40 }}></div>
        <p style={{ marginTop: '20px', color: '#94a3b8' }}>Загрузка содержимого...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-content">
        <div className="container">
          <div className="card" style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
            <h2 style={{ color: '#ef4444', marginBottom: '15px' }}>Ошибка</h2>
            <p style={{ color: '#94a3b8' }}>{error}</p>
            <a href="/" className="btn" style={{ marginTop: '20px', display: 'inline-block' }}>
              На главную
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-content">
      <div className="container">
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <div>
              <h2 style={{ fontSize: '24px' }}>Просмотр файла</h2>
              <p style={{ color: '#94a3b8', fontSize: '14px', marginTop: '5px' }}>
                Платформа: <strong>{content.platform}</strong> | 
                Ветка: <strong>{content.branch}</strong>
              </p>
            </div>
            <a 
              href={content.repoUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn btn-secondary"
              style={{ fontSize: '14px', padding: '8px 16px' }}
            >
              Открыть репозиторий
            </a>
          </div>

          <div style={{ 
            background: '#0f172a', 
            padding: '20px', 
            borderRadius: '8px', 
            overflow: 'auto',
            maxHeight: '70vh'
          }}>
            <pre style={{ 
              margin: 0, 
              whiteSpace: 'pre-wrap', 
              wordBreak: 'break-word',
              fontFamily: "'Fira Code', monospace",
              fontSize: '14px',
              lineHeight: '1.6',
              color: '#f1f5f9'
            }}>
              {content.content}
            </pre>
          </div>

          <div style={{ marginTop: '20px', paddingTop: '20px', borderTop: '1px solid #334155' }}>
            <p style={{ color: '#94a3b8', fontSize: '14px' }}>
              Эта страница создана с помощью GitGG.{' '}
              <a href="/" style={{ color: '#6366f1' }}>Создать свою ссылку</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
