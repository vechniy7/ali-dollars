# Ali-Dollars - Современный конвертер валют

![Ali-Dollars](https://img.shields.io/badge/Ali-Dollars-8B5CF6?style=for-the-badge&logo=react&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)

**Ali-Dollars** - это современное веб-приложение для конвертации валют с элегантным фиолетово-черным дизайном, построенное на React и TypeScript.

## 🚀 Основные возможности

- **Мгновенная конвертация** валют в реальном времени
- **История конвертаций** с возможностью повтора операций
- **Избранные валютные пары** для быстрого доступа
- **Интерактивные графики** динамики курсов
- **Адаптивный дизайн** для всех устройств
- **Темная/светлая тема** оформления
- **Многоязычность** (Русский/English)
- **Пользовательская аутентификация** через Supabase

## 🛠️ Технологический стек

- **Frontend**: React 18 + TypeScript
- **Сборщик**: Vite
- **Стили**: Tailwind CSS + Shadcn UI
- **Бэкенд**: Supabase (PostgreSQL + Auth)
- **API курсов**: ExchangeRate-API
- **Графики**: Recharts
- **Иконки**: Lucide React

## 📦 Установка и запуск

### Требования
- Node.js 18+ 
- npm или yarn

### Шаги для запуска

```bash
# Шаг 1: Клонируйте репозиторий
git clone https://github.com/vechniy7/ali-dollars.git

# Шаг 2: Перейдите в директорию проекта
cd ali-dollars

# Шаг 3: Установите зависимости
npm install

# Шаг 4: Создайте файл .env с переменными окружения
cp .env.example .env

# Шаг 5: Заполните .env вашими ключами Supabase
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

# Шаг 6: Запустите сервер разработки
npm run dev
```

Приложение будет доступно по адресу `http://localhost:5173`

## 🏗️ Структура проекта

```
src/
├── components/          # React компоненты
│   ├── pages/          # Страницы приложения
│   ├── ui/             # UI компоненты
│   └── ...             # Другие компоненты
├── hooks/              # Кастомные React хуки
├── contexts/           # React контексты
├── lib/                # Утилиты и вспомогательные функции
├── data/               # Статические данные
├── integrations/        # Интеграция с внешними сервисами
└── pages/              # Страницы приложения
```

## 🎨 Особенности дизайна

- **Фиолетово-черная цветовая схема** с градиентами
- **Анимированные фоны** и переходы
- **Современный UI** с использованием Shadcn UI
- **Полностью адаптивный** дизайн для мобильных устройств
- **Плавные анимации** и микро-взаимодействия

## 📱 Функциональные страницы

### 🏠 Главная
- Основной конвертер валют
- Быстрая конвертация популярных пар
- Графики динамики курсов
- Советы по использованию

### 📊 Статистика
- Аналитика операций
- Статистика использования
- Сводка по конвертациям

### 📜 История
- Полный список конвертаций
- Фильтрация и поиск
- Повтор операций

### ⭐ Избранное
- Сохраненные валютные пары
- Быстрый доступ к частым конвертациям
- Управление списком

### ⚙️ Настройки
- Переключение темы (светлая/темная)
- Выбор языка интерфейса
- Управление профилем

## 🔧 Разработка

### Доступные скрипты

```bash
npm run dev          # Запуск сервера разработки
npm run build        # Сборка для продакшена
npm run preview      # Предпросмотр собранного приложения
npm run lint         # Проверка кода ESLint
```

### Переменные окружения

Создайте файл `.env` в корне проекта:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## 🚀 Развертывание

### Vercel (Рекомендуется)

1. Подключите ваш GitHub репозиторий к [Vercel](https://vercel.com)
2. Добавьте переменные окружения в настройках проекта
3. Развертывание произойдет автоматически

### Netlify

1. Подключите репозиторий к [Netlify](https://netlify.com)
2. Настройте сборку: `npm run build`
3. Публикация из папки: `dist`

### Собственный сервер

```bash
npm run build
# Разместите содержимое папки dist на вашем веб-сервере
```

## 🤝 Вклад в проект

1. Forkните репозиторий
2. Создайте ветку для вашей фичи (`git checkout -b feature/AmazingFeature`)
3. Commitните ваши изменения (`git commit -m 'Add some AmazingFeature'`)
4. Pushните в ветку (`git push origin feature/AmazingFeature`)
5. Откройте Pull Request

## 📄 Лицензия

Этот проект распространяется под лицензией MIT. Подробности в файле [LICENSE](LICENSE).

## 🔗 Ссылки

- **GitHub Repository**: https://github.com/vechniy7/ali-dollars
- **Live Demo**: [Ссылка на демо] (добавить при развертывании)
- **Supabase**: https://supabase.com/
- **Vite**: https://vitejs.dev/
- **React**: https://react.dev/

## 📞 Контакты

Если у вас есть вопросы или предложения, свяжитесь со мной:

- GitHub: [@vechniy7](https://github.com/vechniy7)
- Email: [ваш email]

---

**Ali-Dollars** - создан с ❤️ использованием современных веб-технологий
