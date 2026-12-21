-- «Come funziona» di un evento: poche righe brevi scritte dal locale, che la
-- pagina mostra subito sotto il titolo.
--
-- Nasce da Garage 22 (21/12/2026): scrivevano «Come funziona?» a mano in fondo
-- alla descrizione, dopo la biografia dell'artista, dove nessuno lo leggeva. E
-- ci scrivevano soprattutto cose che l'evento sa già (prezzo, cosa comprende,
-- acconto, fino a quando si annulla) — copiate di serata in serata, tanto che in
-- cinque eventi il testo diceva «48 ore» mentre l'evento era impostato a 24.
--
-- Quelle cose ora la pagina le scrive da sola dai dati. Qui resta solo ciò che i
-- dati non sanno: «Il live show è offerto da Garage22», «Parental advisory».
--
--   come_funziona   elenco di righe (da 0 a 5), ognuna al massimo di 140 caratteri
--
-- Vuoto = non compare nessuna riga: gli eventi che ci sono già restano come sono.

ALTER TABLE public.eventi
  ADD COLUMN IF NOT EXISTS come_funziona jsonb NOT NULL DEFAULT '[]'::jsonb;

ALTER TABLE public.eventi
  DROP CONSTRAINT IF EXISTS eventi_come_funziona_elenco;
ALTER TABLE public.eventi
  ADD CONSTRAINT eventi_come_funziona_elenco
  CHECK (jsonb_typeof(come_funziona) = 'array' AND jsonb_array_length(come_funziona) <= 5);

-- Serve alla pagina pubblica dell'evento: si concede, colonna per colonna.
GRANT SELECT (come_funziona) ON public.eventi TO anon;
GRANT SELECT (come_funziona) ON public.eventi TO authenticated;

COMMENT ON COLUMN public.eventi.come_funziona IS
  'Righe «Come funziona» scritte dal locale, sotto il titolo. Prezzo, quota e annullamento li scrive la pagina dai dati.';
