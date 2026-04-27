import React from 'react';
import TagChip from '../../../components/common/TagChip';

const SIDEBAR = {
  width: '200px', flexShrink: 0, display: 'flex', flexDirection: 'column',
  gap: '2rem', position: 'sticky', top: '1.5rem',
};

const FILTER_GROUP = { display: 'flex', flexDirection: 'column', gap: '0.4rem' };
const FILTER_LABEL = {
  fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.1em',
  textTransform: 'uppercase', color: 'var(--app-text-muted)', margin: '0 0 0.35rem',
};

export default function BlueprintsSidebar({ categories, difficulties, activeCategory, activeDiff, onCategoryChange, onDiffChange }) {
  return (
    <aside style={SIDEBAR}>
      <div style={FILTER_GROUP}>
        <h4 style={FILTER_LABEL}>Category</h4>
        {categories.map(c => (
          <TagChip
            key={c}
            label={c}
            active={activeCategory === c}
            onClick={() => onCategoryChange(c)}
          />
        ))}
      </div>
      <div style={FILTER_GROUP}>
        <h4 style={FILTER_LABEL}>Difficulty</h4>
        {difficulties.map(d => (
          <TagChip
            key={d}
            label={d}
            active={activeDiff === d}
            onClick={() => onDiffChange(d)}
          />
        ))}
      </div>
    </aside>
  );
}
