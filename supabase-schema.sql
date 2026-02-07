
-- Full database schema from the prompt
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  full_name VARCHAR(100) NOT NULL,
  role VARCHAR(20) NOT NULL CHECK (role IN ('admin', 'property_manager', 'marketing')),
  avatar_url TEXT,
  gmail_connected BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW(),
  last_login TIMESTAMP
);

CREATE TABLE IF NOT EXISTS contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20),
  property_address TEXT NOT NULL,
  property_type VARCHAR(50),
  rooms INTEGER,
  bathrooms INTEGER,
  sqm INTEGER,
  zone VARCHAR(100),
  has_parking BOOLEAN DEFAULT false,
  has_balcony BOOLEAN DEFAULT false,
  has_ac BOOLEAN DEFAULT false,
  floor INTEGER,
  source VARCHAR(50),
  utm_campaign VARCHAR(100),
  utm_source VARCHAR(100),
  utm_medium VARCHAR(100),
  landing_page_url TEXT,
  expected_monthly_revenue DECIMAL(10,2),
  availability_immediate BOOLEAN DEFAULT false,
  notes TEXT,
  stage VARCHAR(50) DEFAULT 'nuovo_lead' CHECK (stage IN (
    'nuovo_lead', 'primo_contatto', 'sopralluogo_programmato', 
    'sopralluogo_effettuato', 'proposta_inviata', 'negoziazione', 
    'contratto_firmato', 'perso'
  )),
  stage_changed_at TIMESTAMP DEFAULT NOW(),
  priority VARCHAR(20) DEFAULT 'media' CHECK (priority IN ('alta', 'media', 'bassa')),
  assigned_to UUID REFERENCES users(id),
  lead_score INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  lost_reason TEXT,
  lost_at TIMESTAMP,
  gdrive_folder_id VARCHAR(255),
  gdrive_folder_url TEXT,
  lodgify_property_id VARCHAR(100),
  last_contact_date TIMESTAMP,
  last_contact_type VARCHAR(50),
  next_follow_up_date DATE,
  follow_up_completed BOOLEAN DEFAULT false,
  consent_marketing BOOLEAN DEFAULT false,
  consent_date TIMESTAMP,
  gdpr_data_request_date TIMESTAMP
);

CREATE INDEX idx_contacts_stage ON contacts(stage);
CREATE INDEX idx_contacts_assigned ON contacts(assigned_to);
CREATE INDEX idx_contacts_next_followup ON contacts(next_follow_up_date) WHERE is_active = true;
CREATE INDEX idx_contacts_created ON contacts(created_at DESC);

CREATE TABLE IF NOT EXISTS activities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  contact_id UUID REFERENCES contacts(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT NOW(),
  created_by UUID REFERENCES users(id),
  type VARCHAR(50) NOT NULL CHECK (type IN (
    'email', 'chiamata', 'whatsapp', 'sopralluogo', 'nota', 
    'proposta_inviata', 'contratto_firmato', 'documento_caricato', 'stage_cambiato'
  )),
  subject VARCHAR(255),
  description TEXT,
  scheduled_at TIMESTAMP,
  completed BOOLEAN DEFAULT false,
  completed_at TIMESTAMP,
  metadata JSONB,
  reminder_sent BOOLEAN DEFAULT false
);

CREATE INDEX idx_activities_contact ON activities(contact_id, created_at DESC);

CREATE TABLE IF NOT EXISTS properties (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  contact_id UUID REFERENCES contacts(id),
  created_at TIMESTAMP DEFAULT NOW(),
  lodgify_id VARCHAR(100) UNIQUE NOT NULL,
  lodgify_name VARCHAR(255),
  address TEXT,
  current_month_revenue DECIMAL(10,2),
  last_month_revenue DECIMAL(10,2),
  ytd_revenue DECIMAL(10,2),
  current_month_occupancy DECIMAL(5,2),
  last_month_occupancy DECIMAL(5,2),
  avg_night_price DECIMAL(10,2),
  total_bookings_month INTEGER,
  avg_rating DECIMAL(3,2),
  total_reviews INTEGER,
  last_sync_at TIMESTAMP,
  sync_status VARCHAR(20) DEFAULT 'active',
  gdrive_folder_id VARCHAR(255),
  reports_folder_id VARCHAR(255),
  contract_start_date DATE,
  commission_percentage DECIMAL(5,2),
  is_active BOOLEAN DEFAULT true
);

-- RLS Policies
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;

-- Helper Functions
CREATE OR REPLACE FUNCTION calculate_lead_score(contact_row contacts)
RETURNS INTEGER AS $$
DECLARE
  score INTEGER := 0;
BEGIN
  IF contact_row.zone IN ('Centro', 'Zona Mare') THEN score := score + 20; END IF;
  IF contact_row.availability_immediate THEN score := score + 15; END IF;
  IF contact_row.rooms >= 3 THEN score := score + 15; END IF;
  IF contact_row.sqm >= 80 THEN score := score + 10; END IF;
  IF contact_row.has_parking THEN score := score + 5; END IF;
  IF contact_row.has_balcony THEN score := score + 5; END IF;
  IF contact_row.has_ac THEN score := score + 5; END IF;
  IF contact_row.source IN ('referral', 'organic') THEN score := score + 10; END IF;
  RETURN LEAST(score, 100);
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION auto_calculate_lead_score()
RETURNS TRIGGER AS $$
BEGIN
  NEW.lead_score := calculate_lead_score(NEW);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_lead_score BEFORE INSERT OR UPDATE ON contacts
FOR EACH ROW EXECUTE FUNCTION auto_calculate_lead_score();
