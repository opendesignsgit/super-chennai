// import { Block } from 'payload'

// const HeroSlider: Block = {
//   slug: 'heroSliderBlock',
//   labels: {
//     singular: 'Hero Slider',
//     plural: 'Hero Sliders',
//   },
//   imageURL: '/images/sections-image/HeroSlider.jpg',
//   admin: {
//     group: 'Homepage Sections',
//   },
//   fields: [
//     {
//       name: 'slides',
//       type: 'array',
//       required: true,
//       label: 'Slides',
//       fields: [
//         {
//           name: 'image',
//           type: 'upload',
//           relationTo: 'media',
//           required: true,
//         },

//         {
//           name: 'title',
//           type: 'text',
//         },
//         {
//           name: 'description',
//           type: 'textarea',
//         },
//       ],
//     },
//   ],
// }

// export default HeroSlider
import { Block } from 'payload'

const HeroSlider: Block = {
  slug: 'heroSliderBlock',
  labels: {
    singular: 'Hero Slider',
    plural: 'Hero Sliders',
  },
  imageURL: '/images/sections-image/HeroSlider.jpg',
  admin: {
    group: 'Homepage Sections',
  },
  fields: [
    {
      name: 'slides',
      type: 'array',
      required: true,
      label: 'Slides',
      fields: [
        {
          name: 'image',
          label: 'Desktop Image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
        {
          name: 'mobileImage',
          label: 'Mobile Image (Optional)',
          type: 'upload',
          relationTo: 'media',
          admin: {
            description: 'If not uploaded, the desktop image will be used on mobile.',
          },
        },
        {
          name: 'title',
          type: 'text',
        },
        {
          name: 'description',
          type: 'textarea',
        },
      ],
    },
  ],
}

export default HeroSlider