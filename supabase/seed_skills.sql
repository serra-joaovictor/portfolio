-- Skills para importar no Supabase
-- Cole e execute no SQL Editor do Supabase Dashboard

INSERT INTO skills (name, icon, category, sort_order) VALUES
-- Hardware & Embedded
('Arduino', '⚡', 'hardware', 1),
('ESP32', '📡', 'hardware', 2),
('STM32', '🔧', 'hardware', 3),
('Raspberry Pi', '🍓', 'hardware', 4),
('PCB Design', '🔌', 'hardware', 5),
('FPGA', '💎', 'hardware', 6),

-- Software Dev
('TypeScript', '🔷', 'software', 7),
('Python', '🐍', 'software', 8),
('C/C++', '⚙️', 'software', 9),
('React/Next.js', '⚛️', 'software', 10),
('Node.js', '🟢', 'software', 11),
('PostgreSQL', '🐘', 'software', 12),

-- AI & Data Science
('TensorFlow', '🧠', 'ai', 13),
('PyTorch', '🔥', 'ai', 14),
('OpenCV', '👁️', 'ai', 15),
('scikit-learn', '📊', 'ai', 16),
('NLP / LLMs', '💬', 'ai', 17),
('Pandas', '🐼', 'ai', 18),

-- Ferramentas
('Git/GitHub', '🔀', 'tools', 19),
('Docker', '🐳', 'tools', 20),
('Linux', '🐧', 'tools', 21),
('VS Code', '💻', 'tools', 22),
('Figma', '🎨', 'tools', 23),
('MATLAB', '📐', 'tools', 24);
