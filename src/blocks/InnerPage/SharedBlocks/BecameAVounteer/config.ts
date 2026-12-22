import type { Block } from 'payload'

export const BecomeVolunteerAltBlock: Block = {
  slug: 'becomeVolunteerAlt',
  interfaceName: 'BecomeVolunteerAltBlockType',
  dbName: 'vol_alt_block',
  labels: {
    singular: 'Become A Volunteer New',
    plural: 'Become A Volunteer Sections New',
  },
  admin: {
    group: 'Homepage Sections',
  },

  imageURL: '/images/sections-image/Volunteer.png',

  fields: [
    {
      name: 'runningTextLine1',
      type: 'text',
      label: 'Running Background Text (Line 1)',
      defaultValue: 'BECOME A',
    },
    {
      name: 'runningTextLine2',
      type: 'text',
      label: 'Running Background Text (Line 2)',
      defaultValue: 'VOLUNTEER',
    },
    {
      name: 'headingSmall',
      type: 'text',
      label: 'Top Small Heading',
      defaultValue: 'BECOME A',
    },
    {
      name: 'headingMain',
      type: 'text',
      label: 'Main Heading',
      defaultValue: 'Volunteer',
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Intro Description',
      defaultValue:
        'Change things! Contribute your time and expertise to worthwhile causes in Chennai.',
    },
    {
      name: 'slides',
      type: 'array',
      label: 'Volunteer Slides',
      dbName: 'vol_alt_slides',
      minRows: 1,
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: 'Slide Image',
          required: true,
        },
        {
          name: 'altTag',
          type: 'text',
          label: 'Image Alt Tag (Optional)',
        },
        {
          name: 'title',
          type: 'text',
          label: 'Slide Title',
          required: true,
        },
        {
          name: 'subtitle',
          type: 'text',
          label: 'Slide Subtitle',
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Slide Description',
        },
        {
          name: 'ctaLabel',
          type: 'text',
          label: 'Button Label',
          defaultValue: 'Explore More',
        },
        {
          name: 'link',
          type: 'text',
          label: 'Button URL',
          defaultValue: '/volunteer-in-chennai',
        },
      ],
    },
  ],
}
