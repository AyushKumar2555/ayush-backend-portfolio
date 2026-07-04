import { useState } from 'react';
import { PaperAirplaneIcon, CheckCircleIcon, ExclamationCircleIcon } from '@heroicons/react/24/outline';
import { useSound } from '../context/SoundContext';
import MagneticButton from './MagneticButton';

const WEB3FORMS_URL = 'https://api.web3forms.com/submit';
const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

const ContactForm = () => {
  const { playKeySound } = useSound();
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleKeySound = () => playKeySound();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!accessKey) {
      setStatus('unconfigured');
      return;
    }

    setStatus('loading');

    try {
      const response = await fetch(WEB3FORMS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.name,
          email: formData.email,
          subject: formData.subject || 'Portfolio Contact',
          message: formData.message,
          from_name: 'Ayush Portfolio',
        }),
      });

      const data = await response.json();

      if (data.success) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const inputClass =
    'w-full px-4 py-3 bg-zinc-900/80 border border-zinc-800 rounded-lg text-white text-sm placeholder:text-zinc-600 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/30 transition-all font-mono';

  return (
    <div className="card-glass rounded-xl p-8 relative overflow-hidden glow-emerald">
      <p className="font-mono text-accent text-xs mb-2">{'>'} send_message()</p>
      <h3 className="text-2xl font-bold text-white mb-6">Send a message</h3>

      {!accessKey && status !== 'success' && (
        <div className="mb-6 p-4 rounded-lg border border-amber-500/30 bg-amber-500/5">
          <p className="font-mono text-xs text-amber-400/90 leading-relaxed">
            // Contact form is not available right now. Please email me directly.
          </p>
        </div>
      )}

      {status === 'success' && (
        <div className="mb-6 p-4 rounded-lg border border-accent/30 bg-accent/5 flex items-center gap-3">
          <CheckCircleIcon className="h-5 w-5 text-accent shrink-0" />
          <p className="text-sm text-accent-bright">Message sent! I'll get back to you soon.</p>
        </div>
      )}

      {(status === 'error' || status === 'unconfigured') && (
        <div className="mb-6 p-4 rounded-lg border border-red-500/30 bg-red-500/5 flex items-center gap-3">
          <ExclamationCircleIcon className="h-5 w-5 text-red-400 shrink-0" />
          <p className="text-sm text-red-300">
            {status === 'unconfigured'
              ? 'Contact form is unavailable. Please use email instead.'
              : 'Something went wrong. Try emailing me directly.'}
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="name" className="font-mono text-[10px] text-zinc-500 uppercase mb-1.5 block">
              name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              onFocus={handleKeySound}
              required
              className={inputClass}
              placeholder="John Doe"
            />
          </div>
          <div>
            <label htmlFor="email" className="font-mono text-[10px] text-zinc-500 uppercase mb-1.5 block">
              email *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              onFocus={handleKeySound}
              required
              className={inputClass}
              placeholder="john@company.com"
            />
          </div>
        </div>

        <div>
          <label htmlFor="subject" className="font-mono text-[10px] text-zinc-500 uppercase mb-1.5 block">
            subject
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            onFocus={handleKeySound}
            className={inputClass}
            placeholder="Backend role / Freelance project"
          />
        </div>

        <div>
          <label htmlFor="message" className="font-mono text-[10px] text-zinc-500 uppercase mb-1.5 block">
            message *
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={formData.message}
            onChange={handleChange}
            onFocus={handleKeySound}
            required
            className={`${inputClass} resize-none`}
            placeholder="Tell me about the opportunity..."
          />
        </div>

        <MagneticButton className="w-full">
          <button
            type="submit"
            disabled={status === 'loading'}
            className="inline-flex items-center justify-center gap-2 w-full py-3.5 bg-accent text-black font-semibold rounded-lg hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <PaperAirplaneIcon className="h-4 w-4" />
            {status === 'loading' ? 'Sending...' : 'Send Message'}
          </button>
        </MagneticButton>
      </form>
    </div>
  );
};

export default ContactForm;
