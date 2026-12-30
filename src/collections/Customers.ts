import type { Access, CollectionConfig } from 'payload'

// Only people who log in to the admin dashboard can read or change customer records.
// Customers sign in through our own account pages (see utilities/customerAuth.ts), so they
// have no access to the Payload API at all.
const isAdmin: Access = ({ req }) => Boolean(req.user)

export const Customers: CollectionConfig = {
  slug: 'customers',
  labels: { singular: 'Customer', plural: 'Customers' },
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['name', 'email', 'whatsapp', 'status', 'createdAt'],
    group: 'Customers',
    description:
      'People who signed up on the website. To block someone, set Status to Suspended. To log someone out everywhere, add 1 to Session version.',
  },
  defaultSort: '-createdAt',
  access: {
    create: isAdmin,
    read: isAdmin,
    update: isAdmin,
    delete: isAdmin,
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'email', type: 'text', required: true, unique: true, index: true },
    { name: 'whatsapp', type: 'text', required: true, label: 'WhatsApp number' },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'active',
      admin: { position: 'sidebar' },
      options: [
        { label: 'Active', value: 'active' },
        { label: 'Suspended', value: 'suspended' },
      ],
    },
    {
      name: 'passwordHash',
      type: 'text',
      required: true,
      access: { read: () => false, update: () => false, create: () => false },
      admin: { hidden: true },
    },
    {
      name: 'sessionVersion',
      type: 'number',
      required: true,
      defaultValue: 0,
      admin: { position: 'sidebar', description: 'Add 1 to log this customer out on every device.' },
    },
    { name: 'failedLogins', type: 'number', defaultValue: 0, admin: { position: 'sidebar', readOnly: true } },
    { name: 'lockedUntil', type: 'date', admin: { position: 'sidebar', readOnly: true } },
    { name: 'lastLoginAt', type: 'date', admin: { position: 'sidebar', readOnly: true } },
    { name: 'termsAcceptedAt', type: 'date', admin: { position: 'sidebar', readOnly: true } },
  ],
}
