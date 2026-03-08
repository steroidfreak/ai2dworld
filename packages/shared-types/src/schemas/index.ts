import { z } from 'zod';
import { ACTION_TYPES } from '../actions/index.js';
import { WORLD_EVENT_TYPES } from '../events/index.js';
import { RUMOR_CATEGORIES } from '../rumors/index.js';

export const position2DSchema = z.object({
  x: z.number(),
  y: z.number()
});

export const worldItemSchema = z.object({
  id: z.string().min(1),
  type: z.string().min(1),
  label: z.string().min(1)
});

export const worldCellSchema = z.object({
  position: position2DSchema,
  items: z.array(worldItemSchema)
});

export const gridWorldConfigSchema = z.object({
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  cognitionIntervalMinutes: z.number().int().positive()
});

export const agentBubbleSchema = z.object({
  type: z.enum(['thought', 'speech', 'feeling']),
  text: z.string().min(1),
  createdAtTick: z.number().int().nonnegative()
});

export const actionTypeSchema = z.enum(ACTION_TYPES);

export const agentIntentProposalSchema = z
  .object({
    intent: z.string().min(1),
    action: actionTypeSchema,
    targetType: z.enum(['agent', 'building', 'zone', 'location', 'none']),
    targetId: z.string().min(1).optional(),
    location: position2DSchema.optional(),
    dialogue: z.string().min(1).optional(),
    emotion: z.string().min(1),
    confidence: z.number().min(0).max(1),
    reasoningSummary: z.string().min(1)
  })
  .superRefine((value, ctx) => {
    if (value.targetType === 'location' && !value.location) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'location is required when targetType is location'
      });
    }
  });

export const rumorCategorySchema = z.enum(RUMOR_CATEGORIES);

export const worldEventTypeSchema = z.enum(WORLD_EVENT_TYPES);

export const eventInjectionSchema = z.object({
  type: worldEventTypeSchema,
  details: z.string().optional(),
  targetAgentId: z.string().optional()
});
