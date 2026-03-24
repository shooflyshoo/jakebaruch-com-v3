import { defineType } from 'sanity'

export default defineType({
  name: 'projectLink',
  title: 'Project Link',
  type: 'object',
  fields: [
    {
      name: 'label',
      title: 'Label',
      type: 'string',
    },
    {
      name: 'url',
      title: 'URL',
      type: 'url',
    },
  ],
})
