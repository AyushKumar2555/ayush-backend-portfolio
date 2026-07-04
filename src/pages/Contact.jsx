import { lazy, Suspense } from 'react';
import {
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  ArrowDownTrayIcon,
} from '@heroicons/react/24/outline';
import SectionHeading from '../components/SectionHeading';
import ContactForm from '../components/ContactForm';
import { RESUME_PATH } from '../data/projects';

const ContactOrb = lazy(() => import('../components/three/ContactOrb'));

const contactMethods = [
  {
    icon: EnvelopeIcon,
    label: 'email',
    value: 'ayushk9451@gmail.com',
    href: 'mailto:ayushk9451@gmail.com',
  },
  {
    icon: PhoneIcon,
    label: 'phone',
    value: '+91 9451132188',
    href: 'tel:+919451132188',
  },
  {
    icon: MapPinIcon,
    label: 'location',
    value: 'Noida, Uttar Pradesh, India',
    href: null,
  },
];

const socialLinks = [
  { name: 'GitHub', href: 'https://github.com/AyushKumar2555', handle: '@AyushKumar2555' },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/ayush-kumar-2b5064228/',
    handle: 'ayush-kumar',
  },
];

const Contact = () => {
  return (
    <section id="contact" className="py-24 relative border-t border-zinc-900">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          label="contact"
          title="Let's"
          highlight="Connect"
          description="Send a message, download my resume, or reach out directly."
        />

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            {contactMethods.map(({ icon: Icon, label, value, href }) => {
              const content = (
                <div className="card-glass rounded-xl p-6 flex items-center gap-5 group hover:border-emerald-500/30 transition-all">
                  <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 group-hover:bg-emerald-500/15 transition-colors">
                    <Icon className="h-5 w-5 text-emerald-400" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider mb-1">
                      {label}
                    </p>
                    <p className="text-white text-sm">{value}</p>
                  </div>
                </div>
              );

              return href ? (
                <a key={label} href={href} className="block">
                  {content}
                </a>
              ) : (
                <div key={label}>{content}</div>
              );
            })}

            <div className="grid grid-cols-2 gap-4 pt-2">
              {socialLinks.map(({ name, href, handle }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-glass rounded-xl p-5 hover:border-emerald-500/30 transition-all group"
                >
                  <p className="font-mono text-[10px] text-zinc-500 uppercase mb-1">{name}</p>
                  <p className="font-mono text-sm text-emerald-400 group-hover:text-emerald-300">
                    {handle}
                  </p>
                </a>
              ))}
            </div>

            <a
              href={RESUME_PATH}
              download="Ayush_Kumar_Resume.pdf"
              className="flex items-center justify-center gap-3 w-full py-3.5 font-mono text-sm text-emerald-400 border border-emerald-500/30 rounded-xl hover:bg-emerald-500/10 transition-all mt-2"
            >
              <ArrowDownTrayIcon className="h-4 w-4" />
              Download Resume (PDF)
            </a>
          </div>

          <div className="relative">
            <Suspense fallback={null}>
              <ContactOrb />
            </Suspense>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
