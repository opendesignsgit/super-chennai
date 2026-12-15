import type { Block } from 'payload'

export const Chezquizz: Block = {
  slug: 'chezquizz',
  interfaceName: 'ChezquizzBlock',
  labels: {
    singular: 'Chezquizz Block',
    plural: 'Chezquizz Blocks',
  },

  imageURL: '/images/sections-image/chenzquizz.jpg',
  admin: {
    group: 'Homepage Sections',
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      required: true,
      defaultValue: 'Chenz Quiz',
      label: 'Section Heading',
    },
    {
      name: 'paragraphs',
      type: 'array',
      required: true,
      minRows: 1,
      label: 'Description Paragraphs',
      defaultValue: [
        {
          text: 'Chennai has a story behind every street, a memory in every corner and something new to discover every day. Chenz Quiz brings that city spirit into a fun knowledge challenge.',
        },
        {
          text: 'Explore interesting questions, test what you know, beat the clock and see where you stand among fellow Chennai enthusiasts.',
        },
      ],
      fields: [
        {
          name: 'text',
          type: 'textarea',
          required: true,
          label: 'Paragraph Text',
        },
      ],
    },
    {
      name: 'buttonLabel',
      type: 'text',
      required: true,
      defaultValue: "Let's Go",
      label: 'Button Text',
    },
    {
      name: 'buttonLink',
      type: 'text',
      required: true,
      defaultValue: 'https://chenzquiz.superchennai.com/',
      label: 'Button URL',
    },
    {
      name: 'openInNewTab',
      type: 'checkbox',
      defaultValue: false,
      label: 'Open Link in New Tab',
    },
    {
      name: 'centralSketch',
      type: 'upload',
      relationTo: 'media',
      required: false,
      label: 'Central Landmark Sketch (Optional - defaults to /images/sketch-central.png)',
    },
    {
      name: 'templeSketch',
      type: 'upload',
      relationTo: 'media',
      required: false,
      label: 'Anna Nagar Temple Sketch (Optional - defaults to /images/sketch-temple.png)',
    },
    {
      name: 'lighthouseSketch',
      type: 'upload',
      relationTo: 'media',
      required: false,
      label: 'Marina Lighthouse Sketch (Optional - defaults to /images/sketch-lighthouse.png)',
    },
  ],
}
