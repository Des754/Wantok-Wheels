'use client'

import { useState } from 'react'
import {
  USE_LABELS,
  listMakes,
  listModels,
  listUses,
  makeLabel,
  modelLabel,
} from '@/utilities/mvilRegistration'

const field = 'border border-border rounded-md px-3 py-2 w-full bg-background'
const flagClass = ' border-amber-500 ring-1 ring-amber-500'

export function CtpPicker({
  defaultMake,
  defaultModel,
  defaultUse,
  flagged,
}: {
  defaultMake: string
  defaultModel: string
  defaultUse: string
  flagged: boolean
}) {
  const [make, setMake] = useState(defaultMake)
  const [model, setModel] = useState(defaultModel)
  const [use, setUse] = useState(defaultUse || 'private')

  const other = make === 'OTHER'
  const models = make && !other ? listModels(make) : []
  const uses = other ? Object.keys(USE_LABELS) : make && model ? listUses(make, model) : []

  return (
    <>
      <label className="grid gap-1 text-sm">
        Make (for CTP insurance)
        <select
          name="make"
          required
          value={make}
          className={field + (flagged && !make ? flagClass : '')}
          onChange={(e) => {
            setMake(e.target.value)
            setModel('')
            setUse('private')
          }}
        >
          <option value="" disabled>
            Please choose
          </option>
          {listMakes().map((m) => (
            <option key={m} value={m}>
              {makeLabel(m)}
            </option>
          ))}
          <option value="OTHER">Other (not listed)</option>
        </select>
      </label>
      {!other && (
        <label className="grid gap-1 text-sm">
          Model
          <select
            name="model"
            required
            value={model}
            disabled={!make}
            className={field + (flagged && make && !model ? flagClass : '')}
            onChange={(e) => {
              const next = e.target.value
              setModel(next)
              setUse(make && next && listUses(make, next).includes('private') ? 'private' : '')
            }}
          >
            <option value="" disabled>
              Please choose
            </option>
            {models.map((m) => (
              <option key={m} value={m}>
                {modelLabel(m)}
              </option>
            ))}
          </select>
        </label>
      )}
      <label className="grid gap-1 text-sm">
        Vehicle use
        <select
          name="use"
          required
          value={use}
          disabled={!other && !model}
          className={field}
          onChange={(e) => setUse(e.target.value)}
        >
          <option value="" disabled>
            Please choose
          </option>
          {uses.map((u) => (
            <option key={u} value={u}>
              {USE_LABELS[u] ?? u}
            </option>
          ))}
        </select>
      </label>
    </>
  )
}
