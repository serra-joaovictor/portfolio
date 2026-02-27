-- ============================================
-- Schema SQL para Supabase
-- Portfolio João Victor Serra Silva
-- ============================================

-- Tabela de Projetos
CREATE TABLE IF NOT EXISTS projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  image_url TEXT,
  tags TEXT[] DEFAULT '{}',
  github_url TEXT,
  demo_url TEXT,
  featured BOOLEAN DEFAULT false,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Tabela de Certificados
CREATE TABLE IF NOT EXISTS certificates (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  institution TEXT NOT NULL,
  completion_date DATE NOT NULL,
  image_url TEXT,
  pdf_url TEXT,
  category TEXT DEFAULT 'course',
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Tabela de Perfil (single row)
CREATE TABLE IF NOT EXISTS profile (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  about_text TEXT NOT NULL DEFAULT '',
  resume_url TEXT,
  hero_title TEXT DEFAULT 'João Victor Serra Silva',
  hero_subtitle TEXT DEFAULT 'Electrical Engineering | AI & Embedded Systems Developer',
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Inserir perfil padrão
INSERT INTO profile (about_text, hero_title, hero_subtitle)
VALUES (
  'Graduando em Engenharia Elétrica pela UFMA, com atuação na Insight Empresa Júnior e pesquisa em Iniciação Científica. Apaixonado por IA, Sistemas Embarcados e Desenvolvimento de Software.',
  'João Victor Serra Silva',
  'Electrical Engineering | AI & Embedded Systems Developer'
);

-- RLS Policies
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE certificates ENABLE ROW LEVEL SECURITY;
ALTER TABLE profile ENABLE ROW LEVEL SECURITY;

-- Public read access
CREATE POLICY "Public read projects" ON projects FOR SELECT USING (true);
CREATE POLICY "Public read certificates" ON certificates FOR SELECT USING (true);
CREATE POLICY "Public read profile" ON profile FOR SELECT USING (true);

-- Authenticated write access
CREATE POLICY "Auth write projects" ON projects FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Auth write certificates" ON certificates FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Auth write profile" ON profile FOR ALL USING (auth.role() = 'authenticated');
