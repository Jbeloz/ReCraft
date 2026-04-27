import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageShell from '../../components/layout/PageShell';
import { CATEGORIES, DIFFICULTIES } from './components/blueprintsData';
import { fetchAllBlueprints } from '../../api';
import BlueprintsHeader from './components/BlueprintsHeader';
import BlueprintsSidebar from './components/BlueprintsSidebar';
import BlueprintsGrid from './components/BlueprintsGrid';

const BODY = {
  display: 'flex', alignItems: 'flex-start', gap: '2rem',
  padding: '2.5rem 8vw', maxWidth: '1400px', margin: '0 auto',
};

function Projects() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeDiff, setActiveDiff] = useState('All');
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetchAllBlueprints().then(data => setProjects(data));
  }, []);

  const filtered = projects.filter(p => {
    if (activeCategory !== 'All' && p.category !== activeCategory) return false;
    if (activeDiff !== 'All' && p.diff !== activeDiff) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      p.title.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.matTag.toLowerCase().includes(q) ||
      p.materials.some(m => m.toLowerCase().includes(q))
    );
  });

  const activeFilters = [activeCategory, activeDiff].filter(f => f !== 'All');
  const filterSuffix = activeFilters.length ? ` (${activeFilters.join(', ')})` : '';

  return (
    <PageShell>
      <BlueprintsHeader
        totalCount={projects.length}
        query={query}
        onQueryChange={setQuery}
      />
      <div style={BODY}>
        <BlueprintsSidebar
          categories={CATEGORIES}
          difficulties={DIFFICULTIES}
          activeCategory={activeCategory}
          activeDiff={activeDiff}
          onCategoryChange={setActiveCategory}
          onDiffChange={setActiveDiff}
        />
        <BlueprintsGrid
          filtered={filtered}
          query={query}
          filterSuffix={filterSuffix}
        />
      </div>
    </PageShell>
  );
}

export default Projects;
