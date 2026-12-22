import type { Block } from 'payload'

export const VisitDetailSectionsBlock: Block = {
  slug: 'visitDetailSections',
  interfaceName: 'VisitDetailSectionsBlockType',
  dbName: 'visit_detail_sections',
  labels: {
    singular: 'Accommodation Page Section',
    plural: 'Accommodation Page Sections',
  },
  admin: {
    group: 'Common Blocks',
  },

  imageURL: '/images/sections-image/hotlesgridd.jpg',
  imageAltText: 'EV Zones Table Section Preview',
  fields: [
    {
      name: 'backgroundText',
      type: 'text',
      label: 'Background Scrolling Text',
      defaultValue: 'Visit  in Chennai  Visit  in Chennai',
    },
    {
      name: 'introHeading',
      type: 'text',
      label: 'Intro Heading',
      defaultValue: 'Aromatic Burmese Curries',
      required: true,
    },
    {
      name: 'introDescription',
      type: 'textarea',
      label: 'Intro Description',
      defaultValue:
        'Taste the distinctive spice combination of Burmese chicken or vegetable curries, which are often milder and different from Indian curries.',
    },
    {
      name: 'detailSections',
      type: 'array',
      label: 'Detail Sections',
      dbName: 'visit_detail_items',
      fields: [
        {
          name: 'title',
          type: 'text',
          label: 'Title',
          required: true,
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: 'Image',
        },
        {
          name: 'rating',
          type: 'number',
          label: 'Rating (0 - 5)',
          min: 0,
          max: 5,
          admin: {
            step: 0.1,
          },
        },
        {
          name: 'knowMoreLabel',
          type: 'text',
          label: 'Primary Link Label',
          defaultValue: 'Know More',
        },
        {
          name: 'link1',
          type: 'text',
          label: 'Know More URL',
        },
        {
          name: 'viewLocationLabel',
          type: 'text',
          label: 'Secondary Link Label',
          defaultValue: 'View Location',
        },
        {
          name: 'link2',
          type: 'text',
          label: 'View Location URL',
        },
      ],
    },
  ],
}
