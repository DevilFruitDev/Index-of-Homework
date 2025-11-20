/**
 * InteractiveIndex Component - Tailwind CSS Version
 * A fully interactive Table of Contents with search, collapsible sections, and smooth scrolling
 */

import React, { useState, useEffect, useMemo } from 'react';
import { InteractiveIndexProps, TocItem, SectionProps } from '../types/toc.types';
import { plenikaIndexData } from '../data/plenikaIndex';

/**
 * TocSection Component - Renders individual collapsible sections
 */
const TocSection: React.FC<SectionProps> = ({
  item,
  isOpen,
  onToggle,
  onItemClick,
  searchQuery,
  depth
}) => {
  const hasChildren = item.children && item.children.length > 0;
  const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase());

  // Check if any children match the search
  const hasMatchingChildren = useMemo(() => {
    if (!hasChildren) return false;
    const checkChildren = (items: TocItem[]): boolean => {
      return items.some(child => {
        if (child.title.toLowerCase().includes(searchQuery.toLowerCase())) return true;
        if (child.children) return checkChildren(child.children);
        return false;
      });
    };
    return checkChildren(item.children!);
  }, [item.children, searchQuery, hasChildren]);

  // Hide if doesn't match search and has no matching children
  if (searchQuery && !matchesSearch && !hasMatchingChildren) {
    return null;
  }

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (hasChildren) {
      onToggle();
    }
    onItemClick(item.id);
  };

  const indentClass = depth === 0 ? '' : `ml-${depth * 4}`;
  const bgClass = depth === 0 ? 'bg-gradient-to-r from-blue-50 to-transparent' : '';

  return (
    <div className="toc-section">
      <button
        onClick={handleClick}
        className={`w-full text-left px-4 py-2.5 rounded-lg transition-all duration-200
          hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-500
          ${bgClass} ${indentClass} group flex items-center justify-between`}
      >
        <span className={`font-${depth === 0 ? 'semibold' : 'medium'} text-gray-${depth === 0 ? '900' : '700'}
          group-hover:text-blue-600 transition-colors`}>
          {item.title}
        </span>
        {hasChildren && (
          <svg
            className={`w-5 h-5 text-gray-500 transition-transform duration-200
              ${isOpen ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        )}
      </button>

      {hasChildren && isOpen && (
        <div className="mt-1 ml-4 border-l-2 border-blue-200 pl-2">
          {item.children!.map((child) => (
            <TocSectionWrapper
              key={child.id}
              item={child}
              onItemClick={onItemClick}
              searchQuery={searchQuery}
              depth={depth + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
};

/**
 * Wrapper component to manage individual section state
 */
const TocSectionWrapper: React.FC<Omit<SectionProps, 'isOpen' | 'onToggle'>> = (props) => {
  const [isOpen, setIsOpen] = useState(!props.searchQuery ? false : true);

  // Auto-expand when searching
  useEffect(() => {
    if (props.searchQuery) {
      setIsOpen(true);
    }
  }, [props.searchQuery]);

  return (
    <TocSection
      {...props}
      isOpen={isOpen}
      onToggle={() => setIsOpen(!isOpen)}
    />
  );
};

/**
 * Main InteractiveIndex Component
 */
export const InteractiveIndex: React.FC<InteractiveIndexProps> = ({
  mode = 'sidebar',
  collapseAll = true,
  className = '',
  enableSearch = true,
  data = plenikaIndexData
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(collapseAll ? [] : data.map(item => item.id))
  );

  const handleItemClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  const toggleSection = (id: string) => {
    setExpandedSections(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const handleExpandAll = () => {
    const allIds = new Set<string>();
    const collectIds = (items: TocItem[]) => {
      items.forEach(item => {
        allIds.add(item.id);
        if (item.children) collectIds(item.children);
      });
    };
    collectIds(data);
    setExpandedSections(allIds);
  };

  const handleCollapseAll = () => {
    setExpandedSections(new Set());
  };

  // Container classes based on mode
  const containerClasses = mode === 'sidebar'
    ? 'fixed left-0 top-0 h-screen w-80 bg-white shadow-xl overflow-y-auto border-r border-gray-200'
    : 'w-full bg-white shadow-md border-b border-gray-200';

  return (
    <nav className={`interactive-index ${containerClasses} ${className}`}>
      <div className="sticky top-0 bg-white z-10 border-b border-gray-100 pb-3">
        <div className="p-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Índice — Carpeta 1
          </h2>
          <p className="text-sm text-gray-600 mb-4">Investigación</p>

          {enableSearch && (
            <div className="relative mb-3">
              <input
                type="text"
                placeholder="Buscar en el índice..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg
                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <svg
                className="absolute left-3 top-2.5 w-5 h-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          )}

          <div className="flex gap-2">
            <button
              onClick={handleExpandAll}
              className="flex-1 px-3 py-1.5 text-xs font-medium text-blue-600 bg-blue-50
                rounded-md hover:bg-blue-100 transition-colors"
            >
              Expandir todo
            </button>
            <button
              onClick={handleCollapseAll}
              className="flex-1 px-3 py-1.5 text-xs font-medium text-gray-600 bg-gray-50
                rounded-md hover:bg-gray-100 transition-colors"
            >
              Colapsar todo
            </button>
          </div>
        </div>
      </div>

      <div className="px-4 py-2 space-y-1">
        {data.map((item) => (
          <TocSectionWrapper
            key={item.id}
            item={item}
            onItemClick={handleItemClick}
            searchQuery={searchQuery}
            depth={0}
          />
        ))}
      </div>
    </nav>
  );
};

export default InteractiveIndex;
