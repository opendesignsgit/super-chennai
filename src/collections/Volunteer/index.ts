// import {
//   BlocksFeature,
//   FixedToolbarFeature,
//   HeadingFeature,
//   HorizontalRuleFeature,
//   InlineToolbarFeature,
//   lexicalEditor,
// } from '@payloadcms/richtext-lexical'
// import type { CollectionConfig } from 'payload'

// import { authenticated } from '../../access/authenticated'
// import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'

// import { generatePreviewPath } from '../../utilities/generatePreviewPath'
// import { populateAuthors } from './hooks/populateAuthors'
// import { revalidateDelete, revalidatePost } from './hooks/revalidatePost'

// import { slugField } from 'src/fields/slug'
// import {
//   MetaDescriptionField,
//   MetaImageField,
//   MetaTitleField,
//   OverviewField,
//   PreviewField,
// } from '@payloadcms/plugin-seo/fields'

// import { socialReelSlider } from 'src/blocks/HomePage/SocialChennai/config'
// import ExploreMoreChennaiBlock from 'src/blocks/InnerPage/SharedBlocks/Explore/config'
// import ZigZagContentBlock from 'src/blocks/InnerPage/SharedBlocks/ZigZagContent/config'
// export const Volunteer: CollectionConfig<'volunteer'> = {
//   slug: 'volunteer',
//   access: {
//     create: authenticated,
//     delete: authenticated,
//     read: authenticatedOrPublished,
//     update: authenticated,
//   },

//   defaultPopulate: {
//     title: true,
//     slug: true,
//     categories: true,
//     meta: {
//       image: true,
//       description: true,
//     },
//   },
//   admin: {
//     defaultColumns: ['title', 'slug', 'updatedAt'],
//        group: '🏙️ Chennai Content',
//     livePreview: {
//       url: ({ data, req }) => {
//         const path = generatePreviewPath({
//           slug: typeof data?.slug === 'string' ? data.slug : '',
//           collection: 'volunteer',
//           req,
//         })

//         return path
//       },
//     },
//     preview: (data, { req }) =>
//       generatePreviewPath({
//         slug: typeof data?.slug === 'string' ? data.slug : '',
//         collection: 'volunteer',
//         req,
//       }),
//     useAsTitle: 'title',
//   },
//   fields: [
//     {
//       name: 'title',
//       type: 'text',
//       required: true,
//     },
//     {
//       type: 'tabs',
//       tabs: [
//         {
//           fields: [
//             //####################### BANNER CONTENT  ############################################
//             {
//               name: 'heroImage',
//               type: 'upload',
//               relationTo: 'media',
//             },
//             //####################### FILED CONTENT CONTENT  ############################################
//             {
//               name: 'image',
//               type: 'upload',
//               relationTo: 'media',
//               required: true,
//             },
//             {
//               name: 'Voluenteer title',
//               type: 'text',
//               required: true,
//               // maxLength: 100,
//               admin: {
//                 description: 'Maximum 100 characters allowed',
//               },
//             },
//             {
//               name: 'subtitle',
//               type: 'text',
//               // maxLength: 400,
//               admin: {
//                 description: 'Maximum 400 characters allowed',
//               },
//             },
//             {
//               name: 'description',
//               type: 'textarea',
//               // maxLength: 400,
//               admin: {
//                 description: 'Maximum 400 characters allowed',
//               },
//             },
//             {
//               name: 'content',
//               type: 'richText',
//               editor: lexicalEditor({
//                 features: ({ rootFeatures }) => {
//                   return [
//                     ...rootFeatures,
//                     HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4'] }),
//                     BlocksFeature({
//                       blocks: [ZigZagContentBlock, ExploreMoreChennaiBlock, socialReelSlider],
//                     }),
//                     FixedToolbarFeature(),
//                     InlineToolbarFeature(),
//                     HorizontalRuleFeature(),
//                   ]
//                 },
//               }),
//               label: false,
//               // required: true,
//             },
//           ],
//           label: 'Content',
//         },
//         {
//           fields: [
//             {
//               name: 'relatedvolunteer',
//               type: 'relationship',
//               admin: {
//                 position: 'sidebar',
//               },
//               filterOptions: ({ id }) => {
//                 return {
//                   id: {
//                     not_in: [id],
//                   },
//                 }
//               },
//               hasMany: true,
//               relationTo: 'volunteer',
//             },
//             {
//               name: 'categories',
//               type: 'relationship',
//               admin: {
//                 position: 'sidebar',
//               },
//               hasMany: true,
//               relationTo: 'categories',
//             },
//           ],
//           label: 'Meta',
//         },
//         {
//           name: 'meta',
//           label: 'SEO',
//           fields: [
//             OverviewField({
//               titlePath: 'meta.title',
//               descriptionPath: 'meta.description',
//               imagePath: 'meta.image',
//             }),
//             MetaTitleField({
//               hasGenerateFn: true,
//             }),
//             MetaImageField({
//               relationTo: 'media',
//             }),

//             MetaDescriptionField({}),
//             PreviewField({
       
//               hasGenerateFn: true,

//               titlePath: 'meta.title',
//               descriptionPath: 'meta.description',
//             }),
//           ],
//         },

//         //############ FILEDS CONTENTS ##########################
//       ],
//     },
//     {
//       name: 'publishedAt',
//       type: 'date',
//       admin: {
//         date: {
//           pickerAppearance: 'dayAndTime',
//         },
//         position: 'sidebar',
//       },
//       hooks: {
//         beforeChange: [
//           ({ siblingData, value }) => {
//             if (siblingData._status === 'published' && !value) {
//               return new Date()
//             }
//             return value
//           },
//         ],
//       },
//     },
//     {
//       name: 'authors',
//       type: 'relationship',
//       admin: {
//         position: 'sidebar',
//       },
//       hasMany: true,
//       relationTo: 'users',
//     },

//     {
//       name: 'populatedAuthors',
//       type: 'array',
//       access: {
//         update: () => false,
//       },
//       admin: {
//         disabled: true,
//         readOnly: true,
//       },
//       fields: [
//         {
//           name: 'id',
//           type: 'text',
//         },
//         {
//           name: 'name',
//           type: 'text',
//         },
//       ],
//     },
//     ...slugField(),
//   ],
//   hooks: {
//     afterChange: [revalidatePost],
//     afterRead: [populateAuthors],
//     afterDelete: [revalidateDelete],
//   },
//   versions: {
//     drafts: {
//       autosave: {
//         interval: 100, // We set this interval for optimal live preview
//       },
//       schedulePublish: true,
//     },
//     maxPerDoc: 50,
//   },
// }
