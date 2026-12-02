import { Boxes, Cloud, Code, Database, Layers, Server, Workflow, Wrench } from 'lucide-react';
import type { ComponentType } from 'react';

import type { TechnologyCategoryId } from '@/data/source/technology-categories';

export type CategoryIcon = ComponentType<{
  readonly className?: string;
  readonly 'aria-hidden'?: boolean | 'true' | 'false';
}>;

export const CATEGORY_ICONS: Record<TechnologyCategoryId, CategoryIcon> = {
  languages: Code,
  frameworks: Boxes,
  frontend: Layers,
  backend: Server,
  databases: Database,
  devops: Cloud,
  tools: Wrench,
  practices: Workflow,
};

/**
 * Widened view of the map above. The exhaustive `Record` keeps a new category
 * from compiling without an icon, while this lookup keeps an unknown id — which
 * is what a service payload could carry — from breaking the page.
 */
const ICONS: Partial<Record<string, CategoryIcon>> = CATEGORY_ICONS;

export function getCategoryIcon(id: string): CategoryIcon {
  return ICONS[id] ?? Workflow;
}
