import { useRef, useState, type FormEvent } from 'react'
import { NEIGHBORHOODS } from '../../data/content'
import { focusFirstInvalid, revealConfirm } from '../../lib/formFocus'
import { saveSubmission, STORAGE_KEYS } from '../../lib/storage'
import { formatPhone, isEmail, isPhone, requiredText } from '../../lib/validation'
import type { FieldErrors, SpecialistApplication } from '../../types'

const EMPTY: SpecialistApplication = {
  name: '',
  email: '',
  phone: '',
  neighborhood: '',
  experience: '',
  why: '',
  canTravel: false,
}

function validate(values: SpecialistApplication): FieldErrors<SpecialistApplication> {
  const errors: FieldErrors<SpecialistApplication> = {}
  if (!requiredText(values.name)) errors.name = 'Enter your name.'
  if (!isEmail(values.email)) errors.email = 'Enter a valid email address.'
  if (!isPhone(values.phone)) errors.phone = 'Enter a 10-digit phone number.'
  if (!values.neighborhood) errors.neighborhood = 'Choose your Atlanta area.'
  if (!values.experience) errors.experience = 'Choose your current experience level.'
  if (!requiredText(values.why, 12)) {
    errors.why = 'Tell us why you want to train Atlanta neighbors.'
  }
  return errors
}

export function SpecialistForm() {
  const [values, setValues] = useState<SpecialistApplication>(EMPTY)
  const [errors, setErrors] = useState<FieldErrors<SpecialistApplication>>({})
  const [submitted, setSubmitted] = useState<SpecialistApplication | null>(null)
  const formRef = useRef<HTMLFormElement>(null)

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      if (formRef.current) focusFirstInvalid(formRef.current)
      return
    }
    const payload = { ...values, phone: formatPhone(values.phone) }
    saveSubmission(STORAGE_KEYS.specialist, payload)
    setSubmitted(payload)
    revealConfirm()
  }

  if (submitted) {
    return (
      <div className="confirm" role="status">
        <h3>You are on the specialist list</h3>
        <p>
          Thanks, {submitted.name}. Beltline Security trains specialists who lead
          in-person Cyber 101 + AI workshops, including $750 sessions.
        </p>
        <dl>
          <dt>Name</dt>
          <dd>{submitted.name}</dd>
          <dt>Email</dt>
          <dd>{submitted.email}</dd>
          <dt>Phone</dt>
          <dd>{submitted.phone}</dd>
          <dt>Area</dt>
          <dd>{submitted.neighborhood}</dd>
          <dt>Experience</dt>
          <dd>{submitted.experience}</dd>
          <dt>Why</dt>
          <dd>{submitted.why}</dd>
          <dt>Can travel locally</dt>
          <dd>{submitted.canTravel ? 'Yes' : 'Not yet'}</dd>
        </dl>
        <p>
          Next step: we review applications and write back with training timing
          and how in-person packages such as $750 community sessions work.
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
          Submit another application
        </button>
      </div>
    )
  }

  return (
    <form ref={formRef} className="form-shell" onSubmit={onSubmit} noValidate>
      <h3>Apply to become a Beltline Specialist</h3>
      <p className="help">
        Tell us who you are and why you want to lead in-person Cyber 101 + AI
        workshops around Atlanta. We will contact you with next steps.
      </p>
      {Object.keys(errors).length > 0 ? (
        <div className="form-error-summary" role="alert">
          Please fix the highlighted fields before sending.
        </div>
      ) : null}
      <div className="form-grid">
        <div className="field">
          <label htmlFor="spec-name">Name</label>
          <input
            id="spec-name"
            value={values.name}
            onChange={(event) => setValues({ ...values, name: event.target.value })}
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name ? <span className="error">{errors.name}</span> : null}
        </div>
        <div className="field">
          <label htmlFor="spec-email">Email</label>
          <input
            id="spec-email"
            type="email"
            value={values.email}
            onChange={(event) => setValues({ ...values, email: event.target.value })}
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email ? <span className="error">{errors.email}</span> : null}
        </div>
        <div className="field">
          <label htmlFor="spec-phone">Phone</label>
          <input
            id="spec-phone"
            type="tel"
            value={values.phone}
            onChange={(event) => setValues({ ...values, phone: event.target.value })}
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone ? <span className="error">{errors.phone}</span> : null}
        </div>
        <div className="field">
          <label htmlFor="spec-area">Atlanta neighborhood / area</label>
          <select
            id="spec-area"
            value={values.neighborhood}
            onChange={(event) => setValues({ ...values, neighborhood: event.target.value })}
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
        <div className="field field-full">
          <label htmlFor="spec-exp">Current experience</label>
          <select
            id="spec-exp"
            value={values.experience}
            onChange={(event) => setValues({ ...values, experience: event.target.value })}
            aria-invalid={Boolean(errors.experience)}
          >
            <option value="">Choose one</option>
            <option>New to cybersecurity</option>
            <option>IT support or help desk</option>
            <option>Studying for Security+ or a degree</option>
            <option>Already working in security or training</option>
          </select>
          {errors.experience ? <span className="error">{errors.experience}</span> : null}
        </div>
        <div className="field field-full">
          <label htmlFor="spec-why">Why do you want to do this work?</label>
          <textarea
            id="spec-why"
            value={values.why}
            onChange={(event) => setValues({ ...values, why: event.target.value })}
            aria-invalid={Boolean(errors.why)}
          />
          {errors.why ? <span className="error">{errors.why}</span> : null}
        </div>
        <label className="choice field-full">
          <input
            type="checkbox"
            checked={values.canTravel}
            onChange={(event) => setValues({ ...values, canTravel: event.target.checked })}
          />
          <span>I can travel to in-person trainings around Atlanta.</span>
        </label>
      </div>
      <div className="section-actions">
        <button className="btn btn-pink" type="submit">
          Apply as a specialist
        </button>
      </div>
    </form>
  )
}
