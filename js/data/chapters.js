/* Learning path, split like Goethe-Institut course levels (A1, A2, B1.1 … C1.2).
   A1 and A2 are one chapter each: only the basics below B1 (js/data/a1a2.js).
   The C1 chapters target TestDaF TDN 4 grammar. */
window.GRAMMATIK_CHAPTERS = [
  { id: 'A1', level: 'A1', title: 'Erste Schritte', units: [
    'a1-praesens', 'a1-artikel', 'a1-akkusativ', 'a1-modal'] },
  { id: 'A2', level: 'A2', title: 'Alltag', units: [
    'a2-dativ', 'a2-praep', 'a2-konnektoren', 'a2-pronomen'] },
  { id: 'B1.1', level: 'B1', title: 'Grundlagen festigen', units: [
    'b1-praeteritum', 'b1-satzstellung', 'b1-nebensatz', 'b1-reflexiv',
    'b1-wechselpraep', 'b1-adjektiv', 'b1-komparativ', 'b1-temporal'] },
  { id: 'B1.2', level: 'B1', title: 'Sätze erweitern', units: [
    'b1-relativ', 'b1-praepverben', 'b1-zu', 'b1-konjunktiv2',
    'b1-passiv', 'b1-futur', 'b1-lassen', 'b1-genitiv'] },
  { id: 'B2.1', level: 'B2', title: 'Argumentieren & vermuten', units: [
    'b2-satzverbindungen', 'b2-konnektoren', 'b2-ndeklination', 'b2-praefix',
    'b2-k2-vergangenheit', 'b2-vermutung', 'b2-passiv', 'b2-infinitiv', 'b2-partikeln'] },
  { id: 'B2.2', level: 'B2', title: 'Schriftsprache', units: [
    'b2-k1', 'b2-relativ', 'b2-partizip', 'b2-nominal',
    'b2-praep-genitiv', 'b2-nvv', 'b2-adjpraep', 'b2-es'] },
  { id: 'C1.1', level: 'C1', title: 'Wissenschaftssprache', goal: 'TestDaF', units: [
    'c1-nominalstil', 'c1-partizip', 'c1-konnektoren', 'c1-redewiedergabe', 'c1-modalitaet'] },
  { id: 'C1.2', level: 'C1', title: 'TestDaF-Schreiben', goal: 'TestDaF', units: [
    'c1-grafik', 'c1-praepositionen', 'c1-verbenpraep', 'c1-hypothese', 'c1-textverweise'] }
];
