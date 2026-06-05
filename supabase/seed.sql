-- Optional: seed sample products after running schema.sql
-- Run in Supabase SQL Editor

insert into public.products (slug, name, brand, price, original_price, colors, shape, material, images, description, specs, rating, review_count, badge) values
(
  'aurora-titanium',
  'Aurora Titanium',
  'SPEQS',
  289,
  349,
  array['#1a1a2e', '#c0c0c0', '#2d4a3e'],
  'round',
  'titanium',
  array[
    'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=800&q=80',
    'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&q=80'
  ],
  'Ultra-lightweight titanium frames with a minimalist round silhouette.',
  '{"lensWidth":"49mm","bridgeWidth":"20mm","templeLength":"145mm","frameWeight":"18g"}',
  4.9,
  128,
  'Bestseller'
),
(
  'midnight-aviator',
  'Midnight Aviator',
  'SPEQS',
  249,
  null,
  array['#0f0f23', '#b8860b'],
  'aviator',
  'titanium',
  array['https://images.unsplash.com/photo-1572635196233-39b4b1ff4e8c?w=800&q=80'],
  'Classic aviator reimagined in premium titanium.',
  '{"lensWidth":"58mm","bridgeWidth":"14mm","templeLength":"140mm","frameWeight":"22g"}',
  4.8,
  94,
  'New'
);
