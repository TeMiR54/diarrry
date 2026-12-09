import React, { useEffect, useMemo, useState } from "react";
import {
  Activity, AlertTriangle, ArrowDownRight, ArrowUpRight, Award, BookOpen,
  CalendarDays, Check, ChevronDown, ChevronRight, CircleHelp, Clock3,
  FlaskConical, GraduationCap, Info, Minus, Plus, RotateCcw, Sparkles,
  Target, TrendingDown, TrendingUp, X
} from "lucide-react";

/*
 * School Pulse — Telegram Mini App, Part 1
 * React + Tailwind CSS + lucide-react. Charts are implemented with native SVG.
 * Install: npm i lucide-react
 * Tailwind must be configured in the host Vite/React project.
 */

const SUBJECTS = [
  { id: "math", name: "Алгебра", group: "Точные", color: "#7C9CFF", target: 4.65 },
  { id: "geometry", name: "Геометрия", group: "Точные", color: "#9B8AFB", target: 4.50 },
  { id: "physics", name: "Физика", group: "Точные", color: "#55B7A5", target: 4.50 },
  { id: "informatics", name: "Информатика", group: "Точные", color: "#4BA6D8", target: 4.60 },
  { id: "chemistry", name: "Химия", group: "Естественные", color: "#D49B5B", target: 4.50 },
  { id: "biology", name: "Биология", group: "Естественные", color: "#79AE75", target: 4.50 },
  { id: "russian", name: "Русский язык", group: "Гуманитарные", color: "#D77E9C", target: 4.60 },
  { id: "literature", name: "Литература", group: "Гуманитарные", color: "#C58BD6", target: 4.50 },
  { id: "history", name: "История", group: "Гуманитарные", color: "#D1B36C", target: 4.50 },
  { id: "english", name: "Английский язык", group: "Гуманитарные", color: "#68A8A0", target: 4.60 }
];

const SUBJECT_SEEDS = {
  math: [
    ["2026-09-03",4,1,1,"Линейные уравнения","Хорошо оформлено, проверьте ОДЗ","present"],
    ["2026-09-07",5,2,3,"Квадратные уравнения","Самостоятельная выполнена уверенно","present"],
    ["2026-09-11",4,1,2,"Теорема Виета","Верное решение, есть неточность в записи","present"],
    ["2026-09-16",3,3,1,"Параметры","Нужно повторить базовый алгоритм","present"],
    ["2026-09-22",5,2,4,"Неравенства","Отличная работа","present"],
    ["2026-10-02",4,1,3,"Метод интервалов","Хорошо","late"],
    ["2026-10-08",5,3,2,"Контрольная: уравнения","Сильная работа","present"],
    ["2026-10-15",4,1,5,"Последовательности","Без замечаний","present"],
    ["2026-10-22",4,2,1,"Прогрессии","Одна вычислительная ошибка","present"],
    ["2026-11-03",5,3,3,"Контрольная: неравенства","Уверенное владение темой","present"],
    ["2026-11-12",4,1,4,"Тригонометрия","Повторить формулы приведения","present"],
    ["2026-11-20",5,2,2,"Тригонометрические уравнения","Хорошая самостоятельная","present"],
    ["2026-11-27",4,1,6,"Преобразование выражений","Работа выполнена полностью","present"],
    ["2026-12-03",5,3,1,"Проверочная работа","Отличный результат","present"]
  ],
  geometry: [
    ["2026-09-04",4,1,2,"Углы и параллельность","Верно, но нужен чертёж","present"],
    ["2026-09-10",5,2,4,"Треугольники","Хорошая аргументация","present"],
    ["2026-09-17",4,1,1,"Подобие","Без замечаний","present"],
    ["2026-09-25",3,3,3,"Контрольная: окружность","Повторить свойства касательной","present"],
    ["2026-10-05",4,1,5,"Четырёхугольники","Хорошо","present"],
    ["2026-10-13",5,2,2,"Площади","Отлично","present"],
    ["2026-10-21",4,1,4,"Вписанные углы","Верно","present"],
    ["2026-11-02",5,3,1,"Контрольная: площади","Сильный результат","present"],
    ["2026-11-10",4,1,3,"Векторы","Повторить координатную запись","present"],
    ["2026-11-19",4,2,5,"Скалярное произведение","Хорошо","present"],
    ["2026-11-26",5,1,2,"Сечения","Отлично","present"],
    ["2026-12-04",4,3,4,"Проверочная работа","Хорошее понимание","present"]
  ],
  physics: [
    ["2026-09-02",5,1,1,"Равномерное движение","Отличный устный ответ","present"],
    ["2026-09-09",4,2,3,"Графики движения","Есть небольшая ошибка","present"],
    ["2026-09-15",4,1,2,"Ускорение","Хорошо","present"],
    ["2026-09-24",3,3,4,"Контрольная: кинематика","Повторить перевод единиц","present"],
    ["2026-10-01",5,2,1,"Законы Ньютона","Самостоятельная отлично","present"],
    ["2026-10-09",4,1,5,"Силы трения","Верно","present"],
    ["2026-10-19",5,3,3,"Контрольная: динамика","Отличная работа","present"],
    ["2026-10-28",4,1,2,"Импульс","Хорошо","present"],
    ["2026-11-05",4,2,4,"Закон сохранения импульса","Одна ошибка в вычислениях","late"],
    ["2026-11-13",5,1,1,"Механическая энергия","Отлично","present"],
    ["2026-11-24",4,3,5,"Проверочная: энергия","Хороший результат","present"],
    ["2026-12-02",5,2,3,"Мощность","Уверенно","present"]
  ],
  informatics: [
    ["2026-09-03",5,1,3,"Системы счисления","Без ошибок","present"],
    ["2026-09-12",4,2,1,"Логические выражения","Нужно внимательнее читать условие","present"],
    ["2026-09-18",5,1,4,"Таблицы истинности","Отлично","present"],
    ["2026-09-29",4,3,2,"Контрольная: логика","Хороший результат","present"],
    ["2026-10-06",5,2,5,"Алгоритмы","Отлично","present"],
    ["2026-10-14",4,1,3,"Массивы","Есть неточность в индексации","present"],
    ["2026-10-23",5,3,1,"Практическая работа","Всё выполнено","present"],
    ["2026-11-04",5,1,4,"Функции","Отлично","present"],
    ["2026-11-12",4,2,2,"Строки","Хорошо","present"],
    ["2026-11-21",5,3,5,"Контрольная: алгоритмы","Отлично","present"],
    ["2026-11-28",5,1,3,"Файлы","Без замечаний","present"],
    ["2026-12-05",4,2,1,"Сложность алгоритмов","Повторить оценку сложности","present"]
  ],
  chemistry: [
    ["2026-09-04",4,1,4,"Строение атома","Хорошо","present"],
    ["2026-09-11",5,2,2,"Периодический закон","Отлично","present"],
    ["2026-09-19",4,1,1,"Химическая связь","Верно","present"],
    ["2026-09-28",3,3,5,"Контрольная: строение вещества","Повторить типы связи","sick"],
    ["2026-10-07",4,1,3,"Классы неорганических веществ","Хорошо","present"],
    ["2026-10-16",5,2,4,"Оксиды и основания","Отличная самостоятельная","present"],
    ["2026-10-25",4,1,2,"Кислоты и соли","Хорошо","present"],
    ["2026-11-06",4,3,1,"Проверочная работа","Хороший результат","present"],
    ["2026-11-14",5,1,5,"ОВР","Отлично","present"],
    ["2026-11-22",4,2,3,"Электролитическая диссоциация","Повторить ионы","present"],
    ["2026-11-29",5,1,4,"Реакции ионного обмена","Без замечаний","present"],
    ["2026-12-06",4,3,2,"Контрольная: растворы","Хорошее понимание","present"]
  ],
  biology: [
    ["2026-09-02",5,1,2,"Клеточная теория","Отличный ответ","present"],
    ["2026-09-10",4,2,4,"Органоиды клетки","Хорошо","present"],
    ["2026-09-18",5,1,1,"Обмен веществ","Отлично","present"],
    ["2026-09-26",4,3,3,"Контрольная: клетка","Хороший результат","present"],
    ["2026-10-03",5,1,5,"Генетика: основные понятия","Отлично","present"],
    ["2026-10-12",4,2,2,"Законы Менделя","Есть одна неточность","present"],
    ["2026-10-20",5,1,4,"Моногибридное скрещивание","Отлично, работа после пропуска","absent"],
    ["2026-11-01",4,3,1,"Проверочная: генетика","Хорошо","present"],
    ["2026-11-09",5,1,3,"Эволюция","Отличный ответ","present"],
    ["2026-11-18",4,2,5,"Естественный отбор","Хорошо","present"],
    ["2026-11-27",5,1,2,"Экосистемы","Отлично","present"],
    ["2026-12-04",4,3,4,"Контрольная: экология","Хорошо","present"]
  ],
  russian: [
    ["2026-09-03",4,1,1,"Орфоэпические нормы","Повторить несколько ударений","present"],
    ["2026-09-08",5,2,3,"Правописание приставок","Отлично","present"],
    ["2026-09-16",4,1,2,"Н и НН","Хорошо","present"],
    ["2026-09-24",3,3,4,"Контрольная: орфография","Повторить исключения","present"],
    ["2026-10-02",4,1,5,"Пунктуация в сложном предложении","Верно","present"],
    ["2026-10-10",5,2,1,"Обособленные конструкции","Отлично","present"],
    ["2026-10-18",4,1,3,"Вводные слова","Хорошо","present"],
    ["2026-10-29",5,3,2,"Проверочная: пунктуация","Отличный результат","present"],
    ["2026-11-07",4,1,4,"Средства выразительности","Хорошо","present"],
    ["2026-11-15",5,2,5,"Типы речи","Отлично","present"],
    ["2026-11-25",4,1,1,"Сочинение: комментарий","Аргументация стала точнее","present"],
    ["2026-12-03",5,3,3,"Контрольная работа","Сильный результат","present"]
  ],
  literature: [
    ["2026-09-04",5,1,5,"Литература XIX века","Глубокий ответ","present"],
    ["2026-09-12",4,2,2,"Романтизм","Хорошо","present"],
    ["2026-09-20",5,1,4,"Лирика Пушкина","Отлично","present"],
    ["2026-09-30",4,3,1,"Анализ стихотворения","Хорошая работа","present"],
    ["2026-10-08",5,1,3,"Лермонтов","Отлично","present"],
    ["2026-10-17",4,2,5,"Герой нашего времени","Есть интересная мысль","present"],
    ["2026-10-26",5,1,2,"Гоголь","Отличный ответ","present"],
    ["2026-11-05",4,3,4,"Контрольная: проза XIX века","Хорошо","present"],
    ["2026-11-13",5,1,1,"Тургенев","Отлично","present"],
    ["2026-11-22",4,2,3,"Драма Островского","Хорошо","present"],
    ["2026-11-30",5,1,5,"Достоевский","Сильная интерпретация","present"],
    ["2026-12-06",5,3,2,"Итоговый анализ","Отлично","present"]
  ],
  history: [
    ["2026-09-02",4,1,3,"Россия в начале XIX века","Хорошо","present"],
    ["2026-09-09",5,2,1,"Отечественная война 1812 года","Отлично","present"],
    ["2026-09-17",4,1,4,"Внутренняя политика Александра I","Верно","present"],
    ["2026-09-26",3,3,2,"Контрольная: первая половина XIX века","Повторить даты","absent"],
    ["2026-10-04",4,1,5,"Общественное движение","Хорошо","present"],
    ["2026-10-13",5,2,3,"Реформы Александра II","Отлично","present"],
    ["2026-10-22",4,1,1,"Отмена крепостного права","Хорошо","present"],
    ["2026-11-02",4,3,4,"Проверочная: реформы","Хороший результат","present"],
    ["2026-11-10",5,1,2,"Контрреформы","Отлично","present"],
    ["2026-11-19",4,2,5,"Внешняя политика","Хорошо","present"],
    ["2026-11-28",5,1,3,"Культура XIX века","Отличный ответ","present"],
    ["2026-12-05",4,3,1,"Контрольная работа","Хорошо","present"]
  ],
  english: [
    ["2026-09-03",5,1,4,"Present Simple / Continuous","Отлично","present"],
    ["2026-09-10",4,2,2,"Past tenses","Хорошо, повторить irregular verbs","present"],
    ["2026-09-18",5,1,1,"Reading: main idea","Отлично","present"],
    ["2026-09-27",4,3,5,"Progress test","Хороший результат","present"],
    ["2026-10-05",5,1,3,"Conditionals","Отлично","present"],
    ["2026-10-14",4,2,4,"Passive voice","Нужно закрепить форму","present"],
    ["2026-10-23",5,1,2,"Speaking: education","Уверенная речь","present"],
    ["2026-11-03",4,3,1,"Grammar test","Хорошо","present"],
    ["2026-11-11",5,1,5,"Reported speech","Отлично","present"],
    ["2026-11-20",4,2,3,"Writing: opinion essay","Хорошая структура","present"],
    ["2026-11-29",5,1,4,"Listening","Отлично","present"],
    ["2026-12-06",5,3,2,"Unit test","Отличный результат","present"]
  ]
};

const WEIGHT_LABELS = { 1: "Устный ответ / ДЗ", 2: "Самостоятельная", 3: "Контрольная", 4: "Итоговая" };
const DEFAULT_WEIGHTS = { oral: 1, homework: 1, independent: 2, test: 3, final: 4 };
const dateOf = (s) => new Date(`${s}T12:00:00`);
const weekdayOf = (s) => ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"][dateOf(s).getDay()];
const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
const round2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;
const fmt = (n) => Number.isFinite(n) ? n.toFixed(2) : "—";

function buildGrades(subjectsList, seedsMap) {
  return subjectsList.flatMap((subject) =>
    (seedsMap[subject.id] || []).map(([date, grade, weight, lesson, topic, comment, attendance], index) => ({
      id: `${subject.id}-${date}-${index}`,
      subjectId: subject.id,
      grade,
      weight,
      date,
      weekday: weekdayOf(date),
      lesson,
      topic,
      comment,
      attendance,
      quarter: date < "2026-10-26" ? "Прошлая" : "Текущая"
    }))
  );
}

function weightedAverage(grades, weights = null) {
  if (!grades.length) return 0;
  const totalWeight = grades.reduce((sum, g) => sum + (weights ? (weights[g.weight] ?? g.weight) : g.weight), 0);
  return totalWeight ? grades.reduce((sum, g) => sum + g.grade * (weights ? (weights[g.weight] ?? g.weight) : g.weight), 0) / totalWeight : 0;
}
function qualityIndex(grades) {
  const total = grades.reduce((s, g) => s + g.weight, 0);
  if (!total) return 0;
  return grades.filter((g) => g.grade >= 4).reduce((s, g) => s + g.weight, 0) / total * 100;
}
function stabilityIndex(grades) {
  if (grades.length < 2) return 100;
  const mean = weightedAverage(grades);
  const variance = grades.reduce((s, g) => s + g.weight * (g.grade - mean) ** 2, 0) / grades.reduce((s, g) => s + g.weight, 0);
  const deviation = Math.sqrt(variance);
  return clamp(100 - deviation * 33.333, 0, 100);
}
function finalMark(avg, threshold = 4.5) {
  if (!avg) return "—";
  if (avg >= threshold) return 5;
  if (avg >= 3.5) return 4;
  if (avg >= 2.5) return 3;
  return 2;
}
function deltaLastWeek(grades) {
  const sorted = [...grades].sort((a, b) => a.date.localeCompare(b.date));
  if (sorted.length < 2) return 0;
  const lastDate = dateOf(sorted[sorted.length - 1].date);
  const recent = sorted.filter((g) => (lastDate - dateOf(g.date)) / 86400000 <= 7);
  const earlier = sorted.filter((g) => (lastDate - dateOf(g.date)) / 86400000 > 7);
  return recent.length && earlier.length ? weightedAverage(recent) - weightedAverage(earlier) : 0;
}
function regression(values) {
  if (values.length < 2) return { slope: 0, intercept: values[0] ?? 0, predict: () => values[0] ?? 0 };
  const n = values.length;
  const xs = values.map((_, i) => i);
  const meanX = xs.reduce((a, b) => a + b, 0) / n;
  const meanY = values.reduce((a, b) => a + b, 0) / n;
  const numerator = xs.reduce((s, x, i) => s + (x - meanX) * (values[i] - meanY), 0);
  const denominator = xs.reduce((s, x) => s + (x - meanX) ** 2, 0) || 1;
  const slope = numerator / denominator;
  const intercept = meanY - slope * meanX;
  return { slope, intercept, predict: (x) => intercept + slope * x };
}
function neededGrades(grades, target, addedWeight = 1, grade = 5, max = 100) {
  const sum = grades.reduce((s, g) => s + g.grade * g.weight, 0);
  const weight = grades.reduce((s, g) => s + g.weight, 0);
  if (!weight) return Math.max(0, Math.ceil((target * weight - sum) / (grade * addedWeight - target * addedWeight)));
  for (let count = 0; count <= max; count++) {
    if ((sum + count * grade * addedWeight) / (weight + count * addedWeight) >= target) return count;
  }
  return null;
}
function subjectStats(subjectId, grades = [], threshold = 4.5, customWeights = null) {
  const list = grades.filter((g) => g.subjectId === subjectId);
  const avg = weightedAverage(list, customWeights);
  const sorted = [...list].sort((a, b) => a.date.localeCompare(b.date));
  const recent = sorted.slice(-6).map((g) => g.grade);
  const best = neededGrades(list, threshold, 1, 5);
  const low = list.filter((g) => g.grade <= 3).length;
  return { list, avg, mark: finalMark(avg, threshold), recent, best, low, quality: qualityIndex(list) };
}
function makeInsights(grades, subjectsList = SUBJECTS) {
  const insights = [];
  const bySubject = subjectsList.map((s) => ({ subject: s, ...subjectStats(s.id, grades) }));
  const closest = [...bySubject].filter((x) => x.avg > 0).sort((a, b) => Math.abs(4.5 - a.avg) - Math.abs(4.5 - b.avg))[0];
  if (closest) {
    const need = neededGrades(closest.list, 4.5, 1, 5);
    insights.push({
      icon: Target, tone: "blue", title: "Ближайшая точка роста",
      text: need === 0 ? `${closest.subject.name}: средний балл уже выше 4.50.` :
        need === null ? `${closest.subject.name}: для цели 4.50 потребуется много новых оценок.` :
        `${closest.subject.name}: ориентир — ещё ${need} ${need === 1 ? "пятёрка" : "пятёрок"} с весом ×1 для достижения 4.50.`
    });
  }
  const lessonGroups = [1, 2, 3, 4, 5, 6, 7].map((lesson) => {
    const subset = grades.filter((g) => g.lesson === lesson);
    return { lesson, avg: weightedAverage(subset), count: subset.length };
  }).filter((x) => x.count);
  if (lessonGroups.length > 1) {
    const first = lessonGroups.find((x) => x.lesson === 1);
    const later = lessonGroups.filter((x) => x.lesson >= 3);
    const laterAvg = later.length ? later.reduce((s, x) => s + x.avg, 0) / later.length : 0;
    if (first && later.length) insights.push({
      icon: Activity, tone: first.avg < laterAvg ? "amber" : "green",
      title: "Ритм учебного дня",
      text: `Средний балл на 1-м уроке — ${fmt(first.avg)}, на уроках 3–7 — ${fmt(laterAvg)}.`
    });
  }
  const humanities = new Set(["russian", "literature", "history", "english"]);
  const chronological = [...grades].filter((g) => humanities.has(g.subjectId)).sort((a, b) => a.date.localeCompare(b.date));
  let streak = 0;
  for (let i = chronological.length - 1; i >= 0; i--) {
    if (chronological[i].grade >= 4) streak++;
    else break;
  }
  insights.push({
    icon: Award, tone: "green", title: "Серия по гуманитарным предметам",
    text: streak ? `${streak} последних оценок подряд — без троек и двоек.` : "Есть возможность начать новую серию оценок 4 и 5."
  });
  return insights.slice(0, 3);
}

function useTelegram() {
  const [tgTheme, setTgTheme] = useState("light");
  useEffect(() => {
    const tg = window.Telegram?.WebApp;
    if (!tg) return;
    try {
      tg.ready();
      tg.expand();
      setTgTheme(tg.colorScheme || "light");
      tg.onEvent?.("themeChanged", () => setTgTheme(tg.colorScheme || "light"));
    } catch (e) { console.warn("Telegram WebApp initialization:", e); }
    return () => { try { tg.offEvent?.("themeChanged"); } catch {} };
  }, []);
  const haptic = (style = "light") => {
    try { window.Telegram?.WebApp?.HapticFeedback?.impactOccurred?.(style); } catch {}
  };
  const showBack = (onBack) => {
    const back = window.Telegram?.WebApp?.BackButton;
    if (!back) return () => {};
    try {
      back.show();
      back.onClick(onBack);
      return () => { try { back.offClick(onBack); back.hide(); } catch {} };
    } catch { return () => {}; }
  };
  return { tgTheme, haptic, showBack };
}

function Card({ children, className = "" }) {
  return <section className={`rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,.03)] dark:border-slate-800 dark:bg-slate-900 ${className}`}>{children}</section>;
}
function SectionTitle({ title, subtitle, action }) {
  return <div className="mb-3 flex items-end justify-between gap-3"><div><h2 className="text-[15px] font-semibold tracking-tight text-slate-900 dark:text-slate-100">{title}</h2>{subtitle && <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>}</div>{action}</div>;
}
function Metric({ label, value, delta, icon: Icon }) {
  return <Card className="min-w-0"><div className="flex items-center justify-between"><span className="text-xs text-slate-500 dark:text-slate-400">{label}</span>{Icon && <Icon size={15} className="text-slate-400" />}</div><div className="mt-3 flex items-baseline gap-2"><span className="tabular-nums text-[26px] font-semibold tracking-tight text-slate-950 dark:text-white">{value}</span>{delta !== undefined && <span className={`inline-flex items-center text-xs font-medium tabular-nums ${delta >= 0 ? "text-emerald-600" : "text-rose-600"}`}>{delta >= 0 ? <ArrowUpRight size={13}/> : <ArrowDownRight size={13}/>} {delta >= 0 ? "+" : ""}{fmt(delta)}</span>}</div></Card>;
}
function Sparkline({ values, color = "#7C9CFF", width = 110, height = 34 }) {
  if (!values.length) return <svg width={width} height={height} />;
  const min = Math.min(2, ...values), max = Math.max(5, ...values), span = max - min || 1;
  const points = values.map((v, i) => `${(i / Math.max(1, values.length - 1)) * width},${height - 3 - ((v - min) / span) * (height - 8)}`).join(" ");
  return <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible"><polyline points={points} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx={width} cy={Number(points.split(" ").at(-1).split(",")[1])} r="2.7" fill={color}/></svg>;
}
function TrendChart({ grades }) {
  const weeks = useMemo(() => {
    const sorted = [...grades].sort((a, b) => a.date.localeCompare(b.date));
    const map = new Map();
    sorted.forEach((g) => {
      const d = dateOf(g.date);
      const monday = new Date(d);
      monday.setDate(d.getDate() - ((d.getDay() + 6) % 7));
      const key = monday.toISOString().slice(0, 10);
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(g);
    });
    return [...map.entries()].map(([key, list]) => ({ key, label: `${dateOf(key).getDate()}.${dateOf(key).getMonth()+1}`, value: weightedAverage(list) }));
  }, [grades]);
  const values = weeks.map((w) => w.value);
  const reg = regression(values);
  const w = 620, h = 190, pad = 28, min = 2.5, max = 5.2;
  const x = (i) => pad + (i / Math.max(1, weeks.length - 1)) * (w - pad * 2);
  const y = (v) => h - pad - ((v - min) / (max - min)) * (h - pad * 2);
  const points = weeks.map((p, i) => `${x(i)},${y(p.value)}`).join(" ");
  const forecast = weeks.length ? `${x(weeks.length - 1)},${y(reg.predict(weeks.length - 1))} ${x(weeks.length + 1)},${y(clamp(reg.predict(weeks.length + 1), 2, 5))}` : "";
  const [active, setActive] = useState(null);
  return <div className="w-full overflow-hidden">
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full" role="img" aria-label="Динамика среднего балла по неделям">
      {[3,4,5].map((v) => <g key={v}><line x1={pad} x2={w-pad} y1={y(v)} y2={y(v)} stroke="currentColor" opacity=".10" strokeDasharray="3 5"/><text x="4" y={y(v)+4} fontSize="11" fill="currentColor" opacity=".5">{v}</text></g>)}
      <polyline points={forecast} fill="none" stroke="#94A3B8" strokeWidth="2" strokeDasharray="5 5"/>
      <polyline points={points} fill="none" stroke="#6F8FF7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
      {weeks.map((p,i) => <g key={p.key} onClick={() => setActive(active === i ? null : i)} className="cursor-pointer"><circle cx={x(i)} cy={y(p.value)} r={active===i?7:5} fill="#6F8FF7" stroke="white" strokeWidth="2"/><text x={x(i)} y={h-7} textAnchor="middle" fontSize="10" fill="currentColor" opacity=".55">{p.label}</text></g>)}
    </svg>
    {active !== null && weeks[active] && <div className="mt-1 rounded-lg bg-slate-50 px-3 py-2 text-xs dark:bg-slate-800">Неделя с {weeks[active].key}: средний балл <b className="tabular-nums">{fmt(weeks[active].value)}</b></div>}
    <div className="mt-2 flex items-center gap-4 text-[11px] text-slate-500"><span className="flex items-center gap-1.5"><i className="h-0.5 w-4 bg-indigo-400"/>Фактический балл</span><span className="flex items-center gap-1.5"><i className="h-0.5 w-4 border-t border-dashed border-slate-400"/>Линейный тренд</span></div>
  </div>;
}
function Heatmap({ grades }) {
  const [selected, setSelected] = useState(null);
  const start = dateOf("2026-09-01"), end = dateOf("2026-12-25");
  const days = [];
  for (let d = new Date(start); d <= end; d.setDate(d.getDate()+1)) days.push(new Date(d));
  const byDate = new Map();
  grades.forEach((g) => byDate.set(g.date, [...(byDate.get(g.date)||[]), g]));
  const weeks = [];
  for (let i=0;i<days.length;i+=7) weeks.push(days.slice(i,i+7));
  const selectedGrades = selected ? byDate.get(selected) || [] : [];
  return <div>
    <div className="flex gap-1 overflow-x-auto pb-2">{weeks.map((week, wi) => <div key={wi} className="flex shrink-0 flex-col gap-1">{week.map((d) => {
      const key=d.toISOString().slice(0,10), list=byDate.get(key)||[];
      const intensity=list.length ? (list.reduce((s,g)=>s+g.grade,0)/list.length) : 0;
      const color=!list.length?"bg-slate-100 dark:bg-slate-800":intensity>=4.7?"bg-emerald-500":intensity>=4?"bg-emerald-300":"bg-amber-300";
      return <button key={key} title={key} onClick={()=>setSelected(selected===key?null:key)} className={`h-3 w-3 rounded-[3px] ${color} ${selected===key?"ring-2 ring-indigo-500 ring-offset-1":""}`} />;
    })}</div>)}</div>
    <div className="mt-2 flex items-center justify-between text-[10px] text-slate-400"><span>Сен</span><span>Окт</span><span>Ноя</span><span>Дек</span><span className="flex items-center gap-1">Меньше <i className="h-2.5 w-2.5 rounded-sm bg-slate-100 dark:bg-slate-800"/><i className="h-2.5 w-2.5 rounded-sm bg-amber-300"/><i className="h-2.5 w-2.5 rounded-sm bg-emerald-300"/><i className="h-2.5 w-2.5 rounded-sm bg-emerald-500"/> Больше</span></div>
    {selected && <div className="mt-3 rounded-xl bg-slate-50 p-3 text-xs dark:bg-slate-800"><div className="font-semibold">{dateOf(selected).toLocaleDateString("ru-RU",{day:"numeric",month:"long"})}</div>{selectedGrades.length ? <div className="mt-1 text-slate-600 dark:text-slate-300">{selectedGrades.length} оценок · средний балл {fmt(weightedAverage(selectedGrades))}</div> : <div className="mt-1 text-slate-500">В этот день оценок нет</div>}</div>}
  </div>;
}
function BarChart({ items }) {
  const max = Math.max(5, ...items.map((x)=>x.value));
  return <div className="space-y-3">{items.map((item)=> <div key={item.label} className="grid grid-cols-[44px_1fr_42px] items-center gap-2 text-xs"><span className="text-slate-500">{item.label}</span><div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"><div className="h-full rounded-full bg-indigo-400" style={{width:`${clamp(item.value/max*100,0,100)}%`}}/></div><span className="text-right font-medium tabular-nums text-slate-700 dark:text-slate-200">{fmt(item.value)}</span></div>)}</div>;
}
function Donut({ grades }) {
  const counts = [5,4,3,2].map((grade)=>({grade,count:grades.filter((g)=>g.grade===grade).length}));
  const total=counts.reduce((s,x)=>s+x.count,0)||1;
  const colors={5:"#10B981",4:"#8BBAA8",3:"#E7B45B",2:"#E47D83"};
  let offset=0;
  const circumference=2*Math.PI*42;
  return <div className="flex items-center gap-5"><svg viewBox="0 0 110 110" className="h-28 w-28 -rotate-90">{counts.map((x)=>{const len=x.count/total*circumference;const el=<circle key={x.grade} cx="55" cy="55" r="42" fill="none" stroke={colors[x.grade]} strokeWidth="12" strokeDasharray={`${len} ${circumference-len}`} strokeDashoffset={-offset}/>;offset+=len;return el;})}<text x="55" y="58" textAnchor="middle" fill="currentColor" fontSize="17" fontWeight="700" transform="rotate(90 55 55)">{grades.length}</text></svg><div className="flex-1 space-y-2">{counts.map((x)=><div key={x.grade} className="flex items-center justify-between text-xs"><span className="flex items-center gap-2 text-slate-500"><i className="h-2 w-2 rounded-full" style={{background:colors[x.grade]}}/>{x.grade}</span><b className="tabular-nums text-slate-800 dark:text-slate-200">{x.count} <span className="font-normal text-slate-400">({Math.round(x.count/total*100)}%)</span></b></div>)}</div></div>;
}

function PulseTab({ grades, subjectsList }) {
  const avg=weightedAverage(grades), delta=deltaLastWeek(grades), quality=qualityIndex(grades), stability=stabilityIndex(grades);
  const insights=makeInsights(grades, subjectsList);
  const totalDays=116, passed=99, remaining=17;
  const lessonStats=[1,2,3,4,5,6,7].map((lesson)=>({label:`${lesson}-й`,value:weightedAverage(grades.filter((g)=>g.lesson===lesson))})).filter((x)=>Number.isFinite(x.value)&&x.value>0);
  const weekdayStats=["Пн","Вт","Ср","Чт","Пт","Сб"].map((day)=>({label:day,value:weightedAverage(grades.filter((g)=>g.weekday===day))})).filter((x)=>x.value>0);
  const attendance=grades.filter((g)=>g.attendance==="present"||g.attendance==="late");
  const absences=grades.filter((g)=>g.attendance==="absent"||g.attendance==="sick");
  const controlPresent=attendance.filter((g)=>g.weight>=3), controlAbsent=absences.filter((g)=>g.weight>=3);
  return <div className="space-y-4">
    <div className="grid grid-cols-2 gap-3">
      <Metric label="Средневзвешенный балл" value={fmt(avg)} delta={delta} icon={TrendingUp}/>
      <Metric label="Качество знаний" value={`${quality.toFixed(1)}%`} icon={Award}/>
      <Metric label="Индекс стабильности" value={`${stability.toFixed(0)}%`} icon={Activity}/>
      <Metric label="Оценок в четверти" value={grades.length} icon={BookOpen}/>
    </div>
    <Card>
      <div className="flex items-center justify-between"><div><div className="text-xs text-slate-500">До конца четверти</div><div className="mt-1 text-lg font-semibold tabular-nums">17 учебных дней</div></div><div className="rounded-xl bg-indigo-50 p-2.5 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300"><CalendarDays size={20}/></div></div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"><div className="h-full rounded-full bg-indigo-400" style={{width:`${passed/totalDays*100}%`}}/></div>
      <div className="mt-2 flex justify-between text-[11px] text-slate-400"><span>Прошло {passed} из {totalDays} дней</span><span>{Math.round(passed/totalDays*100)}%</span></div>
    </Card>
    <Card>
      <SectionTitle title="Умные инсайты" subtitle="Автоматический разбор текущих оценок"/>
      <div className="space-y-3">{insights.map((item,i)=>{const Icon=item.icon;return <div key={i} className="flex gap-3"><div className={`mt-0.5 rounded-xl p-2 ${item.tone==="amber"?"bg-amber-50 text-amber-600 dark:bg-amber-500/10":item.tone==="green"?"bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10":"bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10"}`}><Icon size={16}/></div><div><div className="text-sm font-semibold text-slate-800 dark:text-slate-100">{item.title}</div><p className="mt-0.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{item.text}</p></div></div>})}</div>
    </Card>
    <Card><SectionTitle title="Динамика среднего балла" subtitle="Недельные значения и линейный тренд"/><TrendChart grades={grades}/></Card>
    <Card><SectionTitle title="Карта учебной активности" subtitle="Нажмите на день, чтобы увидеть сводку"/><Heatmap grades={grades}/></Card>
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <Card><SectionTitle title="Средний балл по урокам" subtitle="Сравнение нагрузки в течение дня"/><BarChart items={lessonStats}/></Card>
      <Card><SectionTitle title="По дням недели" subtitle="Средневзвешенный балл"/><BarChart items={weekdayStats}/></Card>
    </div>
    <Card>
      <SectionTitle title="Посещаемость ↔ оценки" subtitle="Сопоставление контрольных и крупных работ"/>
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-emerald-50 p-3 dark:bg-emerald-500/10"><div className="text-xs text-emerald-700 dark:text-emerald-300">При посещении</div><div className="mt-1 text-2xl font-semibold tabular-nums text-emerald-800 dark:text-emerald-200">{fmt(weightedAverage(controlPresent))}</div><div className="text-[11px] text-emerald-700/70 dark:text-emerald-300/70">{controlPresent.length} работ</div></div>
        <div className="rounded-xl bg-amber-50 p-3 dark:bg-amber-500/10"><div className="text-xs text-amber-700 dark:text-amber-300">После пропусков</div><div className="mt-1 text-2xl font-semibold tabular-nums text-amber-800 dark:text-amber-200">{controlAbsent.length?fmt(weightedAverage(controlAbsent)):"—"}</div><div className="text-[11px] text-amber-700/70 dark:text-amber-300/70">{controlAbsent.length} работ</div></div>
      </div>
      <p className="mt-3 text-[11px] leading-relaxed text-slate-400">Это описательная статистика по имеющимся записям, а не доказательство причинно-следственной связи. Для устойчивого вывода нужна большая выборка.</p>
    </Card>
  </div>;
}

function SubjectCard({ subject, stats, onClick }) {
  const risk=stats.avg<3.6;
  const action=stats.avg>=4.5?"Запас по оценке":stats.best===0?"Цель уже достигнута":`+${stats.best??"много"} пятёрок ×1`;
  return <button onClick={onClick} className="w-full rounded-2xl border border-slate-200/80 bg-white p-4 text-left shadow-[0_1px_2px_rgba(15,23,42,.03)] transition active:scale-[.99] dark:border-slate-800 dark:bg-slate-900">
    <div className="flex items-start justify-between gap-3"><div className="flex min-w-0 items-center gap-3"><span className="h-9 w-1 shrink-0 rounded-full" style={{background:subject.color}}/><div className="min-w-0"><div className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">{subject.name}</div><div className="mt-0.5 text-[11px] text-slate-400">{stats.list.length} оценок · {subject.group}</div></div></div><div className="text-right"><div className="text-xl font-semibold tabular-nums text-slate-900 dark:text-white">{fmt(stats.avg)}</div><div className="text-[10px] text-slate-400">прогноз: {stats.mark}</div></div></div>
    <div className="mt-3 flex items-center justify-between"><span className={`rounded-full px-2.5 py-1 text-[10px] font-medium ${risk?"bg-rose-50 text-rose-600 dark:bg-rose-500/10":"bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-300"}`}>{action}</span><Sparkline values={stats.recent} color={subject.color}/></div>
  </button>;
}
function SubjectDetail({ subject, grades, threshold, onClose }) {
  const [weightFilter,setWeightFilter]=useState("all");
  const [query,setQuery]=useState("");
  const stats=subjectStats(subject.id,grades,threshold);
  const list=stats.list.filter((g)=>(weightFilter==="all"||String(g.originalWeight??g.weight)===weightFilter)&&(`${g.topic} ${g.comment}`.toLowerCase().includes(query.toLowerCase()))).sort((a,b)=>b.date.localeCompare(a.date));
  const targets=[4,4.5,5];
  return <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-50 p-4 dark:bg-slate-950">
    <div className="mx-auto max-w-xl space-y-4 pb-8">
      <div className="flex items-center justify-between"><button onClick={onClose} className="flex items-center gap-1 text-sm text-slate-500"><ChevronRight className="rotate-180" size={17}/> Назад</button><span className="text-xs text-slate-400">Детали предмета</span></div>
      <div className="flex items-center justify-between"><div><h2 className="text-2xl font-semibold tracking-tight">{subject.name}</h2><p className="mt-1 text-xs text-slate-500">{stats.list.length} оценок · текущая четверть</p></div><div className="text-right"><div className="text-3xl font-semibold tabular-nums">{fmt(stats.avg)}</div><div className="text-xs text-slate-500">итог: {stats.mark}</div></div></div>
      <Card><SectionTitle title="Распределение оценок"/><Donut grades={stats.list}/></Card>
      <Card>
        <SectionTitle title="Матрица исправления" subtitle="Сколько пятёрок ×1 нужно добавить для цели"/>
        <div className="overflow-hidden rounded-xl border border-slate-100 dark:border-slate-800"><table className="w-full text-xs"><thead className="bg-slate-50 text-slate-500 dark:bg-slate-800"><tr><th className="p-2 text-left font-medium">Цель</th><th className="p-2 text-right font-medium">×1</th><th className="p-2 text-right font-medium">×2</th><th className="p-2 text-right font-medium">×3</th></tr></thead><tbody>{targets.map((target)=><tr key={target} className="border-t border-slate-100 dark:border-slate-800"><td className="p-2 font-semibold">{target.toFixed(1)}</td>{[1,2,3].map((w)=><td key={w} className="p-2 text-right tabular-nums">{neededGrades(stats.list,target,w,5)??"100+"}</td>)}</tr>)}</tbody></table></div>
        <p className="mt-2 text-[10px] text-slate-400">Расчёт предполагает добавление новых оценок и не учитывает школьные ограничения на число работ.</p>
      </Card>
      <Card><SectionTitle title="Хронология оценок" subtitle="Фильтр по весу и поиск по теме"/><div className="flex gap-2"><select value={weightFilter} onChange={(e)=>setWeightFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-2 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"><option value="all">Все веса</option><option value="1">Вес ×1</option><option value="2">Вес ×2</option><option value="3">Вес ×3</option><option value="4">Вес ×4</option></select><input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Поиск по теме..." className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs outline-none dark:border-slate-700 dark:bg-slate-800"/></div>
        <div className="mt-3 divide-y divide-slate-100 dark:divide-slate-800">{list.map((g)=><div key={g.id} className="flex items-start justify-between gap-3 py-3"><div className="min-w-0"><div className="text-sm font-medium">{g.topic}</div><div className="mt-1 text-[11px] text-slate-400">{dateOf(g.date).toLocaleDateString("ru-RU")} · {WEIGHT_LABELS[g.originalWeight ?? g.weight]} · урок {g.lesson}</div><div className="mt-1 text-xs text-slate-500">{g.comment}</div></div><span className={`rounded-lg px-2.5 py-1 text-sm font-semibold tabular-nums ${g.grade>=5?"bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10":g.grade===4?"bg-slate-100 text-slate-700 dark:bg-slate-800":"bg-amber-50 text-amber-700 dark:bg-amber-500/10"}`}>{g.grade}</span></div>)}</div>
      </Card>
    </div>
  </div>;
}
function SubjectsTab({ grades, thresholds, onOpen, subjectsList = SUBJECTS }) {
  const [sort,setSort]=useState("avg");
  const subjects=useMemo(()=>subjectsList.map((s)=>({subject:s,stats:subjectStats(s.id,grades,thresholds[s.id]??4.5)})).sort((a,b)=>{
    if(sort==="risk") return Math.abs(4.5-a.stats.avg)-Math.abs(4.5-b.stats.avg);
    if(sort==="growth") return (a.stats.best??999)-(b.stats.best??999);
    if(sort==="name") return a.subject.name.localeCompare(b.subject.name,"ru");
    return b.stats.avg-a.stats.avg;
  }),[grades,thresholds,sort,subjectsList]);
  return <div className="space-y-4"><div><h1 className="text-2xl font-semibold tracking-tight">Предметы</h1><p className="mt-1 text-sm text-slate-500">Детальная картина по каждой дисциплине</p></div><div className="flex gap-2 overflow-x-auto pb-1">{[{v:"avg",l:"По баллу"},{v:"risk",l:"Зона риска"},{v:"growth",l:"Точка роста"},{v:"name",l:"А–Я"}].map((x)=><button key={x.v} onClick={()=>setSort(x.v)} className={`shrink-0 rounded-full px-3 py-2 text-xs font-medium ${sort===x.v?"bg-slate-900 text-white dark:bg-white dark:text-slate-900":"bg-white text-slate-500 ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800"}`}>{x.l}</button>)}</div><div className="space-y-3">{subjects.map(({subject,stats})=><SubjectCard key={subject.id} subject={subject} stats={stats} onClick={()=>onOpen(subject)}/>)}</div></div>;
}

function SimulatorTab({ grades, thresholds, subjectsList = SUBJECTS }) {
  const [subjectId,setSubjectId]=useState(subjectsList[0]?.id || "");
  const [virtual,setVirtual]=useState([]);
  const [replacements,setReplacements]=useState({});
  const [target,setTarget]=useState(4.5);
  const subject=subjectsList.find((s)=>s.id===subjectId);
  const real=grades.filter((g)=>g.subjectId===subjectId);
  const adjusted=real.map((g)=>({...g,grade:replacements[g.id]??g.grade}));
  const before=weightedAverage(real), after=weightedAverage([...adjusted,...virtual]);
  const add=(grade,weight)=>{setVirtual((prev)=>[...prev,{id:`virtual-${Date.now()}-${Math.random()}`,subjectId,grade,weight,date:"Виртуально",topic:"Симуляция"}]);};
  const autoPick=()=>{
    const count=neededGrades([...adjusted,...virtual],target,1,5);
    if(count===null)return;
    setVirtual((prev)=>[...prev,...Array.from({length:count},(_,i)=>({id:`auto-${Date.now()}-${i}`,subjectId,grade:5,weight:1,date:"Виртуально",topic:"Автоподбор"}))]);
  };
  const reset=()=>{setVirtual([]);setReplacements({});};
  return <div className="space-y-4">
    <div><h1 className="text-2xl font-semibold tracking-tight">Симулятор</h1><p className="mt-1 text-sm text-slate-500">Проверь, как будущие оценки повлияют на результат</p></div>
    <Card><label className="mb-2 block text-xs font-medium text-slate-500">Предмет</label><select value={subjectId} onChange={(e)=>{setSubjectId(e.target.value);reset();}} className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm dark:border-slate-700 dark:bg-slate-800">{subjectsList.map((s)=><option key={s.id} value={s.id}>{s.name}</option>)}</select></Card>
    <div className="grid grid-cols-2 gap-3"><Card><div className="text-xs text-slate-500">Было</div><div className="mt-1 text-2xl font-semibold tabular-nums">{fmt(before)}</div><div className="text-[11px] text-slate-400">оценка {finalMark(before,thresholds[subjectId]??4.5)}</div></Card><Card><div className="text-xs text-slate-500">Станет</div><div className="mt-1 text-2xl font-semibold tabular-nums text-indigo-600">{fmt(after)}</div><div className="text-[11px] text-slate-400">оценка {finalMark(after,thresholds[subjectId]??4.5)}</div></Card></div>
    <Card><SectionTitle title="Добавить виртуальную оценку" subtitle="Нажатие мгновенно обновляет расчёт"/><div className="grid grid-cols-3 gap-2">{[ [5,1],[5,2],[5,3],[4,2],[4,1],[3,1],[3,2],[2,1],[2,2] ].map(([grade,weight])=><button key={`${grade}-${weight}`} onClick={()=>add(grade,weight)} className="rounded-xl border border-slate-200 bg-white py-3 text-sm font-semibold tabular-nums transition active:scale-95 dark:border-slate-700 dark:bg-slate-800">{grade} <span className="text-xs font-normal text-slate-400">×{weight}</span></button>)}</div></Card>
    <Card><SectionTitle title="Автоподбор на цель"/><div className="flex items-center gap-3"><select value={target} onChange={(e)=>setTarget(Number(e.target.value))} className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm dark:border-slate-700 dark:bg-slate-800"><option value="4">На 4.00</option><option value="4.5">На 4.50</option><option value="5">На 5.00</option></select><button onClick={autoPick} className="rounded-xl bg-slate-900 px-4 py-3 text-xs font-semibold text-white dark:bg-white dark:text-slate-900">Подобрать 5 ×1</button></div><p className="mt-2 text-[11px] text-slate-400">Добавляется минимальное целое число виртуальных пятёрок с весом ×1.</p></Card>
    <Card><SectionTitle title="Исправление оценок" subtitle="Симуляция пересдачи — исходные данные не меняются"/><div className="space-y-2">{real.filter((g)=>g.grade<=3).map((g)=><div key={g.id} className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 p-3 dark:bg-slate-800"><div className="min-w-0"><div className="truncate text-xs font-medium">{g.topic}</div><div className="text-[10px] text-slate-400">{g.date} · исходная оценка {g.grade}</div></div><div className="flex gap-1">{[4,5].map((v)=><button key={v} onClick={()=>setReplacements((p)=>({...p,[g.id]:p[g.id]===v?undefined:v}))} className={`rounded-lg px-3 py-2 text-xs font-semibold ${replacements[g.id]===v?"bg-indigo-600 text-white":"bg-white text-slate-600 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-700"}`}>{v}</button>)}</div></div>)}{!real.some((g)=>g.grade<=3)&&<p className="text-xs text-slate-400">В этом предмете нет оценок 2 или 3 для пересдачи.</p>}</div></Card>
    <Card><div className="flex items-center justify-between"><div><div className="text-sm font-semibold">Виртуальные изменения</div><div className="mt-1 text-xs text-slate-500">{virtual.length} добавлено · {Object.values(replacements).filter(Boolean).length} пересдач</div></div><button onClick={reset} className="flex items-center gap-1 text-xs text-slate-500"><RotateCcw size={13}/> Сбросить</button></div>{virtual.length>0&&<div className="mt-3 space-y-2">{virtual.map((g)=><div key={g.id} className="flex items-center justify-between text-xs"><span className="text-slate-500">{g.topic}</span><span className="font-semibold tabular-nums">{g.grade} ×{g.weight} <button onClick={()=>setVirtual((p)=>p.filter((x)=>x.id!==g.id))} className="ml-2 text-rose-500">Убрать</button></span></div>)}</div>}</Card>
  </div>;
}


const WEEKDAYS = [
  { id: "Пн", label: "Понедельник" },
  { id: "Вт", label: "Вторник" },
  { id: "Ср", label: "Среда" },
  { id: "Чт", label: "Четверг" },
  { id: "Пт", label: "Пятница" },
  { id: "Сб", label: "Суббота" }
];

const TIMETABLE = {
  Пн: [
    { time: "08:30", end: "09:15", subjectId: "math", room: "214", topic: "Тригонометрические уравнения", homework: "Решить № 12–16, повторить формулы", control: false },
    { time: "09:25", end: "10:10", subjectId: "russian", room: "108", topic: "Сложные предложения", homework: "Выполнить упражнение 148", control: false },
    { time: "10:25", end: "11:10", subjectId: "physics", room: "306", topic: "Закон сохранения энергии", homework: "Задачи 4 и 5 на странице 92", control: true },
    { time: "11:20", end: "12:05", subjectId: "history", room: "201", topic: "Внешняя политика XIX века", homework: "Подготовить краткий конспект", control: false },
    { time: "12:20", end: "13:05", subjectId: "english", room: "112", topic: "Opinion essay", homework: "Написать вступление и 2 аргумента", control: false }
  ],
  Вт: [
    { time: "08:30", end: "09:15", subjectId: "geometry", room: "214", topic: "Сечения многогранников", homework: "Задачи 6–8", control: false },
    { time: "09:25", end: "10:10", subjectId: "chemistry", room: "310", topic: "Растворы и массовая доля", homework: "Решить 3 задачи", control: false },
    { time: "10:25", end: "11:10", subjectId: "math", room: "214", topic: "Параметры", homework: "Разобрать пример с доски", control: true },
    { time: "11:20", end: "12:05", subjectId: "literature", room: "105", topic: "Роман Достоевского", homework: "Подготовить тезисы к обсуждению", control: false },
    { time: "12:20", end: "13:05", subjectId: "biology", room: "308", topic: "Экосистемы", homework: "Повторить термины § 18", control: false },
    { time: "13:15", end: "14:00", subjectId: "informatics", room: "401", topic: "Алгоритмы и сложность", homework: "Написать 2 алгоритма", control: false }
  ],
  Ср: [
    { time: "08:30", end: "09:15", subjectId: "physics", room: "306", topic: "Механическая мощность", homework: "Задачи 1–3", control: false },
    { time: "09:25", end: "10:10", subjectId: "russian", room: "108", topic: "Пунктуационный анализ", homework: "Выполнить тестовый вариант", control: true },
    { time: "10:25", end: "11:10", subjectId: "math", room: "214", topic: "Тригонометрия: преобразования", homework: "Номера 20, 22, 24", control: false },
    { time: "11:20", end: "12:05", subjectId: "english", room: "112", topic: "Listening practice", homework: "Выучить 15 слов", control: false },
    { time: "12:20", end: "13:05", subjectId: "history", room: "201", topic: "Культура России XIX века", homework: "Повторить даты и персоналии", control: false }
  ],
  Чт: [
    { time: "08:30", end: "09:15", subjectId: "geometry", room: "214", topic: "Векторы в пространстве", homework: "Задачи 11–14", control: false },
    { time: "09:25", end: "10:10", subjectId: "chemistry", room: "310", topic: "Окислительно-восстановительные реакции", homework: "Расставить коэффициенты в 5 уравнениях", control: true },
    { time: "10:25", end: "11:10", subjectId: "biology", room: "308", topic: "Естественный отбор", homework: "Составить схему", control: false },
    { time: "11:20", end: "12:05", subjectId: "literature", room: "105", topic: "Анализ эпизода", homework: "Подобрать цитаты", control: false },
    { time: "12:20", end: "13:05", subjectId: "informatics", room: "401", topic: "Файловые системы", homework: "Практическое задание 7", control: false },
    { time: "13:15", end: "14:00", subjectId: "math", room: "214", topic: "Проблемы с параметрами", homework: "Повторить типовые методы", control: false }
  ],
  Пт: [
    { time: "08:30", end: "09:15", subjectId: "russian", room: "108", topic: "Средства выразительности", homework: "Подготовить мини-сочинение", control: false },
    { time: "09:25", end: "10:10", subjectId: "physics", room: "306", topic: "Электрическое поле", homework: "Задачи 8–10", control: false },
    { time: "10:25", end: "11:10", subjectId: "history", room: "201", topic: "Реформы второй половины XIX века", homework: "Повторить параграф", control: false },
    { time: "11:20", end: "12:05", subjectId: "math", room: "214", topic: "Пробный вариант", homework: "Разобрать ошибки варианта", control: true },
    { time: "12:20", end: "13:05", subjectId: "english", room: "112", topic: "Speaking: education", homework: "Подготовить монолог", control: false }
  ],
  Сб: [
    { time: "09:00", end: "09:45", subjectId: "geometry", room: "214", topic: "Решение задач повышенной сложности", homework: "Повторить теоремы", control: false },
    { time: "09:55", end: "10:40", subjectId: "informatics", room: "401", topic: "Практикум по алгоритмам", homework: "Завершить практическую работу", control: false },
    { time: "10:55", end: "11:40", subjectId: "biology", room: "308", topic: "Обобщение по генетике", homework: "Решить тренировочный тест", control: false }
  ]
};

function readStored(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}
function writeStored(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { console.warn("Не удалось сохранить данные:", e); }
}

function Pomodoro({ onClose }) {
  const [seconds, setSeconds] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [mode, setMode] = useState("focus");
  useEffect(() => {
    if (!running) return undefined;
    const timer = window.setInterval(() => {
      setSeconds((value) => {
        if (value <= 1) {
          window.clearInterval(timer);
          setRunning(false);
          try { window.Telegram?.WebApp?.HapticFeedback?.notificationOccurred?.("success"); } catch {}
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running]);
  const chooseMode = (next) => {
    setMode(next);
    setRunning(false);
    setSeconds(next === "focus" ? 25 * 60 : 5 * 60);
  };
  const total = mode === "focus" ? 25 * 60 : 5 * 60;
  const progress = (total - seconds) / total;
  return <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/45 p-5 backdrop-blur-sm">
    <div className="w-full max-w-sm rounded-3xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between"><div className="text-sm font-semibold">Фокус-сессия</div><button onClick={onClose} className="rounded-lg p-2 text-slate-400"><X size={18}/></button></div>
      <div className="mt-5 flex justify-center">
        <div className="relative flex h-52 w-52 items-center justify-center">
          <svg viewBox="0 0 200 200" className="absolute inset-0 -rotate-90"><circle cx="100" cy="100" r="87" fill="none" stroke="currentColor" opacity=".08" strokeWidth="8"/><circle cx="100" cy="100" r="87" fill="none" stroke="#718CF3" strokeWidth="8" strokeLinecap="round" strokeDasharray={`${2*Math.PI*87}`} strokeDashoffset={`${2*Math.PI*87*(1-progress)}`}/></svg>
          <div className="text-center"><div className="text-4xl font-semibold tabular-nums">{String(Math.floor(seconds/60)).padStart(2,"0")}:{String(seconds%60).padStart(2,"0")}</div><div className="mt-1 text-xs text-slate-400">{mode==="focus"?"Время сосредоточиться":"Небольшой перерыв"}</div></div>
        </div>
      </div>
      <div className="mt-4 flex justify-center gap-2"><button onClick={()=>chooseMode("focus")} className={`rounded-full px-3 py-2 text-xs ${mode==="focus"?"bg-indigo-600 text-white":"bg-slate-100 text-slate-500 dark:bg-slate-800"}`}>Фокус · 25 мин</button><button onClick={()=>chooseMode("break")} className={`rounded-full px-3 py-2 text-xs ${mode==="break"?"bg-indigo-600 text-white":"bg-slate-100 text-slate-500 dark:bg-slate-800"}`}>Перерыв · 5 мин</button></div>
      <div className="mt-4 flex gap-2"><button onClick={()=>setRunning((v)=>!v)} disabled={seconds===0} className="flex-1 rounded-xl bg-slate-900 py-3 text-sm font-semibold text-white disabled:opacity-40 dark:bg-white dark:text-slate-900">{running?"Пауза":seconds===0?"Завершено":"Старт"}</button><button onClick={()=>{setRunning(false);setSeconds(total);}} className="rounded-xl border border-slate-200 px-4 text-slate-500 dark:border-slate-700"><RotateCcw size={17}/></button></div>
    </div>
  </div>;
}

function ScheduleTab({ subjectsList = SUBJECTS, currentGrades = [] }) {
  const todayIndex = (new Date().getDay() + 6) % 7;
  const initialDay = WEEKDAYS[todayIndex]?.id || "Пн";
  const [day, setDay] = useState(initialDay);
  const [completed, setCompleted] = useState(() => readStored("school-homework-v1", {}));
  const [timerOpen, setTimerOpen] = useState(false);
  useEffect(() => writeStored("school-homework-v1", completed), [completed]);
  const lessons = TIMETABLE[day] || [];
  const toggle = (key) => setCompleted((prev) => ({...prev, [key]: !prev[key]}));
  const doneCount = lessons.filter((lesson, i) => completed[`${day}-${i}`]).length;
  return <div className="space-y-4">
    <div><h1 className="text-2xl font-semibold tracking-tight">Расписание</h1><p className="mt-1 text-sm text-slate-500">Уроки, задания и время на фокус</p></div>
    <div className="grid grid-cols-6 gap-1.5">{WEEKDAYS.map((d) => {
      const count = (TIMETABLE[d.id] || []).filter((x) => x.control).length;
      return <button key={d.id} onClick={() => setDay(d.id)} className={`relative rounded-xl py-3 text-center ${day===d.id?"bg-slate-900 text-white dark:bg-white dark:text-slate-900":"bg-white text-slate-500 ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800"}`}><div className="text-xs font-semibold">{d.id}</div><div className={`mt-1 text-[9px] ${day===d.id?"text-white/60 dark:text-slate-500":"text-slate-400"}`}>{(TIMETABLE[d.id]||[]).length} ур.</div>{count>0&&<i className={`absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full ${day===d.id?"bg-amber-300":"bg-amber-500"}`}/>}</button>;
    })}</div>
    <Card>
      <div className="flex items-center justify-between"><div><div className="text-sm font-semibold">{WEEKDAYS.find((d)=>d.id===day)?.label}</div><div className="mt-1 text-xs text-slate-400">{doneCount} из {lessons.length} заданий отмечено</div></div><div className="text-right text-xs font-medium tabular-nums text-slate-500">{lessons.length?Math.round(doneCount/lessons.length*100):0}%</div></div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"><div className="h-full rounded-full bg-emerald-500 transition-all" style={{width:`${lessons.length?doneCount/lessons.length*100:0}%`}}/></div>
    </Card>
    <div className="space-y-3">{lessons.map((lesson,i)=>{
      const subject=subjectsList.find((s)=>s.id===lesson.subjectId);
      const key=`${day}-${i}`;
      const isDone=!!completed[key];
      const gradeDates=currentGrades.filter((g)=>g.subjectId===lesson.subjectId).map((g)=>g.date).sort();
      const lastDate=gradeDates.at(-1);
      const daysSince=lastDate?(dateOf("2026-12-09")-dateOf(lastDate))/86400000:99;
      const risk=daysSince>=14;
      return <Card key={key} className={isDone?"opacity-70":""}>
        <div className="flex gap-3">
          <div className="w-12 shrink-0 pt-0.5 text-center"><div className="text-sm font-semibold tabular-nums">{lesson.time}</div><div className="mt-1 text-[10px] text-slate-400">{lesson.end}</div><div className="mt-2 text-[10px] text-slate-400">Каб. {lesson.room}</div></div>
          <div className="min-w-0 flex-1 border-l border-slate-100 pl-3 dark:border-slate-800">
            <div className="flex items-start justify-between gap-2"><div className="min-w-0"><div className="text-sm font-semibold">{subject?.name}</div><div className="mt-1 text-xs text-slate-500">{lesson.topic}</div></div>{lesson.control&&<span className="shrink-0 rounded-full bg-amber-50 px-2 py-1 text-[10px] font-medium text-amber-700 dark:bg-amber-500/10 dark:text-amber-300">Контрольная</span>}</div>
            {risk&&<div className="mt-2 flex items-center gap-1.5 text-[10px] text-amber-600 dark:text-amber-300"><AlertTriangle size={12}/> Давно не было оценок по предмету</div>}
            <div className="mt-3 rounded-xl bg-slate-50 p-3 dark:bg-slate-800/80"><div className="flex items-start gap-2"><button onClick={()=>toggle(key)} className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${isDone?"border-emerald-500 bg-emerald-500 text-white":"border-slate-300 dark:border-slate-600"}`}>{isDone&&<Check size={11}/>}</button><div className="min-w-0 flex-1"><div className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">Домашнее задание</div><div className={`mt-1 text-xs leading-relaxed ${isDone?"text-slate-400 line-through":"text-slate-700 dark:text-slate-200"}`}>{lesson.homework}</div></div></div><button onClick={()=>setTimerOpen(true)} className="ml-6 mt-3 inline-flex items-center gap-1.5 text-[11px] font-medium text-indigo-600 dark:text-indigo-400"><Clock3 size={13}/> Запустить фокус · 25 мин</button></div>
          </div>
        </div>
      </Card>;
    })}</div>
    {timerOpen&&<Pomodoro onClose={()=>setTimerOpen(false)}/>}
  </div>;
}

function SettingsTab({ thresholds, setThresholds, weights, setWeights, goal, setGoal, grades, subjectsList = SUBJECTS }) {
  const avg=weightedAverage(grades);
  const [reportOpen,setReportOpen]=useState(false);
  const [subjectThreshold,setSubjectThreshold]=useState(subjectsList[0]?.id || "");
  const [globalThreshold,setGlobalThreshold]=useState("4.50");
  const [notice,setNotice]=useState("");
  const goalProgress=goal>0?clamp(avg/goal*100,0,100):0;
  const reportText=`SCHOOL PULSE · ОТЧЁТ ЗА ЧЕТВЕРТЬ\nСредневзвешенный балл: ${fmt(avg)}\nКачество знаний: ${qualityIndex(grades).toFixed(1)}%\nСтабильность: ${stabilityIndex(grades).toFixed(0)}%\nКоличество оценок: ${grades.length}\nСформировано: ${new Date().toLocaleDateString("ru-RU")}`;
  const exportCsv=()=>{
    const rows=[["Предмет","Дата","Оценка","Вес","Тема","Комментарий","Посещаемость"],...grades.map((g)=>[subjectsList.find((s)=>s.id===g.subjectId)?.name,g.date,g.grade,g.weight,g.topic,g.comment,g.attendance])];
    const csv=rows.map((row)=>row.map((v)=>`"${String(v??"").replaceAll('"','""')}"`).join(";")).join("\n");
    const blob=new Blob(["\uFEFF"+csv],{type:"text/csv;charset=utf-8"});
    const url=URL.createObjectURL(blob);
    const a=document.createElement("a");a.href=url;a.download="school-pulse-grades.csv";a.click();URL.revokeObjectURL(url);
    setNotice("CSV-файл подготовлен.");
  };
  const shareReport=async()=>{
    try {
      if(navigator.share) await navigator.share({title:"School Pulse — отчёт",text:reportText});
      else if(navigator.clipboard){await navigator.clipboard.writeText(reportText);setNotice("Текст отчёта скопирован.");}
      else {setReportOpen(true);}
    } catch (e) { if(e?.name!=="AbortError") setNotice("Не удалось открыть системное меню отправки."); }
  };
  return <div className="space-y-4">
    <div><h1 className="text-2xl font-semibold tracking-tight">Настройки</h1><p className="mt-1 text-sm text-slate-500">Правила расчёта, цели и экспорт данных</p></div>
    <Card>
      <SectionTitle title="Порог итоговой оценки" subtitle="Общий порог и индивидуальные исключения"/>
      <label className="mb-1.5 block text-xs text-slate-500">Глобальный ориентир для пятёрки</label>
      <div className="flex gap-2"><select value={globalThreshold} onChange={(e)=>{setGlobalThreshold(e.target.value);setThresholds((p)=>Object.fromEntries(subjectsList.map((s)=>[s.id,Number(e.target.value)])));}} className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800"><option value="4.50">4.50</option><option value="4.60">4.60</option><option value="4.65">4.65</option><option value="4.75">4.75</option></select><button onClick={()=>setThresholds(Object.fromEntries(subjectsList.map((s)=>[s.id,Number(globalThreshold)])))} className="rounded-xl bg-slate-900 px-3 text-xs font-semibold text-white dark:bg-white dark:text-slate-900">Применить ко всем</button></div>
      <div className="mt-4 grid grid-cols-[1fr_110px] gap-2"><select value={subjectThreshold} onChange={(e)=>setSubjectThreshold(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs dark:border-slate-700 dark:bg-slate-800">{subjectsList.map((s)=><option key={s.id} value={s.id}>{s.name}</option>)}</select><select value={thresholds[subjectThreshold]??4.5} onChange={(e)=>setThresholds((p)=>({...p,[subjectThreshold]:Number(e.target.value)}))} className="rounded-xl border border-slate-200 bg-white px-2 py-2.5 text-xs dark:border-slate-700 dark:bg-slate-800"><option value="4.5">4.50</option><option value="4.6">4.60</option><option value="4.65">4.65</option><option value="4.75">4.75</option></select></div>
      <p className="mt-2 text-[10px] text-slate-400">Индивидуальный порог используется в прогнозе оценки выбранного предмета. Реальные школьные правила могут отличаться.</p>
    </Card>
    <Card>
      <SectionTitle title="Коэффициенты работ" subtitle="Настройка весов для новых расчётов"/>
      <div className="space-y-3">{[{key:"1",label:"Устный ответ / ДЗ"},{key:"2",label:"Самостоятельная"},{key:"3",label:"Контрольная"},{key:"4",label:"Итоговая"}].map((item)=> <div key={item.key} className="flex items-center justify-between gap-3"><div><div className="text-xs font-medium">{item.label}</div><div className="text-[10px] text-slate-400">Стандартный вес ×{item.key}</div></div><select value={weights[item.key]} onChange={(e)=>setWeights((p)=>({...p,[item.key]:Number(e.target.value)}))} className="w-20 rounded-lg border border-slate-200 bg-white px-2 py-2 text-xs dark:border-slate-700 dark:bg-slate-800">{[1,2,3,4,5].map((n)=><option key={n} value={n}>×{n}</option>)}</select></div>)}</div>
      <p className="mt-3 text-[10px] text-slate-400">Настройки сохраняются на этом устройстве. В демонстрационной версии исходные оценки сохраняют свои веса; коэффициенты применяются как пользовательская конфигурация для последующего подключения к реальным данным.</p>
    </Card>
    <Card>
      <SectionTitle title="Цель на четверть" subtitle="Следи за приближением к желаемому среднему"/>
      <div className="flex items-center gap-3"><div className="flex-1"><div className="text-xs text-slate-500">Целевой средний балл</div><div className="mt-1 text-2xl font-semibold tabular-nums">{Number(goal).toFixed(2)}</div></div><input aria-label="Целевой средний балл" type="range" min="3" max="5" step=".05" value={goal} onChange={(e)=>setGoal(Number(e.target.value))} className="w-1/2 accent-indigo-500"/></div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"><div className="h-full rounded-full bg-indigo-500" style={{width:`${goalProgress}%`}}/></div>
      <div className="mt-2 flex justify-between text-[11px] text-slate-400"><span>Текущий: {fmt(avg)}</span><span>{goalProgress.toFixed(0)}% от цели</span></div>
    </Card>
    <Card>
      <SectionTitle title="Отчёт и экспорт" subtitle="Поделиться результатами или сохранить таблицу"/>
      <div className="grid grid-cols-2 gap-2"><button onClick={()=>setReportOpen(true)} className="rounded-xl bg-slate-900 px-3 py-3 text-xs font-semibold text-white dark:bg-white dark:text-slate-900">Сгенерировать отчёт</button><button onClick={exportCsv} className="rounded-xl border border-slate-200 px-3 py-3 text-xs font-semibold dark:border-slate-700">Экспорт CSV</button></div>
      {notice&&<p className="mt-3 text-xs text-emerald-600">{notice}</p>}
    </Card>
    {reportOpen&&<div className="fixed inset-0 z-[65] flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4"><div className="w-full max-w-sm rounded-3xl bg-white p-5 shadow-2xl dark:bg-slate-900">
      <div className="flex items-center justify-between"><span className="text-xs font-semibold uppercase tracking-[.18em] text-indigo-500">School Pulse</span><button onClick={()=>setReportOpen(false)} className="rounded-lg p-2 text-slate-400"><X size={18}/></button></div>
      <div className="mt-5"><div className="text-xs text-slate-400">УЧЕБНЫЙ ОТЧЁТ · ТЕКУЩАЯ ЧЕТВЕРТЬ</div><div className="mt-2 text-4xl font-semibold tabular-nums">{fmt(avg)}</div><div className="text-xs text-slate-500">средневзвешенный балл</div></div>
      <div className="mt-5 grid grid-cols-2 gap-2">{[{label:"Качество",value:`${qualityIndex(grades).toFixed(1)}%`},{label:"Стабильность",value:`${stabilityIndex(grades).toFixed(0)}%`},{label:"Оценок",value:grades.length},{label:"Цель",value:Number(goal).toFixed(2)}].map((x)=><div key={x.label} className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800"><div className="text-[10px] text-slate-400">{x.label}</div><div className="mt-1 text-lg font-semibold tabular-nums">{x.value}</div></div>)}</div>
      <div className="mt-4 text-[10px] text-slate-400">Сформировано {new Date().toLocaleDateString("ru-RU")} · Демонстрационные данные</div>
      <button onClick={shareReport} className="mt-4 w-full rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white">Поделиться отчётом</button>
    </div></div>}
  </div>;
}

const NAV = [
  {id:"pulse",label:"Пульс",icon:Activity},
  {id:"subjects",label:"Предметы",icon:BookOpen},
  {id:"simulator",label:"Симулятор",icon:FlaskConical},
  {id:"schedule",label:"Расписание",icon:CalendarDays},
  {id:"settings",label:"Настройки",icon:GraduationCap}
];

export default function App() {
  const {tgTheme,haptic,showBack}=useTelegram();
  const [tab,setTab]=useState("pulse");
  const [detail,setDetail]=useState(null);
  const [quarter,setQuarter]=useState("current");
  const [imported, setImported] = useState(() => readStored("school-pulse-import-v1", null));
  const activeSubjects = Array.isArray(imported?.subjects) && imported.subjects.length ? imported.subjects : SUBJECTS;
  const activeSeeds = imported?.seeds && typeof imported.seeds === "object" ? imported.seeds : SUBJECT_SEEDS;
  const allGrades = useMemo(() => buildGrades(activeSubjects, activeSeeds), [activeSubjects, activeSeeds]);
  const currentGrades = useMemo(() => allGrades.filter((g) => g.quarter === "Текущая"), [allGrades]);

  const [thresholds,setThresholds]=useState(()=> {
    const defaults=Object.fromEntries(SUBJECTS.map((s)=>[s.id,s.target]));
    return {...defaults,...readStored("school-thresholds-v1", {})};
  });
  const [weights,setWeights]=useState(()=>({...{"1":1,"2":2,"3":3,"4":4},...readStored("school-weights-v1",{})}));
  const [goal,setGoal]=useState(()=>readStored("school-goal-v1",4.5));
  useEffect(()=>writeStored("school-thresholds-v1",thresholds),[thresholds]);
  useEffect(()=>writeStored("school-weights-v1",weights),[weights]);
  useEffect(()=>writeStored("school-goal-v1",goal),[goal]);
  useEffect(()=>{if(detail)return showBack(()=>setDetail(null));},[detail,showBack]);
  const rawGrades=quarter==="current"?currentGrades:allGrades;
  const grades=rawGrades.map((g)=>({...g, originalWeight:g.weight, weight:weights[String(g.weight)]??g.weight}));
  const handleJsonUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ""));
        const validSubjects = Array.isArray(parsed?.subjects) && parsed.subjects.every((s) => s && typeof s.id === "string" && typeof s.name === "string");
        const validSeeds = parsed?.seeds && typeof parsed.seeds === "object" && !Array.isArray(parsed.seeds);
        if (!validSubjects || !validSeeds) throw new Error("invalid format");
        writeStored("school-pulse-import-v1", parsed);
        setImported(parsed);
        setDetail(null);
        setTab("pulse");
        alert("Данные School Pulse успешно импортированы.");
      } catch {
        alert("Неверный формат JSON. Нужны массив subjects и объект seeds.");
      } finally {
        e.target.value = "";
      }
    };
    reader.onerror = () => alert("Не удалось прочитать файл.");
    reader.readAsText(file);
  };
  const changeTab=(id)=>{haptic("light");setDetail(null);setTab(id);};
  return <div className={`${tgTheme==="dark"?"dark":""} min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100`}>
    <div className="mx-auto min-h-screen max-w-3xl px-4 pb-28 pt-5">
      <header className="mb-5 flex items-center justify-between gap-3">
        <div><div className="flex items-center gap-2"><div className="rounded-xl bg-slate-900 p-2 text-white dark:bg-white dark:text-slate-900"><Activity size={17}/></div><span className="text-sm font-semibold tracking-tight">school<span className="text-indigo-500">pulse</span></span></div><p className="mt-2 text-xs text-slate-400">Личный учебный аналитик</p></div>
        <div className="flex flex-wrap items-center justify-end gap-2">
        <label className="cursor-pointer rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[10px] font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          Импорт JSON
          <input type="file" accept=".json,application/json" onChange={handleJsonUpload} className="hidden" />
        </label>
        <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900"><button onClick={()=>setQuarter("current")} className={`rounded-full px-3 py-1.5 text-[10px] font-medium ${quarter==="current"?"bg-slate-900 text-white dark:bg-white dark:text-slate-900":"text-slate-500"}`}>Текущая</button><button onClick={()=>setQuarter("all")} className={`rounded-full px-3 py-1.5 text-[10px] font-medium ${quarter==="all"?"bg-slate-900 text-white dark:bg-white dark:text-slate-900":"text-slate-500"}`}>2 четверти</button></div>
        </div>
      </header>
      {tab==="pulse"&&<PulseTab grades={grades} subjectsList={activeSubjects}/>}
      {tab==="subjects"&&<SubjectsTab grades={grades} thresholds={thresholds} subjectsList={activeSubjects} onOpen={(s)=>{haptic();setDetail(s);}}/>}
      {tab==="simulator"&&<SimulatorTab grades={grades} thresholds={thresholds} subjectsList={activeSubjects}/>}
      {tab==="schedule"&&<ScheduleTab subjectsList={activeSubjects} currentGrades={currentGrades}/>}
      {tab==="settings"&&<SettingsTab thresholds={thresholds} setThresholds={setThresholds} weights={weights} setWeights={setWeights} goal={goal} setGoal={setGoal} grades={grades} subjectsList={activeSubjects}/>}
      <footer className="mt-6 text-center text-[10px] text-slate-400">{imported ? "Импортированные данные" : "Демонстрационные данные"} · расчёты обновляются мгновенно</footer>
    </div>
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200/80 bg-white/95 px-2 pb-[max(env(safe-area-inset-bottom),8px)] pt-2 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/95"><div className="mx-auto flex max-w-xl items-center justify-around">{NAV.map((item)=>{const Icon=item.icon;return <button key={item.id} onClick={()=>changeTab(item.id)} className={`flex min-w-0 flex-1 flex-col items-center gap-1 rounded-xl py-1.5 text-[10px] font-medium ${tab===item.id?"text-indigo-600 dark:text-indigo-400":"text-slate-400"}`}><Icon size={19} strokeWidth={tab===item.id?2.4:1.8}/><span>{item.label}</span></button>})}</div></nav>
    {detail&&<SubjectDetail subject={detail} grades={grades} threshold={thresholds[detail.id]??4.5} onClose={()=>setDetail(null)}/>}
  </div>;
}
