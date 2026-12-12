import React, { useEffect } from 'react';
import { useForm, Controller, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  TASK_STATUSES,
  TASK_PRIORITIES,
  DEFAULT_STATUS,
  DEFAULT_PRIORITY,
  TITLE_MAX_LENGTH,
  DESCRIPTION_MAX_LENGTH,
} from '../../constants/taskOptions';
import { taskFormSchema } from '../../schemas/taskSchema';

const CREATE_DEFAULTS = {
  title: '',
  description: '',
  status: DEFAULT_STATUS,
  priority: DEFAULT_PRIORITY,
};

export function TaskForm({
  mode = 'create',
  initialValues = null,
  onSubmitTask,
  onCancel,
}) {
  const defaultValues =
    mode === 'edit' && initialValues
      ? {
          title: initialValues.title,
          description: initialValues.description || '',
          status: initialValues.status,
          priority: initialValues.priority,
        }
      : CREATE_DEFAULTS;

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(taskFormSchema),
    defaultValues,
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  });

  useEffect(() => {
    if (mode === 'edit' && initialValues) {
      reset({
        title: initialValues.title,
        description: initialValues.description || '',
        status: initialValues.status,
        priority: initialValues.priority,
      });
    }
  }, [mode, initialValues, reset]);

  const watchedTitle = useWatch({ control, name: 'title' }) || '';
  const watchedDescription = useWatch({ control, name: 'description' }) || '';
  const trimmedTitleLength = watchedTitle.trim().length;

  const handleValidSubmit = (validatedData) => {
    onSubmitTask(validatedData);
    if (mode === 'create') {
      reset(CREATE_DEFAULTS);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(handleValidSubmit)}
      noValidate
      className="task-form"
      aria-label={mode === 'edit' ? 'Edit task form' : 'Create task form'}
    >
      <div className="form-group">
        <div className="form-label-row">
          <label htmlFor="task-title" className="form-label">
            Title <span className="required-mark" aria-hidden="true">*</span>
          </label>
          <span
            className={`char-counter ${
              trimmedTitleLength > TITLE_MAX_LENGTH ? 'char-counter--error' : ''
            }`}
          >
            {trimmedTitleLength}/{TITLE_MAX_LENGTH}
          </span>
        </div>

        <Controller
          name="title"
          control={control}
          render={({ field }) => (
            <input
              {...field}
              id="task-title"
              type="text"
              className={`form-control ${errors.title ? 'form-control--invalid' : ''}`}
              placeholder="e.g., Implement API error handling"
              aria-required="true"
              aria-invalid={Boolean(errors.title)}
              aria-describedby={errors.title ? 'task-title-error' : undefined}
            />
          )}
        />
        {errors.title && (
          <p id="task-title-error" className="error-message" role="alert">
            {errors.title.message}
          </p>
        )}
      </div>

      <div className="form-group">
        <div className="form-label-row">
          <label htmlFor="task-description" className="form-label">
            Description <span className="optional-label">(optional)</span>
          </label>
          <span
            className={`char-counter ${
              watchedDescription.length > DESCRIPTION_MAX_LENGTH
                ? 'char-counter--error'
                : ''
            }`}
          >
            {watchedDescription.length}/{DESCRIPTION_MAX_LENGTH}
          </span>
        </div>

        <Controller
          name="description"
          control={control}
          render={({ field }) => (
            <textarea
              {...field}
              id="task-description"
              rows="4"
              className={`form-control form-textarea ${
                errors.description ? 'form-control--invalid' : ''
              }`}
              placeholder="Add acceptance criteria, technical details, or notes..."
              aria-invalid={Boolean(errors.description)}
              aria-describedby={
                errors.description ? 'task-description-error' : undefined
              }
            />
          )}
        />
        {errors.description && (
          <p id="task-description-error" className="error-message" role="alert">
            {errors.description.message}
          </p>
        )}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="task-status" className="form-label">
            Status
          </label>
          <Controller
            name="status"
            control={control}
            render={({ field }) => (
              <select
                {...field}
                id="task-status"
                className={`form-control ${
                  errors.status ? 'form-control--invalid' : ''
                }`}
                aria-invalid={Boolean(errors.status)}
              >
                {TASK_STATUSES.map((statusOption) => (
                  <option key={statusOption} value={statusOption}>
                    {statusOption}
                  </option>
                ))}
              </select>
            )}
          />
          {errors.status && (
            <p className="error-message" role="alert">
              {errors.status.message}
            </p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="task-priority" className="form-label">
            Priority
          </label>
          <Controller
            name="priority"
            control={control}
            render={({ field }) => (
              <select
                {...field}
                id="task-priority"
                className={`form-control ${
                  errors.priority ? 'form-control--invalid' : ''
                }`}
                aria-invalid={Boolean(errors.priority)}
              >
                {TASK_PRIORITIES.map((priorityOption) => (
                  <option key={priorityOption} value={priorityOption}>
                    {priorityOption}
                  </option>
                ))}
              </select>
            )}
          />
          {errors.priority && (
            <p className="error-message" role="alert">
              {errors.priority.message}
            </p>
          )}
        </div>
      </div>

      <div className="form-actions">
        {onCancel && (
          <button
            type="button"
            className="btn btn--secondary"
            onClick={onCancel}
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          className="btn btn--primary"
          disabled={isSubmitting}
        >
          {mode === 'edit' ? 'Save Changes' : 'Add Task'}
        </button>
      </div>
    </form>
  );
}
