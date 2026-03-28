import { defineType } from 'sanity'

export default defineType({
  name: 'mediaItem',
  title: 'Media Item',
  type: 'object',
  fields: [
    {
      name: 'mediaType',
      title: 'Media Type',
      type: 'string',
      options: {
        list: [
          { title: 'Image', value: 'image' },
          { title: 'Video', value: 'video' },
          { title: 'Audio', value: 'audio' },
        ],
      },
      initialValue: 'image',
    },
    {
      name: 'image',
      title: 'Image',
      type: 'image',
      options: { hotspot: true },
      hidden: ({ parent }) => parent?.mediaType !== 'image',
    },
    {
      name: 'video',
      title: 'Video File',
      type: 'file',
      options: { accept: 'video/*' },
      hidden: ({ parent }) => parent?.mediaType !== 'video',
    },
    {
      name: 'videoUrl',
      title: 'Video URL (Vimeo/External)',
      type: 'url',
      hidden: ({ parent }) => parent?.mediaType !== 'video',
    },
    {
      name: 'audio',
      title: 'Audio File',
      type: 'file',
      options: { accept: 'audio/*' },
      hidden: ({ parent }) => parent?.mediaType !== 'audio',
    },
    {
      name: 'section',
      title: 'Gallery Section',
      type: 'string',
      description: 'Group gallery items under a section heading (e.g., "Transit Domination", "Chevron Radio")',
    },
    {
      name: 'alt',
      title: 'Alt Text',
      type: 'string',
    },
    {
      name: 'caption',
      title: 'Caption',
      type: 'string',
    },
  ],
  preview: {
    select: {
      alt: 'alt',
      mediaType: 'mediaType',
      image: 'image',
    },
    prepare({ alt, mediaType, image }) {
      return {
        title: alt || 'Media item',
        subtitle: mediaType || 'image',
        media: image,
      }
    },
  },
})
