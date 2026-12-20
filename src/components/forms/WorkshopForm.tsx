import { useRef, useState, type FormEvent } from 'react'
import { NEIGHBORHOODS, WORKSHOP_VENUES } from '../../data/content'
import { focusFirstInvalid, revealConfirm } from '../../lib/formFocus'
import { saveSubmission, STORAGE_KEYS } from '../../lib/storage'
import { formatPhone, isEmail, isPhone, isPositiveInt, requiredText } from '../../lib/validation'
import type { FieldErrors, WorkshopRequest, WorkshopVenue } from '../../types'

const EMPTY: WorkshopRequest = {
  organizationName: '',
  contactName: '',
  email: '',
  phone: '',
  neighborhood: '',
  venue: '',
  attendance: '',
  preferredDate: '',
  details: '',
}

function validate(values: WorkshopRequest): FieldErrors<WorkshopRequest> {
  const errors: FieldErrors<WorkshopRequest> = {}
  if (!requiredText(values.organizationName)) {
    errors.organizationName = 'Enter the group or organization name.'
  }
  if (!requiredText(values.contactName)) errors.contactName = 'Enter a contact name.'
  if (!isEmail(values.email)) errors.email = 'Enter a valid email address.'
  if (!isPhone(values.phone)) errors.phone = 'Enter a 10-digit phone number.'
  if (!values.neighborhood) errors.neighborhood = 'Choose the Atlanta neighborhood or area.'
  if (!values.venue) errors.venue = 'Choose the kind of group.'
  if (!isPositiveInt(values.attendance)) {
    errors.attendance = 'Enter expected attendance as a whole number.'
  }
  return errors
}

export function WorkshopForm() {
  const [values, setValues] = useState<WorkshopRequest>(EMPTY)
  const [errors, setErrors] = useState<FieldErrors<WorkshopRequest>>({})
  const [submitted, setSubmitted] = useState<WorkshopRequest | null>(null)
  const formRef = useRef<HTMLFormElement>(null)

  function update<K extends keyof WorkshopRequest>(key: K, value: WorkshopRequest[K]) {
    setValues((current) => ({ ...current, [key]: value }))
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
    saveSubmission(STORAGE_KEYS.workshop, payload)
    setSubmitted(payload)
    revealConfirm()
  }

  if (submitted) {
    const venue = WORKSHOP_VENUES.find((item) => item.id === submitted.venue)
    return (
      <div className="confirm" role="status">
        <h3>Workshop request received</h3>
        <p>
          Thanks, {submitted.contactName}. Beltline Security will contact you about a
          Cyber 101 + AI workshop for {submitted.organizationName}. Flat pricing is
          $750–$1,500, confirmed after we know the room and attendance.
        </p>
        <dl>
          <dt>Group</dt>
          <dd>{submitted.organizationName}</dd>
          <dt>Contact</dt>
          <dd>{submitted.contactName}</dd>
          <dt>Email</dt>
          <dd>{submitted.email}</dd>
          <dt>Phone</dt>
          <dd>{submitted.phone}</dd>
          <dt>Area</dt>
          <dd>{submitted.neighborhood}</dd>
          <dt>Kind of group</dt>
          <dd>{venue?.label}</dd>
          <dt>Attendance</dt>
          <dd>{submitted.attendance}</dd>
          {submitted.preferredDate ? (
            <>
              <dt>Preferred date</dt>
              <dd>{submitted.preferredDate}</dd>
            </>
          ) : null}
          {submitted.details ? (
            <>
              <dt>Details</dt>
              <dd>{submitted.details}</dd>
            </>
          ) : null}
        </dl>
        <button
          className="btn btn-secondary"
          type="button"
          onClick={() => {
            setSubmitted(null)
            setValues(EMPTY)
            setErrors({})
          }}
        >
          Request another workshop
        </button>
      </div>
    )
  }

  return (
    <form ref={formRef} className="form-shell" onSubmit={onSubmit} noValidate>
      <h3>Request a community workshop</h3>
      <p className="help">
        Churches, HOAs, senior centers, salons, barbershops, and neighborhood
        groups. Flat $750–$1,500, confirmed before anything is booked.
      </p>
      {Object.keys(errors).length > 0 ? (
        <div className="form-error-summary" role="alert">
          Please fix the highlighted fields before sending.
        </div>
      ) : null}
      <div className="form-grid">
        <div className="field">
          <label htmlFor="work-org">Group or organization</label>
          <input
            id="work-org"
            value={values.organizationName}
            onChange={(event) => update('organizationName', event.target.value)}
            autoComplete="organization"
            aria-invalid={Boolean(errors.organizationName)}
          />
          {errors.organizationName ? <span className="error">{errors.organizationName}</span> : null}
        </div>
        <div className="field">
          <label htmlFor="work-contact">Contact name</label>
          <input
            id="work-contact"
            value={values.contactName}
            onChange={(event) => update('contactName', event.target.value)}
            autoComplete="name"
            aria-invalid={Boolean(errors.contactName)}
          />
          {errors.contactName ? <span className="error">{errors.contactName}</span> : null}
        </div>
        <div className="field">
          <label htmlFor="work-email">Email</label>
          <input
            id="work-email"
            type="email"
            value={values.email}
            onChange={(event) => update('email', event.target.value)}
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email ? <span className="error">{errors.email}</span> : null}
        </div>
        <div className="field">
          <label htmlFor="work-phone">Phone</label>
          <input
            id="work-phone"
            type="tel"
            value={values.phone}
            onChange={(event) => update('phone', event.target.value)}
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone ? <span className="error">{errors.phone}</span> : null}
        </div>
        <div className="field">
          <label htmlFor="work-area">Atlanta neighborhood / area</label>
          <select
            id="work-area"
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
          <label htmlFor="work-attendance">Expected attendance</label>
          <input
            id="work-attendance"
            inputMode="numeric"
            value={values.attendance}
            onChange={(event) => update('attendance', event.target.value)}
            aria-invalid={Boolean(errors.attendance)}
          />
          {errors.attendance ? <span className="error">{errors.attendance}</span> : null}
        </div>
        <fieldset className="choice-set field-full">
          <legend>Kind of group</legend>
          <div className="choice-list">
            {WORKSHOP_VENUES.map((item) => (
              <label className="choice" key={item.id}>
                <input
                  type="radio"
                  name="workshop-venue"
                  checked={values.venue === item.id}
                  onChange={() => update('venue', item.id as WorkshopVenue)}
                />
                <span>{item.label}</span>
              </label>
            ))}
          </div>
          {errors.venue ? <span className="error">{errors.venue}</span> : null}
        </fieldset>
        <div className="field">
          <label htmlFor="work-date">Preferred date (optional)</label>
          <input
            id="work-date"
            type="date"
            value={values.preferredDate}
            onChange={(event) => update('preferredDate', event.target.value)}
          />
        </div>
        <div className="field field-full">
          <label htmlFor="work-details">Optional details</label>
          <textarea
            id="work-details"
            value={values.details}
            onChange={(event) => update('details', event.target.value)}
            placeholder="Room size, accessibility needs, whether you want live AI, newsbot, and Grok practice on a laptop."
          />
        </div>
      </div>
      <div className="section-actions">
        <button className="btn btn-pink" type="submit">
          Request a workshop
        </button>
      </div>
    </form>
  )
}
