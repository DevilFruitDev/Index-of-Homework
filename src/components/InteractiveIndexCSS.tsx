/**
 * InteractiveIndex Component - CSS Modules Version
 * A fully interactive Table of Contents with search, collapsible sections, and smooth scrolling
 */

import React, { useState, useEffect, useMemo } from 'react';
import { InteractiveIndexProps, TocItem, SectionProps } from '../types/toc.types';
import { plenikaIndexData } from '../data/plenikaIndex';
import styles from './InteractiveIndex.module.css';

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

  const levelClass = styles[`level${depth}`] || '';

  return (
    <div className={styles.tocSection}>
      <button
        onClick={handleClick}
        className={`${styles.sectionButton} ${levelClass}`}
      >
        <span className={styles.sectionTitle}>
          {item.title}
        </span>
        {hasChildren && (
          <svg
            className={`${styles.chevron} ${isOpen ? styles.open : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        )}
      </button>

      {hasChildren && isOpen && (
        <div className={styles.childrenContainer}>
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
 * Main InteractiveIndex Component - CSS Modules Version
 */
export const InteractiveIndexCSS: React.FC<InteractiveIndexProps> = ({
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

  const modeClass = mode === 'sidebar' ? styles.sidebar : styles.top;

  return (
    <nav className={`${styles.interactiveIndex} ${modeClass} ${className}`}>
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <h2 className={styles.title}>
            Índice — Carpeta 1
          </h2>
          <p className={styles.subtitle}>Investigación</p>

          {enableSearch && (
            <div className={styles.searchContainer}>
              <input
                type="text"
                placeholder="Buscar en el índice..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={styles.searchInput}
              />
              <svg
                className={styles.searchIcon}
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
                  className={styles.clearButton}
                >
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          )}

          <div className={styles.controls}>
            <button
              onClick={handleExpandAll}
              className={`${styles.controlButton} ${styles.expandButton}`}
            >
              Expandir todo
            </button>
            <button
              onClick={handleCollapseAll}
              className={`${styles.controlButton} ${styles.collapseButton}`}
            >
              Colapsar todo
            </button>
          </div>
        </div>
      </div>

      <div className={styles.tocContent}>
        <div className={styles.sectionList}>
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
      </div>
    </nav>
  );
};

export default InteractiveIndexCSS;
