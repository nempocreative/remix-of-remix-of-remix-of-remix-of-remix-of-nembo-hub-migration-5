GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;

-- Admin-managed tables: full access for admins.
DO $$
DECLARE r record;
BEGIN
  FOR r IN SELECT * FROM (VALUES
    ('admin_allowlist','Admins manage allowlist'),
    ('banners','Admins manage banners'),
    ('berita','Admins manage berita'),
    ('digital_services','Admins manage digital_services'),
    ('donasi_bibit','Admins manage donations'),
    ('event_tickets','Admins manage event_tickets'),
    ('events','Admins manage events'),
    ('ggs_cms','Admins manage ggs_cms'),
    ('influencers','Admins manage influencers'),
    ('kamus_sunda','Admins manage kamus_sunda'),
    ('kuliner','Admins manage kuliner'),
    ('lomba_pendaftaran','Admins manage lomba registrations'),
    ('media_archive','Admins manage media archive'),
    ('page_content','Admins manage page content'),
    ('partners','Admins manage partners'),
    ('partnership_proposals','Admins manage partnership proposals'),
    ('penginapan','Admins manage penginapan'),
    ('perlombaan','Admins manage perlombaan'),
    ('portfolio_events','Admins manage events'),
    ('price_list','Admins manage price_list'),
    ('profiles','Admins manage profiles'),
    ('promo_banners','Admins manage promo_banners'),
    ('site_settings','Admins manage site_settings'),
    ('talents','Admins manage talents'),
    ('team_access_roles','Admins manage access roles'),
    ('team_base_prices','Admins manage prices'),
    ('team_certificates','Admins manage team_certificates'),
    ('team_client_packages','Admins manage team_client_packages'),
    ('team_documents','Admins manage team_documents'),
    ('team_events','Admins manage team_events'),
    ('team_kpis','Admins manage team_kpis'),
    ('team_members','Admins manage memberships'),
    ('team_messages','Admins manage team_messages'),
    ('team_payroll','Admins manage team_payroll'),
    ('team_people','Admins manage team_people'),
    ('team_private_details','Admins manage team_private_details'),
    ('team_tasks','Admins manage team_tasks'),
    ('team_worksheet_backups','Admins manage team_worksheet_backups'),
    ('team_worksheet_settings','Admins manage worksheet settings'),
    ('transportasi','Admins manage transportasi'),
    ('user_roles','Admins manage roles'),
    ('vouchers','Admins manage vouchers'),
    ('wisata','Admins manage wisata'),
    ('yearbook_photo_submissions','Admins manage yearbook submissions')
  ) AS v(tbl, pol) LOOP
    EXECUTE format('CREATE POLICY %I ON public.%I FOR ALL TO authenticated USING (public.has_role(auth.uid(), ''admin''::public.app_role)) WITH CHECK (public.has_role(auth.uid(), ''admin''::public.app_role))', r.pol, r.tbl);
    EXECUTE format('GRANT DELETE, INSERT, SELECT, UPDATE ON TABLE public.%I TO authenticated', r.tbl);
  END LOOP;
END $$;

-- Publicly readable content.
DO $$
DECLARE r record;
BEGIN
  FOR r IN SELECT * FROM (VALUES
    ('banners','Public can read banners','true'),
    ('digital_services','Public can read digital_services','true'),
    ('events','Public can read events','true'),
    ('influencers','Public can read influencers','true'),
    ('kamus_sunda','Public can read kamus_sunda','true'),
    ('kuliner','Public can read kuliner','true'),
    ('page_content','Public can read page_content','true'),
    ('partners','Public can read partners','true'),
    ('penginapan','Public can read penginapan','true'),
    ('perlombaan','Public can read perlombaan','true'),
    ('portfolio_events','Public can read events','true'),
    ('price_list','Public can read price_list','true'),
    ('promo_banners','Public can read promo_banners','true'),
    ('transportasi','Public can read transportasi','true'),
    ('wisata','Public can read wisata','true'),
    ('talents','Public can read talents','(active IS TRUE)'),
    ('vouchers','Public can read vouchers','(active IS TRUE)')
  ) AS v(tbl, pol, cond) LOOP
    EXECUTE format('CREATE POLICY %I ON public.%I FOR SELECT TO anon, authenticated USING (%s)', r.pol, r.tbl, r.cond);
    EXECUTE format('GRANT SELECT ON TABLE public.%I TO anon', r.tbl);
  END LOOP;
END $$;

CREATE POLICY "Public can read berita" ON public.berita FOR SELECT TO anon USING (true);
GRANT SELECT ON TABLE public.berita TO anon;

CREATE POLICY "Public can read event_tickets" ON public.event_tickets FOR SELECT TO anon, authenticated
  USING (((active IS TRUE) AND (EXISTS ( SELECT 1 FROM public.events event WHERE ((event.id = event_tickets.event_id) AND (event.active IS TRUE))))));
GRANT SELECT ON TABLE public.event_tickets TO anon;

-- Community applications.
CREATE POLICY "Admins delete applications" ON public.community_applications FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY "Admins read applications" ON public.community_applications FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY "Admins update applications" ON public.community_applications FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin'::public.app_role)) WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY "Anyone can apply" ON public.community_applications FOR INSERT TO anon, authenticated WITH CHECK (((char_length(btrim(full_name)) >= 3) AND (char_length(btrim(full_name)) <= 100) AND (char_length(email) <= 255) AND (email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'::text) AND ((char_length(whatsapp) >= 9) AND (char_length(whatsapp) <= 16)) AND (whatsapp ~ '^[0-9+[:space:]-]+$'::text) AND (interest = ANY (ARRAY['Designer'::text, 'Web Developer'::text, 'Content Creator'::text, 'Videografer dan Fotographer'::text, 'Marketing'::text, 'Event Management'::text])) AND (origin_type IS NOT NULL) AND (origin_type = ANY (ARRAY['Sekolah'::text, 'Kuliah'::text, 'Umum'::text])) AND (char_length(COALESCE(origin_name, ''::text)) <= 150) AND ((origin_type = 'Umum'::text) OR (char_length(btrim(COALESCE(origin_name, ''::text))) > 0)) AND (char_length(COALESCE(hobby, ''::text)) <= 200) AND (char_length(COALESCE(reason, ''::text)) <= 1000)));
GRANT DELETE, INSERT, SELECT, UPDATE ON TABLE public.community_applications TO authenticated;
GRANT INSERT ON TABLE public.community_applications TO anon;

-- Partnership proposals.
CREATE POLICY "Anyone can propose a partnership" ON public.partnership_proposals FOR INSERT TO anon, authenticated WITH CHECK (((char_length(btrim(brand_name)) >= 2) AND (char_length(btrim(brand_name)) <= 120) AND ((char_length(btrim(contact_name)) >= 2) AND (char_length(btrim(contact_name)) <= 100)) AND (char_length(email) <= 255) AND (email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'::text) AND ((char_length(whatsapp) >= 9) AND (char_length(whatsapp) <= 16)) AND (whatsapp ~ '^[0-9+[:space:]-]+$'::text) AND (brand_category = ANY (ARRAY['Kuliner & F&B'::text, 'Kopi & Cafe'::text, 'Fashion & Apparel'::text, 'Kosmetik & Perawatan'::text, 'Ritel & UMKM'::text, 'Teknologi & Aplikasi'::text, 'Pendidikan & Sekolah'::text, 'Instansi & Pemerintah'::text, 'Media & Televisi'::text, 'Lainnya'::text])) AND ((char_length(btrim(collaboration_types)) >= 2) AND (char_length(btrim(collaboration_types)) <= 300)) AND (NOT (EXISTS ( SELECT 1
   FROM unnest(string_to_array(partnership_proposals.collaboration_types, ','::text)) picked(item)
  WHERE (btrim(picked.item) <> ALL (ARRAY['Sponsorship acara'::text, 'Sponsorship produk'::text, 'Booth & stand'::text, 'Kerja sama konten'::text, 'Media partner'::text, 'Hadiah & doorprize'::text, 'Lainnya'::text]))))) AND ((budget_range IS NULL) OR (budget_range = ANY (ARRAY['Belum ditentukan'::text, 'Barter produk / jasa'::text, 'Di bawah Rp 5 juta'::text, 'Rp 5 – 15 juta'::text, 'Rp 15 – 30 juta'::text, 'Di atas Rp 30 juta'::text]))) AND (char_length(COALESCE(message, ''::text)) <= 1500) AND (status = 'diajukan'::text)));
GRANT INSERT ON TABLE public.partnership_proposals TO anon;

-- Own profile, membership and roles.
CREATE POLICY "Users read own profile" ON public.profiles FOR SELECT TO authenticated USING ((id = auth.uid()));
CREATE POLICY "Users update own profile" ON public.profiles FOR UPDATE TO authenticated USING ((id = auth.uid())) WITH CHECK ((id = auth.uid()));
CREATE POLICY "Members read own access role" ON public.team_access_roles FOR SELECT TO authenticated USING ((user_id = auth.uid()));
CREATE POLICY "Members read own membership" ON public.team_members FOR SELECT TO authenticated USING ((user_id = auth.uid()));
CREATE POLICY "Users read own roles" ON public.user_roles FOR SELECT TO authenticated USING (((user_id = auth.uid()) OR public.has_role(auth.uid(), 'admin'::public.app_role)));

-- Team workspace: active members.
DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['team_certificates','team_client_packages','team_documents','team_events','team_kpis','team_messages','team_payroll','team_people','team_private_details','team_tasks'] LOOP
    EXECUTE format('CREATE POLICY %I ON public.%I FOR ALL TO authenticated USING ((EXISTS ( SELECT 1 FROM public.team_members m WHERE ((m.user_id = auth.uid()) AND m.active)))) WITH CHECK ((EXISTS ( SELECT 1 FROM public.team_members m WHERE ((m.user_id = auth.uid()) AND m.active))))', 'Team access ' || t, t);
  END LOOP;
END $$;
CREATE POLICY "Active members read prices" ON public.team_base_prices FOR SELECT TO authenticated USING ((EXISTS ( SELECT 1 FROM public.team_members m WHERE ((m.user_id = auth.uid()) AND m.active))));
CREATE POLICY "Active members read worksheet settings" ON public.team_worksheet_settings FOR SELECT TO authenticated USING ((EXISTS ( SELECT 1 FROM public.team_members m WHERE ((m.user_id = auth.uid()) AND m.active))));
CREATE POLICY "Team access team_worksheet_backups" ON public.team_worksheet_backups FOR SELECT TO authenticated USING (public.is_team_manager());

-- Private file folders.
CREATE POLICY "Admins manage posters and lomba files" ON storage.objects FOR ALL TO authenticated USING (((bucket_id = ANY (ARRAY['event-posters'::text, 'lomba-pendaftaran'::text, 'yearbook-moments'::text])) AND public.has_role(auth.uid(), 'admin'::public.app_role))) WITH CHECK (((bucket_id = ANY (ARRAY['event-posters'::text, 'lomba-pendaftaran'::text, 'yearbook-moments'::text])) AND public.has_role(auth.uid(), 'admin'::public.app_role)));
CREATE POLICY "Team members manage team documents" ON storage.objects FOR ALL TO authenticated USING (((bucket_id = 'team-documents'::text) AND (EXISTS ( SELECT 1 FROM public.team_members t WHERE ((t.user_id = auth.uid()) AND t.active))))) WITH CHECK (((bucket_id = 'team-documents'::text) AND (EXISTS ( SELECT 1 FROM public.team_members t WHERE ((t.user_id = auth.uid()) AND t.active)))));

GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated, service_role;
NOTIFY pgrst, 'reload schema';