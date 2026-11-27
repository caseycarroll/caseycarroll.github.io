import { defineCollection } from 'astro:content';
import { z } from 'astro/zod'
import { file, glob } from 'astro/loaders';

const blog = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/blog" }),
    schema: z.object({
        title: z.string(),
        description: z.string(),
        pubDate: z.coerce.date(),
        tags: z.array(z.string())
    })
});

const courses = defineCollection({
  loader: file('src/courses/courses.json'),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    author: z.string(),
    status: z.enum(["complete", "in-progress"]),
    url: z.string()
  })
})

export const collections = { blog, courses };
