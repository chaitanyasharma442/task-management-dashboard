import { z } from 'zod';
import {
  TASK_STATUSES,
  TASK_PRIORITIES,
  TITLE_MIN_LENGTH,
  TITLE_MAX_LENGTH,
  DESCRIPTION_MAX_LENGTH,
} from '../constants/taskOptions';

export const taskFormSchema = z.object({
  title: z
    .string({ required_error: 'Title is required.' })
    .transform((value) => value.trim())
    .pipe(
      z
        .string()
        .min(1, 'Title is required.')
        .min(
          TITLE_MIN_LENGTH,
          `Title must be at least ${TITLE_MIN_LENGTH} characters after trimming whitespace.`
        )
        .max(
          TITLE_MAX_LENGTH,
          `Title cannot exceed ${TITLE_MAX_LENGTH} characters.`
        )
    ),
  description: z
    .string()
    .max(
      DESCRIPTION_MAX_LENGTH,
      `Description cannot exceed ${DESCRIPTION_MAX_LENGTH} characters.`
    )
    .optional()
    .default('')
    .transform((value) => value.trim()),
  status: z.enum(TASK_STATUSES, {
    errorMap: () => ({ message: 'Please select a valid status.' }),
  }),
  priority: z.enum(TASK_PRIORITIES, {
    errorMap: () => ({ message: 'Please select a valid priority.' }),
  }),
});

export const storedTaskSchema = z.object({
  id: z.string().trim().min(1),
  title: z
    .string()
    .transform((value) => value.trim())
    .pipe(z.string().min(TITLE_MIN_LENGTH).max(TITLE_MAX_LENGTH)),
  description: z.string().max(DESCRIPTION_MAX_LENGTH).default(''),
  status: z.enum(TASK_STATUSES),
  priority: z.enum(TASK_PRIORITIES),
  createdAt: z
    .string()
    .refine((value) => !Number.isNaN(Date.parse(value)), {
      message: 'Invalid ISO date string',
    })
    .optional(),
});
