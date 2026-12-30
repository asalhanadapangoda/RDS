import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import {
  BUSINESS_UNIT_SLUGS,
  ENQUIRY_UPLOAD_LIMITS,
  publicEnquirySchema,
} from '@rds/shared';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  Loader2,
  Paperclip,
  Trash2,
} from 'lucide-react';
import apiClient, { extractApiError } from '../../lib/apiClient.js';

export default function EnquiryForm({
  defaultBusinessUnit = BUSINESS_UNIT_SLUGS.RDS_BUILDING_CONSTRUCTORS,
  defaultService = '',
  sourcePage = '/contact',
}) {
  const [files, setFiles] = useState([]);
  const [fileError, setFileError] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [receipt, setReceipt] = useState(null);
  const [copied, setCopied] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(publicEnquirySchema),
    defaultValues: {
      fullName: '',
      companyName: '',
      email: '',
      phone: '',
      projectLocation: '',
      country: 'Sri Lanka',
      businessUnitSlug: defaultBusinessUnit,
      serviceCategory: defaultService,
      projectDescription: '',
      estimatedSize: '',
      sourcePage,
      website: '',
    },
  });

  const handleFileSelection = (event) => {
    setFileError('');
    const incoming = Array.from(event.target.files || []);
    const merged = [...files];

    for (const file of incoming) {
      if (merged.length >= ENQUIRY_UPLOAD_LIMITS.MAX_FILES) {
        setFileError(`Maximum ${ENQUIRY_UPLOAD_LIMITS.MAX_FILES} attachments allowed.`);
        break;
      }
      if (!ENQUIRY_UPLOAD_LIMITS.ALLOWED_MIME_TYPES.includes(file.type)) {
        setFileError(`"${file.name}" is not supported (PDF, JPG, PNG, WEBP, DOCX only).`);
        continue;
      }
      if (file.size > ENQUIRY_UPLOAD_LIMITS.MAX_FILE_SIZE_BYTES) {
        setFileError(`"${file.name}" exceeds the 10 MB size limit.`);
        continue;
      }
      merged.push(file);
    }

    setFiles(merged);
    event.target.value = '';
  };

  const removeFile = (index) => {
    setFiles((prev) => prev.filter((_, idx) => idx !== index));
  };

  const onSubmit = async (values) => {
    setSubmitError('');
    try {
      const formData = new FormData();
      for (const [key, val] of Object.entries(values)) {
        formData.append(key, val ?? '');
      }
      for (const file of files) {
        formData.append('attachments', file);
      }

      const res = await apiClient.post('/enquiries', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setReceipt(res.data?.data || { referenceCode: 'SUBMITTED' });
      setFiles([]);
      reset();
    } catch (err) {
      setSubmitError(extractApiError(err, 'Unable to submit enquiry right now. Please try again.'));
    }
  };

  const copyReference = async () => {
    if (!receipt?.referenceCode || typeof navigator === 'undefined' || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(receipt.referenceCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  if (receipt) {
    return (
      <div className="rounded-3xl border border-[#E5E3DC] bg-white p-8 shadow-[0_18px_46px_-22px_rgba(23,25,29,0.14)] sm:p-11">
        <div className="flex flex-col items-start gap-5 sm:flex-row">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#1E6B45]/10 text-[#1E6B45]">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div className="space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#F4F3EF] px-3.5 py-1 text-[11px] font-semibold tracking-[0.16em] text-[#8C6D14] uppercase">
              Enquiry Logged
            </span>
            <h3 className="font-heading text-2xl font-bold tracking-tight text-[#17191D] sm:text-3xl">
              Thank you — we&apos;ve received your enquiry.
            </h3>
            <div className="inline-flex items-center gap-3 rounded-xl border border-[#E5E3DC] bg-[#FAF9F6] px-4 py-2.5">
              <span className="text-xs text-[#5B6470]">Reference ID:</span>
              <strong className="tabular-nums-engineering font-heading text-sm font-bold text-[#17191D]">
                {receipt.referenceCode}
              </strong>
              <button
                type="button"
                onClick={copyReference}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#253B55] hover:underline"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <p className="text-sm leading-relaxed text-[#4C5562]">
              Our team will review your submission and get back to you shortly.
            </p>
            <button
              type="button"
              onClick={() => setReceipt(null)}
              className="focus-ring-brand inline-flex items-center justify-center rounded-xl bg-[#253B55] px-7 py-3 font-heading text-sm font-semibold text-white transition hover:bg-[#1B2D42]"
            >
              Send Another Enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  const inputStyle = (hasError) =>
    `w-full rounded-xl border bg-[#FAF9F6] px-4 py-3.5 text-sm text-[#17191D] placeholder:text-[#7E8899] transition-all duration-200 focus:bg-white focus:outline-none focus:ring-4 ${
      hasError
        ? 'border-[#C62828] focus:border-[#C62828] focus:ring-[#C62828]/10'
        : 'border-[#E5E3DC] hover:border-[#C7C4B9] focus:border-[#253B55] focus:ring-[#253B55]/10'
    }`;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex h-full flex-col justify-between rounded-3xl border border-[#E5E3DC] bg-white p-8 shadow-[0_18px_46px_-22px_rgba(23,25,29,0.14)] sm:p-11"
    >
      <div>
        {/* RDS Brand Header */}
        <div className="mb-7">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#F4F3EF] px-3.5 py-1 text-[11px] font-semibold tracking-[0.16em] text-[#8C6D14] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
            Project Consultation
          </span>
          <h2 className="mt-3 font-heading text-2xl font-bold tracking-tight text-[#17191D] sm:text-3xl">
            Send Us Your Project Enquiry
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#5B6470]">
            Share your requirements and our engineering or interior team will respond promptly.
          </p>
        </div>

      {/* Hidden Honeypot Anti-Spam Field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      {/* Clean Stacked Inputs */}
      <div className="space-y-4">
        {/* Name */}
        <div>
          <label htmlFor="fullName" className="sr-only">
            Name
          </label>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            placeholder="Name"
            className={inputStyle(Boolean(errors.fullName))}
            {...register('fullName')}
          />
          {errors.fullName ? (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#C62828]">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.fullName.message}</span>
            </p>
          ) : null}
        </div>

        {/* Email & Phone */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="email" className="sr-only">
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="Email"
              className={inputStyle(Boolean(errors.email))}
              {...register('email')}
            />
            {errors.email ? (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#C62828]">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{errors.email.message}</span>
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="phone" className="sr-only">
              Phone
            </label>
            <input
              id="phone"
              type="tel"
              autoComplete="tel"
              placeholder="Phone"
              className={inputStyle(Boolean(errors.phone))}
              {...register('phone')}
            />
            {errors.phone ? (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#C62828]">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{errors.phone.message}</span>
              </p>
            ) : null}
          </div>
        </div>

        {/* Service & Estimated Budget */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="serviceCategory"
              className="mb-1.5 block text-xs font-semibold text-[#17191D]"
            >
              Service
            </label>
            <select
              id="serviceCategory"
              className={inputStyle(Boolean(errors.serviceCategory))}
              {...register('serviceCategory')}
            >
              <option value="">Choose a service</option>
              <option value="Pre-Engineered Steel Buildings">Pre-Engineered Steel Buildings</option>
              <option value="Structural Steel Fabrication">Structural Steel Fabrication</option>
              <option value="Roofing and Wall Cladding">Roofing and Wall Cladding</option>
              <option value="Mezzanine Floors and Staircases">Mezzanine Floors and Staircases</option>
              <option value="Civil and Turnkey Construction">Civil and Turnkey Construction</option>
              <option value="Crane, Erection and Logistics">Crane, Erection and Logistics</option>
              <option value="Avelora Interior Solutions">Avelora Interior Solutions</option>
              <option value="Custom Furniture & Kitchens">Custom Furniture &amp; Kitchens</option>
              <option value="General Consultation">General Consultation</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="estimatedSize"
              className="mb-1.5 block text-xs font-semibold text-[#17191D]"
            >
              Estimated budget <span className="font-normal text-[#7E8899]">(optional)</span>
            </label>
            <select
              id="estimatedSize"
              className={inputStyle(false)}
              {...register('estimatedSize')}
            >
              <option value="">Choose a range</option>
              <option value="Under LKR 5M">Under LKR 5 Million</option>
              <option value="LKR 5M – 20M">LKR 5M – 20M</option>
              <option value="LKR 20M – 50M">LKR 20M – 50M</option>
              <option value="LKR 50M – 150M">LKR 50M – 150M</option>
              <option value="Above LKR 150M">Above LKR 150M</option>
              <option value="To be discussed">To be discussed</option>
            </select>
          </div>
        </div>

        {/* Message */}
        <div>
          <label htmlFor="projectDescription" className="sr-only">
            Message
          </label>
          <textarea
            id="projectDescription"
            rows={5}
            placeholder="Message"
            className={`${inputStyle(Boolean(errors.projectDescription))} resize-y`}
            {...register('projectDescription')}
          />
          {errors.projectDescription ? (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#C62828]">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.projectDescription.message}</span>
            </p>
          ) : null}
        </div>

        {/* Matching Rounded Attachment Field */}
        <div>
          <label className="group flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border border-dashed border-[#D2CFC5] bg-[#FAF9F6] px-4 py-3.5 text-sm text-[#5B6470] transition-all duration-200 hover:border-[#253B55] hover:bg-white hover:text-[#17191D]">
            <span className="flex min-w-0 items-center gap-2.5">
              <Paperclip className="h-4 w-4 shrink-0 text-[#8C6D14]" />
              <span className="truncate">
                Attach drawings or documents{' '}
                <span className="text-xs text-[#8A94A6]">(optional, PDF/JPG/PNG/DOCX)</span>
              </span>
            </span>
            <span className="shrink-0 rounded-lg bg-[#F4F3EF] px-3 py-1 text-xs font-semibold text-[#253B55] transition group-hover:bg-[#253B55] group-hover:text-white">
              Browse
            </span>
            <input
              type="file"
              multiple
              accept=".pdf,.jpg,.jpeg,.png,.webp,.docx"
              onChange={handleFileSelection}
              className="hidden"
            />
          </label>

          {fileError ? (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#C62828]">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{fileError}</span>
            </p>
          ) : null}

          {files.length > 0 ? (
            <ul className="mt-3 space-y-2">
              {files.map((file, idx) => (
                <li
                  key={`${file.name}-${idx}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#DCE4F2] bg-white px-3.5 py-2 text-xs"
                >
                  <span className="flex min-w-0 items-center gap-2 text-[#17191D]">
                    <FileText className="h-3.5 w-3.5 shrink-0 text-[#253B55]" />
                    <span className="truncate font-medium">{file.name}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => removeFile(idx)}
                    aria-label={`Remove ${file.name}`}
                    className="rounded-lg p-1 text-[#7E8899] transition hover:bg-[#FEECEC] hover:text-[#C62828]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>

      {submitError ? (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#C62828]/25 bg-[#FEF2F2] px-4 py-3 text-xs font-medium text-[#A62828]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{submitError}</span>
        </div>
      ) : null}
      </div>

      {/* Full-Width Rounded RDS Submit Button */}
      <div className="mt-7">
        <button
          type="submit"
          disabled={isSubmitting}
          className="focus-ring-brand inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#253B55] px-8 py-4 font-heading text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(37,59,85,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1B2D42] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending...</span>
            </>
          ) : (
            <span>Get in Touch</span>
          )}
        </button>
      </div>
    </form>
  );
}
