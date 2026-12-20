import { useRef, useState, type FormEvent } from 'react'
import { NEIGHBORHOODS, NETWORK_PLANS, NETWORK_TOPICS } from '../../data/content'
import { focusFirstInvalid, revealConfirm } from '../../lib/formFocus'
import { saveSubmission, STORAGE_KEYS } from '../../lib/storage'
import { isEmail, isZip, requiredText } from '../../lib/validation'
import type { FieldErrors, NetworkJoin, NetworkPlan } from '../../types'

const EMPTY: NetworkJoin = {
  name: '',
  email: '',
  neighborhood: '',
  zip: '',
  plan: '',
  gift: false,
  recipientName: '',
  recipientEmail: '',
  topics: [],
}

function validate(values: NetworkJoin): FieldErrors<NetworkJoin> {
  const errors: FieldErrors<NetworkJoin> = {}
  if (!requiredText(values.name)) errors.name = 'Enter your name.'
  if (!isEmail(values.email)) errors.email = 'Enter a valid email address.'
  if (!values.neighborhood && !values.zip) {
    errors.neighborhood = 'Enter a neighborhood or a 5-digit ZIP code.'
  }
  if (values.zip && !isZip(values.zip)) errors.zip = 'ZIP codes are 5 digits.'
  if (!values.plan) errors.plan = 'Choose monthly or yearly.'
  if (values.gift) {
    if (!requiredText(values.recipientName)) {
      errors.recipientName = 'Enter the name of the person receiving the gift.'
    }
    if (!isEmail(values.recipientEmail)) {
      errors.recipientEmail = 'Enter the recipient email address.'
    }
  }
  return errors
}

export function NetworkJoinForm() {
  const [values, setValues] = useState<NetworkJoin>(EMPTY)
  const [errors, setErrors] = useState<FieldErrors<NetworkJoin>>({})
  const [submitted, setSubmitted] = useState<NetworkJoin | null>(null)
  const formRef = useRef<HTMLFormElement>(null)

  function toggleTopic(topic: string) {
    setValues((current) => ({
      ...current,
      topics: current.topics.includes(topic)
        ? current.topics.filter((item) => item !== topic)
        : [...current.topics, topic],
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
    saveSubmission(STORAGE_KEYS.network, values)
    setSubmitted(values)
    revealConfirm()
  }

  if (submitted) {
    const plan = NETWORK_PLANS.find((item) => item.id === submitted.plan)
    return (
      <div className="confirm" role="status">
        <h3>{submitted.gift ? 'Gift membership request received' : 'You are on the Network list'}</h3>
        <p>
          Thanks, {submitted.name}. This registration holds a spot for the
          Beltline Security Personal Cyber Network
          {plan ? ` at ${plan.price}` : ''}. Card numbers are never collected on
          this site. You will receive a secure payment link by email.
        </p>
        <dl>
          <dt>Name</dt>
          <dd>{submitted.name}</dd>
          <dt>Email</dt>
          <dd>{submitted.email}</dd>
          <dt>Neighborhood</dt>
          <dd>{submitted.neighborhood || 'Not given'}</dd>
          <dt>ZIP</dt>
          <dd>{submitted.zip || 'Not given'}</dd>
          <dt>Plan</dt>
          <dd>{plan ? plan.price : submitted.plan}</dd>
          <dt>Gift</dt>
          <dd>{submitted.gift ? 'Yes' : 'No'}</dd>
          {submitted.gift ? (
            <>
              <dt>Recipient</dt>
              <dd>
                {submitted.recipientName} · {submitted.recipientEmail}
              </dd>
            </>
          ) : null}
          <dt>Topics</dt>
          <dd>{submitted.topics.length ? submitted.topics.join(', ') : 'None selected'}</dd>
        </dl>
        <p>
          Next step: watch {submitted.email} for the welcome note, weekly Atlanta
          updates, and the member inbox address for questions.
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
          Register someone else
        </button>
      </div>
    )
  }

  return (
    <form ref={formRef} className="form-shell" onSubmit={onSubmit} noValidate>
      <h3>Join or gift the Network</h3>
      <div className="plan-box">
        <p className="kicker">Membership</p>
        <strong>$10 / month or $99 / year</strong>
        <p>
          Local scam alerts, weekly plain-English cyber and AI news updates, and
          an email Q&amp;A line. Gift a Membership for a parent or grandparent.
        </p>
      </div>
      {Object.keys(errors).length > 0 ? (
        <div className="form-error-summary" role="alert">
          Please fix the highlighted fields before sending.
        </div>
      ) : null}
      <div className="form-grid">
        <div className="field">
          <label htmlFor="net-name">Your name</label>
          <input
            id="net-name"
            value={values.name}
            onChange={(event) => setValues({ ...values, name: event.target.value })}
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name ? <span className="error">{errors.name}</span> : null}
        </div>
        <div className="field">
          <label htmlFor="net-email">Your email</label>
          <input
            id="net-email"
            type="email"
            value={values.email}
            onChange={(event) => setValues({ ...values, email: event.target.value })}
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email ? <span className="error">{errors.email}</span> : null}
        </div>
        <div className="field">
          <label htmlFor="net-area">Neighborhood</label>
          <select
            id="net-area"
            value={values.neighborhood}
            onChange={(event) => setValues({ ...values, neighborhood: event.target.value })}
            aria-invalid={Boolean(errors.neighborhood)}
          >
            <option value="">Choose if you like</option>
            {NEIGHBORHOODS.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
          {errors.neighborhood ? <span className="error">{errors.neighborhood}</span> : null}
        </div>
        <div className="field">
          <label htmlFor="net-zip">ZIP code</label>
          <input
            id="net-zip"
            inputMode="numeric"
            value={values.zip}
            onChange={(event) => setValues({ ...values, zip: event.target.value })}
            autoComplete="postal-code"
            aria-invalid={Boolean(errors.zip)}
          />
          {errors.zip ? <span className="error">{errors.zip}</span> : null}
        </div>
        <fieldset className="choice-set field-full">
          <legend>Plan</legend>
          <div className="choice-list">
            {NETWORK_PLANS.map((plan) => (
              <label className="choice" key={plan.id}>
                <input
                  type="radio"
                  name="network-plan"
                  checked={values.plan === plan.id}
                  onChange={() => setValues({ ...values, plan: plan.id as NetworkPlan })}
                />
                <span>
                  <strong>{plan.label}</strong>
                  {plan.price}
                </span>
              </label>
            ))}
          </div>
          {errors.plan ? <span className="error">{errors.plan}</span> : null}
        </fieldset>
        <label className="choice field-full">
          <input
            type="checkbox"
            checked={values.gift}
            onChange={(event) => setValues({ ...values, gift: event.target.checked })}
          />
          <span>Gift a Membership — I am buying this for a parent or grandparent.</span>
        </label>
        {values.gift ? (
          <>
            <div className="field">
              <label htmlFor="net-recipient-name">Recipient name</label>
              <input
                id="net-recipient-name"
                value={values.recipientName}
                onChange={(event) => setValues({ ...values, recipientName: event.target.value })}
                aria-invalid={Boolean(errors.recipientName)}
              />
              {errors.recipientName ? <span className="error">{errors.recipientName}</span> : null}
            </div>
            <div className="field">
              <label htmlFor="net-recipient-email">Recipient email</label>
              <input
                id="net-recipient-email"
                type="email"
                value={values.recipientEmail}
                onChange={(event) => setValues({ ...values, recipientEmail: event.target.value })}
                aria-invalid={Boolean(errors.recipientEmail)}
              />
              {errors.recipientEmail ? <span className="error">{errors.recipientEmail}</span> : null}
            </div>
          </>
        ) : null}
        <fieldset className="choice-set field-full">
          <legend>Topics of interest (optional)</legend>
          <div className="choice-list">
            {NETWORK_TOPICS.map((topic) => (
              <label className="choice" key={topic}>
                <input
                  type="checkbox"
                  checked={values.topics.includes(topic)}
                  onChange={() => toggleTopic(topic)}
                />
                <span>{topic}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <p className="help">
        No credit card fields here. After you join, billing happens through a secure
        payment link sent to your email.
      </p>
      <div className="section-actions">
        <button className="btn btn-teal" type="submit">
          {values.gift ? 'Gift a Membership' : 'Join the Network'}
        </button>
      </div>
    </form>
  )
}
