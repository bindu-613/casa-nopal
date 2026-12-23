# Graph Report - casa-nopal  (2026-12-23)

## Corpus Check
- Corpus is ~42,253 words - fits in a single context window. You may not need a graph.

## Summary
- 116 nodes · 255 edges · 13 communities (8 shown, 5 thin omitted)
- Extraction: 83% EXTRACTED · 17% INFERRED · 0% AMBIGUOUS · INFERRED: 43 edges (avg confidence: 0.86)
- Token cost: 246,937 input · 0 output

## Community Hubs (Navigation)
- Guest Forms, Catering & Site Chrome
- Lenis Scroll Library API
- Menu Sections & Featured Dishes
- About, Chef & Story
- Mezcal & Journal Stories
- Lenis Event Emitter
- Lenis Virtual Scroll
- Lenis Animation Core
- Lenis Scroll Control
- Tacos & Tortillas
- Booking Slot Logic
- Robots & Crawling

## God Nodes (most connected - your core abstractions)
1. `Catering enquiry form` - 10 edges
2. `constructor()` - 9 edges
3. `Chef Ximena Ortega` - 9 edges
4. `Emitter` - 8 edges
5. `Shared site chrome (pill header, overlay nav, footer ticker)` - 8 edges
6. `Fiesta catering menu` - 8 edges
7. `scrollTo()` - 7 edges
8. `La Mezcaleria` - 7 edges
9. `Three-step booking wizard` - 7 edges
10. `Animate` - 6 edges

## Surprising Connections (you probably didn't know these)
- `Mezcal & Botanas catering menu` --semantically_similar_to--> `Mezcal Flight`  [INFERRED] [semantically similar]
  catering/index.html → menu/mezcal-flight/index.html
- `Book the holidays in our private room (post)` --semantically_similar_to--> `Catering FAQ`  [INFERRED] [semantically similar]
  blog/holiday-private-dining/index.html → catering/index.html
- `Nixtamalization` --rationale_for--> `Hand-pressed heirloom-corn tortillas`  [INFERRED]
  blog/why-we-make-our-own-masa/index.html → index.html
- `Menu page booking ticket form` --semantically_similar_to--> `Quick booking ticket form (home)`  [INFERRED] [semantically similar]
  menu/index.html → index.html
- `Contact form (Send us a note)` --semantically_similar_to--> `Newsletter form (Letters from the kitchen)`  [INFERRED] [semantically similar]
  about/index.html → index.html

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Browser-only demo forms (no real backend)** — readme_browser_only_demo_interactions, reservations_index_booking_wizard, index_quick_reservation_ticket, catering_index_catering_enquiry_form, about_index_contact_form, index_newsletter_form [INFERRED 0.85]
- **Casa Nopal Journal posts** — blog_index_journal_page, blog_beginners_guide_to_mezcal_index_post, blog_dia_de_muertos_ofrenda_index_post, blog_why_we_make_our_own_masa_index_post, blog_holiday_private_dining_index_post [EXTRACTED 1.00]
- **Table booking funnel (ticket forms to wizard, 9+ to catering)** — index_quick_reservation_ticket, menu_index_reservation_ticket, reservations_index_booking_wizard, catering_index_catering_enquiry_form [INFERRED 0.85]
- **Catering packages feeding the enquiry form** — catering_index_taquiza, catering_index_fiesta, catering_index_mezcal_botanas, catering_index_la_sala, catering_index_catering_enquiry_form [EXTRACTED 1.00]
- **Forms handled via data-form attribute (site.js)** — index_newsletter_form, about_index_contact_form, catering_index_catering_enquiry_form [INFERRED 0.85]
- **Dishes recommended with Mezcal Flight** — menu_mezcal_flight_index_mezcal_flight, menu_mole_negro_index_mole_negro, menu_aguachile_verde_index_aguachile_verde, menu_carne_asada_index_carne_asada, menu_churros_con_chocolate_index_churros_con_chocolate, menu_flan_de_cajeta_index_flan_de_cajeta, menu_tacos_de_carnitas_index_tacos_de_carnitas [EXTRACTED 1.00]
- **Dishes recommended with Margarita de la Casa** — menu_margarita_de_la_casa_index_margarita_de_la_casa, menu_elote_asado_index_elote_asado, menu_guacamole_de_molcajete_index_guacamole_de_molcajete, menu_pescado_zarandeado_index_pescado_zarandeado, menu_queso_fundido_index_queso_fundido, menu_tacos_al_pastor_index_tacos_al_pastor, menu_tacos_baja_index_tacos_baja [EXTRACTED 1.00]

## Communities (13 total, 5 thin omitted)

### Community 0 - "Guest Forms, Catering & Site Chrome"
Cohesion: 0.22
Nodes (18): 404 Not on the menu page, Contact form (Send us a note), Book the holidays in our private room (post), Catering enquiry form, Catering FAQ, Event Catering & Private Dining page, La Sala private dining room, Mezcal & Botanas catering menu (+10 more)

### Community 1 - "Lenis Scroll Library API"
Cohesion: 0.14
Nodes (6): cleanUpClassName(), destroy(), isLocked(), isScrolling(), isStopped(), updateClassName()

### Community 2 - "Menu Sections & Featured Dishes"
Cohesion: 0.41
Nodes (17): Fiesta catering menu, Casa Nopal home page, Aguachile Verde, Carne Asada, Churros con Chocolate, Elote Asado, Flan de Cajeta, Guacamole de Molcajete (+9 more)

### Community 3 - "About, Chef & Story"
Cohesion: 0.22
Nodes (10): About & Contact page, Chef Ximena Ortega, Cronologia timeline (1998-2026), Click-to-load map embed, Dia de Muertos ofrenda (Oct 28 - Nov 2), Pan de muerto with hot chocolate, Casa Nopal (restaurant), Mole Negro (home page feature) (+2 more)

### Community 4 - "Mezcal & Journal Stories"
Cohesion: 0.20
Nodes (9): Espadin agave, A beginner's guide to mezcal (post), Tobala wild agave, Our Dia de Muertos ofrenda is up (post), Blog category filter (Agave, Culture, Kitchen, Events), Journal (Diario) blog index, Why we nixtamalize our own masa (post), Mezcal Flight (home page feature) (+1 more)

### Community 6 - "Lenis Virtual Scroll"
Cohesion: 0.29
Nodes (5): constructor(), Dimensions, emit(), resize(), VirtualScroll

### Community 8 - "Lenis Scroll Control"
Cohesion: 0.33
Nodes (6): preventNextNativeScrollEvent(), reset(), scrollTo(), setScroll(), start(), stop()

### Community 9 - "Tacos & Tortillas"
Cohesion: 0.67
Nodes (6): Taquiza catering menu, Hand-pressed heirloom-corn tortillas, Tacos menu section, Tacos al Pastor, Tacos Baja, Tacos de Carnitas

## Knowledge Gaps
- **8 isolated node(s):** `WordPress operational backend (separate prompt)`, `Espadin agave`, `Tobala wild agave`, `Pan de muerto with hot chocolate`, `Blog category filter (Agave, Culture, Kitchen, Events)` (+3 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 27 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Casa Nopal home page` connect `Menu Sections & Featured Dishes` to `Guest Forms, Catering & Site Chrome`, `About, Chef & Story`, `Mezcal & Journal Stories`, `Tacos & Tortillas`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `Catering enquiry form` (e.g. with `Contact form (Send us a note)` and `Catering FAQ`) actually correct?**
  _`Catering enquiry form` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `WordPress operational backend (separate prompt)`, `Espadin agave`, `Tobala wild agave` to the rest of the system?**
  _8 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Lenis Scroll Library API` be split into smaller, more focused modules?**
  _Cohesion score 0.1437908496732026 - nodes in this community are weakly interconnected._
- **Why does `Emitter` connect `Lenis Event Emitter` to `Lenis Scroll Library API`, `Lenis Virtual Scroll`?**
  _High betweenness centrality (0.034) - this node is a cross-community bridge._