/*
  # Add Date of Birth to Orders Table

  1. Changes
    - Add `customer_date_of_birth` column to `orders` table
    - Column stores date of birth as date type
    - Required field for age verification (18+ requirement)

  2. Notes
    - This is a non-destructive change that adds a new column
    - Existing orders will have NULL values (acceptable for migration)
    - New orders will be required to include date of birth
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'orders' AND column_name = 'customer_date_of_birth'
  ) THEN
    ALTER TABLE orders ADD COLUMN customer_date_of_birth date;
  END IF;
END $$;
