-- ReCraft Phase 4 seed data
-- Run after schema.sql

insert into public.blueprints (title, materials, description, image, header_bg, category, difficulty, time, builds, material_items, steps, tips)
values
(
  'Geometric Wall Shelf',
  'Cardboard, Tape, Paint',
  'Turn old cardboard into a geometric shelf for lightweight decor pieces.',
  'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1200&q=80',
  '#cfe7d8',
  'Home Decor',
  'Easy',
  '2 hrs',
  42,
  '["Corrugated cardboard","Strong tape","Acrylic paint","Ruler"]'::jsonb,
  '[{"title":"Measure and cut panels","description":"Cut equal cardboard pieces for vertical dividers and shelf bases.","image":"https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1200&q=80"}]'::jsonb,
  '["Double-layer base shelves for strength","Seal with clear coat for durability"]'::jsonb
),
(
  'Vertical Herb Garden',
  'Plastic Bottles, Soil',
  'Reuse bottles to create a compact wall garden for herbs and greens.',
  'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=1200&q=80',
  '#d8eee3',
  'Gardening',
  'Medium',
  '4 hrs',
  89,
  '["Plastic bottles","Potting soil","Seeds","Twine"]'::jsonb,
  '[{"title":"Prepare bottle planters","description":"Clean bottles, cut windows, and punch drainage holes.","image":"https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=1200&q=80"}]'::jsonb,
  '["Place in direct morning light","Use mint in separate container"]'::jsonb
)
on conflict do nothing;

insert into public.gallery_posts (user_name, avatar, avatar_bg, blueprint_title, category, after_image, caption, likes, eco_points, verified, note, gallery_images)
values
(
  'Maya R.',
  'MR',
  '#d8f3dc',
  'Geometric Wall Shelf',
  'Home Decor',
  'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1200&q=80',
  'Built this shelf from shipping boxes and matte paint. Super light and sturdy.',
  84,
  120,
  true,
  'Weekend build using zero new materials.',
  '["https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1200&q=80"]'::jsonb
),
(
  'Carlos T.',
  'CT',
  '#dbeafe',
  'Vertical Herb Garden',
  'Gardening',
  'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=1200&q=80',
  'Bottle garden outside my kitchen window. Basil and mint are growing fast.',
  212,
  180,
  false,
  'Cut, mounted, and planted in one afternoon.',
  '["https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=1200&q=80"]'::jsonb
)
on conflict do nothing;