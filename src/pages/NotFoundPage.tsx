import { ActionLink } from '@/components/ui';
import { PAGE_META } from '@/constants/seo';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

export default function NotFoundPage() {
  useDocumentMeta(PAGE_META.notFound);

  return (
    <div className="shell py-section flex min-h-[60vh] flex-col justify-center">
      <p className="eyebrow text-ink-subtle">Error 404</p>
      <h1 className="text-display-lg mt-6 max-w-2xl">This page does not exist</h1>
      <p className="text-ink-muted mt-6 max-w-prose text-lg">
        The link you followed does not match any section of this portfolio.
      </p>
      <div className="mt-10">
        <ActionLink to="/" showIcon={false}>
          Back to home
        </ActionLink>
      </div>
    </div>
  );
}
