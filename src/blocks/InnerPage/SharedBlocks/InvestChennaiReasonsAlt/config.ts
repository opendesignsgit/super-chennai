import type { Block } from 'payload'

export const InvestChennaiReasonsAltBlock: Block = {
  slug: 'invReasons',
  interfaceName: 'InvReasonsBlockType',
  dbName: 'inv_r3_blk',
  labels: {
    singular: 'Invest Chennai Reasons (Alt)',
    plural: 'Invest Chennai Reasons Sections (Alt)',
  },
  admin: {
    group: 'Common Blocks',
  },

  imageURL: '/images/sections-image/whychennaiinvest.jpg',
  fields: [
    {
      name: 'sectionHeading',
      type: 'text',
      label: 'Section Heading',
      defaultValue: 'Why Chennai? Key Investment Reasons',
      required: false,
    },
    {
      name: 'sections',
      type: 'array',
      label: 'Sections',
      dbName: 'inv_r3_sec',
      fields: [
        {
          name: 'headingOverride',
          type: 'text',
          label: 'Heading Override (Optional)',
        },
        {
          name: 'items',
          type: 'array',
          label: 'Reason Items',
          dbName: 'inv_r3_items',
          fields: [
            {
              name: 'title',
              type: 'text',
              label: 'Item Title',
              required: true,
            },
            {
              name: 'image',
              type: 'upload',
              relationTo: 'media',
              label: 'Icon / Image',
            },
            {
              name: 'bulletsText',
              type: 'textarea',
              label: 'Bullet Points (One per line)',
              admin: {
                rows: 4,
              },
            },
          ],
        },
      ],
    },
  ],
}
