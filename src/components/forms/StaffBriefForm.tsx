import { useRef, useState, type FormEvent } from 'react'
import { NEIGHBORHOODS, STAFF_BRIEF_PLANS } from '../../data/content'
import { focusFirstInvalid, revealConfirm } from '../../lib/formFocus'
import { saveSubmission, STORAGE_KEYS } from '../../lib/storage'
import { formatPhone, isEmail, isPhone, isPositiveInt, requiredText } from '../../lib/validation'
import type { FieldErrors, StaffBriefJoin, StaffBriefPlan } from '../../types'

const EMPTY: StaffBriefJoin = {
  businessName: '',
  contactName: '',
  email: '',
  phone: '',
  neighborhood: '',
  teamSize: '',
  plan: '',
}

function validate(values: StaffBriefJoin): FieldErrors<StaffBriefJoin> {
  const errors: FieldErrors<StaffBriefJoin> = {}
  if (!requiredText(values.businessName)) errors.businessName = 'Enter the business name.'
  if (!requiredText(values.contactName)) errors.contactName = 'Enter a contact name.'
  if (!isEmail(values.email)) errors.email = 'Enter a valid email address.'
  if (!isPhone(values.phone)) errors.phone = 'Enter a 10-digit phone number.'
  if (!values.neighborhood) errors.neighborhood = 'Choose the Atlanta neighborhood or area.'
  if (!isPositiveInt(values.teamSize)) errors.teamSize = 'Enter team size as a whole number.'
  if (!values.plan) errors.plan = 'Choose a Staff Brief plan.'
  if (values.plan && values.plan !== 'monthly-large' && Number(values.teamSize) > 25) {
    errors.plan = 'Teams larger than 25 use the $199/month plan.'
  }
  if (values.plan === 'monthly-large' && Number(values.teamSize) <= 25) {
    errors.plan = 'Teams of 25 or fewer use the $99/month or $990/year plan.'
  }
  return errors
}

export function StaffBriefForm() {
  const [values, setValues] = useState<StaffBriefJoin>(EMPTY)
  const [errors, setErrors] = useState<FieldErrors<StaffBriefJoin>>({})
  const [submitted, setSubmitted] = useState<StaffBriefJoin | null>(null)
  const formRef = useRef<HTMLFormElement>(null)

  function update<K extends keyof StaffBriefJoin>(key: K, value: StaffBriefJoin[K]) {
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
    saveSubmission(STORAGE_KEYS.staffBrief, payload)
    setSubmitted(payload)
    revealConfirm()
  }

  if (submitted) {
    const plan = STAFF_BRIEF_PLANS.find((item) => item.id === submitted.plan)
    return (
      <div className="confirm" role="status">
        <h3>Staff Brief request received</h3>
        <p>
          Thanks, {submitted.contactName}. This holds a spot for {submitted.businessName} on
          the SMB Staff Brief Membership. We do not collect card numbers on this site.
          You will get a secure payment link by email.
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
          <dt>Team size</dt>
          <dd>{submitted.teamSize}</dd>
          <dt>Plan</dt>
          <dd>{plan ? `${plan.label} · ${plan.price}` : submitted.plan}</dd>
        </dl>
        <p>
          Next step: watch {submitted.email} for the welcome note and the first
          staff newsletter, huddle script, and breakroom flyer.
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
          Register another business
        </button>
      </div>
    )
  }

  return (
    <form ref={formRef} className="form-shell" onSubmit={onSubmit} noValidate>
      <h3>Join Staff Brief Membership</h3>
      <p className="help">
        Teams up to 25: $99/month or $990/year. Larger teams: $199/month. Card
        numbers are never collected on this site; billing uses a secure payment
        link sent by email.
      </p>
      {Object.keys(errors).length > 0 ? (
        <div className="form-error-summary" role="alert">
          Please fix the highlighted fields before sending.
        </div>
      ) : null}
      <div className="form-grid">
        <div className="field">
          <label htmlFor="brief-business">Business name</label>
          <input
            id="brief-business"
            value={values.businessName}
            onChange={(event) => update('businessName', event.target.value)}
            autoComplete="organization"
            aria-invalid={Boolean(errors.businessName)}
          />
          {errors.businessName ? <span className="error">{errors.businessName}</span> : null}
        </div>
        <div className="field">
          <label htmlFor="brief-contact">Contact name</label>
          <input
            id="brief-contact"
            value={values.contactName}
            onChange={(event) => update('contactName', event.target.value)}
            autoComplete="name"
            aria-invalid={Boolean(errors.contactName)}
          />
          {errors.contactName ? <span className="error">{errors.contactName}</span> : null}
        </div>
        <div className="field">
          <label htmlFor="brief-email">Email</label>
          <input
            id="brief-email"
            type="email"
            value={values.email}
            onChange={(event) => update('email', event.target.value)}
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email ? <span className="error">{errors.email}</span> : null}
        </div>
        <div className="field">
          <label htmlFor="brief-phone">Phone</label>
          <input
            id="brief-phone"
            type="tel"
            value={values.phone}
            onChange={(event) => update('phone', event.target.value)}
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone ? <span className="error">{errors.phone}</span> : null}
        </div>
        <div className="field">
          <label htmlFor="brief-area">Atlanta neighborhood / area</label>
          <select
            id="brief-area"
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
          <label htmlFor="brief-team">Team size</label>
          <input
            id="brief-team"
            inputMode="numeric"
            value={values.teamSize}
            onChange={(event) => update('teamSize', event.target.value)}
            aria-invalid={Boolean(errors.teamSize)}
          />
          {errors.teamSize ? <span className="error">{errors.teamSize}</span> : null}
        </div>
        <fieldset className="choice-set field-full">
          <legend>Which plan?</legend>
          <div className="choice-list">
            {STAFF_BRIEF_PLANS.map((plan) => (
              <label className="choice" key={plan.id}>
                <input
                  type="radio"
                  name="staff-brief-plan"
                  checked={values.plan === plan.id}
                  onChange={() => update('plan', plan.id as StaffBriefPlan)}
                />
                <span>
                  <strong>
                    {plan.label} · {plan.price}
                  </strong>
                  {plan.detail}
                </span>
              </label>
            ))}
          </div>
          {errors.plan ? <span className="error">{errors.plan}</span> : null}
        </fieldset>
      </div>
      <div className="section-actions">
        <button className="btn" type="submit">
          Join Staff Brief
        </button>
      </div>
    </form>
  )
}
