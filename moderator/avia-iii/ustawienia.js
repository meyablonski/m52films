// Ustawienia makiety AVIA III (edytowane recznie).
// Mieszkania, ceny, statusy, rzuty i karty sa w dane.js (pobierane skryptem ze strony Moderatora).
window.MAKIETA_USTAWIENIA = {
  nazwa: "AVIA III",
  podtytul: "ul. Przyłęcka 3 i 5, Bydgoszcz",
  kolor: "#7a4b37",
  kontakt: { email: "sprzedaz@grupamoderator.pl", telefon: "796 909 909" },

  // Poziom 1: widok calego osiedla z kamery MAKIETA_OSIEDLE (wybranej przez Michala w avia3.blend, 02.12.2026), wersja realistyczna z Higgsfield
  // obraz realistyczny: render z modelu przerobiony w Higgsfield (Seedream 5.0 Pro, obrazy/ai/PROMPT.md); sam render: obrazy/osiedle.jpg
  osiedle: { obraz: "obrazy/osiedle-ai.jpg", w: 2560, h: 1440 },
  opis_widoku: "Wizualizacja poglądowa osiedla (model 3D dopracowany przez AI)",
  opis_widoku_budynku: "Wizualizacja dewelopera",
  opis_rzutu: "Rzut kondygnacji dewelopera",
  stopka_karty: "Rzut i metraż z dokumentacji dewelopera. Ceny i dostępność ze strony grupamoderator.pl.",

  // Obrysy budynkow na widoku osiedla (piksele obrazu osiedle.jpg; liczone automatycznie z modelu 3D)
  budynki: [
    { nr: "3", nazwa: "Budynek 3", adres: "Przyłęcka 3", pinezka: [1548, 829],
      widok: "obrazy/widoki/budynek-3-ai.jpg", widok_w: 2560, widok_h: 1440, opis_widoku: "Wizualizacja poglądowa budynku (model 3D dopracowany przez AI)",
      obrysy_pieter: {"0":[[197,886],[344,875],[1520,815],[2472,786],[2472,877],[1520,979],[344,1117],[198,1120]],"1":[[196,674],[344,655],[1520,666],[2472,704],[2472,786],[1520,815],[344,875],[197,886]],"2":[[195,419],[344,392],[1520,488],[2472,605],[2472,704],[1520,666],[344,655],[196,674]]},
      obrys: [[1921,544],[2049,586],[2279,730],[2221,869],[1118,1326],[1033,1361],[897,1047],[866,900]] },
    { nr: "5", nazwa: "Budynek 5", adres: "Przyłęcka 5",
      widok: "obrazy/widoki/budynek-5-ai.jpg", widok_w: 2560, widok_h: 1440, opis_widoku: "Wizualizacja poglądowa budynku (model 3D dopracowany przez AI)",
      obrysy_pieter: {"0":[[32,1051],[544,1197],[1560,938],[2384,813],[2384,915],[1560,1120],[544,1440],[32,1304]],"1":[[32,820],[544,889],[1560,772],[2384,720],[2384,813],[1560,938],[544,1197],[32,1051]],"2":[[32,544],[544,520],[1560,573],[2384,608],[2384,720],[1560,772],[544,889],[32,820]]},
      obrys: [[1493,396],[1688,464],[1752,509],[1736,605],[1187,791],[866,880],[794,899],[703,731],[681,668],[659,580],[1452,402]] },
    { nr: "7", nazwa: "Budynek 7", wkrotce: "etap 2, wkrótce",
      obrys: [[1088,254],[1205,296],[1264,346],[1263,444],[683,574],[659,579],[661,590],[607,600],[569,498],[539,384],[1041,263]] },
    { nr: "9", nazwa: "Budynek 9", wkrotce: "etap 2, wkrótce",
      obrys: [[829,162],[921,192],[954,227],[960,282],[723,338],[627,362],[612,355],[604,334],[621,254],[707,180]] },
  ],

  // WERSJA DEMO dla Grupy Moderator (03.12.2026): otwiera sie tylko budynek 3 i tylko 1. pietro, reszta "wkrotce".
  // Pelna wersja: usun albo zakomentuj ten blok.
  demo: { budynki: ["3"], pietra: { "3": [1] }, komunikat: "wkrótce" },

  // rzuty 3D mieszkan z wirtualnego spaceru (3destate, widok z gory "Rzut 3D"), pokazywane w karcie zamiast rzutu 2D (03.12.2026)
  rzuty3d: { "3": {"10":"obrazy/rzut3d/b3-m10.webp","11":"obrazy/rzut3d/b3-m11.webp","12":"obrazy/rzut3d/b3-m12.webp","13":"obrazy/rzut3d/b3-m13.webp","15":"obrazy/rzut3d/b3-m15.webp","16":"obrazy/rzut3d/b3-m16.webp","17":"obrazy/rzut3d/b3-m17.webp","18":"obrazy/rzut3d/b3-m18.webp","39":"obrazy/rzut3d/b3-m39.webp","40":"obrazy/rzut3d/b3-m40.webp","41":"obrazy/rzut3d/b3-m41.webp","42":"obrazy/rzut3d/b3-m42.webp","43":"obrazy/rzut3d/b3-m43.webp","44":"obrazy/rzut3d/b3-m44.webp","45":"obrazy/rzut3d/b3-m45.webp","46":"obrazy/rzut3d/b3-m46.webp","47":"obrazy/rzut3d/b3-m47.webp","48":"obrazy/rzut3d/b3-m48.webp","49":"obrazy/rzut3d/b3-m49.webp"} },

  // Opcjonalnie: filmy przejscia z osiedla do budynku (np. z Higgsfield), zamiast przyblizenia.
  // film b3: Higgsfield Kling 4.0, klatka startowa = obrazy/osiedle-ai.jpg, koncowa = obrazy/widoki/budynek-3-ai.jpg (oryginal: filmy/ai_przelot_b3_1.mp4)
  filmy: { "3": "filmy/przelot-b3.mp4" },   // Kling 4.0, 02.12.2026: start obrazy/osiedle-ai.jpg, koniec obrazy/widoki/budynek-3-ai.jpg (oryginal filmy/ai_przelot_b3_2.mp4)
  filmy_wstecz: { "3": "filmy/przelot-b3-wstecz.mp4" },   // powrot do osiedla: ten sam przelot od konca
  // przejscie z kadru budynku do przekroju 3D pietra (Kling 4.0, 03.12.2026; start obrazy/widoki/budynek-3-ai.jpg, koniec obrazy/przekroj-b3-p1-ai.jpg)
  filmy_pieter: { "3/1": "filmy/b3-p1.mp4" },
  filmy_pieter_wstecz: { "3/1": "filmy/b3-p1-wstecz.mp4" },   // powrot z pietra do budynku: ten sam film od konca
  // powrot z przekroju pietra prosto do widoku osiedla (Kling 4.0, 03.12.2026; start obrazy/przekroj-b3-p1-ai.jpg, koniec obrazy/osiedle-ai.jpg)
  filmy_pietro_osiedle: { "3/1": "filmy/b3-p1-osiedle.mp4" },
};
