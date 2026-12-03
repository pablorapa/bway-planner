-- Fija el search_path del trigger de updated_at (advisor: function_search_path_mutable).
-- La función solo usa NOW(), que vive en pg_catalog y siempre se resuelve.
alter function public.update_updated_at_column() set search_path = '';
