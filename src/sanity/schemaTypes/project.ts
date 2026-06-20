export default {
  name: 'project',
  title: 'Luxury Villa Projects',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Project Name',
      type: 'string',
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
    },
    {
      name: 'mainImage',
      title: 'Main Image',
      type: 'image',
      options: { hotspot: true },
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: ['Kitchen', 'Bedroom', 'Living Area', 'Outdoor'],
      },
    },
  ],
}