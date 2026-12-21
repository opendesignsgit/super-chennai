import type { Block } from 'payload'

export const ModalFormPopupBlock: Block = {
  slug: 'modalFormPopupBlock',
  interfaceName: 'ModalFormPopupBlockType',
  labels: {
    singular: 'Modal Form Popup',
    plural: 'Modal Form Popups',
  },

  admin: {
    group: 'Common Blocks',
  },
  imageURL: '/images/sections-image/modal-popup-img.jpg',
  imageAltText: 'EV Zones Table Section Preview',
  fields: [
    {
      name: 'eyebrowText',
      type: 'text',
      label: 'Top Tagline Text',
      defaultValue: 'Limited Seats Only • Register Now',
    },
    {
      name: 'heading',
      type: 'text',
      label: 'Main Heading',
      defaultValue: 'Join Us for a Conversation with Karthik Kumar',
      required: true,
    },
    {
      name: 'eventDate',
      type: 'text',
      label: 'Event Date Text',
      defaultValue: 'On 14th Nov',
    },
    {
      name: 'buttonText',
      type: 'text',
      label: 'Trigger Button Text',
      defaultValue: 'Register Now',
      required: true,
    },
    {
      name: 'modalHeading',
      type: 'text',
      label: 'Popup Modal Heading',
      defaultValue: 'Register to express interest',
      required: true,
    },
    {
      name: 'submitButtonText',
      type: 'text',
      label: 'Submit Button Text',
      defaultValue: 'Submit',
    },
    {
      name: 'enableOtp',
      type: 'checkbox',
      label: 'Enable Mobile OTP Verification',
      defaultValue: true,
    },
    {
      name: 'apiEndpoint',
      type: 'text',
      label: 'Form Submit API Endpoint',
      defaultValue: '/api/arattai-register',
      admin: {
        description: 'Backend API URL to submit the registration form.',
      },
    },
  ],
}
