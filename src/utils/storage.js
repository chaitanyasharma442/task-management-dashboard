import { STORAGE_KEY } from '../constants/taskOptions';
import { storedTaskSchema } from '../schemas/taskSchema';

export function generateTaskId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `task-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function loadTasksFromStorage() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      return { tasks: [], warning: null };
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return {
        tasks: [],
        warning: 'Saved task data was in an invalid format and has been reset.',
      };
    }

    const validTasks = [];
    let droppedCount = 0;

    for (const item of parsed) {
      const result = storedTaskSchema.safeParse(item);
      if (result.success) {
        validTasks.push({
          ...result.data,
          createdAt: result.data.createdAt || new Date().toISOString(),
        });
      } else {
        droppedCount += 1;
      }
    }

    const warning =
      droppedCount > 0
        ? `${droppedCount} corrupted task record(s) were skipped while loading saved data.`
        : null;

    return { tasks: validTasks, warning };
  } catch {
    return {
      tasks: [],
      warning: 'Could not read saved tasks from local storage. Starting with an empty list.',
    };
  }
}

export function saveTasksToStorage(tasks) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    return true;
  } catch {
    return false;
  }
}
