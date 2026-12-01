import { Boxes, Cloud, Code, Database, Layers, Server, Workflow, Wrench } from 'lucide-react';
import type { ComponentType } from 'react';

import type { TechnologyCategoryId } from '@/types';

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
