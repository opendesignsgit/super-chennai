// import type { Block } from 'payload'

// export const InnerPageHeroBannerAltBlock: Block = {
//   slug: 'innerPageHeroBannerAlt',
//   interfaceName: 'InnerPageHeroBannerAltBlockType',
//   dbName: 'hero_banner_alt',
//   labels: {
//     singular: 'Inner Page Hero Banner (Alt)',
//     plural: 'Inner Page Hero Banners (Alt)',
//   },
//   admin: {
//     group: 'Common Blocks',
//   },
//   imageURL: '/images/sections-image/herobanner.jpg',
//   fields: [
//     {
//       name: 'bannerImage',
//       type: 'upload',
//       relationTo: 'media',
//       label: 'Desktop Banner Image',
//       required: true,
//     },
//     {
//       name: 'mobileBannerImage',
//       type: 'upload',
//       relationTo: 'media',
//       label: 'Mobile Banner Image (Optional)',
//       admin: {
//         description: 'If left empty, the desktop image will be used on mobile screens as fallback.',
//       },
//     },

//     {
//       name: 'bannerLink',
//       type: 'text',
//       label: 'Banner Click URL (Optional)',
//       admin: {
//         description: 'Leave empty if the banner should not be clickable.',
//       },
//     },
//     {
//       name: 'openInNewTab',
//       type: 'checkbox',
//       label: 'Open Banner Link in New Tab (_blank)',
//       defaultValue: false,
//       admin: {
//         description:
//           'Check this box to open the link in a new tab. Unchecked opens in the same tab.',
//       },
//     },

//     {
//       name: 'enableSearch',
//       type: 'checkbox',
//       label: 'Enable Search Bar Component',
//       defaultValue: true,
//     },
//   ],
// }

import type { Block } from 'payload'

export const InnerPageHeroBannerAltBlock: Block = {
  slug: 'innerPageHeroBannerAlt',
  interfaceName: 'InnerPageHeroBannerAltBlockType',
  dbName: 'hero_banner_alt',
  labels: {
    singular: 'Inner Page Hero with Clickable',
    plural: 'Inner Page Hero with Clickable',
  },
  admin: {
    group: 'Common Blocks',
  },
  imageURL: '/images/sections-image/clickablelinkbanner.jpg',
  fields: [
    {
      name: 'bannerImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Desktop Banner Image',
      required: true,
    },
    {
      name: 'mobileBannerImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Mobile Banner Image (Optional)',
      admin: {
        description: 'If left empty, the desktop image will be used on mobile screens as fallback.',
      },
    },
    {
      name: 'bannerLink',
      type: 'text',
      label: 'Banner Click URL (Optional)',
      admin: {
        description: 'Leave empty if the banner should not be clickable.',
      },
    },
    {
      name: 'scrollToSection',
      type: 'select',
      label: 'Scroll to Section (1-20)',
      admin: {
        description:
          'Select Section 1-20 to scroll down on banner click without using manual IDs. Overrides Banner Click URL.',
      },
      options: Array.from({ length: 20 }, (_, i) => ({
        label: `Section ${i + 1}`,
        value: String(i + 1),
      })),
    },
    {
      name: 'openInNewTab',
      type: 'checkbox',
      label: 'Open Banner Link in New Tab (_blank)',
      defaultValue: false,
      admin: {
        description:
          'Check this box to open the link in a new tab. Unchecked opens in the same tab.',
      },
    },
    {
      name: 'enableSearch',
      type: 'checkbox',
      label: 'Enable Search Bar Component',
      defaultValue: true,
    },
  ],
}
