export default function FAQPage() {
  const faqs = [
    {
      question: 'Что такое GitGG?',
      answer: 'GitGG — это сервис для быстрой демонстрации кода из ваших Git репозиториев. Вы вставляете ссылку на репозиторий, а мы создаём уникальную ссылку, которой можно поделиться с кем угодно.'
    },
    {
      question: 'Какие платформы поддерживаются?',
      answer: 'Мы поддерживаем GitHub, GitFlic, GitVerse, GitLab, Bitbucket и другие популярные Git хостинги. В отличие от аналогов (например, RawGit или GitHack), мы не ограничиваемся только GitHub.'
    },
    {
      question: 'Какие языки программирования можно использовать?',
      answer: 'Любые! В отличие от GitHack.com, который показывает только HTML/CSS/JS, GitGG отображает файлы любых форматов: React (.jsx, .tsx), Vue (.vue), Python (.py), Go (.go), Rust (.rs) и многие другие.'
    },
    {
      question: 'Это бесплатно?',
      answer: 'Да, GitGG полностью бесплатен для использования.'
    },
    {
      question: 'Как долго хранятся ссылки?',
      answer: 'Ссылки хранятся в течение 90 дней после последнего доступа. После этого они автоматически удаляются.'
    },
    {
      question: 'Могу ли я показать весь проект, а не один файл?',
      answer: 'На данный момент сервис отображает отдельные файлы. Для демонстрации всего проекта укажите путь к основному файлу (например, index.html или src/App.jsx).'
    },
    {
      question: 'Безопасно ли это?',
      answer: 'GitGG не модифицирует ваш код. Мы просто предоставляем прямой доступ к файлам из вашего репозитория. Убедитесь, что вы не публикуете чувствительные данные (пароли, API ключи и т.д.).'
    },
    {
      question: 'Нужна ли регистрация?',
      answer: 'Нет, регистрация не требуется. Просто вставьте ссылку и получите результат.'
    },
    {
      question: 'Что делать, если ссылка не работает?',
      answer: 'Проверьте, что репозиторий публичный и файл существует по указанному пути. Также убедитесь, что правильно указана ветка (по умолчанию используется "main").'
    },
    {
      question: 'Чем GitGG лучше GitHack?',
      answer: 'GitGG поддерживает все Git платформы (не только GitHub), отображает файлы любых форматов (а не только HTML/CSS/JS), имеет современный интерфейс и не требует регистрации.'
    }
  ];

  return (
    <div className="page-content">
      <div className="container">
        <h1 style={{ fontSize: '42px', marginBottom: '40px', textAlign: 'center' }}>
          Часто задаваемые вопросы
        </h1>

        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          {faqs.map((faq, index) => (
            <div key={index} className="card">
              <h3 style={{ fontSize: '20px', marginBottom: '15px', color: '#f1f5f9' }}>
                {faq.question}
              </h3>
              <p style={{ color: '#94a3b8', lineHeight: '1.8' }}>
                {faq.answer}
              </p>
            </div>
          ))}
        </div>

        <div className="card" style={{ maxWidth: '800px', margin: '40px auto 0', textAlign: 'center' }}>
          <h3 style={{ marginBottom: '15px' }}>Не нашли ответ на свой вопрос?</h3>
          <p style={{ color: '#94a3b8', marginBottom: '20px' }}>
            Свяжитесь с нами через GitHub Issues
          </p>
          <a 
            href="https://github.com/yourusername/gitgg/issues" 
            className="btn btn-secondary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Задать вопрос
          </a>
        </div>
      </div>
    </div>
  );
}
