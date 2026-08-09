window.MG = (function () {
const COPY = {
  sr: {
    navCta: "Zatražite ponudu",
    heroKicker: "Novi Sad · od 1998.",
    heroTitle: "Gradimo da traje. Bez izgovora i bez odlaganja.",
    heroLead: "Izvođač radova na stambenim, poslovnim i industrijskim objektima. Radimo sa proverenim ekipama, koristimo sopstvenu mehanizaciju, a fiksni rokovi su upisani u ugovor.",
    heroCta1: "Zatražite ponudu", heroCta2: "Pogledajte reference",
    svcKicker: "Usluge", svcTitle: "Sve što radimo - radimo sa svojim ljudima",
    svcPageTitle: "Kompletna izvedba, od iskopa do primopredaje",
    svcLead: "Radimo kao glavni izvođač ili kao izvođač pojedinačnih faza.\nPodizvođače koristimo samo za instalacije - od osnivanja firme radimo sa istim ekipama.",
    svcMore: "Sve usluge",
    refKicker: "Reference", refTitle: "Poslednji završeni objekti",
    refPageTitle: "240 objekata i nijedan sudski spor",
    refLead: "Izbor iz portfolija. \nZa svaki objekat možemo dati kontakt investitora i izaći na teren sa Vama.",
    refAll: "Sve reference",
    bandTitle: "Zašto investitori ostaju sa nama?",
    bandLead: "Nismo najjeftiniji na papiru. \nNajjeftiniji smo kada se saberu izmene, kašnjenja i naknadni radovi.",
    calcKicker: "Kalkulator", calcTitle: "Okvirna cena u dva klika",
    calcLead: "Gruba procena po ključu, na osnovu prosečnih cena izvedenih objekata u 2025/2026.",
    calcType: "Tip objekta", calcArea: "Površina", calcFinish: "Nivo obrade",
    calcResult: "Procena investicije", calcCta: "Tražim tačnu ponudu",
    calcNote: "Iznos je informativan i ne obavezuje nijednu stranu. Tačnu cenu dajemo posle izlaska na teren i predmera.",
    procKicker: "Proces", procTitle: "Pet koraka, bez iznenađenja",
    procPageTitle: "Kako izgleda posao sa nama",
    procLead: "Imamo isti postupak i za stan od 60 m² i za halu od 9.000 m². \nRazlika je samo u obimu posla i vremenskom roku potrebnom za završetak radova.",
    procMore: "Ceo proces", procTime: "Trajanje",
    aboutKicker: "O nama", aboutTitle: "Firma koju vode ljudi sa gradilišta",
    certKicker: "Sertifikati", certTitle: "Licence i sertifikati",
    certLead: "Sve dozvole za rad na objektima do najviše kategorije, uz redovne nadzorne provere.",
    teamKicker: "Tim", teamTitle: "Ljudi koje ćete zvati",
    teamLead: "Kod nas ne postoji „Javiće Vam se kolega“. Svaki investitor dobija broj rukovodioca gradilišta prvog dana.",
    tstKicker: "Iskustva", tstTitle: "Šta kažu investitori",
    jobKicker: "Karijera", jobTitle: "Tražimo majstore, ne CV-jeve",
    jobLead: "Plata na vreme, svakog 5. u mesecu, prijava na puno radno vreme. Zovite i dođite na gradilište da vidite kako radimo.",
    jobApply: "Prijavite se", jobOfferTitle: "Šta nudimo",
    conKicker: "Saradnja", conTitle: "Recite šta gradite",
    conLead: "Popunite upit u tri koraka ili nas jednostavno pozovite.\nOdgovaramo u roku od jednog radnog dana.",
    f1Type: "Tip projekta", f1Stage: "U kojoj ste fazi?",
    f2Loc: "Lokacija", f2Area: "Površina (m²)", f2Start: "Željeni početak radova",
    f2StartPh: "npr. proleće 2027.", f2Desc: "Kratak opis posla",
    f2DescPh: "Šta treba uraditi, da li postoji projekat, posebni zahtevi…",
    f3Name: "Ime i prezime", f3Phone: "Telefon", f3Mail: "E-mail", f3Summary: "Sažetak upita",
    formBack: "Nazad", formNext: "Dalje", formSend: "Pošaljite upit",
    formDoneTitle: "Upit je poslat.", formDoneBody: "Javljamo se telefonom u toku istog radnog dana. Ako je hitno, zovite +381 21 482 0550.",
    formAgain: "Novi upit",
    footBlurb: "Monolit gradnja d.o.o. - izvođač radova na visokogradnji, industrijskim objektima, krovovima i fasadama.",
    footNav: "Sajt", footContact: "Kontakt", footLegal: "Podaci o firmi",
    footLicense: "Licenca P131G1 · I132G1", footRights: "Sva prava zadržana.",
    ctaTitle: "Imate projekat? Izlazimo na teren u roku od 48 sati.",
    ctaLead: "Besplatan izlazak, snimanje stanja i predmer. Bez obaveze i bez naplate izlaska.",
    ctaBtn: "Zakažite izlazak"
  },
  en: {
    navCta: "Request a quote",
    heroKicker: "Novi Sad · since 1998",
    heroTitle: "We build to last. No excuses, no delays.",
    heroLead: "Contractor for residential, commercial and industrial buildings. We work with proven crews, we use our own machinery, and fixed deadlines are written into the contract.",
    heroCta1: "Request a quote", heroCta2: "See our projects",
    svcKicker: "Services", svcTitle: "Everything we do - we do with our own people",
    svcPageTitle: "Full delivery, from excavation to handover",
    svcLead: "We work as main contractor or as contractor for individual phases.\nWe use subcontractors only for building services - we have worked with the same crews since the company was founded.",
    svcMore: "All services",
    refKicker: "Projects", refTitle: "Most recently completed buildings",
    refPageTitle: "240 buildings, not one lawsuit",
    refLead: "A selection from our portfolio. \nFor every building we can give you the client's contact and visit the site with you.",
    refAll: "All projects",
    bandTitle: "Why do clients stay with us?",
    bandLead: "We are not the cheapest on paper. \nWe are the cheapest once changes, delays and additional works are added up.",
    calcKicker: "Calculator", calcTitle: "Ballpark cost in two clicks",
    calcLead: "A rough turnkey estimate based on average prices of the buildings we completed in 2025/2026.",
    calcType: "Building type", calcArea: "Floor area", calcFinish: "Finish level",
    calcResult: "Estimated investment", calcCta: "Get an exact quote",
    calcNote: "The figure is indicative and binds neither party. We give an exact price after a site visit and a bill of quantities.",
    procKicker: "Process", procTitle: "Five steps, no surprises",
    procPageTitle: "How working with us looks",
    procLead: "We follow the same procedure for a 60 m² flat and a 9,000 m² hall. \nOnly the scope of work and the time needed to finish the works differ.",
    procMore: "Full process", procTime: "Duration",
    aboutKicker: "About", aboutTitle: "A company run by people from the site",
    certKicker: "Certificates", certTitle: "Licences and certificates",
    certLead: "All permits for work on buildings up to the highest category, with regular surveillance audits.",
    teamKicker: "Team", teamTitle: "The people you will call",
    teamLead: "There is no \"a colleague will get back to you\" here. Every client gets the site manager's number on day one.",
    tstKicker: "Testimonials", tstTitle: "What clients say",
    jobKicker: "Careers", jobTitle: "We're looking for tradesmen, not CVs",
    jobLead: "Wages on time, on the 5th of every month, a full-time contract. Call us and come to the site to see how we work.",
    jobApply: "Apply", jobOfferTitle: "What we offer",
    conKicker: "Cooperation", conTitle: "Tell us what you're building",
    conMapKicker: "Contact", conMapTitle: "Where we are",
    conLead: "Fill in the enquiry in three steps or simply call us.\nWe reply within one working day.",
    f1Type: "Project type", f1Stage: "What stage are you at?",
    f2Loc: "Location", f2Area: "Floor area (m²)", f2Start: "Preferred start",
    f2StartPh: "e.g. spring 2027", f2Desc: "Short description",
    f2DescPh: "What needs doing, is there a design, special requirements…",
    f3Name: "Full name", f3Phone: "Phone", f3Mail: "E-mail", f3Summary: "Enquiry summary",
    formBack: "Back", formNext: "Next", formSend: "Send enquiry",
    formDoneTitle: "Enquiry sent.", formDoneBody: "We call you back within the same working day. If it's urgent, call +381 21 482 0550.",
    formAgain: "New enquiry",
    footBlurb: "Monolit Gradnja d.o.o. - contractor for structural works, industrial buildings, roofs and façades.",
    footNav: "Site", footContact: "Contact", footLegal: "Company details",
    footLicense: "Licence P131G1 · I132G1", footRights: "All rights reserved.",
    ctaTitle: "Got a project? We're on site within 48 hours.",
    ctaLead: "Free site visit, survey of the existing condition and bill of quantities. No obligation and no call-out charge.",
    ctaBtn: "Book a site visit"
  }
};

const SERVICES = [
  { icon: "ph ph-buildings", sr: ["Visokogradnja i stambeni objekti", "Stambene zgrade, kuće i kompleksi po sistemu ključ u ruke - od iskopavanja i temelja \ndo primopredaje sa upotrebnom dozvolom.",
      ["Armirano-betonske konstrukcije", "Zidanje i pregradni zidovi", "Estrih, izolacija, zanatski radovi", "Zajedničke prostorije i uređenje parcele"]],
    en: ["Structural & residential works", "Apartment buildings, houses and complexes on a turnkey basis - from excavation and foundations to handover with occupancy permit.",
      ["Reinforced concrete structures", "Masonry and partitions", "Screed, insulation, finishing trades", "Common areas and site landscaping"]] },
  { icon: "ph ph-factory", sr: ["Industrijski i poslovni objekti", "Proizvodne i logističke hale, poslovne zgrade i servisni objekti. Montažni i klasični sistemi, \nsa temeljima i podnim pločama.",
      ["Montažne AB i čelične hale", "Industrijski podovi sa kvarcnom obradom", "Poslovni prostori i uprave", "Platoi, saobraćajnice i ograde"]],
    en: ["Industrial & commercial buildings", "Production and logistics halls, office buildings and service facilities. Precast and cast-in-place systems, including foundations and floor slabs.",
      ["Precast concrete and steel halls", "Quartz-hardened industrial floors", "Offices and administration areas", "Yards, access roads and fencing"]] },
  { icon: "ph ph-house-line", sr: ["Krovovi i krovne konstrukcije", "Nove krovne konstrukcije, zamena dotrajalih i kompletna sanacija ravnih krovova sa garancijom na vodonepropusnost.",
      ["Drvene i čelične konstrukcije", "Pokrivanje crepom, limom, panelima", "Ravni krovovi i hidroizolacija", "Limarija, oluci i opšivke"]],
    en: ["Roofs and roof structures", "New roof structures, replacement of worn ones and full flat-roof refurbishment with a watertightness guarantee.",
      ["Timber and steel structures", "Tile, sheet metal and panel roofing", "Flat roofs and waterproofing", "Sheet metal work, gutters and flashings"]] },
  { icon: "ph ph-grid-nine", sr: ["Fasade i termoizolacija", "Termoizolacione, ventilisane i staklene fasade. \nRadimo i energetske sanacije postojećih zgrada uz merljivu uštedu.",
      ["ETICS demit fasade", "Ventilisane fasade sa potkonstrukcijom", "Sanacija i farbanje postojećih fasada", "Fasadna stolarija i solbanci"]],
    en: ["Façades and thermal insulation", "Thermal, ventilated and glazed façades. We also deliver energy retrofits of existing buildings with measurable savings.",
      ["ETICS render systems", "Ventilated façades with substructure", "Repair and repainting of existing façades", "Façade joinery and window sills"]] },
  { icon: "ph ph-hammer", sr: ["Rekonstrukcije i sanacije", "Ojačanja konstrukcije, nadziđivanja i adaptacije objekata u funkciji, uz rad u etapama i minimalno ometanje korisnika.",
      ["Ojačanje temelja i stubova", "Nadziđivanje i dogradnja", "Sanacija vlage i prslina", "Radovi u objektima u funkciji"]],
    en: ["Reconstruction and repairs", "Structural strengthening, vertical extensions and refurbishment of buildings in use, phased to minimise disruption.",
      ["Foundation and column strengthening", "Vertical extensions and add-ons", "Damp and crack remediation", "Works in occupied buildings"]] }
];

const PROCESS = [
  ["01", "Upit i izlazak na teren", "Enquiry and site visit",
   "Javite se telefonom ili preko forme. U roku od 48 sati izlazimo na lokaciju, snimamo stanje i slikamo sve što je bitno. Izlazak se ne naplaćuje.",
   "Call us or use the form. Within 48 hours we visit the site, survey the existing condition and photograph everything relevant. The visit is free.",
   "1–2 dana", "1–2 days"],
  ["02", "Predmer i ponuda", "Bill of quantities and quote",
   "Radimo detaljan predmer i predračun po pozicijama - bez stavke „razni radovi“. Ponuda važi 30 dana i cene su fiksne za ugovoreni obim.",
   "We produce a detailed itemised bill of quantities - no \"miscellaneous works\" line. The quote holds for 30 days and prices are fixed for the agreed scope.",
   "3–10 dana", "3–10 days"],
  ["03", "Ugovor i dinamika", "Contract and schedule",
   "Ugovor sadrži dinamički plan po fazama, način plaćanja po overenim situacijama i penale za kašnjenje - naše, ne vaše.",
   "The contract includes a phased schedule, payment against certified valuations, and late-delivery penalties - ours, not yours.",
   "3–5 dana", "3–5 days"],
  ["04", "Izvođenje i nadzor", "Construction and supervision",
   "Rukovodilac gradilišta je dostupan svakog radnog dana. Nedeljni izveštaj sa fotografijama i overenom građevinskom knjigom stiže vam na mejl.",
   "The site manager is available every working day. A weekly report with photos and the certified site log arrives in your inbox.",
   "po projektu", "per project"],
  ["05", "Primopredaja i garancija", "Handover and warranty",
   "Zajednički obilazak, zapisnik o primopredaji i otklanjanje nedostataka u roku od 15 dana. Garancija 10 godina na konstrukciju, 5 na hidroizolaciju.",
   "Joint walkthrough, handover record and snag clearance within 15 days. Ten-year structural warranty, five years on waterproofing.",
   "15 dana", "15 days"]
];

const TEAM = [
  ["Miloš Radaković", "Osnivač i direktor", "Founder & managing director", "Diplomirani građevinski inženjer, 31 godina na gradilištu. Potpisuje svaku ponudu.", "Civil engineer, 31 years on site. Signs off every quote.", "[ foto: portret - 600×800 ]"],
  ["Jelena Simić", "Tehnički direktor", "Technical director", "Vodi pripremu, predmere i tehničku dokumentaciju. Odgovorni projektant.", "Runs work preparation, bills of quantities and technical documentation.", "[ foto: portret - 600×800 ]"],
  ["Vladimir Đukić", "Rukovodilac gradilišta", "Site manager", "Odgovorni izvođač radova. Vaš prvi broj u imeniku tokom celog posla.", "Responsible works contractor. Your first contact for the whole job.", "[ foto: portret - 600×800 ]"],
  ["Ana Petrović", "Šef nabavke", "Head of procurement", "Ugovara materijal i drži cene fiksnim uprkos tržištu.", "Contracts materials and keeps prices fixed despite the market.", "[ foto: portret - 600×800 ]"],
  ["Dragan Kovač", "Kontrola kvaliteta", "Quality control", "Kontroliše svaku fazu pre zatvaranja. Bez njegovog potpisa se ne ide dalje.", "Checks every phase before it is closed. Nothing proceeds without his signature.", "[ foto: portret - 600×800 ]"],
  ["Nikola Erdeljan", "Šef mehanizacije", "Fleet manager", "Održava 24 mašine u sopstvenom voznom parku.", "Maintains 24 machines in our own fleet.", "[ foto: portret - 600×800 ]"]
];

const TEAM_IMGS = [
  "1560250097-0b93528c311a", "1544717305-2782549b5136", "1718209881007-c0ecdfc00f9d",
  "1607746882042-944635dfe10e", "1648474484044-bb82df2f5a1f", "1676989880361-091e12efc056"
];

const CERTS = [
  ["ISO 9001:2015", "Sistem menadžmenta kvalitetom", "Quality management system"],
  ["ISO 14001:2015", "Upravljanje zaštitom životne sredine", "Environmental management"],
  ["ISO 45001:2018", "Bezbednost i zdravlje na radu", "Occupational health and safety"],
  ["Licenca P131G1", "Građevinski objekti do najviše kategorije", "Buildings up to the highest category", "Licence P131G1"],
  ["Licenca I132G1", "Izvođenje građevinskih konstrukcija", "Execution of structural works", "Licence I132G1"],
  ["Osiguranje 500.000 €", "Polisa od profesionalne odgovornosti", "Professional indemnity policy", "Insurance €500,000"]
];

const JOBS = [
  ["Zidar", "Bricklayer", "Novi Sad · puno radno vreme · odmah", "Novi Sad · full-time · immediate start"],
  ["Armirač", "Steel fixer", "Novi Sad i okolina · puno radno vreme", "Novi Sad area · full-time"],
  ["Rukovodilac gradilišta", "Site manager", "Novi Sad · licenca 410 ili 411", "Novi Sad · licence 410 or 411"],
  ["Inženjer pripreme", "Work preparation engineer", "Kancelarija Novi Sad · puno radno vreme", "Novi Sad office · full-time"]
];

const PERKS = [
  ["Plata svakog 5. u mesecu, bez izuzetka", "Wages on the 5th, every month, no exceptions"],
  ["Prijava na puno radno vreme od prvog dana", "Full-time contract from day one"],
  ["Topli obrok, prevoz i oprema o trošku firme", "Meals, transport and gear covered by the company"],
  ["Obuka i plaćeno polaganje za licence", "Training and paid licence exams"]
];

const U = (id, w, h) => "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=" + w + "&h=" + h + "&q=70";


const ABOUT = (en) => (en ? [
        "Monolit gradnja was founded by two engineers who had had enough of watching deadlines slip. Twenty-eight years later the company employs 165 people and works by the same rule: whoever signs the quote is the one who goes out to the site.",
        "As main contractor we build residential, commercial and industrial buildings, and for roofs and façades we prepare separate offers. All structural works are carried out by our own crews with our own fleet of 24 machines - which is why our schedules hold even when there is no labour on the market.",
        "We work mostly in Vojvodina and Belgrade, equally for private investors, developers and industry. Two hundred and forty completed buildings and not a single dispute in court."
      ] : [
        "Monolit gradnju osnovala su dva inženjera kojima je dosadilo da gledaju kako se rokovi probijaju. Dvadeset osam godina kasnije firma ima 165 zaposlenih i radi po istom pravilu: ko potpiše ponudu, taj izlazi na teren.",
        "Kao glavni izvođač gradimo stambene, poslovne i industrijske objekte, a za krovove i fasade imamo posebne ponude. Sve konstruktivne radove izvode naše ekipe sa sopstvenim voznim parkom od 24 mašine - zato nam dinamika drži i kada na tržištu nema radne snage.",
        "Radimo pretežno u Vojvodini i Beogradu, podjednako za privatne investitore, developere i industriju. Dvesta četrdeset završenih objekata i nijedan spor pred sudom."
      ]).map((text) => ({ text }));

const STATS = [
  ["1998.", "godina osnivanja", "founded"],
  ["240+", "završenih objekata", "completed buildings"],
  ["380.000 m²", "izgrađene površine", "of floor area built"],
  ["165", "stalno zaposlenih", "permanent employees"]
];

return { STATS, COPY, SERVICES, PROCESS, TEAM, TEAM_IMGS, CERTS, JOBS, PERKS, U, ABOUT };
})();
window.dispatchEvent(new Event("mg-data"));
