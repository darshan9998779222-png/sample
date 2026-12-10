import { useEffect, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { CONTACT_PLACEHOLDERS } from '../data/kayaData';
import { submitInquiry } from '../lib/inquiryApi';

interface FormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  product_of_interest: string;
  estimated_quantity: string;
  delivery_location: string;
  message: string;
  consent: boolean;
  website: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const PRODUCT_OPTIONS = [
  { value: 'tyre-pyrolysis-oil', label: 'Tyre Pyrolysis Oil (TPO)' },
  { value: 'recovered-carbon-black', label: 'Recovered Carbon Black (rCB)' },
  { value: 'both', label: 'Both TPO and rCB' },
  { value: 'general', label: 'General / Technical Inquiry' },
];

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialProduct = searchParams.get('product');

  const [form, setForm] = useState<FormState>({
    name: '',
    company: '',
    email: '',
    phone: '',
    product_of_interest:
      initialProduct && PRODUCT_OPTIONS.some((o) => o.value === initialProduct)
        ? initialProduct
        : 'tyre-pyrolysis-oil',
    estimated_quantity: '',
    delivery_location: '',
    message: '',
    consent: false,
    website: '',
  });

  useEffect(() => {
    if (initialProduct && PRODUCT_OPTIONS.some((o) => o.value === initialProduct)) {
      setForm((prev) => ({ ...prev, product_of_interest: initialProduct }));
    }
  }, [initialProduct]);

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [serverMessage, setServerMessage] = useState('');

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const name = form.name.trim();
    const company = form.company.trim();
    const email = form.email.trim();
    const phone = form.phone.trim();
    const estimatedQuantity = form.estimated_quantity.trim();
    const deliveryLocation = form.delivery_location.trim();
    const message = form.message.trim();

    if (!name) {
      nextErrors.name = 'Please enter your full name.';
    } else if (name.length > 120) {
      nextErrors.name = 'Full name must be 120 characters or fewer.';
    }

    if (!company) {
      nextErrors.company = 'Please enter your company name.';
    } else if (company.length > 160) {
      nextErrors.company = 'Company name must be 160 characters or fewer.';
    }

    if (!email) {
      nextErrors.email = 'Please enter your work email address.';
    } else if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    const phoneDigits = phone.replace(/\D/g, '');
    if (!phone) {
      nextErrors.phone = 'Please enter your phone number.';
    } else if (!/^[+\d\s().-]+$/.test(phone) || phoneDigits.length < 7 || phone.length > 40) {
      nextErrors.phone = 'Please enter a valid phone number (at least 7 digits).';
    }

    if (!form.product_of_interest) {
      nextErrors.product_of_interest = 'Please select a product of interest.';
    }

    if (!estimatedQuantity) {
      nextErrors.estimated_quantity = 'Please enter an estimated quantity.';
    } else if (estimatedQuantity.length > 120) {
      nextErrors.estimated_quantity = 'Estimated quantity must be 120 characters or fewer.';
    }

    if (!deliveryLocation) {
      nextErrors.delivery_location = 'Please enter a delivery location.';
    } else if (deliveryLocation.length > 160) {
      nextErrors.delivery_location = 'Delivery location must be 160 characters or fewer.';
    }

    if (!message) {
      nextErrors.message = 'Please enter your message and specification notes.';
    } else if (message.length < 5) {
      nextErrors.message = 'Please enter at least 5 characters for your message.';
    } else if (message.length > 2000) {
      nextErrors.message = 'Message must be 2000 characters or fewer.';
    }

    if (!form.consent) {
      nextErrors.consent = 'Please confirm consent so Kaya can respond to your inquiry.';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitStatus('idle');
    setServerMessage('');

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setSubmitStatus('error');
      setServerMessage('Please fill in all required fields properly before submitting.');
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitInquiry({
        name: form.name.trim(),
        company: form.company.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        product_of_interest: form.product_of_interest,
        estimated_quantity: form.estimated_quantity.trim(),
        delivery_location: form.delivery_location.trim(),
        message: form.message.trim(),
        consent: form.consent,
        website: form.website || undefined,
      });

      setSubmitStatus('success');
      setServerMessage(
        result.id
          ? `Your inquiry has been saved (Reference: ${result.id}). Kaya will review your requirements and respond.`
          : 'Your inquiry has been saved. Kaya will review your requirements and respond.',
      );
      setForm({
        name: '',
        company: '',
        email: '',
        phone: '',
        product_of_interest: 'tyre-pyrolysis-oil',
        estimated_quantity: '',
        delivery_location: '',
        message: '',
        consent: false,
        website: '',
      });
      setErrors({});
    } catch (err) {
      setSubmitStatus('error');
      setServerMessage(
        err instanceof Error
          ? `Unable to submit inquiry: ${err.message}`
          : 'Unable to submit inquiry right now. Please try again later.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageMeta
        title="Contact & Request a Quote | Kaya"
        description="Submit a commercial or technical inquiry to Kaya for tyre pyrolysis oil or recovered carbon black."
      />

      <section className="section">
        <div className="container">
          <div style={{ maxWidth: '720px', marginBottom: '2.5rem' }}>
            <span className="eyebrow">Commercial Inquiries</span>
            <h1 style={{ marginTop: '0.75rem' }}>Request a quote or sample evaluation</h1>
            <p style={{ marginTop: '1rem', fontSize: '1.0625rem' }}>
              Share your target product, estimated volume, and delivery location. Inquiries are stored
              securely for review by Kaya’s commercial team.
            </p>
          </div>

          <div className="grid-2" style={{ alignItems: 'start', gap: '2.5rem' }}>
            <div className="panel">
              <form onSubmit={handleSubmit} noValidate aria-label="Request a quote form">
                {/* Honeypot field for bot protection */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="inquiry-website">Website</label>
                  <input
                    id="inquiry-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(e) => setForm({ ...form, website: e.target.value })}
                  />
                </div>
                <div className="form-grid">
                  <div className="form-grid form-grid-2">
                    <div className="field">
                      <label htmlFor="inquiry-name" className="field-label">
                        Full Name<span className="field-required" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="inquiry-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        className="field-input"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'inquiry-name-error' : undefined}
                      />
                      {errors.name && (
                        <span id="inquiry-name-error" className="field-error" role="alert">
                          {errors.name}
                        </span>
                      )}
                    </div>

                    <div className="field">
                      <label htmlFor="inquiry-company" className="field-label">
                        Company<span className="field-required" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="inquiry-company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        required
                        className="field-input"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        aria-invalid={Boolean(errors.company)}
                        aria-describedby={errors.company ? 'inquiry-company-error' : undefined}
                      />
                      {errors.company && (
                        <span id="inquiry-company-error" className="field-error" role="alert">
                          {errors.company}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="form-grid form-grid-2">
                    <div className="field">
                      <label htmlFor="inquiry-email" className="field-label">
                        Work Email<span className="field-required" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="inquiry-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        className="field-input"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'inquiry-email-error' : undefined}
                      />
                      {errors.email && (
                        <span id="inquiry-email-error" className="field-error" role="alert">
                          {errors.email}
                        </span>
                      )}
                    </div>

                    <div className="field">
                      <label htmlFor="inquiry-phone" className="field-label">
                        Phone<span className="field-required" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="inquiry-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        className="field-input"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'inquiry-phone-error' : undefined}
                      />
                      {errors.phone && (
                        <span id="inquiry-phone-error" className="field-error" role="alert">
                          {errors.phone}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="form-grid form-grid-2">
                    <div className="field">
                      <label htmlFor="inquiry-product" className="field-label">
                        Product of Interest<span className="field-required" aria-hidden="true">*</span>
                      </label>
                      <select
                        id="inquiry-product"
                        name="product_of_interest"
                        required
                        className="field-select"
                        value={form.product_of_interest}
                        onChange={(e) => setForm({ ...form, product_of_interest: e.target.value })}
                        aria-invalid={Boolean(errors.product_of_interest)}
                        aria-describedby={errors.product_of_interest ? 'inquiry-product-error' : undefined}
                      >
                        {PRODUCT_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      {errors.product_of_interest && (
                        <span id="inquiry-product-error" className="field-error" role="alert">
                          {errors.product_of_interest}
                        </span>
                      )}
                    </div>

                    <div className="field">
                      <label htmlFor="inquiry-quantity" className="field-label">
                        Estimated Quantity<span className="field-required" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="inquiry-quantity"
                        name="estimated_quantity"
                        type="text"
                        required
                        placeholder="e.g. 20 MT / month or trial sample"
                        className="field-input"
                        value={form.estimated_quantity}
                        onChange={(e) => setForm({ ...form, estimated_quantity: e.target.value })}
                        aria-invalid={Boolean(errors.estimated_quantity)}
                        aria-describedby={errors.estimated_quantity ? 'inquiry-quantity-error' : undefined}
                      />
                      {errors.estimated_quantity && (
                        <span id="inquiry-quantity-error" className="field-error" role="alert">
                          {errors.estimated_quantity}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="field">
                    <label htmlFor="inquiry-location" className="field-label">
                      Delivery Location<span className="field-required" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="inquiry-location"
                      name="delivery_location"
                      type="text"
                      required
                      placeholder="City, port, or country"
                      className="field-input"
                      value={form.delivery_location}
                      onChange={(e) => setForm({ ...form, delivery_location: e.target.value })}
                      aria-invalid={Boolean(errors.delivery_location)}
                      aria-describedby={errors.delivery_location ? 'inquiry-location-error' : undefined}
                    />
                    {errors.delivery_location && (
                      <span id="inquiry-location-error" className="field-error" role="alert">
                        {errors.delivery_location}
                      </span>
                    )}
                  </div>

                  <div className="field">
                    <label htmlFor="inquiry-message" className="field-label">
                      Message &amp; Specification Notes<span className="field-required" aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="inquiry-message"
                      name="message"
                      rows={4}
                      required
                      placeholder="Share application details, target specification parameters, or packaging preferences."
                      className="field-textarea"
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'inquiry-message-error' : undefined}
                    />
                    {errors.message && (
                      <span id="inquiry-message-error" className="field-error" role="alert">
                        {errors.message}
                      </span>
                    )}
                  </div>

                  <div className="field">
                    <div className="checkbox-row">
                      <input
                        id="inquiry-consent"
                        name="consent"
                        type="checkbox"
                        className="checkbox-input"
                        checked={form.consent}
                        onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                        aria-invalid={Boolean(errors.consent)}
                        aria-describedby={errors.consent ? 'inquiry-consent-error' : undefined}
                      />
                      <label htmlFor="inquiry-consent" style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                        I agree that Kaya may store and use this inquiry to respond to my commercial request,
                        in accordance with the{' '}
                        <Link to="/privacy" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>
                          Privacy Notice
                        </Link>
                        .<span className="field-required" aria-hidden="true">*</span>
                      </label>
                    </div>
                    {errors.consent && (
                      <span id="inquiry-consent-error" className="field-error" role="alert">
                        {errors.consent}
                      </span>
                    )}
                  </div>

                  {submitStatus === 'success' && (
                    <div className="alert alert-success" role="status" aria-live="polite" style={{ display: 'flex', gap: '0.65rem', alignItems: 'flex-start' }}>
                      <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>{serverMessage}</span>
                    </div>
                  )}

                  {submitStatus === 'error' && (
                    <div className="alert alert-error" role="alert" aria-live="assertive" style={{ display: 'flex', gap: '0.65rem', alignItems: 'flex-start' }}>
                      <AlertCircle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>{serverMessage}</span>
                    </div>
                  )}

                  <div>
                    <button type="submit" className="btn btn-primary" disabled={submitting}>
                      {submitting ? 'Submitting inquiry…' : 'Submit inquiry'}
                    </button>
                  </div>
                </div>
              </form>
            </div>

            <aside style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div className="panel">
                <span className="eyebrow">Direct Contact</span>
                <h2 style={{ marginTop: '0.5rem', fontSize: '1.25rem' }}>Kaya Commercial Desk</h2>
                <dl style={{ margin: '1.25rem 0 0', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div>
                    <dt className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      EMAIL
                    </dt>
                    <dd style={{ margin: '0.25rem 0 0', fontSize: '0.92rem' }}>
                      <a href={`mailto:${CONTACT_PLACEHOLDERS.email}`} className="footer-link">
                        {CONTACT_PLACEHOLDERS.email}
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

