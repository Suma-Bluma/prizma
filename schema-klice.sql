CREATE TABLE IF NOT EXISTS provider_keys (
  account_id TEXT PRIMARY KEY,
  iv TEXT NOT NULL,
  ciphertext TEXT NOT NULL
);
