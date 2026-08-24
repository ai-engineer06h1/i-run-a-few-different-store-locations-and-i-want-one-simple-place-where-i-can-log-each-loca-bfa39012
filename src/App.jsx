import { useState } from 'react'
import Dashboard from './components/Dashboard'
import AddEntry from './components/AddEntry'

function App() {
  const [view, setView] = useState('dashboard');

  const refreshDashboard = () => {
    setView('dashboard');
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      {view === 'dashboard' ? (
        <Dashboard onAddNew={() => setView('add-entry')} />
      ) : (
        <AddEntry onBack={refreshDashboard} />
      )}
    </div>
  );
}

export default App;
