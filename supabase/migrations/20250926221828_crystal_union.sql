/*
  # Create client accounts system

  1. New Tables
    - `client_accounts`
      - `id` (uuid, primary key)
      - `user_id` (uuid, foreign key to auth.users)
      - `app_name` (text, application name)
      - `app_id` (text, Facebook/Meta App ID)
      - `app_secret` (text, Facebook/Meta App Secret)
      - `fb_account_id` (text, Facebook Account ID)
      - `ghl_api_key` (text, GoHighLevel API Key)
      - `report_email` (text, email for reports)
      - `report_time` (text, preferred report time)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on `client_accounts` table
    - Add policy for authenticated users to manage their own data
*/

CREATE TABLE IF NOT EXISTS client_accounts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  app_name text NOT NULL DEFAULT '',
  app_id text NOT NULL DEFAULT '',
  app_secret text NOT NULL DEFAULT '',
  fb_account_id text NOT NULL DEFAULT '',
  ghl_api_key text NOT NULL DEFAULT '',
  report_email text NOT NULL DEFAULT '',
  report_time text NOT NULL DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE client_accounts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own client accounts"
  ON client_accounts
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Create an index on user_id for better query performance
CREATE INDEX IF NOT EXISTS idx_client_accounts_user_id ON client_accounts(user_id);

-- Function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger to automatically update updated_at
CREATE TRIGGER update_client_accounts_updated_at
  BEFORE UPDATE ON client_accounts
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();