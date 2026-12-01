import { Link } from 'react-router';

import { NAVIGATION } from '@/constants/navigation';
import { PROFILE } from '@/data';

export function Footer() {
  const year = new Date().getFullYear();
  const channels = PROFILE.contact.filter(
    (channel) => channel.status === 'available' && channel.href !== null,
  );

  return (
    <footer className="border-line bg-canvas-sunken border-t">
      <div className="shell py-16">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="eyebrow text-ink-subtle">Disponibilidad</p>
            <p className="font-display mt-4 text-3xl leading-tight">{PROFILE.availability}</p>
          </div>

          <ul className="flex flex-col gap-2">
            {channels.map((channel) => (
              <li key={channel.id}>
                <a
                  href={channel.href ?? '#'}
                  className="text-ink-muted hover:text-clay flex items-baseline gap-3 text-sm transition-colors duration-200"
                  {...(channel.href?.startsWith('http')
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                >
                  <span className="eyebrow text-ink-subtle w-20">{channel.label}</span>
                  <span>{channel.value}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <hr className="rule my-12" />

        <div className="text-ink-subtle flex flex-col gap-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {PROFILE.name}. {PROFILE.location}.
          </p>
          <nav aria-label="Navegación del pie" className="flex gap-6">
            {NAVIGATION.map((item) => (
              <Link key={item.to} to={item.to} className="hover:text-ink transition-colors">
                {item.label}
              </Link>
            ))}
          </nav>
          <p className="font-mono">React · TypeScript · Vite · Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
