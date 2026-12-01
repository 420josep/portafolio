import { SectionHeading } from '@/components/ui';
import { PROFILE } from '@/data';

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="shell py-section">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading index="05 — Contact" title="Let\u2019s talk" id="contact-title" />
          <p className="text-ink-muted mt-8 max-w-md text-base leading-relaxed">
            {PROFILE.availability}. Email is the fastest way to reach me, and WhatsApp works
            just as well. My code is on GitHub.
          </p>
        </div>

        <ul className="lg:col-span-7 lg:col-start-6">
          {PROFILE.contact.map((channel) => {
            const isLink = channel.href !== null;
            const isExternal = channel.href?.startsWith('http') ?? false;

            return (
              <li key={channel.id} className="border-line border-t last:border-b">
                {isLink ? (
                  <a
                    href={channel.href ?? '#'}
                    className="group hover:text-clay flex items-baseline justify-between gap-6 py-6 transition-colors duration-200"
                    {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    <span className="eyebrow text-ink-subtle group-hover:text-clay w-24 shrink-0 transition-colors">
                      {channel.label}
                    </span>
                    <span className="font-display text-right text-xl leading-tight sm:text-2xl">
                      {channel.value}
                    </span>
                  </a>
                ) : (
                  <div className="flex items-baseline justify-between gap-6 py-6">
                    <span className="eyebrow text-ink-subtle w-24 shrink-0">{channel.label}</span>
                    <span className="text-ink-subtle text-right text-xl leading-tight sm:text-2xl">
                      {channel.value}
                    </span>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
