import { Task } from '../types';
import { Check, Trash2 } from 'lucide-react';

interface WeekViewProps {
  tasks: Task[];
  onCompleteTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

export default function WeekView({ tasks, onCompleteTask, onDeleteTask }: WeekViewProps) {
  const daysOfWeek = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
  const weekDates = ['17/11', '18/11', '19/11', '20/11', '21/11', '22/11', '23/11'];
  const fullDates = ['2025-11-17', '2025-11-18', '2025-11-19', '2025-11-20', '2025-11-21', '2025-11-22', '2025-11-23'];

  const getTasksForDay = (date: string) => {
    return tasks.filter((task) => task.date === date && !task.completed);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'alta':
        return 'border-l-4 border-red-500 bg-red-50';
      case 'media':
        return 'border-l-4 border-yellow-500 bg-yellow-50';
      case 'baja':
        return 'border-l-4 border-green-500 bg-green-50';
      default:
        return 'bg-gray-50';
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'alta':
        return 'bg-red-100 text-red-700 border border-red-300';
      case 'media':
        return 'bg-yellow-100 text-yellow-700 border border-yellow-300';
      case 'baja':
        return 'bg-green-100 text-green-700 border border-green-300';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-bold text-gray-800">Vista Semanal</h2>
        <p className="text-gray-600">Semana actual</p>
      </div>

      <div className="grid grid-cols-7 gap-3">
        {daysOfWeek.map((day, index) => {
          const dayTasks = getTasksForDay(fullDates[index]);
          return (
            <div key={index}>
              <div className="bg-indigo-500 text-white font-semibold text-center py-3 rounded-t-lg">
                <div>{day}</div>
                <div className="text-sm font-normal">{weekDates[index]}</div>
              </div>
              <div className="border-l border-r border-b border-gray-200 min-h-[400px] p-2 bg-gray-50 rounded-b-lg">
                {dayTasks.map((task) => (
                  <div
                    key={task.id}
                    className={`${getPriorityColor(task.priority)} rounded-lg p-3 mb-2 shadow-sm hover:shadow-md transition-shadow`}
                  >
                    <div className="text-xs font-semibold text-gray-600 mb-1">{task.time}</div>
                    <div className="font-semibold text-gray-800 mb-1">{task.title}</div>
                    <div className="text-xs text-gray-600 mb-2">{task.category}</div>
                    <div className="text-sm text-gray-700 mb-2">{task.description}</div>
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-xs px-2 py-1 rounded ${getPriorityBadge(task.priority)}`}>
                        Alta
                      </span>
                      <div className="flex gap-1">
                        <button
                          onClick={() => onCompleteTask(task.id)}
                          className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-xs flex items-center gap-1 transition-colors"
                        >
                          <Check className="w-3 h-3" />
                          Completar
                        </button>
                        <button
                          onClick={() => onDeleteTask(task.id)}
                          className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded text-xs transition-colors"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
