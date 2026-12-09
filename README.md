# HSE Health Notes

Студенческая база знаний магистратуры НИУ ВШЭ «Управление и экономика здравоохранения».

Сайт: <https://ryzenovod.github.io/hse-health-notes/>

## Что внутри

- каталог конспектов по предметам и темам;
- карты дисциплин первого курса по темам и преподавателям из LMS;
- структура дисциплин по официальному учебному плану;
- полнотекстовый поиск, светлая и тёмная темы, мобильная навигация.
- локальные SVG-схемы и формулы: MathJax 3.2.2 загружается асинхронно только в статьях с математикой, без внешнего CDN.

## Локальная сборка

Нужны Python и Node.js.

```bash
python3 -m venv .venv
.venv/bin/python -m pip install --require-hashes -r requirements.lock
npm ci
.venv/bin/mkdocs build --strict
npm run index
.venv/bin/python scripts/check_site.py site
.venv/bin/python -m unittest discover -s tests
```

Для просмотра собранного сайта по тому же префиксу, что на GitHub Pages:

```bash
mkdir -p work/preview
ln -sfn ../../site work/preview/hse-health-notes
python3 -m http.server 8432 --bind 127.0.0.1 --directory work/preview
```

Открыть <http://127.0.0.1:8432/hse-health-notes/>. После изменений Markdown повторите сборку и индексацию.

Главная использует [Almanac из Hallmark](https://github.com/ryzenovod/hallmark/tree/7ec8682/site/themes/almanac). Поиск работает через [Pagefind](https://pagefind.app/), который строит индекс из HTML и подгружает нужные части во время поиска.

## Публикация

Отправка изменений в ветку `main` запускает GitHub Actions и публикует содержимое каталога `site/` в GitHub Pages. Pull request запускает сборку и проверки без публикации. CI устанавливает зависимости из `requirements.lock` с проверкой хешей, проверяет внутренние ссылки, якоря и метаданные схем.

## Схемы занятий

`scripts/generate_course_figures.py` строит локальные SVG для налогового семинара, лекции ЭОС 1 октября, диагностики и управленческих кейсов. Координаты рассчитаны из указанных в конспектах моделей. Пересборка:

```bash
.venv/bin/python scripts/generate_course_figures.py
```

`scripts/generate_seminar3_figures.py` строит пять SVG семинара 3: геометрию площадей, Лоренц до и после налога, сравнение распределений и шесть точек налоговых поступлений. Расчёты выполняются на `Fraction`; тесты проверяют площади, Джини и все строки налоговой таблицы.

```bash
.venv/bin/python scripts/generate_seminar3_figures.py
```

Названия дисциплин сверены с [учебным планом](https://www.hse.ru/dbs/education/sp_UnitedLearnPlan_28117.pdf).
