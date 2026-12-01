import { ActionLink } from '@/components/ui';

export default function NotFoundPage() {
  return (
    <div className="shell py-section flex min-h-[60vh] flex-col justify-center">
      <p className="eyebrow text-ink-subtle">Error 404</p>
      <h1 className="text-display-lg mt-6 max-w-2xl">Esta página no existe</h1>
      <p className="text-ink-muted mt-6 max-w-prose text-lg">
        El enlace que seguiste no corresponde a ninguna sección del portafolio.
      </p>
      <div className="mt-10">
        <ActionLink to="/" showIcon={false}>
          Volver al inicio
        </ActionLink>
      </div>
    </div>
  );
}
