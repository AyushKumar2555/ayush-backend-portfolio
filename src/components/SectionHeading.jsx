import ScrollReveal from './ScrollReveal';

const SectionHeading = ({ label, title, highlight, description }) => (
  <ScrollReveal>
    <div className="text-center mb-16">
      <p className="font-mono text-accent text-sm tracking-widest uppercase mb-4">
        // {label}
      </p>
      <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">
        {title}{' '}
        {highlight && <span className="text-accent-bright">{highlight}</span>}
      </h2>
      {description && (
        <p className="text-zinc-400 text-lg max-w-2xl mx-auto leading-relaxed">{description}</p>
      )}
    </div>
  </ScrollReveal>
);

export default SectionHeading;
