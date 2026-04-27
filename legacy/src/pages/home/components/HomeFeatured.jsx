import React from 'react';
import SectionHeader from '../../../components/common/SectionHeader';
import FadeContent from '../../../components/reactbits/FadeContent';
import BlueprintCard from '../../../components/common/BlueprintCard';

const FEAT = { padding: '5rem 8vw', background: 'var(--app-bg-soft)' };
const CARDS_GRID = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' };

export default function HomeFeatured({ featuredBlueprints }) {
  return (
    <FadeContent duration={0.8} delay={0.05} threshold={0.08}>
      <section style={FEAT}>
        <SectionHeader label="Featured Blueprints" title="Trending this week" subtitle="Community favorites from recycled materials" />
        <div style={CARDS_GRID}>
          {featuredBlueprints.slice(0, 3).map(blueprint => <BlueprintCard key={blueprint.id} {...blueprint} />)}
        </div>
      </section>
    </FadeContent>
  );
}