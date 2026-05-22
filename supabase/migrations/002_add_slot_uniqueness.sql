-- Enforce max 1 confirmation per slot per day (date + slot_type combination)
-- UNIQUE(show_id) already prevents a show from being confirmed more than once globally.
-- This constraint prevents two different shows being confirmed for the same time slot on the same day.
alter table slot_confirmations
  add constraint slot_confirmations_date_slot_unique unique (date, slot_type);
