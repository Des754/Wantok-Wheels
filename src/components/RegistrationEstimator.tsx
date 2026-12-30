'use client'

import { useState } from 'react'
import {
  GVW_MAX_KG,
  GVW_MIN_KG,
  USE_LABELS,
  listMakes,
  listModels,
  listUses,
  makeLabel,
  modelLabel,
  mvilEstimate,
  registrationFromGvw,
} from '@/utilities/mvilRegistration'

const kina = (n: number) =>
  'K' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

const field = 'border border-border rounded-md p-2 bg-background w-full'

export function RegistrationEstimator() {
  const makes = listMakes()
  const [make, setMake] = useState('')
  const [model, setModel] = useState('')
  const [use, setUse] = useState('')
  const [gvw, setGvw] = useState('')

  const models = make ? listModels(make) : []
  const uses = make && model ? listUses(make, model) : []
  const ctp = make && model && use ? mvilEstimate(make, model, use) : null
  const gvwKg = gvw.trim() === '' ? NaN : Number(gvw)
  const band = registrationFromGvw(gvwKg)
  const gvwBad = gvw.trim() !== '' && !band
  const ready = Boolean(ctp && band)

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1 text-sm font-medium">
          Make
          <select
            className={field}
            value={make}
            onChange={(e) => {
              setMake(e.target.value)
              setModel('')
              setUse('')
            }}
          >
            <option value="">Select make</option>
            {makes.map((m) => (
              <option key={m} value={m}>
                {makeLabel(m)}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1 text-sm font-medium">
          Model
          <select
            className={field}
            value={model}
            disabled={!make}
            onChange={(e) => {
              const next = e.target.value
              setModel(next)
              const available = make && next ? listUses(make, next) : []
              setUse(available.includes('private') ? 'private' : '')
            }}
          >
            <option value="">Select model</option>
            {models.map((m) => (
              <option key={m} value={m}>
                {modelLabel(m)}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1 text-sm font-medium">
          Vehicle use
          <select className={field} value={use} disabled={!model} onChange={(e) => setUse(e.target.value)}>
            <option value="">Select use</option>
            {uses.map((u) => (
              <option key={u} value={u}>
                {USE_LABELS[u] ?? u}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1 text-sm font-medium">
          Gross vehicle weight in kg (required)
          <input
            className={field}
            type="number"
            inputMode="numeric"
            min={GVW_MIN_KG}
            max={GVW_MAX_KG}
            placeholder="For example 2810"
            value={gvw}
            onChange={(e) => setGvw(e.target.value)}
          />
          <span className="text-xs font-normal text-muted-foreground">
            Find it on the Japanese export certificate, the vehicle compliance plate or the seller&apos;s
            specification sheet. It may be called gross vehicle weight or GVW.
          </span>
        </label>
      </div>

      {gvwBad && (
        <p className="text-sm text-red-600">
          Enter a gross vehicle weight between {GVW_MIN_KG} and {GVW_MAX_KG} kg. Heavier vehicles: ask the
          RTA for the fee.
        </p>
      )}

      {ready && ctp && band ? (
        <div className="border border-border rounded-lg p-5 bg-card grid gap-3">
          <h2 className="text-xl font-semibold">
            {makeLabel(make)} {modelLabel(model)}, {USE_LABELS[use]?.toLowerCase()} use
          </h2>
          <table className="w-full text-sm">
            <tbody>
              <tr>
                <td className="py-1">CTP insurance premium (incl. levies and GST)</td>
                <td className="py-1 text-right">{kina(ctp.ctp)}</td>
              </tr>
              <tr>
                <td className="py-1">
                  Registration ({gvwKg.toLocaleString('en-US')} kg: {band.label})
                </td>
                <td className="py-1 text-right">{kina(band.fee)}</td>
              </tr>
              <tr className="border-t border-border font-semibold">
                <td className="py-2">Estimated total to pay at the end</td>
                <td className="py-2 text-right">{kina(ctp.ctp + band.fee)}</td>
              </tr>
            </tbody>
          </table>
          {ctp.registration !== band.fee && (
            <p className="text-sm">
              MVIL&apos;s online quote for this model and use shows registration of {kina(ctp.registration)}.
              We use the Road Traffic Authority weight bands. Confirm the exact amount with MVIL.
            </p>
          )}
          <details className="text-sm">
            <summary className="cursor-pointer font-medium">How the CTP amount is built</summary>
            <table className="w-full mt-2">
              <tbody>
                <tr>
                  <td className="py-1">Base premium</td>
                  <td className="py-1 text-right">{kina(ctp.basePremium)}</td>
                </tr>
                <tr>
                  <td className="py-1">Insurance levy (1%)</td>
                  <td className="py-1 text-right">{kina(ctp.insuranceLevy)}</td>
                </tr>
                <tr>
                  <td className="py-1">Road Traffic Authority levy (5%)</td>
                  <td className="py-1 text-right">{kina(ctp.rtaLevy)}</td>
                </tr>
                <tr>
                  <td className="py-1">GST (10%)</td>
                  <td className="py-1 text-right">{kina(ctp.gst)}</td>
                </tr>
              </tbody>
            </table>
          </details>
          <p className="text-xs text-muted-foreground">
            A separate number plate fee (K120 in the RTA schedule) may also apply at first registration.
            It is not included above.
          </p>
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">
          Choose a make, model and use, then enter the gross vehicle weight to see the estimate. Not
          listed? Call MVIL on (675) 302 4600 for the exact cost.
        </p>
      )}

      <p className="text-xs text-muted-foreground">
        Estimate only. CTP is based on MVIL&apos;s online quote for the National Capital District (December
        2026). Registration is based on the Road Traffic Authority fee schedule by gross vehicle weight.
        It is paid by the vehicle owner, not by Wantok Wheels, and we add no fee to it. Registration rates
        can vary by province and CTP premiums can change, so confirm the exact amounts with MVIL.
      </p>
    </div>
  )
}
