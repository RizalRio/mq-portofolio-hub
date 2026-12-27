import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    role: z.string(),
    period: z.string(),
    status: z.enum(['Active Lead Scope', 'Archived Blueprint', 'Prototype']),
    summary: z.string().max(220),
    constraints: z.array(z.string()).min(1),
    stack: z.array(z.string()).default([]),
    relatedNotes: z.array(z.string()).default([]),
    repoUrl: z.string().url().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const notes = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/notes' }),
  schema: z
    .object({
      title: z.string(),
      type: z.enum(['adr', 'note', 'essay']),
      date: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      summary: z.string().max(180),
      tags: z.array(z.string()).default([]),
      project: z.string().optional(),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),

      // Field khusus untuk type: 'adr'
      adrId: z.string().optional(),
      adrStatus: z
        .enum(['Proposed', 'Accepted', 'Deprecated', 'Superseded'])
        .optional(),
    })
    .superRefine((data, ctx) => {
      if (data.type === 'adr') {
        if (!data.adrId) {
          ctx.addIssue({
            code: 'custom',
            path: ['adrId'],
            message: 'adrId wajib diisi untuk type: "adr".',
          });
        }
        if (!data.adrStatus) {
          ctx.addIssue({
            code: 'custom',
            path: ['adrStatus'],
            message: 'adrStatus wajib diisi untuk type: "adr".',
          });
        }
      }
    }),
});

export const collections = { projects, notes };
