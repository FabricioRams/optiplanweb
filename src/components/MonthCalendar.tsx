import { Task } from '../types';

interface MonthCalendarProps {
  tasks: Task[];
}

export default function MonthCalendar({ tasks }: MonthCalendarProps) {
  const daysOfWeek = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
  const daysInMonth = Array.from({ length: 30 }, (_, i) => i + 1);
  const startDay = 4;

  const getTasksForDay = (day: number) => {
    const date = `2025-11-${String(day).padStart(2, '0')}`;
    return tasks.filter((task) => task.date === date && !task.completed);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'alta':
        return 'bg-red-100 text-red-700 border-l-4 border-red-500';
      case 'media':
        return 'bg-yellow-100 text-yellow-700 border-l-4 border-yellow-500';
      case 'baja':
        return 'bg-green-100 text-green-700 border-l-4 border-green-500';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-bold text-gray-800">Calendario Mensual</h2>
        <p className="text-gray-600">noviembre 2025</p>
      </div>

      <div className="grid grid-cols-7 gap-2">
        {daysOfWeek.map((day) => (
          <div key={day} className="bg-indigo-500 text-white font-semibold text-center py-3 rounded-t-lg">
            {day}
          </div>
        ))}

        {Array.from({ length: startDay - 1 }).map((_, i) => (
          <div key={`empty-${i}`} className="border border-gray-200 rounded-lg min-h-[120px] bg-gray-50"></div>
        ))}

        {daysInMonth.map((day) => {
          const dayTasks = getTasksForDay(day);
          return (
            <div key={day} className="border border-gray-200 rounded-lg min-h-[120px] p-2 hover:shadow-md transition-shadow">
              <div className="font-semibold text-gray-700 mb-2">{day}</div>
              <div className="space-y-1">
                {dayTasks.map((task) => (
                  <div key={task.id} className={`text-xs px-2 py-1 rounded ${getPriorityColor(task.priority)}`}>
                    {task.time} {task.title}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 border-t pt-4">
        <h3 className="font-semibold mb-3 text-gray-800">Leyenda:</h3>
        <div className="flex gap-6 flex-wrap">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-200 border-l-4 border-red-500"></div>
            <span className="text-sm text-gray-700">Prioridad Alta</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-yellow-200 border-l-4 border-yellow-500"></div>
            <span className="text-sm text-gray-700">Prioridad Media</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-200 border-l-4 border-green-500"></div>
            <span className="text-sm text-gray-700">Prioridad Baja</span>
          </div>
        </div>
      </div>
    </div>
  );
}
