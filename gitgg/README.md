# GitGG

**Покажи свой код миру** — современный сервис для демонстрации кода из Git репозиториев.

## 🚀 Особенности

- **Все Git платформы**: GitHub, GitFlic, GitVerse, GitLab, Bitbucket и другие
- **Любые языки программирования**: React, Vue, Angular, Python, Go, Rust и многие другие
- **Мгновенный шеринг**: Получите ссылку за секунды и поделитесь с кем угодно
- **Без регистрации**: Просто вставьте ссылку и получите результат
- **Современный стек**: Node.js + Express + React + Vite

## 🔗 Аналоги и отличия

GitGG создан по аналогии с [RawGit](https://rawgit.com/) и [GitHack](http://htmlpreview.github.io/), но имеет ключевые преимущества:

| Функция | GitGG | GitHack | RawGit |
|---------|-------|---------|--------|
| Поддержка платформ | Все | Только GitHub | Только GitHub |
| Языки | Любые | HTML/CSS/JS | Любые |
| Регистрация | Не требуется | Не требуется | Не требуется |
| Русский язык | ✅ | ❌ | ❌ |
| Современный UI | ✅ | ❌ | ❌ |

## 📦 Установка

### Клонирование репозитория

```bash
git clone https://github.com/yourusername/gitgg.git
cd gitgg
```

### Установка зависимостей

```bash
# Установка зависимостей сервера
npm install

# Установка зависимостей клиента
cd client
npm install
cd ..
```

## 🛠️ Запуск

### Режим разработки

```bash
# Запуск сервера (порт 3000)
npm run dev:server

# В другом терминале - запуск клиента (порт 5173)
npm run dev:client
```

Или используйте один скрипт (требуется concurrently):

```bash
npm install -g concurrently
npm run dev
```

### Продакшен режим

```bash
# Сборка клиента
cd client
npm run build
cd ..

# Запуск сервера
npm start
```

## 📖 Использование

1. Откройте `http://localhost:5173` в браузере
2. Вставьте ссылку на ваш репозиторий (GitHub, GitFlic, GitVerse и др.)
3. Укажите ветку (по умолчанию `main`)
4. При необходимости укажите путь к файлу
5. Нажмите "Создать ссылку для демонстрации"
6. Поделитесь полученной ссылкой!

### Примеры ссылок

```
GitHub:   https://github.com/username/repo
GitFlic:  https://gitflic.ru/user/username/repo
GitVerse: https://gitverse.ru/username/repo
GitLab:   https://gitlab.com/username/repo
```

## 🌐 API

### POST /api/render

Создаёт новую ссылку для демонстрации.

**Запрос:**
```json
{
  "repoUrl": "https://github.com/username/repo",
  "branch": "main",
  "filePath": "index.html"
}
```

**Ответ:**
```json
{
  "shareId": "abc123xyz",
  "shareUrl": "http://localhost:3000/view/abc123xyz",
  "rawUrl": "https://raw.githubusercontent.com/...",
  "platform": "github"
}
```

### GET /api/view/:shareId

Получить информацию о созданной ссылке.

### GET /view/:shareId

Просмотр содержимого файла.

## 📁 Структура проекта

```
gitgg/
├── server/           # Backend на Express
│   └── index.js
├── client/           # Frontend на React + Vite
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── index.html
├── .env              # Переменные окружения
├── package.json
└── README.md
```

## 🔐 Условия использования

При первом посещении пользователь должен принять условия использования и политику конфиденциальности (сохраняется в localStorage).

### Основные правила:

- Вы должны быть владельцем или иметь права на контент
- Запрещено размещать вредоносный код
- Запрещено нарушать авторские права
- Сервис предоставляется "как есть"

## 📄 Лицензия

ISC

## 🤝 Вклад

Pull requests приветствуются! Для крупных изменений пожалуйста откройте issue сначала.

## 📞 Контакты

- GitHub Issues: [Открыть вопрос](https://github.com/yourusername/gitgg/issues)

---

**GitGG** © 2024. Создано с ❤️ для разработчиков.
