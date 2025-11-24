import { useState } from 'react';
import { LogOut } from 'lucide-react';
import { Task } from './types';
import { mockTasks } from './data/mockData';
import MonthCalendar from './components/MonthCalendar';
import WeekView from './components/WeekView';
import TasksList from './components/TasksList';
import RemindersView from './components/RemindersView';

type View = 'calendario' | 'semana' | 'tareas' | 'recordatorios';

function App() {
  const [currentView, setCurrentView] = useState<View>('calendario');
  const [tasks, setTasks] = useState<Task[]>(mockTasks);

  const handleCompleteTask = (id: string) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: true } : task
      )
    );
  };

  const handleDeleteTask = (id: string) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  };

  const handleDeactivateReminder = (id: string) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, reminderActive: false } : task
      )
    );
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-xl font-bold text-gray-800">Hola, Fabricio</h1>
            <button className="bg-pink-400 hover:bg-pink-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors">
              <LogOut className="w-4 h-4" />
              Cerrar Sesión
            </button>
          </div>
        </div>
      </header>

      <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-4 gap-2">
            <button
              onClick={() => setCurrentView('calendario')}
              className={`py-4 font-semibold transition-colors ${
                currentView === 'calendario'
                  ? 'bg-indigo-500 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              CALENDARIO
            </button>
            <button
              onClick={() => setCurrentView('semana')}
              className={`py-4 font-semibold transition-colors ${
                currentView === 'semana'
                  ? 'bg-indigo-500 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              SEMANA
            </button>
            <button
              onClick={() => setCurrentView('tareas')}
              className={`py-4 font-semibold transition-colors ${
                currentView === 'tareas'
                  ? 'bg-indigo-500 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              TAREAS
            </button>
            <button
              onClick={() => setCurrentView('recordatorios')}
              className={`py-4 font-semibold transition-colors ${
                currentView === 'recordatorios'
                  ? 'bg-indigo-500 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              RECORDATORIOS
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === 'calendario' && <MonthCalendar tasks={tasks} />}
        {currentView === 'semana' && (
          <WeekView
            tasks={tasks}
            onCompleteTask={handleCompleteTask}
            onDeleteTask={handleDeleteTask}
          />
        )}
        {currentView === 'tareas' && (
          <TasksList
            tasks={tasks}
            onCompleteTask={handleCompleteTask}
            onDeleteTask={handleDeleteTask}
          />
        )}
        {currentView === 'recordatorios' && (
          <RemindersView
            tasks={tasks}
            onDeactivateReminder={handleDeactivateReminder}
          />
        )}
      </main>
    </div>
  );
}

export default App;
