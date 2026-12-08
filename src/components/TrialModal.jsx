import { useState } from 'react';
import { X, CheckCircle2, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, GYM_INFO } from '../data/gymData';

const GOALS = [
  'Strength & Bodybuilding',
  'Fat Loss & Cardio',
  'Personal Training (1-on-1)',
  'General Fitness & Mobility',
];

const BATCHES = [
  'Morning (5:30 AM – 10:30 AM)',
  'Afternoon (10:30 AM – 4:30 PM)',
  'Evening (4:30 PM – 10:00 PM)',
];

export default function TrialModal({ isOpen, onClose }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [goal, setGoal] = useState(GOALS[0]);
  const [batch, setBatch] = useState(BATCHES[0]);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName('');
    setPhone('');
    onClose();
  };

  const whatsappMessage = `Hi ${GYM_INFO.name}, I'd like to book a Free Trial!\nName: ${name || 'Member'}\nPhone: ${phone || '-'}\nGoal: ${goal}\nPreferred Batch: ${batch}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="trial-modal-title"
    >
      <div className="relative max-h-[92vh] w-full max-w-md overflow-y-auto border border-white/15 bg-[#131318] p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={handleResetAndClose}
          className="absolute right-4 top-4 cursor-pointer p-1.5 text-zinc-400 transition-colors hover:text-white"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        {!submitted ? (
          <>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E11D48]">
              Complimentary Pass
            </span>
            <h3
              id="trial-modal-title"
              className="mt-1 font-display text-3xl font-extrabold uppercase tracking-tight text-white"
            >
              Book Your Free Trial
            </h3>
            <p className="mt-1.5 text-sm text-zinc-400">
              Experience our floor on 60 Feet Rd, Vinoba Nagara. Zero obligation.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="mt-1.5 w-full border border-white/15 bg-[#0A0A0D] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#E11D48] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300">
                  Phone / WhatsApp Number
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. 98765 43210"
                  className="mt-1.5 w-full border border-white/15 bg-[#0A0A0D] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#E11D48] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300">
                  Primary Goal
                </label>
                <select
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="mt-1.5 w-full border border-white/15 bg-[#0A0A0D] px-3.5 py-2.5 text-sm text-white focus:border-[#E11D48] focus:outline-none"
                >
                  {GOALS.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300">
                  Preferred Batch
                </label>
                <select
                  value={batch}
                  onChange={(e) => setBatch(e.target.value)}
                  className="mt-1.5 w-full border border-white/15 bg-[#0A0A0D] px-3.5 py-2.5 text-sm text-white focus:border-[#E11D48] focus:outline-none"
                >
                  {BATCHES.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="mt-2 w-full cursor-pointer bg-[#E11D48] py-3 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#BE123C]"
              >
                Reserve Free Trial
              </button>
            </form>
          </>
        ) : (
          <div className="py-4 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-[#E11D48]" />
            <h3 className="mt-4 font-display text-3xl font-extrabold uppercase text-white">
              Trial Request Ready
            </h3>
            <p className="mt-2 text-sm text-zinc-300">
              Thanks, <span className="font-semibold text-white">{name}</span>. Your trial slot for{' '}
              <span className="text-white">{batch}</span> is ready to confirm.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <a
                href={buildWhatsAppUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#25D366] px-5 py-3 text-sm font-bold text-[#0A0A0D] transition-opacity hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4" />
                Send Confirmation on WhatsApp
              </a>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="cursor-pointer border border-white/15 py-2.5 text-xs font-semibold uppercase tracking-wider text-zinc-300 hover:text-white"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
