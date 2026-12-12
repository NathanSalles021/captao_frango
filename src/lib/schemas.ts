import { z } from 'astro/zod';

const url = z.url();

export const storeSchema = z.object({
  name: z.string().min(1),
  tagline: z.string().min(1),
  taglineSecondary: z.string().nullable(),
  logo: z.object({ src: url, width: z.number(), height: z.number() }),
  address: z.object({
    street: z.string(),
    neighborhood: z.string(),
    city: z.string(),
    state: z.string().length(2),
    postalCode: z.string().nullable(),
  }),
  phone: z.string().regex(/^\+\d{12,13}$/),
  whatsapp: z.string().regex(/^\d{12,13}$/),
  instagram: z.string(),
  orderUrl: url,
  delivery: z.object({
    freeDeliveryAbove: z.number().nullable(),
    estimatedTime: z.string().nullable(),
    takeOut: z.boolean(),
  }),
  payments: z.array(z.string()),
  hours: z.object({
    /** Só vira `true` depois que o restaurante confirmar o horário. */
    confirmed: z.boolean(),
    /** Ex.: [{ days: [0,1,2,3,4,5,6], open: "11:00", close: "23:30" }] (0 = domingo) */
    weekly: z
      .array(
        z.object({
          days: z.array(z.number().int().min(0).max(6)).min(1),
          open: z.string().regex(/^\d{2}:\d{2}$/),
          close: z.string().regex(/^\d{2}:\d{2}$/),
        }),
      )
      .nullable(),
    conflict: z.array(z.object({ source: z.string(), text: z.string() })).optional(),
  }),
  /** Texto oficial de apresentação (história). `null` até o restaurante enviar. */
  about: z.string().nullable(),
  sources: z.record(z.string(), url),
  updatedAt: z.string(),
});

export const productSchema = z.object({
  id: z.number().int(),
  name: z.string().min(1),
  description: z.string(),
  price: z.number().positive(),
  compareAtPrice: z.number().positive().nullable(),
  image: url.nullable(),
  flags: z.object({
    promo: z.boolean().optional(),
    bestSeller: z.boolean().optional(),
    new: z.boolean().optional(),
    freeDelivery: z.boolean().optional(),
  }),
});

export const categorySchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  role: z.enum(['promo', 'bestSellers', 'menu']),
  name: z.string(),
  subtitle: z.string().nullable(),
  sourceName: z.string(),
  items: z.array(productSchema).min(1),
});

export const menuSchema = z.object({
  source: url,
  updatedAt: z.string(),
  categories: z.array(categorySchema),
});

export const reviewsSchema = z.object({
  source: z.string().nullable(),
  sourceUrl: url.nullable(),
  items: z.array(
    z.object({
      author: z.string(),
      rating: z.number().min(1).max(5),
      text: z.string().min(1),
      date: z.string(),
    }),
  ),
});

export type Store = z.infer<typeof storeSchema>;
export type ProductData = z.infer<typeof productSchema>;
export type Category = z.infer<typeof categorySchema>;
export type Reviews = z.infer<typeof reviewsSchema>;
