import React from 'react';
import CountUp from '../../../components/reactbits/CountUp';

const STATS_BAR = {
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  background: '#fff', borderTop: '1px solid rgba(0,0,0,0.05)',
  borderBottom: '1px solid rgba(0,0,0,0.05)', padding: '1.2rem 8vw',
};
const STAT_ITEM = { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.15rem', padding: '0 3rem' };
const STAT_NUM = { fontSize: '1.6rem', fontWeight: 900, color: '#2d6a4f', lineHeight: 1 };
const STAT_LBL = { fontSize: '0.75rem', color: '#6b7280', fontWeight: 500 };
const STAT_DIV = { width: '1px', height: '40px', background: '#e5e7eb' };

export default function GalleryStats() {
  return (
    <div style={STATS_BAR}>
      <div style={STAT_ITEM}>
        <span style={STAT_NUM}><CountUp to={1284} separator="," duration={2.5} /></span>
        <span style={STAT_LBL}>Creations Shared</span>
      </div>
      <div style={STAT_DIV} />
      <div style={STAT_ITEM}>
        <span style={STAT_NUM}>48 kg</span>
        <span style={STAT_LBL}>Waste Diverted</span>
      </div>
      <div style={STAT_DIV} />
      <div style={STAT_ITEM}>
        <span style={STAT_NUM}><CountUp to={632} duration={2} /></span>
        <span style={STAT_LBL}>Active Makers</span>
      </div>
    </div>
  );
}