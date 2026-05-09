import React from 'react';
import TagChip from '../../../components/common/TagChip';
import Button from '../../../components/common/button';

const FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";

const OPTION_CARD = {
  flex: 1, background: 'var(--app-surface)', borderRadius: '20px', padding: '2rem',
  boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
  display: 'flex', flexDirection: 'column', gap: '1.4rem',
};
const OPTION_HEADER = { display: 'flex', alignItems: 'flex-start', gap: '1rem' };
const OPTION_TITLE = { fontSize: '1.2rem', fontWeight: 800, color: 'var(--app-text)', margin: '0 0 0.3rem' };
const OPTION_DESC = { fontSize: '0.85rem', color: 'var(--app-text-muted)', margin: 0, lineHeight: 1.6 };

const TEXTAREA = {
  width: '100%', border: '2px solid var(--app-border)', borderRadius: '14px',
  padding: '1rem', fontSize: '0.9rem', lineHeight: 1.7, color: 'var(--app-text)',
  resize: 'none', background: 'var(--app-surface)', boxSizing: 'border-box', fontFamily: FONT,
};
const TAGS_SECTION = { display: 'flex', flexDirection: 'column', gap: '0.6rem' };
const TAGS_LABEL = { fontSize: '0.78rem', fontWeight: 600, color: 'var(--app-text-muted)', margin: 0 };
const TAGS_WRAP = { display: 'flex', flexWrap: 'wrap', gap: '0.5rem' };
const CTA_HINT = { fontSize: '0.82rem', color: 'var(--app-text-muted)', margin: 0 };

export default function ScanTypeCard({ text, onTextChange, tags, onAddTag, onFind }) {
  return (
    <section style={OPTION_CARD}>
      <div style={OPTION_HEADER}>
        <div>
          <h2 style={OPTION_TITLE}>Type it in</h2>
          <p style={OPTION_DESC}>Describe what you have and our AI will suggest relevant material tags.</p>
        </div>
      </div>

      <div>
        <textarea
          style={TEXTAREA}
          placeholder="e.g. I have a stack of old magazines, some wire, and a few glass jars..."
          rows={4}
          value={text}
          onChange={e => onTextChange(e.target.value)}
        />
      </div>

      <div style={TAGS_SECTION}>
        <p style={TAGS_LABEL}>Tap a tag to add it</p>
        <div style={TAGS_WRAP}>
          {tags.map(tag => (
            <TagChip
              key={tag.label}
              label={tag.label}
              color={tag.color}
              textColor={tag.text}
              onClick={() => onAddTag(tag.label)}
              size="sm"
            />
          ))}
        </div>
      </div>

      <Button onClick={onFind} disabled={!text.trim()} full>
        Find My Blueprints
      </Button>
      <p style={{ ...CTA_HINT, textAlign: 'center', margin: 0 }}>We&apos;ll match you with upcycling ideas based on your materials</p>
    </section>
  );
}