-- «Come funziona», due scelte del locale (Garage 22, 21/12/2026, dopo la prima versione: lo volevano in
-- fondo e con le voci in un altro ordine).
--
--   come_funziona_posizione   'inizio' = sotto il titolo (com'era) · 'fine' = dopo la descrizione
--   come_funziona_ordine      l'ordine delle voci del riquadro, come elenco di chiavi di un
--                             catalogo chiuso: prezzo · comprende · paga · annulla · righe.
--                             Vuoto = l'ordine di sempre. Una chiave sconosciuta la ignora il
--                             codice (lib/come-funziona.js), qui si controlla solo la forma.
--
-- Gli eventi che ci sono restano identici: sotto il titolo, ordine di sempre.

ALTER TABLE public.eventi
  ADD COLUMN IF NOT EXISTS come_funziona_posizione text NOT NULL DEFAULT 'inizio',
  ADD COLUMN IF NOT EXISTS come_funziona_ordine jsonb NOT NULL DEFAULT '[]'::jsonb;

ALTER TABLE public.eventi
  DROP CONSTRAINT IF EXISTS eventi_come_funziona_posizione_valida;
ALTER TABLE public.eventi
  ADD CONSTRAINT eventi_come_funziona_posizione_valida
  CHECK (come_funziona_posizione IN ('inizio', 'fine'));

ALTER TABLE public.eventi
  DROP CONSTRAINT IF EXISTS eventi_come_funziona_ordine_elenco;
ALTER TABLE public.eventi
  ADD CONSTRAINT eventi_come_funziona_ordine_elenco
  CHECK (jsonb_typeof(come_funziona_ordine) = 'array' AND jsonb_array_length(come_funziona_ordine) <= 5);

-- Servono alla pagina pubblica dell'evento: si concedono, colonna per colonna.
GRANT SELECT (come_funziona_posizione, come_funziona_ordine) ON public.eventi TO anon;
GRANT SELECT (come_funziona_posizione, come_funziona_ordine) ON public.eventi TO authenticated;

COMMENT ON COLUMN public.eventi.come_funziona_posizione IS
  'Dove sta il riquadro «Come funziona»: inizio (sotto il titolo) o fine (dopo la descrizione).';
COMMENT ON COLUMN public.eventi.come_funziona_ordine IS
  'Ordine delle voci del riquadro «Come funziona»: chiavi fra prezzo, comprende, paga, annulla, righe.';
