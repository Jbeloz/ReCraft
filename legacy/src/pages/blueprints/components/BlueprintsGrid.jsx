import React from 'react';
import BlueprintCard from '../../../components/common/BlueprintCard';

const TOOLBAR = {
  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
  marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.75rem',
};
const COUNT = { fontSize: '0.88rem', color: 'var(--app-text-muted)', fontWeight: 500 };
const SORT  = { display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem', color: 'var(--app-text-muted)' };
const SORT_SELECT = {
  padding: '0.35rem 0.7rem', border: '1.5px solid var(--app-border)', borderRadius: '8px',
  fontSize: '0.82rem', background: 'var(--app-surface)', color: 'var(--app-text)', cursor: 'pointer', outline: 'none',
};
const GRID  = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.4rem' };
const EMPTY = { gridColumn: '1 / -1', textAlign: 'center', padding: '3rem 1rem', color: 'var(--app-text-muted)', fontSize: '0.9rem' };

export default function BlueprintsGrid({ filtered, query, filterSuffix }) {
  return (
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={TOOLBAR}>
        <span style={COUNT}>
          {filtered.length} blueprint{filtered.length !== 1 ? 's' : ''}
          {query.trim() ? ` for "${query}"` : ''}
          {filterSuffix}
        </span>
        <div style={SORT}>
          <label>Sort by</label>
          <select style={SORT_SELECT} defaultValue="popular">
            <option value="popular">Most Popular</option>
            <option value="easy">Easiest First</option>
            <option value="quick">Quickest First</option>
          </select>
        </div>
      </div>

      <div style={GRID}>
        {filtered.length === 0 ? (
          <p style={EMPTY}>
            No blueprints found{query.trim() ? ` for "${query}"` : ''}{filterSuffix}. Try adjusting your filters.
          </p>
        ) : filtered.map(p => (
          <BlueprintCard key={p.id} {...p} showChips />
        ))}
      </div>
    </div>
  );
}
