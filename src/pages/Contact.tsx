import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Info, Mail, MapPin, Phone } from 'lucide-react';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

export default function Contact() {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [validatedPreview, setValidatedPreview] = useState(false);

  useEffect(() => {
    document.title = 'Contact Us — Easy Gadgets';
  }, []);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!values.name.trim()) next.name = 'Please enter your name.';
    if (!values.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim()) next.subject = 'Please add a subject line.';
    if (values.message.trim().length < 10) {
      next.message = 'Please write at least 10 characters so we can help.';
    }
    return next;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (validatedPreview) setValidatedPreview(false);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setValidatedPreview(false);
      return;
    }
    setErrors({});
    setValidatedPreview(true);
  };

  return (
    <div className="bg-[#FAFAF8]">
      {/* Page Header */}
      <section className="border-b border-[#E8E8E5] bg-[#F3F2EE]/60">
        <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <h1 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#191919] sm:text-4xl">
            Contact Us
          </h1>
          <p className="mt-2.5 max-w-[54ch] text-sm text-[#666666] sm:text-base">
            Questions about product compatibility, warranty care, or wholesale orders? Reach out
            below.
          </p>
        </div>
      </section>

      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
        {/* Info Column */}
        <div className="lg:col-span-4">
          <h2 className="font-display text-xl font-semibold text-[#191919]">
            Direct Channels
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#666666]">
            Placeholder contact details for Easy Gadgets. Replace these with your live support inbox
            and business phone number before launch.
          </p>

          <dl className="mt-8 space-y-6 text-sm">
            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#4169E1]" aria-hidden="true" />
              <div>
                <dt className="font-medium text-[#191919]">Email</dt>
                <dd className="mt-0.5 text-[#666666]">hello@easygadgets.example</dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#4169E1]" aria-hidden="true" />
              <div>
                <dt className="font-medium text-[#191919]">Phone</dt>
                <dd className="tabular-nums mt-0.5 text-[#666666]">+91 80 4123 4567</dd>
                <dd className="text-xs text-[#777777]">Mon–Sat, 10:00 AM – 6:30 PM IST</dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#4169E1]" aria-hidden="true" />
              <div>
                <dt className="font-medium text-[#191919]">Studio</dt>
                <dd className="mt-0.5 text-[#666666]">
                  100 Feet Road, Indiranagar
                  <br />
                  Bengaluru, Karnataka 560038
                </dd>
              </div>
            </div>
          </dl>

          <div className="mt-10 border-t border-[#E8E8E5] pt-6">
            <h3 className="font-display text-sm font-semibold text-[#191919]">Social</h3>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#666666]">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-[#191919]"
              >
                Instagram
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-[#191919]"
              >
                X (Twitter)
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-[#191919]"
              >
                YouTube
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-[#191919]"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Form Column */}
        <div className="lg:col-span-8">
          <div className="rounded-2xl border border-[#E8E8E5] bg-white p-6 sm:p-8 lg:p-10">
            {/* Explicit static form disclosure */}
            <div className="mb-7 flex items-start gap-3 rounded-lg border border-[#E8E8E5] bg-[#F3F2EE]/70 p-4 text-xs leading-relaxed text-[#666666]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#4169E1]" aria-hidden="true" />
              <p>
                <strong className="font-semibold text-[#191919]">Static Form Notice:</strong>{' '}
                Because Easy Gadgets is hosted as a static website on GitHub Pages, this form
                validates your input locally and requires an external service (such as Formspree,
                Web3Forms, or a custom backend API) to deliver messages.
              </p>
            </div>

            {validatedPreview && (
              <div
                className="mb-7 flex items-start gap-3 rounded-lg border border-[#4169E1]/30 bg-[#4169E1]/5 p-4 text-sm text-[#191919]"
                role="status"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#4169E1]"
                  aria-hidden="true"
                />
                <p>
                  Your message passed validation. No email was transmitted because a form endpoint
                  is not connected in this static build.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#191919]"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Your name"
                    className={`mt-2 h-11 w-full rounded-lg border bg-[#FAFAF8] px-3.5 text-sm text-[#191919] placeholder:text-[#777777] focus:bg-white focus:outline-none ${
                      errors.name
                        ? 'border-[#B42318] focus:border-[#B42318]'
                        : 'border-[#E8E8E5] focus:border-[#4169E1]'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-[#B42318]" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[#191919]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@example.com"
                    className={`mt-2 h-11 w-full rounded-lg border bg-[#FAFAF8] px-3.5 text-sm text-[#191919] placeholder:text-[#777777] focus:bg-white focus:outline-none ${
                      errors.email
                        ? 'border-[#B42318] focus:border-[#B42318]'
                        : 'border-[#E8E8E5] focus:border-[#4169E1]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-[#B42318]" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-[#191919]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  placeholder="Product compatibility, bulk inquiry, warranty..."
                  className={`mt-2 h-11 w-full rounded-lg border bg-[#FAFAF8] px-3.5 text-sm text-[#191919] placeholder:text-[#777777] focus:bg-white focus:outline-none ${
                    errors.subject
                      ? 'border-[#B42318] focus:border-[#B42318]'
                      : 'border-[#E8E8E5] focus:border-[#4169E1]'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-[#B42318]" role="alert">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#191919]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Tell us how we can help..."
                  className={`mt-2 w-full resize-y rounded-lg border bg-[#FAFAF8] p-3.5 text-sm text-[#191919] placeholder:text-[#777777] focus:bg-white focus:outline-none ${
                    errors.message
                      ? 'border-[#B42318] focus:border-[#B42318]'
                      : 'border-[#E8E8E5] focus:border-[#4169E1]'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-[#B42318]" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex h-12 items-center justify-center rounded-lg bg-[#191919] px-7 text-sm font-medium text-[#FAFAF8] transition-colors hover:bg-[#4169E1]"
                >
                  Validate &amp; Preview Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
