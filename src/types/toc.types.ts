/**
 * TypeScript interfaces for Interactive TOC Component
 */

export interface TocItem {
  id: string;
  title: string;
  level: number;
  children?: TocItem[];
}

export interface InteractiveIndexProps {
  /** Display mode: sidebar or top navigation */
  mode?: 'sidebar' | 'top';
  /** Whether all sections should start collapsed */
  collapseAll?: boolean;
  /** Custom className for styling */
  className?: string;
  /** Enable/disable search functionality */
  enableSearch?: boolean;
  /** Custom data structure (optional - defaults to Plenika data) */
  data?: TocItem[];
}

export interface SectionProps {
  item: TocItem;
  isOpen: boolean;
  onToggle: () => void;
  onItemClick: (id: string) => void;
  searchQuery: string;
  depth: number;
}
