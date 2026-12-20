import { useRef, useState, type FormEvent } from 'react'
import { SESSION_OPTIONS } from '../../data/content'
import { focusFirstInvalid } from '../../lib/formFocus'
import { saveSubmission, STORAGE_KEYS } from '../../lib/storage'
import { formatPhone, isEmail, isPhone, requiredText } from '../../lib/validation'
import type { BookingRequest, FieldErrors, MeetingFormat, SessionType } from '../../types'

const EMPTY: BookingRequest = {
  sessionType: '',
  personName: '',
  familyContact: '',
  phone: '',
  email: '',
  preferredDay: '',
  preferredWindow: '',
  meetingFormat: '',
  concern: '',
  confirmsAge: false,
}

function validate(values: BookingRequest): FieldErrors<BookingRequest> {
  const errors: FieldErrors<BookingRequest> = {}
  if (!values.sessionType) errors.sessionType = 'Choose the kind of session.'
  if (!requiredText(values.personName)) {
    errors.personName = 'Enter the name of the person the session is for.'
  }
  if (!isPhone(values.phone)) errors.phone = 'Enter a 10-digit phone number.'
  if (values.email && !isEmail(values.email)) errors.email = 'Enter a valid email, or leave it blank.'
  if (!values.preferredDay) errors.preferredDay = 'Choose a preferred day.'
  if (!values.preferredWindow) errors.preferredWindow = 'Choose a time window.'
  if (!requiredText(values.concern, 8)) {
    errors.concern = 'Tell us the biggest concern in a short sentence.'
  }
  if (values.sessionType === 'free-senior' && !values.confirmsAge) {
    errors.confirmsAge = 'Confirm this free check-in is for someone 65 or older.'
  }
  if (values.sessionType === 'paid-ai' && !values.meetingFormat) {
    errors.meetingFormat = 'Choose in person, phone, or video.'
  }
  return errors
}

const FORMAT_LABELS: Record<MeetingFormat, string> = {
  'in-person': 'In person in Atlanta',
  phone: 'Phone',
  video: 'Video',
}

export function BookingForm() {
  const [values, setValues] = useState<BookingRequest>(EMPTY)
  const [errors, setErrors] = useState<FieldErrors<BookingRequest>>({})
  const [submitted, setSubmitted] = useState<BookingRequest | null>(null)
  const formRef = useRef<HTMLFormElement>(null)

  function update<K extends keyof BookingRequest>(key: K, value: BookingRequest[K]) {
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
    saveSubmission(STORAGE_KEYS.booking, payload)
    setSubmitted(payload)
  }

  if (submitted) {
    const session = SESSION_OPTIONS.find((item) => item.id === submitted.sessionType)
    return (
      <div className="confirm" role="status">
        <h3>Call request received</h3>
        <p>
          We have the request for {submitted.personName}. Beltline Security will call
          the number below to confirm the day and time. The free senior check-in
          stays strictly 30 minutes.
        </p>
        <dl>
          <dt>Session</dt>
          <dd>{session?.title}</dd>
          <dt>Name</dt>
          <dd>{submitted.personName}</dd>
          {submitted.familyContact ? (
            <>
              <dt>Family contact</dt>
              <dd>{submitted.familyContact}</dd>
            </>
          ) : null}
          <dt>Phone</dt>
          <dd>{submitted.phone}</dd>
          {submitted.email ? (
            <>
              <dt>Email</dt>
              <dd>{submitted.email}</dd>
            </>
          ) : null}
          <dt>When</dt>
          <dd>
            {submitted.preferredDay}, {submitted.preferredWindow}
          </dd>
          {submitted.meetingFormat ? (
            <>
              <dt>Format</dt>
              <dd>{FORMAT_LABELS[submitted.meetingFormat]}</dd>
            </>
          ) : null}
          <dt>Concern</dt>
          <dd>{submitted.concern}</dd>
        </dl>
        <p>
          Next step: keep the phone nearby. If this is a paid follow-up or AI
          coaching session, we confirm the $75–$125 rate before the session is
          locked in.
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
          Request another session
        </button>
      </div>
    )
  }

  return (
    <form ref={formRef} className="form-shell" onSubmit={onSubmit} noValidate>
      <h3>Book a 1-on-1 session</h3>
      <p className="help">
        Pick the free 30-minute senior cyber check-in, a paid follow-up, or paid
        1-on-1 AI and cyber coaching at $75–$125 per session. A family member can
        fill this out for someone 65+.
      </p>
      {Object.keys(errors).length > 0 ? (
        <div className="form-error-summary" role="alert">
          Please fix the highlighted fields before sending.
        </div>
      ) : null}
      <fieldset className="choice-set">
        <legend>Which session do you want?</legend>
        <div className="choice-list">
          {SESSION_OPTIONS.map((option) => (
            <label className="choice" key={option.id}>
              <input
                type="radio"
                name="session-type"
                checked={values.sessionType === option.id}
                onChange={() => update('sessionType', option.id as SessionType)}
              />
              <span>
                <strong>{option.title}</strong>
                {option.summary}
              </span>
            </label>
          ))}
        </div>
        {errors.sessionType ? <span className="error">{errors.sessionType}</span> : null}
      </fieldset>
      <div className="form-grid" style={{ marginTop: 16 }}>
        <div className="field">
          <label htmlFor="book-name">Name of the person the session is for</label>
          <input
            id="book-name"
            value={values.personName}
            onChange={(event) => update('personName', event.target.value)}
            autoComplete="name"
            aria-invalid={Boolean(errors.personName)}
          />
          {errors.personName ? <span className="error">{errors.personName}</span> : null}
        </div>
        <div className="field">
          <label htmlFor="book-family">Family contact (optional)</label>
          <input
            id="book-family"
            value={values.familyContact}
            onChange={(event) => update('familyContact', event.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="book-phone">Phone number</label>
          <input
            id="book-phone"
            type="tel"
            value={values.phone}
            onChange={(event) => update('phone', event.target.value)}
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone ? <span className="error">{errors.phone}</span> : null}
        </div>
        <div className="field">
          <label htmlFor="book-email">Email (optional)</label>
          <input
            id="book-email"
            type="email"
            value={values.email}
            onChange={(event) => update('email', event.target.value)}
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email ? <span className="error">{errors.email}</span> : null}
        </div>
        <div className="field">
          <label htmlFor="book-day">Preferred day</label>
          <select
            id="book-day"
            value={values.preferredDay}
            onChange={(event) => update('preferredDay', event.target.value)}
            aria-invalid={Boolean(errors.preferredDay)}
          >
            <option value="">Choose a day</option>
            <option>Weekday morning</option>
            <option>Weekday afternoon</option>
            <option>Weekday evening</option>
            <option>Saturday</option>
            <option>Sunday</option>
          </select>
          {errors.preferredDay ? <span className="error">{errors.preferredDay}</span> : null}
        </div>
        <div className="field">
          <label htmlFor="book-window">Preferred time window</label>
          <select
            id="book-window"
            value={values.preferredWindow}
            onChange={(event) => update('preferredWindow', event.target.value)}
            aria-invalid={Boolean(errors.preferredWindow)}
          >
            <option value="">Choose a window</option>
            <option>9–11 a.m.</option>
            <option>11 a.m.–1 p.m.</option>
            <option>1–3 p.m.</option>
            <option>3–5 p.m.</option>
            <option>5–7 p.m.</option>
          </select>
          {errors.preferredWindow ? <span className="error">{errors.preferredWindow}</span> : null}
        </div>
        {values.sessionType === 'paid-ai' ? (
          <fieldset className="choice-set field-full">
            <legend>How should the AI coaching session happen?</legend>
            <div className="choice-list">
              {(Object.keys(FORMAT_LABELS) as MeetingFormat[]).map((id) => (
                <label className="choice" key={id}>
                  <input
                    type="radio"
                    name="meeting-format"
                    checked={values.meetingFormat === id}
                    onChange={() => update('meetingFormat', id)}
                  />
                  <span>{FORMAT_LABELS[id]}</span>
                </label>
              ))}
            </div>
            {errors.meetingFormat ? <span className="error">{errors.meetingFormat}</span> : null}
          </fieldset>
        ) : null}
        {values.sessionType === 'free-senior' ? (
          <label className="choice field-full">
            <input
              type="checkbox"
              checked={values.confirmsAge}
              onChange={(event) => update('confirmsAge', event.target.checked)}
            />
            <span>This free 30-minute check-in is for someone 65 or older.</span>
          </label>
        ) : null}
        {errors.confirmsAge ? (
          <span className="error field-full">{errors.confirmsAge}</span>
        ) : null}
        <div className="field field-full">
          <label htmlFor="book-concern">Biggest concern</label>
          <textarea
            id="book-concern"
            value={values.concern}
            onChange={(event) => update('concern', event.target.value)}
            placeholder="Example: Mama keeps getting texts that look like the bank."
            aria-invalid={Boolean(errors.concern)}
          />
          {errors.concern ? <span className="error">{errors.concern}</span> : null}
        </div>
      </div>
      <div className="section-actions">
        <button className="btn" type="submit">
          Request this session
        </button>
      </div>
    </form>
  )
}
