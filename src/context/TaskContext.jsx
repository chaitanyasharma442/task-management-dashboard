import React, { createContext, useReducer, useEffect, useMemo, useCallback } from 'react';
import { PRIORITY_WEIGHT } from '../constants/taskOptions';
import {
  generateTaskId,
  loadTasksFromStorage,
  saveTasksToStorage,
} from '../utils/storage';
import {
  TASK_ACTIONS,
  createInitialState,
  taskReducer,
} from './taskReducer';

export const TaskContext = createContext(null);

export function TaskProvider({ children }) {
  const [state, dispatch] = useReducer(
    taskReducer,
    undefined,
    () => createInitialState(loadTasksFromStorage())
  );

  useEffect(() => {
    const saved = saveTasksToStorage(state.tasks);
    if (!saved) {
      dispatch({
        type: TASK_ACTIONS.SET_WARNING,
        payload: 'Unable to save changes to local storage.',
      });
    }
  }, [state.tasks]);

  const addTask = useCallback(({ title, description = '', status, priority }) => {
    const newTask = {
      id: generateTaskId(),
      title: title.trim(),
      description: description.trim(),
      status,
      priority,
      createdAt: new Date().toISOString(),
    };
    dispatch({ type: TASK_ACTIONS.ADD_TASK, payload: newTask });
    return newTask;
  }, []);

  const updateTask = useCallback((id, updates) => {
    dispatch({ type: TASK_ACTIONS.UPDATE_TASK, payload: { id, updates } });
  }, []);

  const updateTaskStatus = useCallback((id, status) => {
    dispatch({ type: TASK_ACTIONS.UPDATE_STATUS, payload: { id, status } });
  }, []);

  const deleteTask = useCallback((id) => {
    dispatch({ type: TASK_ACTIONS.DELETE_TASK, payload: id });
  }, []);

  const getTaskById = useCallback(
    (id) => state.tasks.find((task) => task.id === id) || null,
    [state.tasks]
  );

  const setSearchQuery = useCallback((query) => {
    dispatch({ type: TASK_ACTIONS.SET_SEARCH, payload: query });
  }, []);

  const setStatusFilter = useCallback((status) => {
    dispatch({ type: TASK_ACTIONS.SET_STATUS_FILTER, payload: status });
  }, []);

  const setPriorityFilter = useCallback((priority) => {
    dispatch({ type: TASK_ACTIONS.SET_PRIORITY_FILTER, payload: priority });
  }, []);

  const setSortBy = useCallback((sortOption) => {
    dispatch({ type: TASK_ACTIONS.SET_SORT_BY, payload: sortOption });
  }, []);

  const clearFilters = useCallback(() => {
    dispatch({ type: TASK_ACTIONS.CLEAR_FILTERS });
  }, []);

  const dismissWarning = useCallback(() => {
    dispatch({ type: TASK_ACTIONS.DISMISS_WARNING });
  }, []);

  const summary = useMemo(() => {
    return state.tasks.reduce(
      (acc, task) => {
        acc.total += 1;
        if (task.status === 'To Do') acc.todo += 1;
        else if (task.status === 'In Progress') acc.inProgress += 1;
        else if (task.status === 'Completed') acc.completed += 1;
        return acc;
      },
      { total: 0, todo: 0, inProgress: 0, completed: 0 }
    );
  }, [state.tasks]);

  const filteredTasks = useMemo(() => {
    const normalizedQuery = state.searchQuery.trim().toLowerCase();

    const filtered = state.tasks.filter((task) => {
      const matchesTitle =
        !normalizedQuery || task.title.toLowerCase().includes(normalizedQuery);
      const matchesStatus =
        state.statusFilter === 'All' || task.status === state.statusFilter;
      const matchesPriority =
        state.priorityFilter === 'All' || task.priority === state.priorityFilter;

      return matchesTitle && matchesStatus && matchesPriority;
    });

    return [...filtered].sort((a, b) => {
      if (state.sortBy === 'priority-desc') {
        return (PRIORITY_WEIGHT[b.priority] || 0) - (PRIORITY_WEIGHT[a.priority] || 0);
      }
      if (state.sortBy === 'priority-asc') {
        return (PRIORITY_WEIGHT[a.priority] || 0) - (PRIORITY_WEIGHT[b.priority] || 0);
      }
      if (state.sortBy === 'oldest') {
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [
    state.tasks,
    state.searchQuery,
    state.statusFilter,
    state.priorityFilter,
    state.sortBy,
  ]);

  const hasActiveFilters = Boolean(
    state.searchQuery.trim() ||
      state.statusFilter !== 'All' ||
      state.priorityFilter !== 'All'
  );

  const value = useMemo(
    () => ({
      tasks: state.tasks,
      filteredTasks,
      summary,
      storageWarning: state.storageWarning,
      searchQuery: state.searchQuery,
      statusFilter: state.statusFilter,
      priorityFilter: state.priorityFilter,
      sortBy: state.sortBy,
      hasActiveFilters,
      addTask,
      updateTask,
      updateTaskStatus,
      deleteTask,
      getTaskById,
      setSearchQuery,
      setStatusFilter,
      setPriorityFilter,
      setSortBy,
      clearFilters,
      dismissWarning,
    }),
    [
      state.tasks,
      filteredTasks,
      summary,
      state.storageWarning,
      state.searchQuery,
      state.statusFilter,
      state.priorityFilter,
      state.sortBy,
      hasActiveFilters,
      addTask,
      updateTask,
      updateTaskStatus,
      deleteTask,
      getTaskById,
      setSearchQuery,
      setStatusFilter,
      setPriorityFilter,
      setSortBy,
      clearFilters,
      dismissWarning,
    ]
  );

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}
