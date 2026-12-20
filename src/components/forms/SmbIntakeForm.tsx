import { useRef, useState, type FormEvent } from 'react'
import { NEIGHBORHOODS, TRAINING_FOCUS } from '../../data/content'
import { focusFirstInvalid, revealConfirm } from '../../lib/formFocus'
import { saveSubmission, STORAGE_KEYS } from '../../lib/storage'
import {
  formatPhone,
  isEmail,
  isPhone,
  isPositiveInt,
  requiredText,
} from '../../lib/validation'
import type { FieldErrors, PaymentHandling, SmbIntake, TrainingFocus } from '../../types'

const EMPTY: SmbIntake = {
  businessName: '',
  contactName: '',
  email: '',
  phone: '',
  neighborhood: '',
  deviceCount: '',
  teamSize: '',
  payments: '',
  focusAreas: [],
  requestRiskCall: false,
  details: '',
}

function validate(values: SmbIntake): FieldErrors<SmbIntake> {
  const errors: FieldErrors<SmbIntake> = {}
  if (!requiredText(values.businessName)) errors.businessName = 'Enter the business name.'
  if (!requiredText(values.contactName)) errors.contactName = 'Enter a contact name.'
  if (!isEmail(values.email)) errors.email = 'Enter a valid email address.'
  if (!isPhone(values.phone)) errors.phone = 'Enter a 10-digit phone number.'
  if (!values.neighborhood) errors.neighborhood = 'Choose the Atlanta neighborhood or area.'
  if (!isPositiveInt(values.deviceCount)) {
    errors.deviceCount = 'Enter how many computers or devices you have, as a whole number.'
  }
  if (!isPositiveInt(values.teamSize)) {
    errors.teamSize = 'Enter team size as a whole number.'
  }
  if (!values.payments) errors.payments = 'Tell us whether the business takes payments or handles money.'
  if (values.focusAreas.length === 0) {
    errors.focusAreas = 'Pick at least one training focus.'
  }
  return errors
}

const PAYMENT_LABELS: Record<PaymentHandling, string> = {
  'in-person': 'In person',
  online: 'Online',
  both: 'Both in person and online',
  no: 'No, we do not take payments',
}

export function SmbIntakeForm() {
  const [values, setValues] = useState<SmbIntake>(EMPTY)
  const [errors, setErrors] = useState<FieldErrors<SmbIntake>>({})
  const [submitted, setSubmitted] = useState<SmbIntake | null>(null)
  const formRef = useRef<HTMLFormElement>(null)

  function update<K extends keyof SmbIntake>(key: K, value: SmbIntake[K]) {
    setValues((current) => ({ ...current, [key]: value }))
  }

  function toggleFocus(id: TrainingFocus) {
    setValues((current) => ({
      ...current,
      focusAreas: current.focusAreas.includes(id)
        ? current.focusAreas.filter((item) => item !== id)
        : [...current.focusAreas, id],
    }))
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      if (formRef.current) focusFirstInvalid(formRef.current)
      return
    }
    const payload = { ...values, phone: formatPhone(values.phone) }
    saveSubmission(STORAGE_KEYS.smb, payload)
    setSubmitted(payload)
    revealConfirm()
  }

  if (submitted) {
    return (
      <div className="confirm" role="status">
        <h3>Intake received</h3>
        <p>
          Thank you. Beltline Security will contact {submitted.contactName} to review
          {' '}
          {submitted.businessName}&apos;s setup and send a custom proposal tailored
          to the team size, tools, and workflows.
        </p>
        <dl>
          <dt>Business</dt>
          <dd>{submitted.businessName}</dd>
          <dt>Contact</dt>
          <dd>{submitted.contactName}</dd>
          <dt>Email</dt>
          <dd>{submitted.email}</dd>
          <dt>Phone</dt>
          <dd>{submitted.phone}</dd>
          <dt>Area</dt>
          <dd>{submitted.neighborhood}</dd>
          <dt>Devices</dt>
          <dd>{submitted.deviceCount}</dd>
          <dt>Team size</dt>
          <dd>{submitted.teamSize}</dd>
          <dt>Payments</dt>
          <dd>{submitted.payments ? PAYMENT_LABELS[submitted.payments] : ''}</dd>
          <dt>Focus</dt>
          <dd>
            {submitted.focusAreas
              .map((id) => TRAINING_FOCUS.find((item) => item.id === id)?.label)
              .join(', ')}
          </dd>
          <dt>15-minute call</dt>
          <dd>{submitted.requestRiskCall ? 'Requested' : 'Not requested'}</dd>
          {submitted.details ? (
            <>
              <dt>Details</dt>
              <dd>{submitted.details}</dd>
            </>
          ) : null}
        </dl>
        <p>
          Next step: watch your email and phone. We review the intake, then reach out
          to talk through training, timing, and a cost that fits the business.
          {submitted.requestRiskCall
            ? ' You asked for a fast 15-minute Risk & Scope Call — we will offer a time for that first.'
            : ''}
        </p>
        <button
          className="btn btn-secondary"
          type="button"
          onClick={() => {
            setSubmitted(null)
            setValues(EMPTY)
            setErrors({})
          }}
        >
          Send another intake
        </button>
      </div>
    )
  }

  return (
    <form ref={formRef} className="form-shell" onSubmit={onSubmit} noValidate>
      <h3>Business training intake</h3>
      <p className="help">
        Tell us about the shop. After we read this, we contact you, look at the setup,
        and send a custom proposal tailored to your team size, tools, and workflows.
      </p>
      {Object.keys(errors).length > 0 ? (
        <div className="form-error-summary" role="alert">
          Please fix the highlighted fields before sending.
        </div>
      ) : null}
      <div className="form-grid">
        <div className="field">
          <label htmlFor="smb-business">Business name</label>
          <input
            id="smb-business"
            value={values.businessName}
            onChange={(event) => update('businessName', event.target.value)}
            autoComplete="organization"
            aria-invalid={Boolean(errors.businessName)}
          />
          {errors.businessName ? <span className="error">{errors.businessName}</span> : null}
        </div>
        <div className="field">
          <label htmlFor="smb-contact">Contact name</label>
          <input
            id="smb-contact"
            value={values.contactName}
            onChange={(event) => update('contactName', event.target.value)}
            autoComplete="name"
            aria-invalid={Boolean(errors.contactName)}
          />
          {errors.contactName ? <span className="error">{errors.contactName}</span> : null}
        </div>
        <div className="field">
          <label htmlFor="smb-email">Email</label>
          <input
            id="smb-email"
            type="email"
            value={values.email}
            onChange={(event) => update('email', event.target.value)}
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email ? <span className="error">{errors.email}</span> : null}
        </div>
        <div className="field">
          <label htmlFor="smb-phone">Phone</label>
          <input
            id="smb-phone"
            type="tel"
            value={values.phone}
            onChange={(event) => update('phone', event.target.value)}
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone ? <span className="error">{errors.phone}</span> : null}
        </div>
        <div className="field">
          <label htmlFor="smb-area">Atlanta neighborhood / area</label>
          <select
            id="smb-area"
            value={values.neighborhood}
            onChange={(event) => update('neighborhood', event.target.value)}
            aria-invalid={Boolean(errors.neighborhood)}
          >
            <option value="">Choose an area</option>
            {NEIGHBORHOODS.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
          {errors.neighborhood ? <span className="error">{errors.neighborhood}</span> : null}
        </div>
        <div className="field">
          <label htmlFor="smb-devices">Number of computers / devices</label>
          <input
            id="smb-devices"
            inputMode="numeric"
            value={values.deviceCount}
            onChange={(event) => update('deviceCount', event.target.value)}
            aria-invalid={Boolean(errors.deviceCount)}
          />
          {errors.deviceCount ? <span className="error">{errors.deviceCount}</span> : null}
        </div>
        <div className="field">
          <label htmlFor="smb-team">Team size</label>
          <input
            id="smb-team"
            inputMode="numeric"
            value={values.teamSize}
            onChange={(event) => update('teamSize', event.target.value)}
            aria-invalid={Boolean(errors.teamSize)}
          />
          {errors.teamSize ? <span className="error">{errors.teamSize}</span> : null}
        </div>
        <fieldset className="choice-set field-full">
          <legend>Does the business take payments or handle money?</legend>
          <div className="choice-list">
            {(Object.keys(PAYMENT_LABELS) as PaymentHandling[]).map((id) => (
              <label className="choice" key={id}>
                <input
                  type="radio"
                  name="smb-payments"
                  checked={values.payments === id}
                  onChange={() => update('payments', id)}
                />
                <span>{PAYMENT_LABELS[id]}</span>
              </label>
            ))}
          </div>
          {errors.payments ? <span className="error">{errors.payments}</span> : null}
        </fieldset>
        <fieldset className="choice-set field-full">
          <legend>Training focus</legend>
          <div className="choice-list">
            {TRAINING_FOCUS.map((item) => (
              <label className="choice" key={item.id}>
                <input
                  type="checkbox"
                  checked={values.focusAreas.includes(item.id)}
                  onChange={() => toggleFocus(item.id)}
                />
                <span>{item.label}</span>
              </label>
            ))}
          </div>
          {errors.focusAreas ? <span className="error">{errors.focusAreas}</span> : null}
        </fieldset>
        <label className="choice field-full">
          <input
            type="checkbox"
            checked={values.requestRiskCall}
            onChange={(event) => update('requestRiskCall', event.target.checked)}
          />
          <span>Request a fast 15-minute Risk &amp; Scope Call.</span>
        </label>
        <div className="field field-full">
          <label htmlFor="smb-details">Optional details</label>
          <textarea
            id="smb-details"
            value={values.details}
            onChange={(event) => update('details', event.target.value)}
            placeholder="Biggest worry, languages spoken at work, anything else we should know."
          />
        </div>
      </div>
      <div className="section-actions">
        <button className="btn" type="submit">
          Send intake
        </button>
      </div>
    </form>
  )
}
