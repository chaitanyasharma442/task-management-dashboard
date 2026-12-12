export const TASK_ACTIONS = {
  ADD_TASK: 'ADD_TASK',
  UPDATE_TASK: 'UPDATE_TASK',
  UPDATE_STATUS: 'UPDATE_STATUS',
  DELETE_TASK: 'DELETE_TASK',
  SET_SEARCH: 'SET_SEARCH',
  SET_STATUS_FILTER: 'SET_STATUS_FILTER',
  SET_PRIORITY_FILTER: 'SET_PRIORITY_FILTER',
  SET_SORT_BY: 'SET_SORT_BY',
  CLEAR_FILTERS: 'CLEAR_FILTERS',
  SET_WARNING: 'SET_WARNING',
  DISMISS_WARNING: 'DISMISS_WARNING',
};

export function createInitialState(loadedStorage) {
  return {
    tasks: loadedStorage.tasks,
    storageWarning: loadedStorage.warning,
    searchQuery: '',
    statusFilter: 'All',
    priorityFilter: 'All',
    sortBy: 'newest',
  };
}

export function taskReducer(state, action) {
  switch (action.type) {
    case TASK_ACTIONS.ADD_TASK:
      return {
        ...state,
        tasks: [action.payload, ...state.tasks],
      };

    case TASK_ACTIONS.UPDATE_TASK: {
      const { id, updates } = action.payload;
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === id
            ? {
                ...task,
                ...updates,
                title:
                  updates.title !== undefined ? updates.title.trim() : task.title,
                description:
                  updates.description !== undefined
                    ? updates.description.trim()
                    : task.description,
              }
            : task
        ),
      };
    }

    case TASK_ACTIONS.UPDATE_STATUS: {
      const { id, status } = action.payload;
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === id ? { ...task, status } : task
        ),
      };
    }

    case TASK_ACTIONS.DELETE_TASK:
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload),
      };

    case TASK_ACTIONS.SET_SEARCH:
      return { ...state, searchQuery: action.payload };

    case TASK_ACTIONS.SET_STATUS_FILTER:
      return { ...state, statusFilter: action.payload };

    case TASK_ACTIONS.SET_PRIORITY_FILTER:
      return { ...state, priorityFilter: action.payload };

    case TASK_ACTIONS.SET_SORT_BY:
      return { ...state, sortBy: action.payload };

    case TASK_ACTIONS.CLEAR_FILTERS:
      return {
        ...state,
        searchQuery: '',
        statusFilter: 'All',
        priorityFilter: 'All',
      };

    case TASK_ACTIONS.SET_WARNING:
      return { ...state, storageWarning: action.payload };

    case TASK_ACTIONS.DISMISS_WARNING:
      return { ...state, storageWarning: null };

    default:
      return state;
  }
}
