import { Block } from 'payload'

export const createChenzInvest2026Block = (dbPrefix = 'chenz_inv_2026'): Block => ({
  slug: 'ChenzInvest2026Block',
  dbName: dbPrefix,
  labels: {
    singular: 'Chenz Invest 2026 Section',
    plural: 'Chenz Invest 2026 Sections',
  },
  admin: {
    group: 'Invest Page',
  },
  imageURL: '/images/sections-image/InvestTabSection.jpg',
  fields: [
    {
      name: 'categories',
      dbName: `${dbPrefix}_cats`,
      type: 'array',
      label: 'Invest Categories (2026)',
      minRows: 1,
      fields: [
        { name: 'categoryTabLabel', type: 'text', label: 'Tab Title Label', required: true },
        { name: 'categoryHeadingTitle', type: 'text', label: 'Category Main Title', required: true },
        { name: 'categorySummaryText', type: 'textarea', label: 'Category Summary Description', required: true },
        {
          name: 'investCards2026',
          dbName: `${dbPrefix}_cards`,
          type: 'array',
          label: 'Investment Option Cards',
          fields: [
            { name: 'cardTitle', type: 'text', label: 'Card Title', required: true },
            { name: 'cardDescription', type: 'textarea', label: 'Card Description', required: true },
            { name: 'cardMedia', type: 'upload', relationTo: 'media', label: 'Card Image Asset', required: true },
            { name: 'cardMediaAltText', type: 'text', label: 'Image Alt Text' },
          ],
        },
      ],
    },
  ],
})

export const ChenzInvest2026Block: Block = createChenzInvest2026Block('chenz_inv_2026')