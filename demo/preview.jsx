import { createRoot } from 'react-dom/client'
import { useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import HomeScreen from '../app/components/HomeScreen'
import AnalyticsScreen from '../app/components/AnalyticsScreen'
import { Navigation } from './fixtures'
import { getModuleById } from '../lib/modules'

function Preview() {
  const [light, setLight] = useState(false)
  const [analytics, setAnalytics] = useState(false)
  const [module, setModule] = useState(null)

  function toggleTheme() {
    document.documentElement.dataset.theme = light ? 'dark' : 'light'
    setLight(!light)
  }

  return (
    <Navigation.Provider value={{ push(path) { setModule(getModuleById(path.split('/').pop())) } }}>
      <header className="border-b border-border bg-panel">
        <div className="flex items-center flex-wrap gap-3 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <strong className="text-sm tracking-wider text-text">PERSONAL OS</strong>
          <span className="text-xs text-text-5 mr-auto">Демо · вымышленные данные</span>
          <nav className="flex gap-1">
            {['Сегодня', 'Аналитика'].map((label, index) => (
              <button key={label} aria-pressed={analytics === !!index}
                className="rounded-lg px-3 py-2 text-sm text-text-3 aria-pressed:bg-accent aria-pressed:text-white hover:bg-muted/30"
                onClick={() => setAnalytics(!!index)}>{label}</button>
            ))}
          </nav>
          <button aria-label="Сменить тему" onClick={toggleTheme} className="p-2 rounded-lg text-text hover:bg-muted/30">
            {light ? <Moon size={18} /> : <Sun size={18} />}
          </button>
        </div>
      </header>
      <main>{analytics ? <AnalyticsScreen /> : <HomeScreen />}</main>
      {module && <dialog ref={el => { if (el && !el.open) el.showModal() }} onClose={() => setModule(null)}
        className="m-auto bg-panel text-text rounded-2xl max-w-sm p-6 border border-border backdrop:bg-black/60">
        <h2 className="text-lg font-semibold">{module.name}</h2>
        <p className="my-3">{module.description}</p>
        <p className="text-sm text-text-4">Полный модуль доступен в приложении. В демо можно отмечать задачи и привычки, выбирать дни в календаре и изучать аналитику. Обновите страницу для сброса.</p>
        <form method="dialog"><button className="mt-5 bg-accent text-white px-4 py-2 rounded-xl">Закрыть</button></form>
      </dialog>}
    </Navigation.Provider>
  )
}

createRoot(document.getElementById('root')).render(<Preview />)
