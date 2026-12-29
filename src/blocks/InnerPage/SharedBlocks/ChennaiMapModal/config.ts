import type { Block } from 'payload'

export const ChennaiMapModalBlock: Block = {
  slug: 'chennaiMapModal',
  interfaceName: 'ChennaiMapModalBlockType',
  dbName: 'map_mod_blk',
  labels: {
    singular: 'Chennai Map Modal',
    plural: 'Chennai Map Modals',
  },
  admin: {
    group: 'Common Blocks',
  },
  imageURL: '/images/sections-image/mapsection.jpg',
  fields: [
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: 'Map Image',
      required: true,
    },
    {
      name: 'altTag',
      type: 'text',
      label: 'Alt Text',
      defaultValue: 'chennai transmit',
    },
    {
      name: 'closeIcon',
      type: 'upload',
      relationTo: 'media',
      label: 'Close Button Icon (Optional)',
    },
    {
      name: 'caption',
      type: 'text',
      label: 'Modal Caption (Optional)',
    },
  ],
}
