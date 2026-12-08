import React, { useId, useRef, useState } from 'react';
import styles from './RegistrationForm.module.css';
import { FIELD_ORDER, LOCATIONS, NAME_MAX, validateAll, validateField } from '../../utils/validate.js';

const EMPTY_VALUES = { name: '', email: '', location: '', consent: false };
const SUCCESS_MESSAGE = 'Thanks! Your details passed validation. No registration was sent.';

export default function RegistrationForm() {
  const [values, setValues] = useState(EMPTY_VALUES);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const uid = useId();
  const ids = {
    name: `${uid}-name`,
    email: `${uid}-email`,
    location: `${uid}-location`,
    consent: `${uid}-consent`,
  };
  const errorId = (field) => `${ids[field]}-error`;

  const fieldRefs = {
    name: useRef(null),
    email: useRef(null),
    location: useRef(null),
    consent: useRef(null),
  };

  const handleChange = (event) => {
    const { name, type, checked, value } = event.target;
    const next = { ...values, [name]: type === 'checkbox' ? checked : value };
    setValues(next);
    setSuccess(false);

    // Once a field has shown an error, re-check it live so the message clears as soon as it is fixed.
    if (errors[name]) {
      const message = validateField(name, next);
      setErrors((current) => {
        const updated = { ...current };
        if (message) updated[name] = message;
        else delete updated[name];
        return updated;
      });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const found = validateAll(values);
    setErrors(found);

    if (Object.keys(found).length > 0) {
      // Keep what the visitor typed, and move focus to the first field that needs attention.
      setSuccess(false);
      const firstInvalid = FIELD_ORDER.find((field) => found[field]);
      fieldRefs[firstInvalid].current?.focus();
      return;
    }

    // Local-only success: nothing is sent over the network or stored anywhere.
    setSuccess(true);
    setValues(EMPTY_VALUES);
  };

  const describedBy = (field) => (errors[field] ? errorId(field) : undefined);

  return (
    <section id="register" className={styles.register} aria-labelledby="register-heading">
      <div className={styles.inner}>
        <div className={styles.panel}>
          <h2 id="register-heading" className={styles.heading}>
            Join our table
          </h2>
          <p className={styles.subtitle}>Get seasonal menu updates.</p>

          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className={styles.fields}>
              <div className={styles.field}>
                <label className={styles.label} htmlFor={ids.name}>
                  Full name
                </label>
                <input
                  ref={fieldRefs.name}
                  id={ids.name}
                  name="name"
                  type="text"
                  autoComplete="name"
                  maxLength={NAME_MAX + 20}
                  className={`${styles.control} ${errors.name ? styles.invalid : ''}`}
                  value={values.name}
                  onChange={handleChange}
                  required
                  aria-required="true"
                  aria-invalid={errors.name ? 'true' : 'false'}
                  aria-describedby={describedBy('name')}
                />
                {errors.name && (
                  <p id={errorId('name')} className={styles.error}>
                    {errors.name}
                  </p>
                )}
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor={ids.email}>
                  Email address
                </label>
                <input
                  ref={fieldRefs.email}
                  id={ids.email}
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  className={`${styles.control} ${errors.email ? styles.invalid : ''}`}
                  value={values.email}
                  onChange={handleChange}
                  required
                  aria-required="true"
                  aria-invalid={errors.email ? 'true' : 'false'}
                  aria-describedby={describedBy('email')}
                />
                {errors.email && (
                  <p id={errorId('email')} className={styles.error}>
                    {errors.email}
                  </p>
                )}
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor={ids.location}>
                  Preferred location
                </label>
                <select
                  ref={fieldRefs.location}
                  id={ids.location}
                  name="location"
                  className={`${styles.control} ${errors.location ? styles.invalid : ''}`}
                  value={values.location}
                  onChange={handleChange}
                  required
                  aria-required="true"
                  aria-invalid={errors.location ? 'true' : 'false'}
                  aria-describedby={describedBy('location')}
                >
                  <option value="">Select a location</option>
                  {LOCATIONS.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
                {errors.location && (
                  <p id={errorId('location')} className={styles.error}>
                    {errors.location}
                  </p>
                )}
              </div>
            </div>

            <div className={styles.consent}>
              <div className={styles.consentRow}>
                <input
                  ref={fieldRefs.consent}
                  id={ids.consent}
                  name="consent"
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values.consent}
                  onChange={handleChange}
                  required
                  aria-required="true"
                  aria-invalid={errors.consent ? 'true' : 'false'}
                  aria-describedby={describedBy('consent')}
                />
                <label className={styles.consentLabel} htmlFor={ids.consent}>
                  I agree to receive menu updates.
                </label>
              </div>
              {errors.consent && (
                <p id={errorId('consent')} className={styles.error}>
                  {errors.consent}
                </p>
              )}
            </div>

            <button type="submit" className={styles.submit}>
              Register interest
            </button>

            {/* Live region stays mounted so screen readers announce the message when it appears. */}
            <div role="status" aria-live="polite" className={styles.statusRegion}>
              {success && <p className={styles.success}>{SUCCESS_MESSAGE}</p>}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
