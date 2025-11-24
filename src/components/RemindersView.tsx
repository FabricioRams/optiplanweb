import { Task } from '../types';

interface RemindersViewProps {
  tasks: Task[];
  onDeactivateReminder: (id: string) => void;
}

export default function RemindersView({ tasks, onDeactivateReminder }: RemindersViewProps) {
  const pendingTasks = tasks.filter((task) => !task.completed);
  const tasksWithReminders = pendingTasks.filter((task) => task.reminderActive);
  const tasksWithoutReminders = pendingTasks.filter((task) => !task.reminderActive);
  const activeRemindersCount = tasksWithReminders.length;
  const totalPendingCount = pendingTasks.length;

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

  const getPriorityLabel = (priority: string) => {
    switch (priority) {
      case 'alta':
        return 'Alta';
      case 'media':
        return 'Media';
      case 'baja':
        return 'Baja';
      default:
        return priority;
    }
  };

  const formatDate = (dateString: string) => {
    const [year, month, day] = dateString.split('-');
    return `${day}/${month}/${year}`;
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Recordatorios de Tareas</h2>
        <p className="text-gray-600">Gestiona los recordatorios para tus tareas pendientes</p>
      </div>

      <div className="overflow-x-auto mb-8">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-blue-500 text-white">
              <th className="px-4 py-3 text-left rounded-tl-lg">Título</th>
              <th className="px-4 py-3 text-left">Categoría</th>
              <th className="px-4 py-3 text-left">Fecha</th>
              <th className="px-4 py-3 text-left">Hora Tarea</th>
              <th className="px-4 py-3 text-left">Prioridad</th>
              <th className="px-4 py-3 text-left">Recordatorio</th>
              <th className="px-4 py-3 text-left">Hora Recordatorio</th>
              <th className="px-4 py-3 text-left rounded-tr-lg">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {tasksWithReminders.map((task, index) => (
              <tr
                key={task.id}
                className={`${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-blue-50 transition-colors`}
              >
                <td className="px-4 py-3 border-b border-gray-200">{task.title}</td>
                <td className="px-4 py-3 border-b border-gray-200">{task.category}</td>
                <td className="px-4 py-3 border-b border-gray-200">{formatDate(task.date)}</td>
                <td className="px-4 py-3 border-b border-gray-200">{task.time}</td>
                <td className="px-4 py-3 border-b border-gray-200">
                  <span className={`text-xs px-2 py-1 rounded ${getPriorityBadge(task.priority)}`}>
                    {getPriorityLabel(task.priority)}
                  </span>
                </td>
                <td className="px-4 py-3 border-b border-gray-200">
                  <span className="text-green-600 font-semibold flex items-center gap-1">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Activo
                  </span>
                </td>
                <td className="px-4 py-3 border-b border-gray-200">{task.reminderTime || task.time}</td>
                <td className="px-4 py-3 border-b border-gray-200">
                  <button
                    onClick={() => onDeactivateReminder(task.id)}
                    className="bg-gray-500 hover:bg-gray-600 text-white px-3 py-1 rounded text-sm transition-colors"
                  >
                    Desactivar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Resumen</h3>
        <div className="grid grid-cols-3 gap-6">
          <div className="bg-white rounded-lg p-4 shadow-sm border-l-4 border-blue-500">
            <h4 className="text-sm font-semibold text-gray-600 mb-2">Total de tareas pendientes:</h4>
            <p className="text-3xl font-bold text-blue-600">{totalPendingCount}</p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-sm border-l-4 border-green-500">
            <h4 className="text-sm font-semibold text-gray-600 mb-2">Recordatorios activos:</h4>
            <p className="text-3xl font-bold text-green-600">{activeRemindersCount}</p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-sm border-l-4 border-gray-500">
            <h4 className="text-sm font-semibold text-gray-600 mb-2">Sin recordatorio:</h4>
            <p className="text-3xl font-bold text-gray-600">{tasksWithoutReminders.length}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
