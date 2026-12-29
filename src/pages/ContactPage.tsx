import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Mail } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ActionButton } from '../components/Button';
import { RevealBlock } from '../components/Motion';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { BCM_CONTACT, BCM_SERVICES, getMailtoUrl, getWhatsAppUrl } from '../data/bcmData';
import { usePageMeta } from '../hooks/usePageMeta';

const SERVICE_SELECT_OPTIONS = [
  ...BCM_SERVICES.map((s) => s.title),
  'General Engineering / Multi-Service Enquiry',
];

interface FormErrors {
  fullName?: string;
  company?: string;
  email?: string;
  phone?: string;
  description?: string;
}

export function ContactPage() {
  usePageMeta(
    'Contact — BCM Zambia | Industrial Engineering & Service Enquiries',
    'Submit a component rebuilding, rod re-chroming, bearing seats metal spray, general machining, metal fabrication, or sandblasting enquiry to BCM Zambia.'
  );

  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service');

  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceRequired, setServiceRequired] = useState<string>(
    initialService && SERVICE_SELECT_OPTIONS.includes(initialService)
      ? initialService
      : SERVICE_SELECT_OPTIONS[0]
  );
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (initialService && SERVICE_SELECT_OPTIONS.includes(initialService)) {
      setServiceRequired(initialService);
    }
  }, [initialService]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!company.trim()) next.company = 'Please enter your company or organisation.';
    if (!email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!phone.trim() || phone.trim().length < 7) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!description.trim() || description.trim().length < 10) {
      next.description = 'Please describe the component, scope of work, or service required.';
    }
    return next;
  };

  const buildWhatsAppMessage = () => {
    const lines = [
      'Hello BCM Zambia,',
      `Service required: ${serviceRequired}`,
    ];
    if (fullName.trim()) lines.push(`Name: ${fullName.trim()}`);
    if (company.trim()) lines.push(`Company: ${company.trim()}`);
    if (email.trim()) lines.push(`Email: ${email.trim()}`);
    if (phone.trim()) lines.push(`Phone: ${phone.trim()}`);
    if (description.trim()) lines.push(`Enquiry details: ${description.trim()}`);
    return lines.join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const ref = `BCM-${Math.floor(10000 + Math.random() * 90000)}`;
    setSubmittedRef(ref);
  };

  const inputBaseClass =
    'w-full rounded-[6px] border bg-white px-4 py-3 text-[14.5px] text-[#1D1D1F] placeholder:text-[#86868B] transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[#1D213E]/12';

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Discuss a component scope or service enquiry."
        description="Submit your component specifications, refurbishment requirements, or procurement enquiry directly to BCM Zambia."
      />

      <section className="bg-white pb-24 lg:pb-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left (4 cols): Calm Executive Overview */}
            <RevealBlock className="lg:col-span-4 space-y-10">
              <div>
                <h2 className="text-[13px] font-medium text-[#9A744F] mb-3">Workshop Address</h2>
                <address className="not-italic text-[15px] font-medium text-[#1D1D1F] leading-[1.6]">
                  {BCM_CONTACT.addressLine1}
                  <br />
                  {BCM_CONTACT.addressLine2}
                </address>
                <p className="mt-3 text-[14.5px] text-[#6E6E73] leading-[1.68]">
                  BCM Zambia coordinates workshop quotations, component assessments, and vendor
                  documentation directly with mining, industrial, and procurement teams.
                </p>
              </div>

              <div id="whatsapp-desk" className="scroll-mt-28 pt-8 border-t border-black/[0.08]">
                <h2 className="text-[13px] font-medium text-[#9A744F] mb-3">
                  Direct Contact
                </h2>
                <p className="text-[14px] text-[#6E6E73] leading-[1.68] mb-4">
                  Reach our sales and engineering desk directly via WhatsApp, telephone, or email.
                </p>
                <div className="flex flex-col items-start gap-3">
                  <a
                    href={getWhatsAppUrl(buildWhatsAppMessage())}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-[15px] font-medium text-[#1D1D1F] hover:text-[#1F9D55] transition-colors duration-150"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-[#1F9D55] shrink-0" />
                    <span>WhatsApp {BCM_CONTACT.whatsappDisplay}</span>
                  </a>
                  <a
                    href={getMailtoUrl(`Service Enquiry — ${serviceRequired}`, buildWhatsAppMessage())}
                    className="inline-flex items-center gap-2.5 text-[14.5px] font-medium text-[#1D1D1F] hover:text-[#9A744F] transition-colors duration-150"
                  >
                    <Mail className="h-4 w-4 text-[#9A744F] shrink-0" aria-hidden="true" />
                    <span>{BCM_CONTACT.email}</span>
                  </a>
                  <a
                    href={`tel:+${BCM_CONTACT.whatsappNumber}`}
                    className="text-[14px] text-[#6E6E73] hover:text-[#1D1D1F] transition-colors duration-150"
                  >
                    Call {BCM_CONTACT.whatsappDisplay}
                  </a>
                </div>
              </div>

              <div className="pt-8 border-t border-black/[0.08]">
                <h2 className="text-[13px] font-medium text-[#9A744F] mb-4">Services Covered</h2>
                <ul className="space-y-2.5 text-[14.5px] text-[#1D1D1F]">
                  {BCM_SERVICES.map((service) => (
                    <li key={service.slug}>
                      <button
                        type="button"
                        onClick={() => {
                          setServiceRequired(service.title);
                          setSubmittedRef(null);
                        }}
                        className="text-left hover:text-[#9A744F] transition-colors duration-150 cursor-pointer"
                      >
                        {service.title}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8 border-t border-black/[0.08]">
                <h2 className="text-[13px] font-medium text-[#9A744F] mb-3">
                  Preparing Your Enquiry
                </h2>
                <p className="text-[14px] text-[#6E6E73] leading-[1.68]">
                  Including the equipment type, component description, quantity, and approximate
                  dimensions helps our workshop team evaluate your scope accurately.
                </p>
              </div>
            </RevealBlock>

            {/* Right (8 cols): Spacious Apple-Style Corporate Enquiry Form */}
            <RevealBlock
              delayMs={90}
              className="lg:col-span-8 bg-[#F5F5F7] rounded-[10px] p-8 sm:p-10 lg:p-12"
            >
              {!submittedRef ? (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <h2 className="text-[20px] font-semibold tracking-[-0.015em] text-[#1D1D1F]">
                      Service &amp; Business Enquiry
                    </h2>
                    <p className="mt-1.5 text-[14px] text-[#6E6E73]">
                      Complete the fields below to register your technical or procurement enquiry.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="bcm-fullname"
                        className="block text-[13px] font-medium text-[#1D1D1F] mb-2"
                      >
                        Full name
                      </label>
                      <input
                        id="bcm-fullname"
                        type="text"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) setErrors((p) => ({ ...p, fullName: undefined }));
                        }}
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.fullName)}
                        className={`${inputBaseClass} ${
                          errors.fullName
                            ? 'border-red-500 focus:border-red-600'
                            : 'border-black/[0.12] focus:border-[#1D213E]'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-[12.5px] text-red-600">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="bcm-company"
                        className="block text-[13px] font-medium text-[#1D1D1F] mb-2"
                      >
                        Company
                      </label>
                      <input
                        id="bcm-company"
                        type="text"
                        value={company}
                        onChange={(e) => {
                          setCompany(e.target.value);
                          if (errors.company) setErrors((p) => ({ ...p, company: undefined }));
                        }}
                        placeholder="Organisation or operation"
                        aria-invalid={Boolean(errors.company)}
                        className={`${inputBaseClass} ${
                          errors.company
                            ? 'border-red-500 focus:border-red-600'
                            : 'border-black/[0.12] focus:border-[#1D213E]'
                        }`}
                      />
                      {errors.company && (
                        <p className="mt-1.5 text-[12.5px] text-red-600">{errors.company}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="bcm-email"
                        className="block text-[13px] font-medium text-[#1D1D1F] mb-2"
                      >
                        Email
                      </label>
                      <input
                        id="bcm-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                        }}
                        placeholder="name@company.com"
                        aria-invalid={Boolean(errors.email)}
                        className={`${inputBaseClass} ${
                          errors.email
                            ? 'border-red-500 focus:border-red-600'
                            : 'border-black/[0.12] focus:border-[#1D213E]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-[12.5px] text-red-600">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="bcm-phone"
                        className="block text-[13px] font-medium text-[#1D1D1F] mb-2"
                      >
                        Phone
                      </label>
                      <input
                        id="bcm-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                        }}
                        placeholder="+260 ..."
                        aria-invalid={Boolean(errors.phone)}
                        className={`${inputBaseClass} ${
                          errors.phone
                            ? 'border-red-500 focus:border-red-600'
                            : 'border-black/[0.12] focus:border-[#1D213E]'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-[12.5px] text-red-600">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="bcm-service"
                      className="block text-[13px] font-medium text-[#1D1D1F] mb-2"
                    >
                      Service required
                    </label>
                    <select
                      id="bcm-service"
                      value={serviceRequired}
                      onChange={(e) => setServiceRequired(e.target.value)}
                      className={`${inputBaseClass} border-black/[0.12] focus:border-[#1D213E]`}
                    >
                      {SERVICE_SELECT_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="bcm-description"
                      className="block text-[13px] font-medium text-[#1D1D1F] mb-2"
                    >
                      Enquiry description
                    </label>
                    <textarea
                      id="bcm-description"
                      rows={5}
                      value={description}
                      onChange={(e) => {
                        setDescription(e.target.value);
                        if (errors.description)
                          setErrors((p) => ({ ...p, description: undefined }));
                      }}
                      placeholder="Describe the component, heavy equipment model, wear condition, or required scope of work..."
                      aria-invalid={Boolean(errors.description)}
                      className={`${inputBaseClass} resize-y ${
                        errors.description
                          ? 'border-red-500 focus:border-red-600'
                          : 'border-black/[0.12] focus:border-[#1D213E]'
                      }`}
                    />
                    {errors.description && (
                      <p className="mt-1.5 text-[12.5px] text-red-600">{errors.description}</p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <ActionButton type="submit" variant="navy" className="h-11 px-6">
                      Submit Service Enquiry
                    </ActionButton>
                    <a
                      href={getWhatsAppUrl(buildWhatsAppMessage())}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-[6px] border border-black/15 bg-white px-5 text-[14px] font-medium text-[#1D1D1F] transition-colors duration-150 hover:border-[#1F9D55] hover:text-[#1F9D55]"
                    >
                      <WhatsAppIcon className="h-4 w-4 text-[#1F9D55] shrink-0" />
                      <span>Enquire via WhatsApp</span>
                    </a>
                  </div>
                </form>
              ) : (
                <div className="motion-enter py-4 space-y-6" role="status" aria-live="polite">
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2
                      className="h-6 w-6 text-[#9A744F] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[12.5px] font-medium text-[#9A744F]">
                        Reference · {submittedRef}
                      </p>
                      <h2 className="mt-1 text-[24px] font-semibold tracking-[-0.02em] text-[#1D1D1F]">
                        Enquiry received
                      </h2>
                    </div>
                  </div>

                  <p className="text-[15px] text-[#6E6E73] leading-[1.65]">
                    Thank you, <span className="font-medium text-[#1D1D1F]">{fullName}</span>. Your
                    enquiry regarding{' '}
                    <span className="font-medium text-[#1D1D1F]">{serviceRequired}</span> has been
                    recorded under reference{' '}
                    <span className="font-medium text-[#1D1D1F]">{submittedRef}</span>.
                  </p>

                  <dl className="rounded-[8px] border border-black/[0.06] bg-white p-6 space-y-3 text-[14px]">
                    <div className="flex flex-col sm:flex-row sm:gap-4">
                      <dt className="w-28 shrink-0 text-[#6E6E73]">Company</dt>
                      <dd className="font-medium text-[#1D1D1F]">{company}</dd>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:gap-4">
                      <dt className="w-28 shrink-0 text-[#6E6E73]">Contact</dt>
                      <dd className="font-medium text-[#1D1D1F]">
                        {email} · {phone}
                      </dd>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:gap-4">
                      <dt className="w-28 shrink-0 text-[#6E6E73]">Service</dt>
                      <dd className="font-medium text-[#1D1D1F]">{serviceRequired}</dd>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:gap-4">
                      <dt className="w-28 shrink-0 text-[#6E6E73]">Scope</dt>
                      <dd className="text-[#1D1D1F]">{description}</dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-3.5">
                    <a
                      href={getWhatsAppUrl(
                        `${buildWhatsAppMessage()}\nReference: ${submittedRef}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-[6px] bg-[#1F9D55] px-5 text-[14px] font-medium text-white transition-colors duration-150 hover:bg-[#198748]"
                    >
                      <WhatsAppIcon className="h-4 w-4 shrink-0" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <a
                      href={getMailtoUrl(
                        `BCM Zambia Enquiry ${submittedRef} — ${serviceRequired}`,
                        `${buildWhatsAppMessage()}\nReference: ${submittedRef}`
                      )}
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-[6px] border border-[#1D213E] bg-[#1D213E] px-5 text-[14px] font-medium text-white transition-colors duration-150 hover:bg-[#2A3056]"
                    >
                      <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Email {BCM_CONTACT.email}</span>
                    </a>
                    <ActionButton
                      type="button"
                      variant="outline-dark"
                      className="h-11"
                      onClick={() => {
                        setSubmittedRef(null);
                        setDescription('');
                        setErrors({});
                      }}
                    >
                      Submit another enquiry
                    </ActionButton>
                  </div>
                </div>
              )}
            </RevealBlock>
          </div>
        </div>
      </section>
    </>
  );
}
