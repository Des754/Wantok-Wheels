import type { Access, CollectionConfig, PayloadRequest } from 'payload'
import {
  DEFAULT_SETTINGS,
  calculateLandedCost,
  type ExciseTier,
  type LandedCostSettingsValues,
} from '../utilities/landedCost'

const isLoggedIn: Access = ({ req }) => Boolean(req.user)

const num = (v: unknown, fallback: number): number =>
  typeof v === 'number' && Number.isFinite(v) ? v : fallback

const loadSettings = async (req: PayloadRequest): Promise<LandedCostSettingsValues> => {
  const cached = req.context?.landedSettings as LandedCostSettingsValues | undefined
  if (cached) return cached

  const g = (await req.payload.findGlobal({
    slug: 'landed-cost-settings',
  })) as unknown as Record<string, unknown>
  const d = DEFAULT_SETTINGS

  const settings: LandedCostSettingsValues = {
    exchangeRate: num(g.exchangeRate, d.exchangeRate),
    exciseStandard: num(g.exciseStandard, d.exciseStandard),
    exciseLarge: num(g.exciseLarge, d.exciseLarge),
    exciseHighEnd: num(g.exciseHighEnd, d.exciseHighEnd),
    exciseLuxury: num(g.exciseLuxury, d.exciseLuxury),
    gstPercent: num(g.gstPercent, d.gstPercent),
    customsEntryFeePgk: num(g.customsEntryFeePgk, d.customsEntryFeePgk),
    brokeragePgk: num(g.brokeragePgk, d.brokeragePgk),
    quarantinePgk: num(g.quarantinePgk, d.quarantinePgk),
    wharfHandlingPgk: num(g.wharfHandlingPgk, d.wharfHandlingPgk),
    safetyStickerPgk: num(g.safetyStickerPgk, d.safetyStickerPgk),
    mvilRegistrationPgk: num(g.mvilRegistrationPgk, d.mvilRegistrationPgk),
    markupPercent: num(g.markupPercent, d.markupPercent),
  }
  if (req.context) req.context.landedSettings = settings
  return settings
}

export const Vehicles: CollectionConfig = {
  slug: 'vehicles',
  labels: { singular: 'Vehicle', plural: 'Vehicles' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'year', 'fobUsd', 'status', 'updatedAt'],
  },
  defaultSort: '-createdAt',
  access: {
    read: () => true,
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (data && !data.slug && typeof data.title === 'string') {
          data.slug = data.title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)+/g, '')
        }
        return data
      },
    ],
  },
  fields: [
    { name: 'title', type: 'text', required: true, admin: { description: 'Example: 2018 Toyota Hilux Double Cab' } },
    { name: 'slug', type: 'text', unique: true, index: true, admin: { position: 'sidebar', description: 'Created automatically from the title.' } },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'available',
      admin: { position: 'sidebar' },
      options: [
        { label: 'Available', value: 'available' },
        { label: 'Reserved', value: 'reserved' },
        { label: 'Sold', value: 'sold' },
      ],
    },
    { name: 'make', type: 'text', required: true },
    { name: 'model', type: 'text', required: true },
    { name: 'year', type: 'number', required: true, min: 1990, max: 2035 },
    { name: 'mileageKm', type: 'number', min: 0, label: 'Mileage (km)' },
    { name: 'engineCc', type: 'number', required: true, min: 0, label: 'Engine size (cc)' },
    {
      name: 'bodyType',
      type: 'select',
      options: [
        { label: 'Sedan', value: 'sedan' },
        { label: 'Hatchback', value: 'hatchback' },
        { label: 'SUV', value: 'suv' },
        { label: 'Wagon', value: 'wagon' },
        { label: 'Pick-up / Ute', value: 'pickup' },
        { label: 'Van', value: 'van' },
        { label: 'Truck', value: 'truck' },
        { label: 'Bus', value: 'bus' },
      ],
    },
    {
      name: 'transmission',
      type: 'select',
      options: [
        { label: 'Automatic', value: 'automatic' },
        { label: 'Manual', value: 'manual' },
        { label: 'CVT', value: 'cvt' },
      ],
    },
    {
      name: 'fuel',
      type: 'select',
      options: [
        { label: 'Petrol', value: 'petrol' },
        { label: 'Diesel', value: 'diesel' },
        { label: 'Hybrid', value: 'hybrid' },
        { label: 'Electric', value: 'electric' },
      ],
    },
    {
      name: 'steering',
      type: 'select',
      required: true,
      defaultValue: 'rhd',
      options: [
        { label: 'Right-hand drive', value: 'rhd' },
        { label: 'Left-hand drive', value: 'lhd' },
      ],
    },
    { name: 'color', type: 'text' },
    { name: 'chassisNo', type: 'text', label: 'Chassis number' },
    { name: 'refNo', type: 'text', label: 'Supplier ref no', index: true, admin: { description: 'Example: YMM00561' } },
    { name: 'modelCode', type: 'text', label: 'Model code' },
    { name: 'engineCode', type: 'text', label: 'Engine code' },
    { name: 'grade', type: 'text', label: 'Grade' },
    { name: 'registrationMonth', type: 'number', min: 1, max: 12, label: 'Registration month (if known)' },
    {
      name: 'drivetrain',
      type: 'select',
      options: [
        { label: '2WD', value: '2wd' },
        { label: '4WD', value: '4wd' },
      ],
    },
    { name: 'doors', type: 'number', min: 1, max: 6 },
    { name: 'seats', type: 'number', min: 1, max: 60 },
    { name: 'dimensions', type: 'text', label: 'Dimensions (L x W x H)' },
    {
      name: 'sourceUrl',
      type: 'text',
      label: 'Supplier listing link (private)',
      access: { read: ({ req }) => Boolean(req.user) },
      admin: { description: 'Only visible to you. Never shown to customers.' },
    },
    { name: 'auctionGrade', type: 'text', label: 'Auction grade (if any)' },
    {
      name: 'destinationPort',
      type: 'select',
      required: true,
      defaultValue: 'port-moresby',
      options: [
        { label: 'Port Moresby', value: 'port-moresby' },
        { label: 'Lae', value: 'lae' },
        { label: 'Other', value: 'other' },
      ],
    },
    {
      name: 'exciseTier',
      type: 'select',
      required: true,
      defaultValue: 'standard',
      label: 'Excise tier',
      admin: { description: 'Ask your customs broker which tier applies to this engine size.' },
      options: [
        { label: 'Standard passenger', value: 'standard' },
        { label: 'Large engine', value: 'large' },
        { label: 'High end', value: 'highEnd' },
        { label: 'Luxury / special', value: 'luxury' },
      ],
    },
    { name: 'fobUsd', type: 'number', required: true, min: 0, label: 'FOB price (US$)', admin: { description: 'Price in Japan, before shipping.' } },
    { name: 'freightUsd', type: 'number', required: true, min: 0, label: 'Freight to PNG (US$)' },
    { name: 'insuranceUsd', type: 'number', required: true, min: 0, defaultValue: 270, label: 'Marine insurance (US$)' },
    {
      name: 'listingType',
      type: 'select',
      required: true,
      defaultValue: 'stock',
      label: 'Listing type',
      admin: { position: 'sidebar' },
      options: [
        { label: 'Our stock / ordered through us', value: 'stock' },
        { label: 'Link listing (seller website)', value: 'link' },
      ],
    },
    {
      name: 'externalUrl',
      type: 'text',
      label: 'Link to the seller listing',
      admin: {
        description: 'Public. Shown as a View original listing button. Only add links you have permission to list.',
        condition: (data) => data?.listingType === 'link',
      },
    },
    {
      name: 'sourceName',
      type: 'text',
      label: 'Seller / exporter name',
      admin: { condition: (data) => data?.listingType === 'link' },
    },
    {
      name: 'photos',
      type: 'array',
      labels: { singular: 'Photo', plural: 'Photos' },
      fields: [{ name: 'image', type: 'upload', relationTo: 'media', required: true }],
    },
    { name: 'description', type: 'textarea' },
    {
      name: 'landed',
      type: 'json',
      virtual: true,
      label: 'Landed cost (calculated)',
      admin: {
        readOnly: true,
        description: 'Calculated from the fields above and the Landed cost settings. Not stored.',
      },
      hooks: {
        afterRead: [
          async ({ siblingData, req }) => {
            const row = (siblingData ?? {}) as Record<string, unknown>
            const fob = Number(row.fobUsd)
            const freight = Number(row.freightUsd)
            if (!Number.isFinite(fob) || !Number.isFinite(freight)) return null
            const insuranceRaw = Number(row.insuranceUsd)
            const insurance = Number.isFinite(insuranceRaw) ? insuranceRaw : 0
            const tier = ((row.exciseTier as ExciseTier) || 'standard') as ExciseTier
            const settings = await loadSettings(req)
            return calculateLandedCost(
              { fobUsd: fob, freightUsd: freight, insuranceUsd: insurance, exciseTier: tier },
              settings,
            )
          },
        ],
      },
    },
  ],
}
