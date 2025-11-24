import { Task } from '../types';
import { Check, Trash2, Plus } from 'lucide-react';

interface TasksListProps {
  tasks: Task[];
  onCompleteTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

export default function TasksList({ tasks, onCompleteTask, onDeleteTask }: TasksListProps) {
  const pendingTasks = tasks.filter((task) => !task.completed);
  const completedTasks = tasks.filter((task) => task.completed);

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
        <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors">
          <Plus className="w-5 h-5" />
          Agregar Nueva Tarea
        </button>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Tareas Pendientes</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-blue-500 text-white">
                <th className="px-4 py-3 text-left rounded-tl-lg">Título</th>
                <th className="px-4 py-3 text-left">Categoría</th>
                <th className="px-4 py-3 text-left">Descripción</th>
                <th className="px-4 py-3 text-left">Prioridad</th>
                <th className="px-4 py-3 text-left">Fecha</th>
                <th className="px-4 py-3 text-left">Hora</th>
                <th className="px-4 py-3 text-left rounded-tr-lg">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {pendingTasks.map((task, index) => (
                <tr
                  key={task.id}
                  className={`${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-blue-50 transition-colors`}
                >
                  <td className="px-4 py-3 border-b border-gray-200">{task.title}</td>
                  <td className="px-4 py-3 border-b border-gray-200">{task.category}</td>
                  <td className="px-4 py-3 border-b border-gray-200">{task.description}</td>
                  <td className="px-4 py-3 border-b border-gray-200">
                    <span className={`text-xs px-2 py-1 rounded ${getPriorityBadge(task.priority)}`}>
                      {getPriorityLabel(task.priority)}
                    </span>
                  </td>
                  <td className="px-4 py-3 border-b border-gray-200">{formatDate(task.date)}</td>
                  <td className="px-4 py-3 border-b border-gray-200">{task.time}</td>
                  <td className="px-4 py-3 border-b border-gray-200">
                    <div className="flex gap-2">
                      <button
                        onClick={() => onCompleteTask(task.id)}
                        className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm flex items-center gap-1 transition-colors"
                      >
                        <Check className="w-4 h-4" />
                        Completar
                      </button>
                      <button
                        onClick={() => onDeleteTask(task.id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm transition-colors"
                      >
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold text-gray-800 mb-4">Tareas Completadas</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-blue-500 text-white">
                <th className="px-4 py-3 text-left rounded-tl-lg">Título</th>
                <th className="px-4 py-3 text-left">Categoría</th>
                <th className="px-4 py-3 text-left">Descripción</th>
                <th className="px-4 py-3 text-left">Prioridad</th>
                <th className="px-4 py-3 text-left">Fecha</th>
                <th className="px-4 py-3 text-left rounded-tr-lg">Hora</th>
              </tr>
            </thead>
            <tbody>
              {completedTasks.map((task, index) => (
                <tr
                  key={task.id}
                  className={`${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} opacity-75`}
                >
                  <td className="px-4 py-3 border-b border-gray-200">{task.title}</td>
                  <td className="px-4 py-3 border-b border-gray-200">{task.category}</td>
                  <td className="px-4 py-3 border-b border-gray-200">{task.description}</td>
                  <td className="px-4 py-3 border-b border-gray-200">
                    <span className={`text-xs px-2 py-1 rounded ${getPriorityBadge(task.priority)}`}>
                      {getPriorityLabel(task.priority)}
                    </span>
                  </td>
                  <td className="px-4 py-3 border-b border-gray-200">{formatDate(task.date)}</td>
                  <td className="px-4 py-3 border-b border-gray-200">{task.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
