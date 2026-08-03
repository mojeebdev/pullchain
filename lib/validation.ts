import { z } from 'zod';
import { difficultySchema, gameModeSchema } from './game-config';

export { difficultySchema, gameModeSchema };
export const usernameSchema = z.string().trim().toLowerCase().regex(/^[a-z0-9_]{3,24}$/);
export const reservedUsernameSchema = usernameSchema.refine(
  (value) => !new Set(['admin', 'api', 'pullchain', 'support', 'system']).has(value),
  'That username is reserved',
);
export const sessionIdSchema = z.string().cuid();
export const topicIdSchema = z.string().trim().min(1).max(128);
export const ethereumAddressSchema = z.string().regex(/^0x[a-fA-F0-9]{40}$/);
export const transactionHashSchema = z.string().regex(/^0x[a-fA-F0-9]{64}$/);
export const paginationSchema = z.object({ limit: z.coerce.number().int().min(1).max(100).default(50) });
export const sessionCreateSchema = z.object({ difficulty: difficultySchema, mode: gameModeSchema.default('learning'), restart: z.boolean().optional() });
export const quizAttemptSchema = z.object({
  topic_id: topicIdSchema,
  answers: z.array(z.object({ questionId: z.string().min(1).max(128), selectedIndex: z.number().int().min(0).max(3).nullable(), correct: z.boolean(), responseTimeMs: z.number().int().min(0).max(120000) })).min(1).max(10),
  correctCount: z.number().int().min(0).max(10), totalQuestions: z.number().int().min(1).max(10), totalTimeMs: z.number().int().min(0).max(600000),
}).superRefine((value, ctx) => {
  if (value.correctCount > value.totalQuestions || value.answers.length !== value.totalQuestions) ctx.addIssue({ code: 'custom', message: 'Quiz evidence is inconsistent' });
});
