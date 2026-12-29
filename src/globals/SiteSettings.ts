import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Business details',
  access: {
    read: () => true,
    update: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: 'businessName', type: 'text', label: 'Business name', defaultValue: 'Wantok Wheels' },
    {
      name: 'tagline',
      type: 'text',
      label: 'Tagline',
      defaultValue: 'Japanese used cars, delivered to PNG at one clear price',
    },
    { name: 'logo', type: 'upload', relationTo: 'media', label: 'Logo' },
    { name: 'phone', type: 'text', label: 'Phone' },
    { name: 'whatsapp', type: 'text', label: 'WhatsApp number (with country code, for example 675...)' },
    { name: 'email', type: 'email', label: 'Email' },
    { name: 'address', type: 'textarea', label: 'Address' },
    { name: 'hours', type: 'textarea', label: 'Opening hours' },
    { name: 'facebookUrl', type: 'text', label: 'Facebook page link' },
  ],
}
