import type { GlobalConfig } from 'payload'
import { DEFAULT_SETTINGS } from '../utilities/landedCost'

const numberField = (name: string, label: string, defaultValue: number, description: string) => ({
  name,
  label,
  type: 'number' as const,
  required: true,
  min: 0,
  defaultValue,
  admin: { description },
})

export const LandedCostSettings: GlobalConfig = {
  slug: 'landed-cost-settings',
  label: 'Landed cost settings',
  access: {
    read: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
  },
  fields: [
    numberField('exchangeRate', 'Exchange rate (PGK per US$1)', DEFAULT_SETTINGS.exchangeRate, 'BSP TT Sell rate plus a 2-3% safety buffer.'),
    numberField('exciseStandard', 'Excise % - Standard', DEFAULT_SETTINGS.exciseStandard, 'Percent of CIF. Confirm with your customs broker.'),
    numberField('exciseLarge', 'Excise % - Large engine', DEFAULT_SETTINGS.exciseLarge, 'Percent of CIF.'),
    numberField('exciseHighEnd', 'Excise % - High end', DEFAULT_SETTINGS.exciseHighEnd, 'Percent of CIF.'),
    numberField('exciseLuxury', 'Excise % - Luxury / special', DEFAULT_SETTINGS.exciseLuxury, 'Percent of CIF.'),
    numberField('gstPercent', 'GST %', DEFAULT_SETTINGS.gstPercent, 'Charged on CIF plus excise.'),
    numberField('customsEntryFeePgk', 'Customs entry fee (K)', DEFAULT_SETTINGS.customsEntryFeePgk, 'Fixed fee per vehicle.'),
    numberField('brokeragePgk', 'Brokerage (K)', DEFAULT_SETTINGS.brokeragePgk, 'Licensed customs broker fee.'),
    numberField('quarantinePgk', 'Quarantine (K)', DEFAULT_SETTINGS.quarantinePgk, ''),
    numberField('wharfHandlingPgk', 'Wharf handling (K)', DEFAULT_SETTINGS.wharfHandlingPgk, ''),
    numberField('safetyStickerPgk', 'Safety inspection and sticker (K)', DEFAULT_SETTINGS.safetyStickerPgk, ''),
    numberField('mvilRegistrationPgk', 'MVIL registration (K)', DEFAULT_SETTINGS.mvilRegistrationPgk, 'Registration and CTP with Motor Vehicles Insurance Limited.'),
    numberField('markupPercent', 'Our service fee / markup %', DEFAULT_SETTINGS.markupPercent, 'Added on top of the landed cost. Customers see it as a "service fee" line.'),
    {
      name: 'registrationFees',
      label: 'Registration and safety sticker by vehicle type',
      type: 'array',
      admin: { description: 'PLACEHOLDERS. Replace with the real amounts from MVIL for each vehicle type.' },
      defaultValue: [
        { vehicleType: 'sedan', mvilRegistrationPgk: 600, safetyStickerPgk: 60 },
        { vehicleType: 'hatchback', mvilRegistrationPgk: 600, safetyStickerPgk: 60 },
        { vehicleType: 'wagon', mvilRegistrationPgk: 600, safetyStickerPgk: 60 },
        { vehicleType: 'suv', mvilRegistrationPgk: 600, safetyStickerPgk: 60 },
        { vehicleType: 'pickup', mvilRegistrationPgk: 600, safetyStickerPgk: 60 },
        { vehicleType: 'van', mvilRegistrationPgk: 600, safetyStickerPgk: 60 },
        { vehicleType: 'truck', mvilRegistrationPgk: 600, safetyStickerPgk: 60 },
        { vehicleType: 'bus', mvilRegistrationPgk: 600, safetyStickerPgk: 60 },
      ],
      fields: [
        {
          name: 'vehicleType',
          type: 'select',
          required: true,
          options: [
            { label: 'Sedan', value: 'sedan' },
            { label: 'Hatchback', value: 'hatchback' },
            { label: 'Wagon', value: 'wagon' },
            { label: 'SUV', value: 'suv' },
            { label: 'Pick-up / Ute', value: 'pickup' },
            { label: 'Van', value: 'van' },
            { label: 'Truck', value: 'truck' },
            { label: 'Bus', value: 'bus' },
          ],
        },
        { name: 'mvilRegistrationPgk', type: 'number', required: true, min: 0, label: 'MVIL registration (K)' },
        { name: 'safetyStickerPgk', type: 'number', required: true, min: 0, label: 'Safety sticker (K)' },
      ],
    },
  ],
}
