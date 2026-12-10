-- 001_initial_perfumes.sql
-- Initial seed collections for NOÉRÉ

INSERT INTO collections (slug, name, description, sort_order)
VALUES
  ('signature-extraits', 'Signature Extraits', 'High-concentration botanical and ambergris compositions.', 1),
  ('nocturne-reserve', 'Nocturne Reserve', 'Smoky oud, resin, and midnight floral studies.', 2),
  ('discovery-sets', 'Discovery Sets', 'Curated 5ml flacon samplers for every vision of you.', 3)
ON CONFLICT (slug) DO NOTHING;
