import { createContext, useContext } from 'react'

export const Navigation = createContext(null)
export const useRouter = () => useContext(Navigation)
const activeModules = ['tasks', 'habits', 'calendar', 'focus', 'goals', 'fitness', 'sleep', 'nutrition', 'finance', 'projects', 'journal']
export const useOS = () => ({ userId: 'demo', activeModules })

function day(offset) {
  const d = new Date()
  d.setDate(d.getDate() - offset)
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-')
}

const days = Array.from({ length: 42 }, (_, i) => day(i))
const listOf = rows => ({ list: async () => rows })
export const supabase = { auth: { getUser: async () => ({ data: { user: { created_at: day(41) + 'T09:00:00' } } }) } }
export const profileRepo = { get: async () => ({
  calorie_goal: 2200, focus_goal_minutes: 150, sleep_goal_minutes: 480, workout_weekly_goal: 4,
}) }

const titles = ['Согласовать обложку', 'Записать интервью', 'Собрать черновик', 'Подготовить вопросы', 'Проверить звук', 'Выбрать музыку']
const tasks = days.flatMap((date, i) => titles.slice(0, i ? 1 + (i * 3) % 5 : 4).map((title, j) => {
  const done = i > 0 || j === 3
  return { id: date + j, project_id: 'p' + (j % 2), title, text: title, priority: ['high', 'medium', 'low'][j % 3],
    due_date: date, done, status: done ? 'done' : 'todo', completed_at: done ? date + 'T12:00:00' : null }
}))
export const tasksRepo = {
  ...listOf(tasks),
  async toggleComplete(id, done) {
    const index = tasks.findIndex(t => t.id === id)
    tasks[index] = { ...tasks[index], done: !done, status: done ? 'todo' : 'done',
      completed_at: done ? null : new Date().toISOString() }
    return tasks[index]
  },
}

const habits = ['Прогулка', 'Чтение', 'Растяжка'].map((name, id) => ({
  id: String(id), name, emoji: ['🌿', '📖', '🧘'][id], schedule: 'daily', color: ['#10b981', '#8b85ff', '#f59e0b'][id],
}))
const completed = habits.map((_, j) => days.filter((_, i) => i ? (i + j * 2) % 5 > 0 : j < 2))
export const habitsRepo = listOf(habits)
export const habitCompletionsRepo = {
  listAllByHabits: async () => ({ ...completed }),
  listTodayByHabits: async () => new Set(habits.filter(h => completed[h.id].includes(day(0))).map(h => h.id)),
  async toggleByDate(_, id, date = day(0)) {
    const add = !completed[id].includes(date)
    completed[id] = add ? [...completed[id], date] : completed[id].filter(d => d !== date)
    return add
  },
}

export const focusSessionsRepo = listOf(days.map((date, i) => ({
  date, type: 'focus', completed: true, duration_minutes: [100, 50, 125, 75, 150, 100, 25][i % 7],
})))
const meals = days.map((date, i) => ({ date, mealType: 'lunch', name: 'Обед', time: '13:00',
  calories: 1640 + (i * 193) % 620, protein: 96, carbs: 206, fat: 48 }))
export const foodEntriesRepo = { listAll: async () => meals, listByDate: async (_, date) => meals.filter(m => m.date === date) }
export const sleepRepo = listOf(days.map((date, i) => ({
  date, durationMinutes: 465 + (i * 47) % 110 - 30, quality: 4,
})))
export const workoutsRepo = listOf(days.filter((_, i) => i % 3 !== 1).map((date, i) => ({
  id: date, date, typeName: 'Бег', typeEmoji: '🏃', typeColor: '#22c55e', duration: 35 + (i % 4) * 5,
})))
export const transactionsRepo = listOf(days.flatMap((date, i) => [
  { date, type: 'expense', amount: 520 + (i * 373) % 1800 },
  ...(i % 10 ? [] : [{ date, type: 'income', amount: 24000 }]),
]))
export const financeCategoriesRepo = listOf([])
export const projectsRepo = listOf([
  { id: 'p0', name: 'Подкаст', icon: '🎙️', color: '#06b6d4', status: 'active' },
  { id: 'p1', name: 'Интервью', icon: '🎧', color: '#a855f7', status: 'active' },
])
export const goalsRepo = listOf([
  { id: 'g0', title: 'Выпустить 10 эпизодов', icon: '🎙️', progress: 70, color: '#8b85ff', status: 'active' },
  { id: 'g1', title: 'Пробежать 100 км', icon: '🏃', progress: 44, color: '#10b981', status: 'active' },
])
export const goalMilestonesRepo = { listAll: async () => [] }
export const journalRepo = listOf([{ id: 'j0', date: day(0), title: 'Идеи для нового выпуска',
  content: '<p>Спросить гостей, как они выбирают тему для следующего проекта.</p>', tags: [] }])
