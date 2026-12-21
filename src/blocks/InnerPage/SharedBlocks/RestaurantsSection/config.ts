import type { Block } from 'payload'

export const RestaurantsBlock: Block = {
  slug: 'restaurantsBlock',
  interfaceName: 'RestaurantsBlockType',
  labels: {
    singular: 'Restaurants Block Section',
    plural: 'Restaurants Blocks Section',
  },

  admin: {
    group: 'Common Blocks',
  },
  imageURL: '/images/sections-image/restaurants-section.jpg',
  imageAltText: 'EV Zones Table Section Preview',
  fields: [
    {
      name: 'heading',
      type: 'text',
      label: 'Main Heading',
      defaultValue: 'Notable Restaurants in Chennai',
      required: true,
    },
    {
      name: 'newBatchDays',
      type: 'number',
      label: 'Show "NEW" badge for (days)',
      defaultValue: 30,
      admin: {
        description: 'Points with a date within these many days will show the NEW badge.',
      },
    },
    {
      name: 'sections',
      type: 'array',
      label: 'Restaurant Sections (Categories)',
      minRows: 1,
      fields: [
        {
          name: 'title',
          type: 'text',
          label: 'Section Title',
          required: true,
          admin: {
            placeholder: 'e.g., Global & Continental Cuisine',
          },
        },
        {
          name: 'points',
          type: 'array',
          label: 'Restaurants List',
          minRows: 1,
          fields: [
            {
              name: 'name',
              type: 'text',
              label: 'Restaurant Name',
              required: true,
            },
            {
              name: 'date',
              type: 'text',
              label: 'Date (DD/MM/YYYY)',
              admin: {
                placeholder: 'e.g., 22/10/2026',
              },
            },
            {
              name: 'description',
              type: 'textarea',
              label: 'Description',
              required: true,
            },
            {
              name: 'subDescription',
              type: 'textarea',
              label: 'Sub Description',
            },
            {
              name: 'locations',
              type: 'array',
              label: 'Locations',
              fields: [
                {
                  name: 'label',
                  type: 'text',
                  label: 'Area / Label',
                  required: true,
                  admin: {
                    placeholder: 'e.g., OMR, Adyar, Nungambakkam',
                  },
                },
                {
                  name: 'link',
                  type: 'text',
                  label: 'Google Maps Link',
                  required: true,
                  admin: {
                    placeholder: 'https://maps.app.goo.gl/...',
                  },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
