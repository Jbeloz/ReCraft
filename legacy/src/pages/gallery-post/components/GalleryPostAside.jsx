import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import TagChip from '../../../components/common/TagChip';

const FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";

const ASIDE = { width: '340px', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '1.2rem' };
const AUTHOR_BOX = { display: 'flex', alignItems: 'center', gap: '0.85rem', background: 'var(--app-surface)', borderRadius: '14px', padding: '1rem 1.2rem', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' };
const AVATAR = { width: '46px', height: '46px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.78rem', fontWeight: 800, flexShrink: 0 };
const AUTH_NAME = { display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.95rem', fontWeight: 800, color: 'var(--app-text)' };
const VERIFIED = { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '16px', height: '16px', background: 'var(--app-primary)', color: '#fff', borderRadius: '50%', fontSize: '0.6rem', fontWeight: 800 };
const AUTH_SUB = { display: 'block', fontSize: '0.75rem', color: 'var(--app-text-muted)', marginTop: '0.1rem' };
const META_ROW = { display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' };
const BP_BOX = { background: 'var(--app-surface)', borderRadius: '12px', padding: '0.9rem 1.2rem', display: 'flex', flexDirection: 'column', gap: '0.2rem', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' };
const BP_LBL = { fontSize: '0.7rem', color: 'var(--app-text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' };
const BP_LINK = { fontSize: '0.88rem', fontWeight: 700, color: 'var(--app-primary)', textDecoration: 'none' };
const CAP_CARD = { background: 'var(--app-surface)', borderRadius: '12px', padding: '1rem 1.2rem', display: 'flex', alignItems: 'flex-start', gap: '0.7rem', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' };
const CAP_TEXT = { fontSize: '0.88rem', lineHeight: 1.7, color: 'var(--app-text-muted)', margin: 0 };
const STATS_ROW = { display: 'flex', background: 'var(--app-surface)', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', overflow: 'hidden' };
const STAT_ITEM = { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '0.9rem 0.5rem', gap: '0.15rem' };
const STAT_VAL = { fontSize: '1rem', fontWeight: 800, color: 'var(--app-primary)' };
const STAT_LBL = { fontSize: '0.65rem', color: 'var(--app-text-muted)', textAlign: 'center' };
const STAT_DIV = { width: '1px', background: 'var(--app-border)', alignSelf: 'stretch' };
const ACTIONS = { display: 'flex', gap: '0.7rem' };
const LIKE_BASE = { flex: 1, padding: '0.6rem 0', borderRadius: '8px', border: '1.5px solid var(--app-primary)', background: 'none', color: 'var(--app-primary)', fontSize: '0.85rem', fontWeight: 700, cursor: 'pointer', fontFamily: FONT };
const LIKE_HOVER = { background: 'var(--app-primary)', color: '#fff' };
const RPT_BASE = { padding: '0.6rem 0.85rem', borderRadius: '8px', border: '1.5px solid var(--app-border)', background: 'none', color: 'var(--app-text-muted)', fontSize: '0.82rem', cursor: 'pointer', fontFamily: FONT };
const RPT_HOVER = { borderColor: '#dc2626', color: '#dc2626' };
const TRY_BASE = { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem', background: 'var(--app-primary)', color: '#fff', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 700, padding: '0.8rem', borderRadius: '10px', textAlign: 'center' };
const TRY_HOVER = { background: 'var(--app-primary)' };

export default function GalleryPostAside({ post }) {
  const [likeHov, setLikeHov] = useState(false);
  const [rptHov, setRptHov] = useState(false);
  const [tryHov, setTryHov] = useState(false);

  return (
    <aside style={ASIDE}>
      <div style={AUTHOR_BOX}>
        <span style={{ ...AVATAR, background: post.avatarBg }}>{post.avatar}</span>
        <div>
          <span style={AUTH_NAME}>
            {post.user}
            {post.verified && <span style={VERIFIED}>✓</span>}
          </span>
          <span style={AUTH_SUB}>Community Maker</span>
        </div>
      </div>

      <div style={META_ROW}>
        <TagChip label={post.category} />
        {post.verified && <TagChip label="Verified Build" />}
      </div>

      <div style={BP_BOX}>
        <span style={BP_LBL}>Blueprint used</span>
        <Link to="/blueprints" style={BP_LINK}>{post.blueprint} →</Link>
      </div>

      <div style={CAP_CARD}>
        <p style={CAP_TEXT}>{post.caption}</p>
      </div>

      <div style={STATS_ROW}>
        <div style={STAT_ITEM}>
          <span style={STAT_VAL}>{post.likes}</span>
          <span style={STAT_LBL}>Likes</span>
        </div>
        <div style={STAT_DIV} />
        <div style={STAT_ITEM}>
          <span style={STAT_VAL}>+{post.ecoPoints}</span>
          <span style={STAT_LBL}>Eco-Points</span>
        </div>
        <div style={STAT_DIV} />
        <div style={STAT_ITEM}>
          <span style={STAT_LBL}>{post.badge}</span>
        </div>
      </div>

      <div style={ACTIONS}>
        <button
          style={{ ...LIKE_BASE, ...(likeHov ? LIKE_HOVER : {}) }}
          onMouseEnter={() => setLikeHov(true)}
          onMouseLeave={() => setLikeHov(false)}
        >
          Like this build
        </button>
        <button
          style={{ ...RPT_BASE, ...(rptHov ? RPT_HOVER : {}) }}
          onMouseEnter={() => setRptHov(true)}
          onMouseLeave={() => setRptHov(false)}
        >
          Report
        </button>
      </div>

      <Link
        to="/blueprints"
        style={{ ...TRY_BASE, ...(tryHov ? TRY_HOVER : {}) }}
        onMouseEnter={() => setTryHov(true)}
        onMouseLeave={() => setTryHov(false)}
      >
        Try This Blueprint
      </Link>
    </aside>
  );
}