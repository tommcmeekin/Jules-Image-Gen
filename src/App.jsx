import SideNav from './components/SideNav'
import ControlPanel from './components/ControlPanel'
import Workspace from './components/Workspace'

function App() {
  return (
    <div className="flex min-h-screen bg-background-dark font-display text-white">
      <SideNav />

      {/* Main Content */}
      <main className="flex-1 grid grid-cols-12 gap-8 p-8">
        <ControlPanel />
        <Workspace />
      </main>
    </div>
  )
}

export default App
