export type Priority = 'alta' | 'media' | 'baja';

export interface Task {
  id: string;
  title: string;
  category: string;
  description: string;
  priority: Priority;
  date: string;
  time: string;
  completed: boolean;
  reminderActive: boolean;
  reminderTime?: string;
}
