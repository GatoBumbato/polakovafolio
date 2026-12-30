/* Napojení waitlistu Poste Lente na Supabase.

   url: Project URL z Supabase (Project Settings → Data API), například https://abcd1234efgh.supabase.co
   key: publishable key (začíná sb_publishable_). Ten je veřejný a smí být ve stránce,
        protože zápis hlídá řádková bezpečnost (RLS) v databázi. Secret key (sb_secret_…)
        sem nikdy nepatří: stránka ho odmítne a v Supabase bys ho musela vyměnit.

   Dokud jsou hodnoty prázdné, formulář nic neodešle a napíše, že zatím není napojený. */
window.POSTE_LENTE_WAITLIST = {
  url: 'https://juthfrvbjbgwcpupxbaa.supabase.co',
  key: 'sb_publishable_XKr7Ja26mGPpJ7mZ1kXQSw_E0-W42M9'
};
