import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title' },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'client',
      title: 'Client',
      type: 'string',
    }),
    defineField({
      name: 'role',
      title: 'Role',
      type: 'string',
    }),
    defineField({
      name: 'year',
      title: 'Year',
      type: 'string',
    }),
    defineField({
      name: 'tagline',
      title: 'Tagline',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'richText',
    }),
    defineField({
      name: 'heroImage',
      title: 'Hero Image',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'heroVideo',
      title: 'Hero Video (uploaded)',
      type: 'file',
      options: { accept: 'video/*' },
    }),
    defineField({
      name: 'heroVideoUrl',
      title: 'Hero Video URL (Vimeo/External)',
      type: 'url',
      description:
        'External video embed URL. Takes priority over uploaded heroVideo and heroImage.',
    }),
    defineField({
      name: 'previewStart',
      title: 'Hover Preview Start (seconds)',
      type: 'number',
      description: 'Start time for the hover video loop on grid cards. Leave empty to start from 0.',
    }),
    defineField({
      name: 'previewEnd',
      title: 'Hover Preview End (seconds)',
      type: 'number',
      description: 'End time for the hover video loop. Leave empty to play to end.',
    }),
    defineField({
      name: 'thumbnail',
      title: 'Grid Thumbnail',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'gallery',
      title: 'Gallery',
      type: 'array',
      of: [{ type: 'mediaItem' }],
    }),
    defineField({
      name: 'categories',
      title: 'Categories',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'category' }] }],
    }),
    defineField({
      name: 'featured',
      title: 'Featured on Homepage',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'tier',
      title: 'Project Tier',
      type: 'number',
      options: {
        list: [
          { title: 'Tier 1 — Hero/Featured', value: 1 },
          { title: 'Tier 2 — Standard', value: 2 },
          { title: 'Tier 3 — Archive', value: 3 },
        ],
      },
      initialValue: 2,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'sortOrder',
      title: 'Sort Order',
      type: 'number',
    }),
    defineField({
      name: 'externalUrl',
      title: 'External URL (legacy single link)',
      type: 'url',
    }),
    defineField({
      name: 'externalLinks',
      title: 'External Links',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'label', title: 'Label', type: 'string' },
            { name: 'url', title: 'URL', type: 'url' },
          ],
        },
      ],
    }),
    defineField({
      name: 'credits',
      title: 'Credits',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'role', title: 'Role', type: 'string' },
            { name: 'name', title: 'Name', type: 'string' },
          ],
        },
      ],
    }),
    defineField({
      name: 'color',
      title: 'Accent Color',
      type: 'color',
    }),
  ],
  orderings: [
    {
      title: 'Sort Order',
      name: 'sortOrder',
      by: [{ field: 'sortOrder', direction: 'asc' }],
    },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'client',
      media: 'thumbnail',
    },
  },
})
