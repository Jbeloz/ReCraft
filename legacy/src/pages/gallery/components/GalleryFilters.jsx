import React from 'react';
import TagChip from '../../../components/common/TagChip';

const FILTERS_ROW = {
  display: 'flex', alignItems: 'center', gap: '0.5rem',
  padding: '1.4rem 8vw', overflowX: 'auto',
};

export default function GalleryFilters({ filters, activeFilter, onFilterChange }) {
  return (
    <div style={FILTERS_ROW}>
      {filters.map(filter => (
        <TagChip
          key={filter}
          label={filter}
          active={activeFilter === filter}
          onClick={() => onFilterChange(filter)}
        />
      ))}
    </div>
  );
}