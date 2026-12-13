// The task queue hides completed items. Count today's completions separately.
export function completedToday(tasks, today) {
  return tasks.filter(task => {
    if (task.status !== 'done' || !task.completed_at || !task.due_date || task.due_date > today) return false
    const d = new Date(task.completed_at)
    const localDate = [d.getFullYear(), d.getMonth() + 1, d.getDate()]
      .map(value => String(value).padStart(2, '0')).join('-')
    return localDate === today
  }).length
}

// Ranges use inclusive calendar dates, always ending today. Date-only strings
// are parsed at UTC midnight so daylight saving changes don't shorten a day.
export function focusTarget(dailyMinutes, { from, to }, accountDays) {
  if (!(dailyMinutes > 0) || !(accountDays > 0)) return 0
  const days = 1 + (Date.parse(to) - Date.parse(from)) / 86400000
  return dailyMinutes * Math.min(accountDays, days)
}
