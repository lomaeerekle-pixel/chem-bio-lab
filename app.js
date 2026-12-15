/**
 * ChemBio Lab - Interactive Chemistry & Biology Learning Platform
 * Handles: navigation, role/level adaptation, organ simulations,
 * test engine with auto-grading, formulas reference, and AI coach.
 */

/* ============================================
   DATA: Question Bank
   ============================================ */
const QUESTION_BANK = [
  // --- Anatomy ---
  {
    id: 'a1',
    subject: 'anatomy',
    subjectLabel: 'Biology: Anatomy',
    subjectLabel_ka: 'ბიოლოგია: ანატომია',
    topic: 'Anatomy',
    difficulty: 'easy',
    question: 'Which chamber of the heart pumps oxygenated blood to the rest of the body?',
    question_ka: 'გულის რომელი კამერა ტუმბავს ჟანგბადით მდიდარ სისხლს მთელ სხეულში?',
    options: ['Right atrium', 'Right ventricle', 'Left atrium', 'Left ventricle'],
    options_ka: ['მარჯვენა წინაგული', 'მარჯვენა პარკუჭი', 'მარცხენა წინაგული', 'მარცხენა პარკუჭი'],
    correctIndex: 3,
    explanation: 'The left ventricle has the thickest muscular wall because it must pump oxygenated blood through the aorta to the entire body (systemic circulation). The right ventricle only pumps blood to the nearby lungs.',
    explanation_ka: 'მარცხენა პარკუჭს ყველაზე სქელი კუნთოვანი კედელი აქვს, რადგან მან ჟანგბადით მდიდარი სისხლი აორტით მთელ სხეულში უნდა გადააგზავნოს (დიდი წრე). მარჯვენა პარკუჭი სისხლს მხოლოდ ახლომდებარე ფილტვებში ტუმბავს.'
  },
  {
    id: 'a2',
    subject: 'anatomy',
    subjectLabel: 'Biology: Anatomy',
    subjectLabel_ka: 'ბიოლოგია: ანატომია',
    topic: 'Anatomy',
    difficulty: 'easy',
    question: 'What is the primary function of the alveoli in the lungs?',
    question_ka: 'რა არის ფილტვების ალვეოლების მთავარი ფუნქცია?',
    options: ['To filter dust from incoming air', 'To exchange oxygen and carbon dioxide with the blood', 'To produce mucus for the airway', 'To pump air into the bloodstream'],
    options_ka: ['შემომავალი ჰაერიდან მტვრის გაფილტვრა', 'სისხლთან ჟანგბადისა და ნახშირორჟანგის გაცვლა', 'სასუნთქი გზებისთვის ლორწოს წარმოქმნა', 'ჰაერის სისხლში ტუმბვა'],
    correctIndex: 1,
    explanation: 'Alveoli are tiny air sacs with very thin walls surrounded by capillaries. Their large surface area and thin barrier allow oxygen to diffuse into the blood and carbon dioxide to diffuse out (gas exchange).',
    explanation_ka: 'ალვეოლები პატარა ჰაერის ბუშტუკებია თხელი კედლებით, რომლებიც კაპილარებითაა გარშემორტყმული. მათი დიდი ზედაპირი და თხელი ბარიერი საშუალებას აძლევს ჟანგბადს სისხლში გადიდეს, ხოლო ნახშირორჟანგს — გამოვიდეს (გაზცვლა).'
  },
  {
    id: 'a3',
    subject: 'anatomy',
    subjectLabel: 'Biology: Anatomy',
    subjectLabel_ka: 'ბიოლოგია: ანატომია',
    topic: 'Anatomy',
    difficulty: 'medium',
    question: 'Which part of the nephron is primarily responsible for filtering blood plasma into filtrate?',
    question_ka: 'ნეფრონის რომელი ნაწილია ძირითადად პასუხისმგებელი სისხლის პლაზმის ფილტრაციაზე ფილტრატად?',
    options: ['Loop of Henle', 'Collecting duct', 'Glomerulus (renal corpuscle)', 'Distal convoluted tubule'],
    options_ka: ['ჰენლეს მარყუჟი', 'შემგროვებელი მილაკი', 'გლომერული (თირკმლის სხეულაკი)', 'დისტალური დახვეული მილაკი'],
    correctIndex: 2,
    explanation: 'The glomerulus is a capillary network inside Bowman\'s capsule. Blood pressure forces water and small solutes out of the blood into the capsule, forming filtrate. The rest of the nephron reabsorbs useful substances and secretes wastes.',
    explanation_ka: 'გლომერული არის კაპილარული ქსელი ბოუმენის კაფსულაში. სისხლის წნევა წყალსა და მცირე გახსნილ ნივთიერებებს სისხლიდან კაფსულაში აძალებს, რის შედეგადაც ფილტრატი წარმოიქმნება. ნეფრონის დანარჩენი ნაწილი სასარგებლო ნივთიერებებს უკან იწოვს და ნარჩენებს გამოყოფს.'
  },
  {
    id: 'a4',
    subject: 'anatomy', subjectLabel: 'Biology: Anatomy', subjectLabel_ka:'ბიოლოგია: ანატომია', topic: 'Anatomy', difficulty: 'medium',
    question: 'During digestion, what is the main role of bile produced by the liver?',
    question_ka: 'საჭმლის მონელებისას რა არის ღვიძლის მიერ გამომუშავებული ნაღვლის მთავარი როლი?',
    options: ['Break proteins into amino acids', 'Emulsify fats into smaller droplets', 'Neutralize stomach acid in the mouth', 'Absorb glucose into the blood'],
    options_ka: ['ცილების დაშლა ამინომჟავებად', 'ცხიმების ემულგირება წვრილ წვეთებად', 'კუჭის მჟავის ნეიტრალიზაცია პირში', 'გლუკოზის შეწოვა სისხლში'],
    correctIndex: 1,
    explanation: 'Bile salts emulsify large fat globules into smaller droplets, increasing the surface area for lipase enzymes to work. Bile is produced by the liver, stored in the gallbladder, and released into the small intestine.',
    explanation_ka: 'ნაღვლის მარილები დიდ ცხიმის წვეთებს წვრილ წვეთებად ემულგირებს, რაც ზრდის ზედაპირს ლიპაზების მუშაობისთვის. ნაღველი ღვიძლში წარმოიქმნება, ნაღვლის ბუშტში ინახება და წვრილ ნაწლავში გამოიყოფა.'
  },
  {
    id: 'a5',
    subject: 'anatomy', subjectLabel: 'Biology: Anatomy', subjectLabel_ka:'ბიოლოგია: ანატომია', topic: 'Anatomy', difficulty: 'hard',
    question: 'If the sinoatrial (SA) node fails, which structure typically takes over as the pacemaker and what is the usual effect on heart rate?',
    question_ka: 'თუ სინუსური (SA) კვანძი ვერ მუშაობს, რომელი სტრუქტურა იღებს ჩვეულებრივ პეისმეიკერის როლს და რა გავლენა აქვს ამას პულსზე?',
    options: ['Purkinje fibers; heart rate increases sharply', 'AV node; heart rate becomes slower (around 40–60 bpm)', 'Left ventricle; heart rate stays the same', 'Aortic valve; heart stops immediately'],
    options_ka: ['პურკინიეს ბოჭკოები; პულსი მკვეთრად იმატებს', 'AV კვანძი; პულსი ნელდება (დაახლოებით 40–60 уд/წთ)', 'მარცხენა პარკუჭი; პულსი იგივე რჩება', 'აორტის სარქველი; გული მაშინვე ჩერდება'],
    correctIndex: 1,
    explanation: 'The SA node is the primary pacemaker (~60–100 bpm). If it fails, the atrioventricular (AV) node can generate impulses at a slower rate (~40–60 bpm). This is slower but can sustain life, which is why AV nodal rhythm is called a junctional escape rhythm.',
    explanation_ka: 'SA კვანძი მთავარი პეისმეიკერია (~60–100 уд/წთ). თუ ის ვერ მუშაობს, ატრიოვენტრიკულური (AV) კვანძი გამოიმუშავებს იმპულსებს უფრო ნელა (~40–60 уд/წთ). ეს უფრო ნელია, მაგრამ სიცოცხლის შენარჩუნება შეუძლია.'
  },
  {
    id: 'a6',
    subject: 'anatomy', subjectLabel: 'Biology: Anatomy', subjectLabel_ka:'ბიოლოგია: ანატომია', topic: 'Anatomy', difficulty: 'hard',
    question: 'A patient is severely dehydrated. Which response best describes how the kidneys help restore water balance?',
    question_ka: 'პაციენტი ძლიერ დეჰიდრატირებულია. რომელი პასუხი აღწერს საუკეთესოდ, როგორ ეხმარება თირკმელი წყლის ბალანსის აღდგენას?',
    options: ['ADH decreases, causing more water to be excreted in urine', 'ADH increases, increasing water reabsorption in the collecting ducts', 'The glomerulus stops filtering blood completely', 'Bile secretion increases to retain water in the intestine'],
    options_ka: ['ADH მცირდება და შარდით მეტი წყალი გამოიყოფა', 'ADH იზრდება და შემგროვებელ მილაკებში წყლის უკუშეწოვა მატულობს', 'გლომერული სრულიად წყვეტს სისხლის ფილტრაციას', 'ნაღვლის გამოყოფა იზრდება ნაწლავში წყლის შესანარჩუნებლად'],
    correctIndex: 1,
    explanation: 'When dehydrated, the hypothalamus signals the posterior pituitary to release more ADH (antidiuretic hormone). ADH makes the collecting ducts more permeable to water, so more water is reabsorbed back into the blood and urine becomes more concentrated.',
    explanation_ka: 'დეჰიდრატაციისას ჰიპოთალამუსი უკავშირებს ჰიპოფიზს მეტი ADH-ის (ანტიდიურეზული ჰორმონი) გამოსაყოფად. ADH შემგროვებელ მილაკებს წყლის მიმართ უფრო გამტარს ხდის, ამიტომ მეტი წყალი ბრუნდება სისხლში და შარდი უფრო კონცენტრირებული ხდება.'
  },

  // --- Molecular Biology ---
  {
    id: 'm1',
    subject: 'molecular',
    subjectLabel: 'Biology: Molecular Biology',
    topic: 'Molecular Biology',
    difficulty: 'easy',
    question: 'Which base pairs with adenine (A) in DNA?',
    options: ['Cytosine (C)', 'Guanine (G)', 'Thymine (T)', 'Uracil (U)'],
    correctIndex: 2,
    explanation: 'In DNA, adenine (A) pairs with thymine (T) via two hydrogen bonds, and cytosine (C) pairs with guanine (G) via three hydrogen bonds. In RNA, uracil (U) replaces thymine.'
  },
  {
    id: 'm2',
    subject: 'molecular',
    subjectLabel: 'Biology: Molecular Biology',
    topic: 'Molecular Biology',
    difficulty: 'easy',
    question: 'What is the main role of ribosomes in a cell?',
    options: ['Store genetic information', 'Produce ATP through respiration', 'Synthesize proteins by translating mRNA', 'Break down toxins in the liver'],
    correctIndex: 2,
    explanation: 'Ribosomes read the codon sequence on mRNA and assemble amino acids into a polypeptide chain (translation). They can be free in the cytoplasm or attached to the rough endoplasmic reticulum.'
  },
  {
    id: 'm3',
    subject: 'molecular',
    subjectLabel: 'Biology: Molecular Biology',
    topic: 'Molecular Biology',
    difficulty: 'medium',
    question: 'During transcription, which molecule is produced from a DNA template?',
    options: ['A complementary DNA strand', 'Messenger RNA (mRNA)', 'A polypeptide chain', 'A lipid membrane'],
    correctIndex: 1,
    explanation: 'Transcription occurs in the nucleus (in eukaryotes). RNA polymerase reads the DNA template strand and builds a complementary mRNA strand. The mRNA then travels to a ribosome for translation into protein.'
  },
  {
    id: 'm4', subject: 'molecular', subjectLabel: 'Biology: Molecular Biology', subjectLabel_ka:'ბიოლოგია: მოლეკულური ბიოლოგია', topic: 'Molecular Biology', difficulty: 'medium',
    question: "An enzyme's activity drops sharply at very high temperatures. What is the best explanation?",
    question_ka: 'ფერმენტის აქტივობა ძალიან მაღალ ტემპერატურაზე მკვეთრად ეცემა. რომელი ახსნაა საუკეთესო?',
    options: ['The enzyme is used up in the reaction', "The enzyme denatures and its active site changes shape", 'The substrate turns into an enzyme', 'The pH becomes neutral automatically'],
    options_ka: ['ფერმენტი რეაქციაში იხარჯება', 'ფერმენტი დენატურდება და მისი აქტიური ცენტრის ფორმა იცვლება', 'სუბსტრატი ფერმენტად იქცევა', 'pH ავტომატურად ნეიტრალური ხდება'],
    correctIndex: 1,
    explanation: "High temperatures break the weak bonds that maintain an enzyme's 3D shape. When the active site changes shape (denaturation), the substrate no longer fits well, so the reaction rate falls dramatically.",
    explanation_ka: 'მაღალი ტემპერატურა არღვევს სუსტ ბმებს, რომლებიც ფერმენტის 3D ფორმას ინარჩუნებს. როცა აქტიური ცენტრის ფორმა იცვლება (დენატურაცია), სუბსტრატი ვეღარ ერგება და რეაქციის სიჩქარე მკვეთრად ეცემა.'
  },
  {
    id: 'm5',
    subject: 'molecular',
    subjectLabel: 'Biology: Molecular Biology',
    topic: 'Molecular Biology',
    difficulty: 'hard',
    question: 'A DNA template strand reads 3\'-TAC GGA TCA-5\'. What is the mRNA sequence produced during transcription?',
    options: ["5'-AUG CCU AGU-3'", "5'-ATG CCT AGT-3'", "5'-UAC GGA UCA-3'", "5'-TAC GGA TCA-3'"],
    correctIndex: 0,
    explanation: "RNA polymerase builds mRNA in the 5' to 3' direction, complementary to the DNA template. A pairs with U (in RNA), T with A, C with G, and G with C. So 3'-TAC GGA TCA-5' becomes 5'-AUG CCU AGU-3'. AUG is also the start codon (methionine)."
  },
  {
    id: 'm6',
    subject: 'molecular',
    subjectLabel: 'Biology: Molecular Biology',
    topic: 'Molecular Biology',
    difficulty: 'hard',
    question: 'In a population in Hardy–Weinberg equilibrium, the frequency of a recessive allele (q) is 0.2. What is the expected frequency of heterozygous carriers?',
    options: ['0.04', '0.16', '0.32', '0.64'],
    correctIndex: 2,
    explanation: 'Hardy–Weinberg: p + q = 1 and p² + 2pq + q² = 1. If q = 0.2, then p = 0.8. Heterozygous carriers = 2pq = 2 × 0.8 × 0.2 = 0.32 (32%).'
  },

  // --- Chemistry ---
  {
    id: 'c1',
    subject: 'chemistry',
    subjectLabel: 'Chemistry',
    subjectLabel_ka: 'ქიმია',
    topic: 'Chemistry',
    difficulty: 'easy',
    question: 'What is the pH of a neutral solution at 25°C?',
    question_ka: 'რა არის ნეიტრალური ხსნარის pH 25°C-ზე?',
    options: ['0', '1', '7', '14'],
    options_ka: ['0', '1', '7', '14'],
    correctIndex: 2,
    explanation: 'At 25°C, pure water has equal concentrations of H⁺ and OH⁻ ions (1 × 10⁻⁷ M). pH = -log[H⁺] = -log(10⁻⁷) = 7, which is neutral. Below 7 is acidic, above 7 is basic.',
    explanation_ka: '25°C-ზე სუფთა წყალში H⁺ და OH⁻ იონების კონცენტრაცია ტოლია (1 × 10⁻⁷ M). pH = -log[H⁺] = 7, რაც ნეიტრალურია. 7-ზე ნაკლები მჟავეა, 7-ზე მეტი — ტუტე.'
  },
  {
    id: 'c2',
    subject: 'chemistry',
    subjectLabel: 'Chemistry',
    subjectLabel_ka: 'ქიმია',
    topic: 'Chemistry',
    difficulty: 'easy',
    question: 'In the reaction 2H₂ + O₂ → 2H₂O, how many moles of water are produced from 4 moles of H₂ (with enough O₂)?',
    question_ka: 'რეაქციაში 2H₂ + O₂ → 2H₂O, რამდენი მოლი წყალი მიიღება 4 მოლი H₂-დან (საკმარისი O₂-ის პირობებში)?',
    options: ['2 moles', '4 moles', '6 moles', '8 moles'],
    options_ka: ['2 მოლი', '4 მოლი', '6 მოლი', '8 მოლი'],
    correctIndex: 1,
    explanation: 'The balanced equation shows a 2:2 (or 1:1) mole ratio between H₂ and H₂O. Therefore, 4 moles of H₂ produce 4 moles of H₂O, provided there is sufficient oxygen.',
    explanation_ka: 'დაბალანსებული განტოლება აჩვენებს 2:2 (ან 1:1) მოლურ ფარდობას H₂-სა და H₂O-ს შორის. ამიტომ 4 მოლი H₂ წარმოქმნის 4 მოლი H₂O-ს, თუ ჟანგბადი საკმარისია.'
  },
  {
    id: 'c3',
    subject: 'chemistry',
    subjectLabel: 'Chemistry',
    subjectLabel_ka: 'ქიმია',
    topic: 'Chemistry',
    difficulty: 'medium',
    question: 'Which type of bond is formed when electrons are shared between two nonmetal atoms?',
    question_ka: 'რომელი ტიპის ბმა წარმოიქმნება, როცა ორი არამეტალის ატომი ელექტრონებს იზიარებს?',
    options: ['Ionic bond', 'Covalent bond', 'Metallic bond', 'Hydrogen bond'],
    options_ka: ['იონური ბმა', 'კოვალენტური ბმა', 'ლითონური ბმა', 'წყალბადური ბმა'],
    correctIndex: 1,
    explanation: 'Covalent bonds form when two nonmetal atoms share one or more pairs of electrons. Ionic bonds involve transfer of electrons (typically metal + nonmetal). Hydrogen bonds are weaker intermolecular attractions, not primary chemical bonds within a molecule.',
    explanation_ka: 'კოვალენტური ბმა წარმოიქმნება, როცა ორი არამეტალი ელექტრონების ერთ ან მეტ წყვილს იზიარებს. იონური ბმა ელექტრონების გადაცემას გულისხმობს. წყალბადური ბმა უფრო სუსტი მოლეკულათაშორისი მიზიდულობაა.'
  },
  {
    id: 'c4',
    subject: 'chemistry',
    subjectLabel: 'Chemistry',
    subjectLabel_ka: 'ქიმია',
    topic: 'Chemistry',
    difficulty: 'medium',
    question: 'A solution has [H⁺] = 1 × 10⁻³ M. What is its pH and is it acidic or basic?',
    question_ka: 'ხსნარის [H⁺] = 1 × 10⁻³ M. რა არის მისი pH და ის მჟავეა თუ ტუტე?',
    options: ['pH 3, acidic', 'pH 3, basic', 'pH 11, acidic', 'pH 11, basic'],
    options_ka: ['pH 3, მჟავე', 'pH 3, ტუტე', 'pH 11, მჟავე', 'pH 11, ტუტე'],
    correctIndex: 0,
    explanation: 'pH = -log[H⁺] = -log(10⁻³) = 3. Since pH is less than 7, the solution is acidic. Each decrease of 1 pH unit means a 10× increase in H⁺ concentration.',
    explanation_ka: 'pH = -log[H⁺] = -log(10⁻³) = 3. რადგან pH 7-ზე ნაკლებია, ხსნარი მჟავეა. pH-ის თითო ერთეულით შემცირება ნიშნავს H⁺ კონცენტრაციის 10-ჯერ ზრდას.'
  },
  {
    id: 'c5',
    subject: 'chemistry',
    subjectLabel: 'Chemistry',
    subjectLabel_ka: 'ქიმია',
    topic: 'Chemistry',
    difficulty: 'hard',
    question: 'Using the ideal gas law (PV = nRT), what volume does 2.0 moles of gas occupy at 1.0 atm and 273 K? (R = 0.0821 L·atm/mol·K)',
    question_ka: 'იდეალური აირის კანონის (PV = nRT) მიხედვით, რა მოცულობას დაიკავებს 2.0 მოლი აირი 1.0 ატმ და 273 K პირობებში? (R = 0.0821 L·atm/mol·K)',
    options: ['22.4 L', '33.6 L', '44.8 L', '11.2 L'],
    options_ka: ['22.4 ლ', '33.6 ლ', '44.8 ლ', '11.2 ლ'],
    correctIndex: 2,
    explanation: 'V = nRT/P = (2.0 mol × 0.0821 L·atm/mol·K × 273 K) / 1.0 atm ≈ 44.8 L. This matches the molar volume concept: 1 mole of ideal gas at STP occupies 22.4 L, so 2 moles occupy 44.8 L.',
    explanation_ka: 'V = nRT/P = (2.0 × 0.0821 × 273) / 1.0 ≈ 44.8 ლ. ეს შეესაბამება მოლურ მოცულობას: 1 მოლი იდეალური აირი STP-ზე იკავებს 22.4 ლ-ს, значит 2 მოლი — 44.8 ლ-ს.'
  },
  {
    id: 'c6',
    subject: 'chemistry',
    subjectLabel: 'Chemistry',
    subjectLabel_ka: 'ქიმია',
    topic: 'Chemistry',
    difficulty: 'hard',
    question: 'How many grams of NaCl are needed to prepare 0.50 L of a 2.0 M NaCl solution? (Molar mass NaCl = 58.44 g/mol)',
    question_ka: 'რამდენი გრამი NaCl საჭიროა 0.50 ლ, 2.0 M NaCl ხსნარის მოსამზადებლად? (NaCl-ის მოლური მასა = 58.44 გ/მოლი)',
    options: ['29.22 g', '58.44 g', '116.88 g', '14.61 g'],
    options_ka: ['29.22 გ', '58.44 გ', '116.88 გ', '14.61 გ'],
    correctIndex: 1,
    explanation: 'Use moles = M × V = 2.0 mol/L × 0.50 L = 1.0 mol. Then mass = moles × molar mass = 1.0 mol × 58.44 g/mol = 58.44 g. This is a common stoichiometry/molarity calculation in exam settings.',
    explanation_ka: 'მოლები = M × V = 2.0 მოლ/ლ × 0.50 ლ = 1.0 მოლი. მასა = მოლი × მოლური მასა = 1.0 × 58.44 = 58.44 გ. ეს ტიპური სტექიომეტრიის/მოლარობის გაანგარიშებაა.'
  }
];

/* ============================================
   DATA: Formulas Reference
   ============================================ */
const FORMULAS = [
  {
    id: 'f1',
    name: 'pH Scale',
    category: 'chemistry',
    categoryLabel: 'Chemistry',
    expression: 'pH = -log₁₀[H⁺]',
    description: 'Measures how acidic or basic a solution is based on hydrogen ion concentration.',
    variables: ['pH = acidity measure', '[H⁺] = hydrogen ion concentration (M)'],
    when: 'Use when you know [H⁺] (or need it) to classify a solution as acidic (pH < 7), neutral (7), or basic (> 7) at 25°C.'
  },
  {
    id: 'f2',
    name: 'Ideal Gas Law',
    category: 'chemistry',
    categoryLabel: 'Chemistry',
    expression: 'PV = nRT',
    description: 'Relates pressure, volume, temperature, and amount of an ideal gas.',
    variables: ['P = pressure (atm)', 'V = volume (L)', 'n = moles (mol)', 'R = 0.0821 L·atm/mol·K', 'T = temperature (K)'],
    when: 'Use to find an unknown gas variable when the others are known. Convert °C to K by adding 273.15.'
  },
  {
    id: 'f3',
    name: 'Molarity',
    category: 'chemistry',
    categoryLabel: 'Chemistry',
    expression: 'M = n / V',
    description: 'Defines concentration as moles of solute per liter of solution.',
    variables: ['M = molarity (mol/L)', 'n = moles of solute (mol)', 'V = volume of solution (L)'],
    when: 'Use for solution preparation, dilution problems, and stoichiometry involving solutions.'
  },
  {
    id: 'f4',
    name: 'Dilution Equation',
    category: 'chemistry',
    categoryLabel: 'Chemistry',
    expression: 'M₁V₁ = M₂V₂',
    description: 'Shows that moles of solute stay constant when a solution is diluted.',
    variables: ['M₁, V₁ = initial concentration/volume', 'M₂, V₂ = final concentration/volume'],
    when: 'Use when adding solvent to change concentration. Keep volume units consistent on both sides.'
  },
  {
    id: 'f5',
    name: 'Percent Yield',
    category: 'chemistry',
    categoryLabel: 'Chemistry',
    expression: '% yield = (actual / theoretical) × 100%',
    description: 'Compares the amount of product actually obtained to the maximum possible amount.',
    variables: ['actual = measured product amount', 'theoretical = calculated maximum product'],
    when: 'Use after a reaction to evaluate efficiency. Actual yield is usually less due to losses or side reactions.'
  },
  {
    id: 'f6',
    name: 'Gibbs Free Energy',
    category: 'chemistry',
    categoryLabel: 'Chemistry',
    expression: 'ΔG = ΔH − TΔS',
    description: 'Predicts whether a reaction is spontaneous under given conditions.',
    variables: ['ΔG = free energy change', 'ΔH = enthalpy change', 'T = temperature (K)', 'ΔS = entropy change'],
    when: 'Use to assess spontaneity: ΔG < 0 means spontaneous, ΔG > 0 non-spontaneous, ΔG = 0 at equilibrium.'
  },
  {
    id: 'f7',
    name: 'Cardiac Output',
    category: 'anatomy',
    categoryLabel: 'Anatomy/Physiology',
    expression: 'CO = HR × SV',
    description: 'Calculates the volume of blood the heart pumps per minute.',
    variables: ['CO = cardiac output (L/min)', 'HR = heart rate (beats/min)', 'SV = stroke volume (L/beat)'],
    when: 'Use to understand how heart rate and stroke volume affect blood delivery during rest, exercise, or disease.'
  },
  {
    id: 'f8',
    name: 'Blood Pressure Relationship',
    category: 'anatomy',
    categoryLabel: 'Anatomy/Physiology',
    expression: 'MAP ≈ DBP + ⅓(SBP − DBP)',
    description: 'Estimates mean arterial pressure, the average pressure driving blood through organs.',
    variables: ['MAP = mean arterial pressure (mmHg)', 'SBP = systolic pressure', 'DBP = diastolic pressure'],
    when: 'Use to estimate organ perfusion pressure. A MAP of about 70–100 mmHg is typical for adequate perfusion.'
  },
  {
    id: 'f9',
    name: 'BMI (Body Mass Index)',
    category: 'anatomy',
    categoryLabel: 'Anatomy/Physiology',
    expression: 'BMI = mass / height²',
    description: 'A screening measure relating body mass to height.',
    variables: ['mass = body mass (kg)', 'height = height (m)'],
    when: 'Use for quick population-level screening. It does not directly measure body fat or account for muscle mass.'
  },
  {
    id: 'f10',
    name: 'Hardy–Weinberg Equilibrium',
    category: 'molecular',
    categoryLabel: 'Molecular Biology',
    expression: 'p² + 2pq + q² = 1  |  p + q = 1',
    description: 'Predicts genotype frequencies in a non-evolving population from allele frequencies.',
    variables: ['p = dominant allele frequency', 'q = recessive allele frequency', 'p² = AA', '2pq = Aa (carriers)', 'q² = aa'],
    when: 'Use to estimate carrier frequency or check if a population is evolving. Assumes no mutation, migration, selection, drift, or non-random mating.'
  },
  {
    id: 'f11',
    name: 'Cellular Respiration (Aerobic)',
    category: 'molecular',
    categoryLabel: 'Molecular Biology',
    expression: 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP',
    description: 'Overall equation for aerobic respiration, which releases energy from glucose.',
    variables: ['C₆H₁₂O₆ = glucose', 'O₂ = oxygen', 'CO₂ = carbon dioxide', 'ATP = usable cellular energy'],
    when: 'Use to connect oxygen use, CO₂ production, and energy release in cells. Actual ATP yield is often summarized as ~30–32 ATP per glucose.'
  },
  {
    id: 'f12',
    name: 'Photosynthesis (Overall)',
    category: 'molecular',
    categoryLabel: 'Molecular Biology',
    expression: '6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂',
    description: 'Overall equation for photosynthesis, storing light energy in glucose.',
    variables: ['CO₂ = carbon dioxide', 'H₂O = water', 'light = energy input', 'C₆H₁₂O₆ = glucose'],
    when: 'Use to compare with respiration and understand how plants convert light energy into chemical energy.'
  }
];

/* ============================================
   DATA: Simulations (4 organs)
   ============================================ */
/* Localized data overlays */
const SIM_TEXT = {
  ka: {
    heart: { name:'გული', system:'გულ-სისხლძარღვთა სისტემა', description:'გული სისხლს აწვდის მთელ ორგანიზმს. შეცვალე აქტივობა და ნახე როგორ იცვლება პულსი, გულის წუთმოცულობა და ჟანგბადის მიწოდება.',
      controls: [
        {label:'აქტივობის დონე', left:'დასვენება', right:'ინტენსიური ვარჯიში', hint:'მეტი აქტივობა ზრდის კუნთების ჟანგბადზე მოთხოვნას.'},
        {label:'ჰიდრატაცია / სისხლის მოცულობა', left:'დაბალი', right:'ოპტიმალური', hint:'დაბალი სითხის მოცულობა ამცირებს დარტყმით მოცულობას და გულს მეტ მუშაობას აიძულებს.'}
      ],
      concepts:['გულის წუთმოცულობა','პულსი','დარტყმითი მოცულობა','ჟანგბადის მიწოდება'],
      readoutLabels:['პულსი','გულის წუთმოცულობა (CO = HR × SV)','ჟანგბადის მიწოდების ინდექსი','წნევა (შეფასება)'],
      readoutUnits:['უდ/წთ','ლ/წთ','%','მმ ვწყ.სვ.'],
      notes: {
        hr: (r)=> r.hr < 90 ? 'დასვენების დიაპაზონს უახლოვდება.' : r.hr < 140 ? 'მოთხოვნის დასაკმაყოფილებლად მომატებულია.' : 'მაღალი დატვირთვა / სტრეს პასუხი.',
        co: (r)=> `დარტყმითი მოცულობა: ${r.strokeVolume} მლ/დარტყმა.`,
        oxy: (r)=> r.oxygenDelivery > 85 ? 'ქსოვილები კარგად მარაგდება.' : r.oxygenDelivery > 65 ? 'საკმარისი, მაგრამ მცირე რეზერვით.' : 'დაბალი მიწოდება — დაღლილობის რისკი.',
        bp: ()=> 'სისტოლური/დიასტოლური შეფასება დატვირთვის მიხედვით.'
      },
      states: { high:'მაღალი დატვირთვა', lowVol:'დაბალი მოცულობის დატვირთვა', moderate:'საშუალო აქტივობა', rest:'დასვენება' },
      explain: (values,r)=> {
        const parts=[];
        if (values.activity < 30) parts.push(`<p><strong>დასვენებისას</strong> გული დაახლოებით <strong>${r.hr} уд/წთ</strong> სიხშირით მუშაობს. თითო დარტყმაზე გამოიდევნება დაახლოებით <strong>${r.strokeVolume} მლ</strong> სისხლი (დარტყმითი მოცულობა), რაც იძლევა <strong>${r.cardiacOutput.toFixed(1)} ლ/წთ</strong> წუთმოცულობას.</p>`);
        else if (values.activity < 70) parts.push(`<p><strong>საშუალო აქტივობისას</strong> კუნთებს მეტი ჟანგბადი სჭირდება. გული პასუხობს პულსის <strong>${r.hr} уд/წთ</strong>-მდე ზრდით და დარტყმითი მოცულობა დაახლოებით <strong>${r.strokeVolume} მლ</strong>-ია. ეს ზრდის წუთმოცულობას <strong>${r.cardiacOutput.toFixed(1)} ლ/წთ</strong>-მდე.</p>`);
        else parts.push(`<p><strong>ინტენსიური ვარჯიშისას</strong> პულსი იზრდება <strong>${r.hr} уд/წთ</strong>-მდე, რათა ჟანგბადი სწრაფად მიეწოდოს. წუთმოცულობა აღწევს <strong>${r.cardiacOutput.toFixed(1)} ლ/წთ</strong>-ს. ორგანიზმი სისხლს მომუშავე კუნთებისკენაც გადაანაწილებს.</p>`);
        if (values.hydration < 55) parts.push(`<p><strong>დაბალი ჰიდრატაცია</strong> ამცირებს სისხლის მოცულობას. გულში ნაკლები სისხლი ბრუნდება, დარტყმითი მოცულობა შეიძლება შემცირდეს (${r.strokeVolume} მლ), ამიტომ გული კომპენსაციისთვის უფრო სწრაფად იწყებს ცემას.</p>`);
        else parts.push(`<p><strong>ჰიდრატაცია საკმარისია</strong>, რაც ეხმარება სისხლის მოცულობის შენარჩუნებას და დარტყმითი მოცულობა სტაბილურია (${r.strokeVolume} მლ).</p>`);
        parts.push(`<p><strong>მთავარი ფორმულა:</strong> გულის წუთმოცულობა = პულსი × დარტყმითი მოცულობა. ამიტომ მნიშვნელოვანია ორივე — სიხშირეც და მოცულობაც.</p>`);
        return parts.join('');
      }
    },
    lungs: { name:'ფილტვები', system:'სასუნთქი სისტემა', description:'ფილტვები ჟანგბადსა და ნახშირორჟანგს ცვლიან. შეცვალე სუნთქვის სიხშირე და სასუნთქი გზების გამავლობა, რომ ნახო გაზცვლის ცვლილება.',
      controls:[
        {label:'სუნთქვის სიხშირე', left:'ნელი', right:'სწრაფი', hint:'სუნთქვის სიხშირე განსაზღვრავს რამდენად ხშირად აღწევს სუფთა ჰაერი ალვეოლებს.'},
        {label:'სასუნთქი გზების გამავლობა', left:'შევიწროებული', right:'ღია', hint:'შევიწროებული გზები (როგორც ასთმის დროს) ამცირებს ჰაერის ნაკადს.'}
      ],
      concepts:['გაზცვლა','ალვეოლები','დიფუზია','ვენტილაცია'],
      readoutLabels:['სუნთქვის სიხშირე','წუთური ვენტილაცია','ჟანგბადის სატურაცია (SpO₂)','გაზცვლის ეფექტურობა'],
      readoutUnits:['სუნთქვა/წთ','ლ/წთ','%','%'],
      notes:{
        br:(v)=> (v.breathRate>=12&&v.breathRate<=20)?'ზრდასრული ადამიანის დასვენების ნორმა.':(v.breathRate<12?'ნელი სუნთქვა.':'აჩქარებული სუნთქვა.'),
        vent:(r)=>`ტიდალური მოცულობა: ${r.tidalVolume} მლ თითო სუნთქვაზე.`,
        oxy:(r)=> r.oxygenSat>=95?'კარგი ოქსიგენაცია.':r.oxygenSat>=90?'ოდნავ დაქვეითებული.':'დაბალი — ჰაერის მიწოდება შეზღუდულია.',
        gas:(r)=> r.gasExchange>80?'ალვეოლები ეფექტურად ცვლის გაზებს.':'ვ Airways ან ვენტილაციის შეზღუდვა ამცირებს ეფექტურობას.'
      },
      states:{ constr:'სასუნთქი გზების შევიწროება', rapid:'აჩქარებული სუნთქვა', slow:'ნელი სუნთქვა', normal:'ნორმალური სუნთქვა' },
      explain:(values,r)=>{
        const parts=[];
        parts.push(`<p>ჰაერი მოძრაობს <strong>${values.breathRate} სუნთქვა/წთ</strong> სიხშირით, ტიდალური მოცულობა დაახლოებით <strong>${r.tidalVolume} მლ</strong>-ია. ეს იძლევა <strong>${r.ventilation.toFixed(1)} ლ/წთ</strong> წუთურ ვენტილაციას.</p>`);
        if (values.airway < 60) parts.push(`<p><strong>სასუნთქი გზები შევიწროებულია</strong> (${values.airway}% გახსნილობა) და ჰაერის ნაკადი ალვეოლებამდე მცირდება. ნაკლები სუფთა ჰაერი აღწევს გაზცვლის ზედაპირზე, ამიტომ ჟანგბადის სატურაცია ეცემა დაახლოებით <strong>${r.oxygenSat}%</strong>-მდე.</p>`);
        else parts.push(`<p><strong>სასუნთქი გზები საკმაოდ ღიაა</strong> (${values.airway}%), ჰაერი თავისუფლად აღწევს ალვეოლებს. ჟანგბადი difundდება კაპილარულ სისხლში, CO₂ კი გამოიდევნება — SpO₂ დაახლოებით <strong>${r.oxygenSat}%</strong>-ია.</p>`);
        if (values.breathRate > 22) parts.push(`<p><strong>სწრაფი სუნთქვა</strong> ზრდის ვენტილაციას, მაგრამ ძალიან ზედაპირული სუნთქვა შეიძლება ნაკლებად ეფექტური იყოს, ვიდრე ღრმა და მშვიდი სუნთქვა.</p>`);
        else parts.push(`<p><strong>გაზცვლა დამოკიდებულია დიფუზიაზე:</strong> გაზები გადაადგილდება მაღალი პარციალური წნევიდან დაბლისკენ ალვეოლურ-კაპილარული მემბრანის გავლით.</p>`);
        return parts.join('');
      }
    },
    kidney: { name:'თირკმელი', system:'შარდ-სასქესო სისტემა', description:'თირკმელები ფილტრავენ სისხლს და არეგულირებენ წყლის ბალანსს. შეცვალე ჰიდრატაცია და წნევა, რომ ნახო ფილტრაციისა და შარდის კონცენტრაციის ცვლილება.',
      controls:[
        {label:'ჰიდრატაციის დონე', left:'დეჰიდრატაცია', right:'კარგად ჰიდრატირებული', hint:'ჰიდრატაცია გავლენას ახდენს ADH-ზე და წყლის უკუშეწოვაზე.'},
        {label:'სისხლის წნევა (MAP)', left:'დაბალი', right:'მაღალი', hint:'ფილტრაცია დამოკიდებულია გლომერულში საკმარის წნევაზე.'}
      ],
      concepts:['ფილტრაცია','ნეფრონი','ADH','ჰომეოსტაზი'],
      readoutLabels:['გლომერულური ფილტრაცია (GFR)','ADH დონე (ფარდობითი)','წყლის უკუშეწოვა','შარდის გამოყოფა (შეფასება)'],
      readoutUnits:['მლ/წთ','%','%','ლ/დღე'],
      notes:{
        gfr:(r)=> r.gfr>=90?'ჯანმრთელი ფილტრაციის დიაპაზონი (მოდელი).':r.gfr>=60?'დაქვეითებული ფილტრაცია.':'დაბალი ფილტრაცია — წნევა/ნაკადი შეზღუდულია.',
        adh:(r)=> r.adh>60?'მაღალი ADH: ორგანიზმი წყალს ინახავს.':'დაბალი ADH: მეტი წყალი გამოიყოფა.',
        water:()=> 'ნეფრონში/შემგროვებელ მილაკში სისხლში დაბრუნებული წყალი.',
        urine:(r)=> r.urineConcentration>65?'შარდი უფრო კონცენტრირებულია.':'შარდი უფრო განზავებულია.'
      },
      states:{ dehyd:'დეჰიდრატაციის პასუხი', low:'დაბალი წნევა / დაბალი GFR', hydrated:'კარგად ჰიდრატირებული', balanced:'ბალანსირებული' },
      explain:(values,r)=>{
        const parts=[];
        parts.push(`<p>სისხლი გლომერულში წნევით შედის. MAP <strong>${values.bloodPressure} მმ ვწყ.სვ.</strong>-ის დროს მოდელი აფასებს GFR-ს <strong>${r.gfr} მლ/წთ</strong>-ად. GFR pokazებს რამდენი პლაზმა იფილტრება ნეფრონში.</p>`);
        if (values.hydration < 45) parts.push(`<p><strong>დეჰიდრატაციაა.</strong> ორგანიზმი ზრდის ADH-ს (ფარდობითი დონე: <strong>${r.adh}%</strong>). ADH შემგროვებელ მილაკებს უფრო გამტარს ხდის წყლისთვის, ამიტომ წყლის უკუშეწოვა იზრდება <strong>${r.waterReabsorption}%</strong>-მდე და შარდი კონცენტრირდება (გამოყოფა ~${r.urineOutput.toFixed(1)} ლ/დღე).</p>`);
        else if (values.hydration > 85) parts.push(`<p><strong>ჰიდრატაცია მაღალია.</strong> ADH მცირდება (<strong>${r.adh}%</strong>), ამიტომ ნაკლები წყალი იწოვება უკან (<strong>${r.waterReabsorption}%</strong>). მეტი წყალი რჩება ფილტრატში და გამოიყოფა განზავებული შარდი (~${r.urineOutput.toFixed(1)} ლ/დღე).</p>`);
        else parts.push(`<p><strong>წყლის ბალანსი საშუალოა.</strong> ADH საშუალო დონეზეა (<strong>${r.adh}%</strong>) და ინარჩუნებს უკუშეწოვას დაახლოებით <strong>${r.waterReabsorption}%</strong>-ზე.</p>`);
        if (values.bloodPressure < 70) parts.push(`<p><strong>დაბალი წნევა</strong> ამცირებს გლომერულურ ფილტრაციას. თუ წნევა ხანგრძლივად დაბალია, ნარჩენების გამოყოფა და სითხის ბალანსი შეიძლება დაირღვეს.</p>`);
        return parts.join('');
      }
    },
    digestion: { name:'კუჭი და საჭმლის მონელება', system:'საჭმლის მომნელებელი სისტემა', description:'მონელება დამოკიდებულია ფერმენტებზე, pH-ზე და საკვების ტიპზე. შეცვალე კუჭის pH და საკვების შემადგენლობა.',
      controls:[
        {label:'კუჭის pH', left:'ძალიან მჟავე', right:'ნაკლებად მჟავე', hint:'პepsინი საუკეთესოდ მუშაობს ძლიერ მჟავე გარემოში. pH-ის ზრდა ამცირებს აქტივობას.'},
        {label:'საკვების შემადგენლობა (ცილოვანი)', left:'ნახშირწყლოვანი', right:'ცილოვანი', hint:'ცილას მეტი ფერმენტული აქტივობა და მჟავა სჭირდება დასამუშავებლად.'}
      ],
      concepts:['ფერმენტები','pH','პეპსინი','ქიმიური მონელება'],
      readoutLabels:['პეპსინის აქტივობა','ცილის მონელების სიჩქარე','ნახშირწყლების დამუშავება','კუჭის დაცლის დრო'],
      readoutUnits:['%','%','%','საათი'],
      notes:{
        pepsin:(r)=> r.pepsinActivity>75?'პეპსინის ოპტიმუმთან ახლოს.':r.pepsinActivity>45?'ფერმენტის ეფექტურობა შემცირებულია.':'პეპსინის ოპტიმალური pH-დან შორსაა.',
        protein:()=> 'დამოკიდებულია პეპსინის აქტივობასა და ცილის რაოდენობაზე.',
        carb:()=> 'ნახშირწყლების მონელების დიდი ნაწილი წვრილ ნაწლავში გრძელდება.',
        empty:(r)=> r.emptyingTime>4?'ცილა/ცხიმიანი საკვები უფრო დიდხანს ჩერდება.':'სწრაფი დაცლა (მოდელი).'
      },
      states:{ low:'დაბალი ფერმენტული აქტივობა', protein:'ცილოვანი მონელება', active:'აქტიური მონელება' },
      explain:(values,r)=>{
        const parts=[];
        parts.push(`<p>კუჭის pH არის <strong>${Number(values.ph).toFixed(1)}</strong>. პეპსინი, კუჭის მთავარი ცილის დამშლელი ფერმენტი, საუკეთესოდ მუშაობს ძლიერ მჟავე გარემოში (დაახლოებით pH 1.5–2.5). მიმდინარე აქტივობაა <strong>${r.pepsinActivity}%</strong>.</p>`);
        if (values.ph > 3.5) parts.push(`<p><strong>pH იზრდება (ნაკლებად მჟავეა).</strong> ეს ამცირებს პეპსინის უნარს ცილები პეპტიდებად დაშალოს. ცილის მონელება ეცემა <strong>${r.proteinDigestion}%</strong>-მდე.</p>`);
        else parts.push(`<p><strong>მჟავიანობა კარგ დიაპაზონშია</strong> პეპსინისთვის. ცილები დენატურდება და იშლება მცირე პეპტიდებად — ცილის მონელების სიჩქარეა <strong>${r.proteinDigestion}%</strong>.</p>`);
        if (values.mealType > 65) parts.push(`<p><strong>საკვები ცილოვანია (${values.mealType}%).</strong> ამას მეტი ფერმენტული დამუშავება სჭირდება და კუჭის დაცლა ნელდება დაახლოებით <strong>${r.emptyingTime.toFixed(1)} საათამდე</strong>.</p>`);
        else if (values.mealType < 35) parts.push(`<p><strong>საკვები უფრო ნახშირწყლოვანია.</strong> ნახშირწყლების მონელება იწყება პირში და ძირითადად წვრილ ნაწლავში გრძელდება, ამიტომ დაცლა შეიძლება უფრო სწრაფი იყოს (~${r.emptyingTime.toFixed(1)} სთ).</p>`);
        else parts.push(`<p><strong>საკვები შერეულია.</strong> კუჭი მას აქუცმაცებს ქიმუსად, ფერმენტები და მჟავა კი იწყებენ ქიმიურ მონელებას. დაცლის სავარაუდო დრო: <strong>${r.emptyingTime.toFixed(1)} სთ</strong>.</p>`);
        return parts.join('');
      }
    },
    enzyme: {
      name:'ფერმენტის ლაბორატორია', system:'მოლეკულური ბიოლოგია / ქიმია', description:'გამოიკვლიე როგორ მოქმედებს ტემპერატურა, pH და სუბსტრატის კონცენტრაცია ფერმენტის აქტივობაზე. ნახე როგორ იზრდება, პიკს აღწევს და ეცემა რეაქციის სიჩქარე.',
      controls:[
        {label:'ტემპერატურა', left:'ცივი', right:'ცხელი', hint:'ადამიანის ფერმენტები საუკეთესოდ მუშაობს ~37°C-ზე. ძალიან მაღალი სიცხე დენატურაციას იწვევს.'},
        {label:'pH დონე', left:'მჟავე', right:'ტუტე', hint:'თითოეულ ფერმენტს აქვს ოპტიმალური pH. უკიდურესი pH ცვლის აქტიური ცენტრის ფორმას.'},
        {label:'სუბსტრატის კონცენტრაცია', left:'დაბალი', right:'მაღალი', hint:'მეტი სუბსტრატი ზრდის შეჯახებებს, სანამ ფერმენტები არ გაჯერდება.'}
      ],
      concepts:['ფერმენტის აქტივობა','დენატურაცია','აქტიური ცენტრი','რეაქციის სიჩქარე'],
      readoutLabels:['რეაქციის სიჩქარე','ფერმენტის სტრუქტურა','წარმოქმნილი პროდუქტი','სუბსტრატის შეჯახებები'],
      readoutUnits:['%','', '/წთ','%'],
      notes:{
        rate:(r)=> r.rate>70?'სწრაფი რეაქცია — ოპტიმუმთან ახლოს.':r.rate>35?'საშუალო სიჩქარე.':'ნელი რეაქცია — პირობები ზღუდავს.',
        structure:(r)=> r.denatured>70?'აქტიური ცენტრი ძლიერ დაზიანებულია.':r.denatured>30?'ფორმა იცვლება; აქტივობა ეცემა.':'აქტიური ცენტრის ფორმა შენარჩუნებულია.',
        products:()=> 'პროდუქტის გამოსავლის მოდელური შეფასება.',
        collisions:(v)=> v.substrate>75?'ფერმენტები გაჯერებას უახლოვდება.':'მეტი სუბსტრატი შეიძლება ზრდიდეს სიჩქარეს.'
      },
      states:{ den:'დენატურაცია', opt:'ოპტიმუმთან ახლოს', sub:'სუბსტრატით შეზღუდული', subopt:'არაოპტიმალური' },
      explain:(values,r)=>{
        const parts=[];
        parts.push(`<p>ფერმენტის აქტივობა ფორმაზეა დამოკიდებული. <strong>აქტიური ცენტრი</strong> სუბსტრატს უნდა მოერგოს. მიმდინარე რეაქციის სიჩქარეა <strong>${r.rate}%</strong> (პროდუქტი ~${r.products}/წთ).</p>`);
        if (values.temperature > 55) parts.push(`<p><strong>მაღალი ტემპერატურა (${Math.round(values.temperature)}°C)</strong> არღვევს ფერმენტის 3D სტრუქტურის სუსტ ბმებს. ხდება <strong>დენატურაცია</strong>, აქტიური ცენტრი სუბსტრატს ვეღარ ერგება.</p>`);
        else if (values.temperature < 20) parts.push(`<p><strong>დაბალი ტემპერატურა (${Math.round(values.temperature)}°C)</strong> ანელებს მოლეკულების მოძრაობას, შეჯახებები იშვიათდება. ფერმენტი არ ნადგურდება — უბრალოდ ნელდება.</p>`);
        else parts.push(`<p><strong>ტემპერატურა (${Math.round(values.temperature)}°C)</strong> სამუშაო დიაპაზონშია. ბევრი ადამიანის ფერმენტისთვის ოპტიმუმი ~37°C-ია.</p>`);
        if (values.ph < 4 || values.ph > 10) parts.push(`<p><strong>უკიდურესი pH (${Number(values.ph).toFixed(1)})</strong> ცვლის ამინომჟავების მუხტს და აზიანებს აქტიურ ცენტრს, აქტივობა ეცემა.</p>`);
        else parts.push(`<p><strong>pH (${Number(values.ph).toFixed(1)})</strong> ოპტიმალურთან ახლოსაა ამ მოდელში (დაახლოებით pH 7).</p>`);
        if (values.substrate > 80) parts.push(`<p><strong>სუბსტრატის მაღალი კონცენტრაცია</strong> ნიშნავს, რომ აქტიური ცენტრების უმეტესობა დაკავებულია. სიჩქარე მაქსიმუმს უახლოვდება (გაჯერება).</p>`);
        else if (values.substrate < 20) parts.push(`<p><strong>დაბალი სუბსტრატი</strong> ზღუდავს რეაქციას, რადგან ფერმენტებთან ნაკლები შეჯახებაა.</p>`);
        return parts.join('');
      }
    },
    neuron: {
      name:'ნეირონის სიგნალი', system:'ნერვული სისტემა', description:'მოდელირე ნეირონის მოქმედების პოტენციალი. შეცვალე სტიმულის ძალა და მიელინიზაცია, რომ ნახო გააქტიურდება თუ არა ნეირონი და რა სიჩქარით spreadდება სიგნალი.',
      controls:[
        {label:'სტიმულის ძალა', left:'სუსტი', right:'ძლიერი', hint:'თუ სტიმული ზღურბლს აღწევს, ნეირონი მოქმედების პოტენციალს წარმოქმნის.'},
        {label:'მიელინიზაცია', left:'არ არის', right:'მაღალი', hint:'მიელინი აქსონს იზოლირებს და სიგნალის გატარებას აჩქარებს.'}
      ],
      concepts:['მოქმედების პოტენციალი','ზღურბლი','მიელინი','სინაფსი'],
      readoutLabels:['მემბრანის პოტენციალი','სიგნალის სტატუსი','გატარების სიჩქარე','იმპულსის სიხშირე'],
      readoutUnits:['მვ','', 'მ/წმ','ჰც'],
      notes:{
        mem:(r)=> r.firing?'დეპოლარიზებული მოქმედების პოტენციალის პიკამდე.':'მოსვენების/ქვეზღურბლური (~ -70 მვ).',
        status:(r,values)=> r.firing?`სტიმულმა ზღურბლს (${r.threshold}%) გადააჭარბა.`:`გასააქტიურებლად საჭიროა ${r.threshold}% სტიმული.`,
        speed:(r)=> r.speed>50?'სწრაფი სალტატორული ტიპის გატარება.':r.speed>0?'ნელა გადაადგილდება.':'სიგნალი არ გადის.',
        freq:(r)=> r.firing?'უფრო ძლიერი სტიმული მეტ სიხშირეს იწვევს.':'იმპულსები არ არის.'
      },
      states:{ rest:'მოსვენება / ქვეზღურბლი', fast:'სწრაფი გადაცემა', fire:'მოქმედების პოტენციალი' },
      explain:(values,r)=>{
        const parts=[];
        parts.push(`<p>ნეირონი მოსვენებისას დაახლოებით <strong>-70 მვ</strong>-ზეა. როცა სტიმული ზღურბლს (~${r.threshold}%) აღწევს, იონური არხები იხსნება და წარმოიქმნება <strong>მოქმედების პოტენციალი</strong>.</p>`);
        if (r.firing) {
          parts.push(`<p><strong>სტიმული ${Math.round(values.stimulus)}%</strong> ზღურბლზე მაღალია, ამიტომ ნეირონი აქტიურდება. მემბრანის პოტენციალი სწრაფად იზრდება (დეპოლარიზაცია) დაახლოებით <strong>+30 მვ</strong>-მდე, შემდეგ ბრუნდება საწყისზე (რეპოლარიზაცია).</p>`);
          parts.push(`<p><strong>მიელინიზაცია (${Math.round(values.myelin)}%)</strong> ზრდის გატარების სიჩქარეს ამ მოდელში დაახლოებით <strong>${r.speed} მ/წმ</strong>-მდე, რადგან სიგნალი კვანძებს შორის "ხტება".</p>`);
        } else {
          parts.push(`<p><strong>სტიმული ${Math.round(values.stimulus)}%</strong> ზღურბლზე დაბალია. მემბრანა ოდნავ დეპოლარიზდება <strong>${r.membrane} მვ</strong>-მდე, მაგრამ მოსვენებას უბრუნდება — მოქმედების პოტენციალი არ წარმოიქმნება.</p>`);
          parts.push(`<p>ეს არის "ყველა ან არაფერი" პრინციპი: სუსტი სტიმული პატარა პოტენციალს არ ქმნის — ან ზღურბლს აღწევს, ან არა.</p>`);
        }
        return parts.join('');
      }
    }
  }
};

function simText(simId) { return (I18N_DATA_SIM && I18N_DATA_SIM[simId]) || null; }
const I18N_DATA_SIM = SIM_TEXT.ka;

const SIMULATIONS = {
  heart: {
    id: 'heart',
    name: 'Heart',
    icon: '❤️',
    system: 'Cardiovascular system',
    description: 'The heart pumps blood through the body. Adjust activity and see how heart rate, cardiac output, and oxygen delivery change.',
    controls: [
      { id: 'activity', label: 'Activity level', min: 0, max: 100, value: 20, step: 1, unit: '%', left: 'Rest', right: 'Intense exercise', hint: 'Higher activity increases muscle demand for oxygen and nutrients.' },
      { id: 'hydration', label: 'Hydration / blood volume', min: 40, max: 100, value: 75, step: 1, unit: '%', left: 'Low', right: 'Optimal', hint: 'Lower fluid volume can reduce stroke volume and make the heart work harder.' }
    ],
    concepts: ['Cardiac output', 'Heart rate', 'Stroke volume', 'Oxygen delivery'],
    compute(values) {
      const act = values.activity;
      const hyd = values.hydration;
      const hr = Math.round(68 + act * 1.15 + (80 - hyd) * 0.25);
      const strokeVolume = Math.max(45, Math.round(75 + (hyd - 60) * 0.35 - act * 0.08)); // mL
      const cardiacOutput = +((hr * strokeVolume) / 1000).toFixed(1); // L/min
      const oxygenDelivery = Math.min(100, Math.round(55 + cardiacOutput * 4.2));
      const systolic = Math.round(110 + act * 0.55 - (hyd - 70) * 0.15);
      const diastolic = Math.round(72 + act * 0.18 - (hyd - 70) * 0.08);
      return { hr, strokeVolume, cardiacOutput, oxygenDelivery, systolic, diastolic };
    },
    readouts(values, r) {
      return [
        { label: 'Heart rate', value: r.hr, unit: 'bpm', note: r.hr < 90 ? 'Near resting range for many adults.' : r.hr < 140 ? 'Elevated to meet demand.' : 'High exertion / stress response.', bar: Math.min(100, (r.hr / 190) * 100), tone: r.hr > 150 ? 'amber' : 'teal' },
        { label: 'Cardiac output (CO = HR × SV)', value: r.cardiacOutput.toFixed(1), unit: 'L/min', note: `Stroke volume: ${r.strokeVolume} mL/beat.`, bar: Math.min(100, (r.cardiacOutput / 22) * 100), tone: 'teal' },
        { label: 'Oxygen delivery index', value: r.oxygenDelivery, unit: '%', note: r.oxygenDelivery > 85 ? 'Tissues are well supplied.' : r.oxygenDelivery > 65 ? 'Adequate, but limited reserve.' : 'Low delivery — fatigue risk.', bar: r.oxygenDelivery, tone: r.oxygenDelivery < 65 ? 'rose' : r.oxygenDelivery < 85 ? 'amber' : 'teal' },
        { label: 'Blood pressure (estimate)', value: `${r.systolic}/${r.diastolic}`, unit: 'mmHg', note: 'Systolic/diastolic estimate based on workload.', bar: Math.min(100, (r.systolic / 180) * 100), tone: r.systolic > 160 ? 'amber' : 'teal' }
      ];
    },
    state(values, r) {
      if (values.activity > 70) return { label: 'High exertion', tone: 'amber' };
      if (values.hydration < 55) return { label: 'Low volume strain', tone: 'rose' };
      if (values.activity > 35) return { label: 'Moderate activity', tone: 'teal' };
      return { label: 'Resting', tone: 'teal' };
    },
    explain(values, r) {
      const parts = [];
      if (values.activity < 30) {
        parts.push(`<p><strong>At rest</strong>, the heart beats at about <strong>${r.hr} bpm</strong>. Each beat pumps roughly <strong>${r.strokeVolume} mL</strong> of blood (stroke volume), giving a cardiac output of <strong>${r.cardiacOutput.toFixed(1)} L/min</strong>.</p>`);
      } else if (values.activity < 70) {
        parts.push(`<p><strong>During moderate activity</strong>, your muscles need more oxygen. The heart responds by increasing heart rate to <strong>${r.hr} bpm</strong> and maintaining stroke volume around <strong>${r.strokeVolume} mL</strong>. This raises cardiac output to <strong>${r.cardiacOutput.toFixed(1)} L/min</strong>.</p>`);
      } else {
        parts.push(`<p><strong>During intense exercise</strong>, heart rate climbs to <strong>${r.hr} bpm</strong> to deliver oxygen quickly. Cardiac output reaches <strong>${r.cardiacOutput.toFixed(1)} L/min</strong>. The body also redirects blood toward working muscles.</p>`);
      }
      if (values.hydration < 55) {
        parts.push(`<p><strong>Low hydration</strong> reduces blood volume. With less blood returning to the heart, stroke volume can drop (${r.strokeVolume} mL), so the heart compensates by beating faster to maintain output.</p>`);
      } else {
        parts.push(`<p><strong>Hydration is adequate</strong>, which supports healthy blood volume and helps stroke volume stay stable (${r.strokeVolume} mL) as demand changes.</p>`);
      }
      parts.push(`<p><strong>Key formula:</strong> Cardiac Output = Heart Rate × Stroke Volume. This is why both rate and fill volume matter.</p>`);
      return parts.join('');
    }
  },

  lungs: {
    id: 'lungs',
    name: 'Lungs',
    icon: '🫁',
    system: 'Respiratory system',
    description: 'The lungs exchange oxygen and carbon dioxide. Change breathing rate and airway openness to see how gas exchange responds.',
    controls: [
      { id: 'breathRate', label: 'Breathing rate', min: 6, max: 30, value: 14, step: 1, unit: ' breaths/min', left: 'Slow', right: 'Fast', hint: 'Breathing rate changes how often fresh air reaches the alveoli.' },
      { id: 'airway', label: 'Airway openness', min: 30, max: 100, value: 90, step: 1, unit: '%', left: 'Constricted', right: 'Open', hint: 'Narrowed airways (like in asthma) reduce airflow to the alveoli.' }
    ],
    concepts: ['Gas exchange', 'Alveoli', 'Diffusion', 'Ventilation'],
    compute(values) {
      const br = values.breathRate;
      const aw = values.airway;
      const tidalVolume = Math.round(300 + (aw - 30) * 3.2); // mL
      const ventilation = +((br * tidalVolume) / 1000).toFixed(1); // L/min
      const oxygenSat = Math.min(99, Math.round(82 + (aw * 0.14) + (Math.min(br, 20) * 0.35) - Math.max(0, br - 22) * 0.6));
      const co2Clear = Math.min(100, Math.round(40 + ventilation * 4.2));
      const gasExchange = Math.min(100, Math.round((oxygenSat * 0.55) + (aw * 0.35) + (Math.min(ventilation, 12) * 0.8)));
      return { tidalVolume, ventilation, oxygenSat, co2Clear, gasExchange };
    },
    readouts(values, r) {
      return [
        { label: 'Breathing rate', value: values.breathRate, unit: 'breaths/min', note: values.breathRate >= 12 && values.breathRate <= 20 ? 'Typical resting adult range.' : values.breathRate < 12 ? 'Slow breathing.' : 'Rapid breathing.', bar: (values.breathRate / 30) * 100, tone: 'teal' },
        { label: 'Minute ventilation', value: r.ventilation.toFixed(1), unit: 'L/min', note: `Tidal volume: ${r.tidalVolume} mL per breath.`, bar: Math.min(100, (r.ventilation / 18) * 100), tone: 'teal' },
        { label: 'Oxygen saturation (SpO₂)', value: r.oxygenSat, unit: '%', note: r.oxygenSat >= 95 ? 'Healthy oxygenation.' : r.oxygenSat >= 90 ? 'Mildly reduced.' : 'Low — air delivery impaired.', bar: r.oxygenSat, tone: r.oxygenSat < 90 ? 'rose' : r.oxygenSat < 95 ? 'amber' : 'teal' },
        { label: 'Gas exchange efficiency', value: r.gasExchange, unit: '%', note: r.gasExchange > 80 ? 'Alveoli exchanging gases effectively.' : 'Reduced by airway or ventilation limits.', bar: r.gasExchange, tone: r.gasExchange < 65 ? 'rose' : r.gasExchange < 80 ? 'amber' : 'teal' }
      ];
    },
    state(values, r) {
      if (values.airway < 50) return { label: 'Airway constriction', tone: 'rose' };
      if (values.breathRate > 24) return { label: 'Rapid breathing', tone: 'amber' };
      if (values.breathRate < 10) return { label: 'Slow breathing', tone: 'amber' };
      return { label: 'Normal breathing', tone: 'teal' };
    },
    explain(values, r) {
      const parts = [];
      parts.push(`<p>Air moves in and out at <strong>${values.breathRate} breaths/min</strong> with a tidal volume of about <strong>${r.tidalVolume} mL</strong>. That gives a minute ventilation of <strong>${r.ventilation.toFixed(1)} L/min</strong>.</p>`);
      if (values.airway < 60) {
        parts.push(`<p><strong>Airway constriction</strong> (${values.airway}% open) limits airflow to the alveoli. Less fresh air reaches the gas-exchange surface, so oxygen saturation drops to about <strong>${r.oxygenSat}%</strong> and CO₂ clearance becomes less efficient.</p>`);
      } else {
        parts.push(`<p><strong>Airways are fairly open</strong> (${values.airway}%), allowing air to reach the alveoli. Oxygen diffuses into capillary blood while carbon dioxide diffuses out, supporting an SpO₂ of about <strong>${r.oxygenSat}%</strong>.</p>`);
      }
      if (values.breathRate > 22) {
        parts.push(`<p><strong>Fast breathing</strong> increases ventilation, but very rapid, shallow breaths can be less efficient than steady deep breaths. The body often increases breathing rate when CO₂ rises or oxygen demand increases.</p>`);
      } else {
        parts.push(`<p><strong>Gas exchange depends on diffusion:</strong> gases move from higher partial pressure to lower partial pressure across the thin alveolar-capillary membrane.</p>`);
      }
      return parts.join('');
    }
  },

  kidney: {
    id: 'kidney',
    name: 'Kidney',
    icon: '🫘',
    system: 'Urinary system',
    description: 'The kidneys filter blood and regulate water balance. Adjust hydration and blood pressure to see filtration and urine concentration change.',
    controls: [
      { id: 'hydration', label: 'Hydration level', min: 20, max: 100, value: 70, step: 1, unit: '%', left: 'Dehydrated', right: 'Well hydrated', hint: 'Hydration affects ADH release and how much water the kidneys reabsorb.' },
      { id: 'bloodPressure', label: 'Blood pressure (MAP)', min: 55, max: 120, value: 90, step: 1, unit: ' mmHg', left: 'Low', right: 'High', hint: 'Filtration depends on adequate pressure in the glomerulus.' }
    ],
    concepts: ['Filtration', 'Nephron', 'ADH', 'Homeostasis'],
    compute(values) {
      const hyd = values.hydration;
      const bp = values.bloodPressure;
      const gfr = Math.max(20, Math.min(140, Math.round(30 + bp * 0.85 - Math.max(0, 70 - bp) * 0.8)));
      const adh = Math.max(5, Math.min(100, Math.round(110 - hyd * 0.9 + (bp < 75 ? 10 : 0)))); // relative level
      const waterReabsorption = Math.max(60, Math.min(99, Math.round(55 + adh * 0.42)));
      const urineConcentration = Math.max(10, Math.min(100, Math.round(adh * 0.95)));
      const urineOutput = Math.max(0.3, +((140 - waterReabsorption) * 0.06).toFixed(1)); // L/day (rough model)
      return { gfr, adh, waterReabsorption, urineConcentration, urineOutput };
    },
    readouts(values, r) {
      return [
        { label: 'Glomerular filtration (GFR)', value: r.gfr, unit: 'mL/min', note: r.gfr >= 90 ? 'Healthy filtration range (model).' : r.gfr >= 60 ? 'Reduced filtration.' : 'Low filtration — pressure/flow limited.', bar: Math.min(100, (r.gfr / 130) * 100), tone: r.gfr < 60 ? 'rose' : r.gfr < 90 ? 'amber' : 'teal' },
        { label: 'ADH level (relative)', value: r.adh, unit: '%', note: r.adh > 60 ? 'High ADH: body is conserving water.' : 'Lower ADH: more water can be excreted.', bar: r.adh, tone: 'teal' },
        { label: 'Water reabsorption', value: r.waterReabsorption, unit: '%', note: 'Water returned to blood in the nephron/collecting duct.', bar: r.waterReabsorption, tone: 'teal' },
        { label: 'Urine output (estimate)', value: r.urineOutput.toFixed(1), unit: 'L/day', note: r.urineConcentration > 65 ? 'Urine is more concentrated.' : 'Urine is more dilute.', bar: Math.min(100, (r.urineOutput / 4) * 100), tone: r.urineOutput < 0.6 ? 'amber' : 'teal' }
      ];
    },
    state(values, r) {
      if (values.hydration < 40) return { label: 'Dehydration response', tone: 'rose' };
      if (values.bloodPressure < 70) return { label: 'Low pressure / low GFR', tone: 'amber' };
      if (values.hydration > 85) return { label: 'Well hydrated', tone: 'teal' };
      return { label: 'Balanced', tone: 'teal' };
    },
    explain(values, r) {
      const parts = [];
      parts.push(`<p>Blood enters the glomerulus under pressure. With a MAP of <strong>${values.bloodPressure} mmHg</strong>, the model estimates GFR at <strong>${r.gfr} mL/min</strong>. GFR reflects how much plasma is filtered into the nephron.</p>`);
      if (values.hydration < 45) {
        parts.push(`<p><strong>Dehydration detected.</strong> The body increases ADH (relative level: <strong>${r.adh}%</strong>). ADH makes collecting ducts more permeable to water, so water reabsorption rises to <strong>${r.waterReabsorption}%</strong> and urine becomes concentrated (output ~${r.urineOutput.toFixed(1)} L/day).</p>`);
      } else if (values.hydration > 85) {
        parts.push(`<p><strong>Hydration is high.</strong> ADH falls (relative level: <strong>${r.adh}%</strong>), so the collecting ducts reabsorb less water (<strong>${r.waterReabsorption}%</strong>). More water stays in the filtrate, producing a larger volume of dilute urine (~${r.urineOutput.toFixed(1)} L/day).</p>`);
      } else {
        parts.push(`<p><strong>Water balance is moderate.</strong> ADH is at a middle level (<strong>${r.adh}%</strong>), keeping water reabsorption around <strong>${r.waterReabsorption}%</strong> to maintain stable blood osmolarity.</p>`);
      }
      if (values.bloodPressure < 70) {
        parts.push(`<p><strong>Low blood pressure</strong> reduces glomerular filtration. If pressure stays too low, waste removal and fluid regulation can be impaired.</p>`);
      }
      return parts.join('');
    }
  },

  digestion: {
    id: 'digestion',
    name: 'Stomach & Digestion',
    icon: '🧫',
    system: 'Digestive system',
    description: 'Digestion depends on enzymes, pH, and food composition. Adjust stomach pH and meal type to see enzyme activity and digestion speed change.',
    controls: [
      { id: 'ph', label: 'Stomach pH', min: 1.0, max: 6.0, value: 2.0, step: 0.1, unit: '', left: 'Very acidic', right: 'Less acidic', hint: 'Pepsin works best in strongly acidic conditions. Higher pH reduces pepsin activity.' },
      { id: 'mealType', label: 'Meal composition (protein-heavy)', min: 0, max: 100, value: 60, step: 1, unit: '%', left: 'Carb-heavy', right: 'Protein-heavy', hint: 'Protein needs more stomach enzyme activity and acid for digestion.' }
    ],
    concepts: ['Enzymes', 'pH', 'Pepsin', 'Chemical digestion'],
    compute(values) {
      const ph = values.ph;
      const protein = values.mealType;
      // Pepsin works best around pH 1.5-2.5
      const pepsinActivity = Math.max(5, Math.min(100, Math.round(100 - Math.abs(ph - 2.0) * 28)));
      const proteinDigestion = Math.max(5, Math.min(100, Math.round(pepsinActivity * (0.55 + protein * 0.0045))));
      const carbDigestion = Math.max(20, Math.min(95, Math.round(85 - protein * 0.35 + (ph > 4 ? 5 : 0))));
      const emptyingTime = Math.max(1.5, +(2 + protein * 0.025 + (100 - pepsinActivity) * 0.01).toFixed(1)); // hours
      const comfort = Math.max(10, Math.min(100, Math.round(90 - Math.max(0, ph - 3.5) * 18 - Math.max(0, 1.5 - ph) * 6)));
      return { pepsinActivity, proteinDigestion, carbDigestion, emptyingTime, comfort };
    },
    readouts(values, r) {
      return [
        { label: 'Pepsin enzyme activity', value: r.pepsinActivity, unit: '%', note: r.pepsinActivity > 75 ? 'Near optimal for pepsin.' : r.pepsinActivity > 45 ? 'Reduced enzyme efficiency.' : 'Too far from pepsin\'s optimal pH.', bar: r.pepsinActivity, tone: r.pepsinActivity < 45 ? 'rose' : r.pepsinActivity < 75 ? 'amber' : 'teal' },
        { label: 'Protein digestion rate', value: r.proteinDigestion, unit: '%', note: 'Depends on pepsin activity and protein load.', bar: r.proteinDigestion, tone: r.proteinDigestion < 45 ? 'rose' : r.proteinDigestion < 75 ? 'amber' : 'teal' },
        { label: 'Carbohydrate handling', value: r.carbDigestion, unit: '%', note: 'Most carb digestion continues in the small intestine.', bar: r.carbDigestion, tone: 'teal' },
        { label: 'Stomach emptying time', value: r.emptyingTime.toFixed(1), unit: 'hours', note: 'Protein/fat-heavy meals usually stay longer.', bar: Math.min(100, (r.emptyingTime / 5) * 100), tone: r.emptyingTime > 4 ? 'amber' : 'teal' }
      ];
    },
    state(values, r) {
      if (r.pepsinActivity < 40) return { label: 'Low enzyme activity', tone: 'rose' };
      if (values.mealType > 70) return { label: 'Protein-heavy digestion', tone: 'amber' };
      return { label: 'Active digestion', tone: 'teal' };
    },
    explain(values, r) {
      const parts = [];
      parts.push(`<p>Stomach pH is <strong>${Number(values.ph).toFixed(1)}</strong>. Pepsin, the main stomach protein-digesting enzyme, works best in a strongly acidic environment (around pH 1.5–2.5). Current pepsin activity is <strong>${r.pepsinActivity}%</strong>.</p>`);
      if (values.ph > 3.5) {
        parts.push(`<p><strong>pH is rising (less acidic).</strong> This reduces pepsin's ability to break proteins into peptides. Protein digestion drops to <strong>${r.proteinDigestion}%</strong>. In real life, very low acid can impair digestion and pathogen defense.</p>`);
      } else {
        parts.push(`<p><strong>Acidity is in a good range</strong> for pepsin. Proteins are being denatured and broken into smaller peptides, giving a protein digestion rate of <strong>${r.proteinDigestion}%</strong>.</p>`);
      }
      if (values.mealType > 65) {
        parts.push(`<p><strong>The meal is protein-heavy (${values.mealType}%).</strong> This needs more enzymatic breakdown and typically slows stomach emptying to about <strong>${r.emptyingTime.toFixed(1)} hours</strong>.</p>`);
      } else if (values.mealType < 35) {
        parts.push(`<p><strong>The meal is more carbohydrate-heavy.</strong> Carbohydrate digestion begins in the mouth (salivary amylase) and continues mainly in the small intestine, so stomach emptying can be a bit faster (~${r.emptyingTime.toFixed(1)} hours).</p>`);
      } else {
        parts.push(`<p><strong>The meal is mixed.</strong> The stomach churns food into chyme while enzymes and acid begin chemical digestion. Estimated emptying time: <strong>${r.emptyingTime.toFixed(1)} hours</strong>.</p>`);
      }
      return parts.join('');
    }
  },

  enzyme: {
    id: 'enzyme',
    name: 'Enzyme Lab',
    icon: '⚗️',
    system: 'Molecular biology / chemistry',
    description: 'Explore how temperature, pH, and substrate concentration affect enzyme activity. Watch the reaction rate rise, peak, and fall as conditions change.',
    controls: [
      { id: 'temperature', label: 'Temperature', min: 0, max: 80, value: 37, step: 1, unit: '°C', left: 'Cold', right: 'Hot', hint: 'Most human enzymes work best near 37°C. Very high heat denatures them.' },
      { id: 'ph', label: 'pH level', min: 1, max: 12, value: 7, step: 0.5, unit: '', left: 'Acidic', right: 'Basic', hint: 'Each enzyme has an optimal pH. Extreme pH changes the active site shape.' },
      { id: 'substrate', label: 'Substrate concentration', min: 0, max: 100, value: 50, step: 1, unit: '%', left: 'Low', right: 'High', hint: 'More substrate increases collisions until enzymes become saturated.' }
    ],
    concepts: ['Enzyme activity', 'Denaturation', 'Active site', 'Reaction rate'],
    compute(values) {
      const temp = values.temperature;
      const ph = values.ph;
      const sub = values.substrate;
      // Optimal around temp 37, pH 7
      const tempFactor = Math.exp(-Math.pow(temp - 37, 2) / (2 * Math.pow(14, 2)));
      const phFactor = Math.exp(-Math.pow(ph - 7, 2) / (2 * Math.pow(2.2, 2)));
      const subFactor = sub / (sub + 25); // Michaelis-Menten-like saturation
      let rate = Math.round(100 * tempFactor * phFactor * subFactor);
      // extra denaturation penalty
      if (temp > 55) rate = Math.round(rate * Math.max(0.05, 1 - (temp - 55) / 30));
      if (ph < 3 || ph > 11) rate = Math.round(rate * 0.5);
      rate = Math.max(0, Math.min(100, rate));
      const denatured = temp > 60 ? Math.min(100, Math.round((temp - 55) * 2.2)) : (ph < 2.5 || ph > 11.5 ? 55 : (ph < 4 || ph > 10 ? 20 : 5));
      const structure = denatured > 70 ? 'Denatured' : denatured > 30 ? 'Partially disrupted' : 'Stable';
      const products = Math.round(rate * 1.8);
      const collisions = Math.round(sub * 0.9);
      return { rate, denatured, structure, products, collisions };
    },
    readouts(values, r) {
      return [
        { label: 'Reaction rate', value: r.rate, unit: '%', note: r.rate > 70 ? 'Fast reaction — near optimal conditions.' : r.rate > 35 ? 'Moderate rate.' : 'Slow reaction — conditions are limiting.', bar: r.rate, tone: r.rate < 35 ? 'rose' : r.rate < 70 ? 'amber' : 'teal' },
        { label: 'Enzyme structure', value: r.structure, unit: '', note: r.denatured > 70 ? 'Active site is badly damaged.' : r.denatured > 30 ? 'Shape is changing; activity drops.' : 'Active site shape is preserved.', bar: Math.max(5, 100 - r.denatured), tone: r.denatured > 70 ? 'rose' : r.denatured > 30 ? 'amber' : 'teal' },
        { label: 'Products formed', value: r.products, unit: '/min', note: 'Model estimate of product output.', bar: Math.min(100, r.products / 1.8), tone: 'teal' },
        { label: 'Substrate collisions', value: r.collisions, unit: '%', note: values.substrate > 75 ? 'Enzymes are nearing saturation.' : 'More substrate can increase rate.', bar: r.collisions, tone: 'teal' }
      ];
    },
    state(values, r) {
      if (r.denatured > 70) return { label: 'Denaturation', tone: 'rose' };
      if (r.rate > 70) return { label: 'Near optimal', tone: 'teal' };
      if (values.substrate < 20) return { label: 'Substrate-limited', tone: 'amber' };
      return { label: 'Sub-optimal', tone: 'amber' };
    },
    explain(values, r) {
      const parts = [];
      parts.push(`<p>Enzyme activity depends on shape. The <strong>active site</strong> must fit the substrate. Current reaction rate is <strong>${r.rate}%</strong> (products ~${r.products}/min).</p>`);
      if (values.temperature > 55) parts.push(`<p><strong>High temperature (${Math.round(values.temperature)}°C)</strong> breaks weak bonds holding the enzyme's 3D structure. This causes <strong>denaturation</strong>, so the active site no longer fits the substrate well.</p>`);
      else if (values.temperature < 20) parts.push(`<p><strong>Low temperature (${Math.round(values.temperature)}°C)</strong> slows molecular movement, so enzyme-substrate collisions happen less often. The enzyme is not destroyed, just slower.</p>`);
      else parts.push(`<p><strong>Temperature (${Math.round(values.temperature)}°C)</strong> is in a workable range. Near 37°C is optimal for many human enzymes.</p>`);
      if (values.ph < 4 || values.ph > 10) parts.push(`<p><strong>Extreme pH (${Number(values.ph).toFixed(1)})</strong> changes charges on amino acids and disrupts the active site, lowering activity.</p>`);
      else parts.push(`<p><strong>pH (${Number(values.ph).toFixed(1)})</strong> is close enough to the optimal range for this enzyme model (around pH 7).</p>`);
      if (values.substrate > 80) parts.push(`<p><strong>High substrate concentration</strong> means most active sites are busy. The rate approaches a maximum (saturation).</p>`);
      else if (values.substrate < 20) parts.push(`<p><strong>Low substrate concentration</strong> limits the reaction because fewer substrate molecules collide with enzymes.</p>`);
      return parts.join('');
    }
  },

  neuron: {
    id: 'neuron',
    name: 'Neuron Signal',
    icon: '🧠',
    system: 'Nervous system',
    description: 'Simulate a neuron firing an action potential. Adjust stimulus strength and myelination to see whether the neuron fires and how fast the signal travels.',
    controls: [
      { id: 'stimulus', label: 'Stimulus strength', min: 0, max: 100, value: 65, step: 1, unit: '%', left: 'Weak', right: 'Strong', hint: 'If the stimulus reaches threshold, the neuron fires an action potential.' },
      { id: 'myelin', label: 'Myelination', min: 0, max: 100, value: 70, step: 1, unit: '%', left: 'None', right: 'High', hint: 'Myelin insulates the axon and speeds up signal conduction.' }
    ],
    concepts: ['Action potential', 'Threshold', 'Myelin', 'Synapse'],
    compute(values) {
      const stim = values.stimulus;
      const myelin = values.myelin;
      const threshold = 55;
      const firing = stim >= threshold;
      const membrane = firing ? +30 : Math.round(-70 + (stim / threshold) * 15);
      const speed = firing ? +(1 + (myelin / 100) * 99).toFixed(1) : 0; // m/s model
      const frequency = firing ? Math.min(120, Math.round((stim - threshold) * 2.2 + 20)) : 0;
      const response = firing ? 'Action potential fired' : 'Below threshold (no fire)';
      return { firing, membrane, speed, frequency, threshold, response };
    },
    readouts(values, r) {
      return [
        { label: 'Membrane potential', value: r.membrane, unit: 'mV', note: r.firing ? 'Depolarized to action potential peak.' : 'Resting/subthreshold (around -70 mV).', bar: Math.min(100, ((r.membrane + 90) / 130) * 100), tone: r.firing ? 'teal' : 'amber' },
        { label: 'Signal status', value: r.firing ? 'Firing' : 'No fire', unit: '', note: r.firing ? `Stimulus crossed threshold (${r.threshold}%).` : `Needs ${r.threshold}% stimulus to fire.`, bar: r.firing ? 100 : (values.stimulus / r.threshold) * 100, tone: r.firing ? 'teal' : 'rose' },
        { label: 'Conduction speed', value: r.speed.toFixed ? r.speed.toFixed(1) : r.speed, unit: 'm/s', note: r.speed > 50 ? 'Fast saltatory-like conduction.' : r.speed > 0 ? 'Slower conduction.' : 'No signal traveling.', bar: Math.min(100, r.speed), tone: 'teal' },
        { label: 'Impulse frequency', value: r.frequency, unit: 'Hz', note: r.firing ? 'Stronger stimuli can increase firing rate.' : 'No impulses.', bar: Math.min(100, (r.frequency / 120) * 100), tone: 'teal' }
      ];
    },
    state(values, r) {
      if (!r.firing) return { label: 'Resting / subthreshold', tone: 'amber' };
      if (values.myelin > 70) return { label: 'Fast signal transmission', tone: 'teal' };
      return { label: 'Action potential', tone: 'teal' };
    },
    explain(values, r) {
      const parts = [];
      parts.push(`<p>A neuron rests around <strong>-70 mV</strong>. When a stimulus is strong enough to pass the threshold (~${r.threshold}%), voltage-gated channels open and an <strong>action potential</strong> fires.</p>`);
      if (r.firing) {
        parts.push(`<p><strong>Stimulus ${Math.round(values.stimulus)}%</strong> is above threshold, so the neuron fires. Membrane potential rises rapidly (depolarization) to about <strong>+30 mV</strong>, then resets (repolarization).</p>`);
        parts.push(`<p><strong>Myelination (${Math.round(values.myelin)}%)</strong> increases conduction speed to about <strong>${r.speed} m/s</strong> in this model by allowing the signal to jump between nodes (saltatory conduction).</p>`);
      } else {
        parts.push(`<p><strong>Stimulus ${Math.round(values.stimulus)}%</strong> is below threshold. The membrane depolarizes slightly to about <strong>${r.membrane} mV</strong> but returns to rest — no action potential is sent.</p>`);
        parts.push(`<p>This is an "all-or-none" response: weak stimuli don't create a small action potential; they either reach threshold or not.</p>`);
      }
      return parts.join('');
    }
  }
};

/* ============================================
   STATE
   ============================================ */
const STORAGE_KEY = 'chembio-lab-v1';
const USERS_KEY = 'chembio-lab-users-v1';
const SESSION_KEY = 'chembio-lab-session-v1';

const DEFAULT_STATE = {
  role: null, // 'student' | 'applicant' | 'teacher'
  theme: 'light',
  lang: 'en', // 'en' | 'ka'
  mastery: {
    Anatomy: { correct: 0, total: 0 },
    'Molecular Biology': { correct: 0, total: 0 },
    Chemistry: { correct: 0, total: 0 }
  },
  history: [], // { date, score, total, percent, subject, difficulty, breakdown }
  lastPlan: null
};

function uid() { return 'u_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4); }
function getUsers() { try { const raw = localStorage.getItem(USERS_KEY); const arr = raw ? JSON.parse(raw) : []; return Array.isArray(arr) ? arr : []; } catch (e) { return []; } }
function saveUsers(users) { localStorage.setItem(USERS_KEY, JSON.stringify(users)); }
function findUserByEmail(email) { const e = String(email||'').trim().toLowerCase(); return getUsers().find(u => (u.email||'').toLowerCase() === e) || null; }
function ensureAdminSeed() {
  const users = getUsers();
  if (!users.find(u => (u.email||'').toLowerCase() === 'admin@chembio.local')) {
    users.unshift({ id: uid(), name: 'Admin', email: 'admin@chembio.local', password: 'admin123', role: 'teacher', isAdmin: true, createdAt: new Date().toISOString(), state: structuredClone(DEFAULT_STATE) });
    saveUsers(users);
  }
}
function getSession() { try { return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null'); } catch (e) { return null; } }
function setSession(userId) { localStorage.setItem(SESSION_KEY, JSON.stringify({ userId })); }
function clearSession() { localStorage.removeItem(SESSION_KEY); }
function currentUser() { const sess = getSession(); if (!sess || !sess.userId) return null; return getUsers().find(u => u.id === sess.userId) || null; }
function upsertCurrentUser(patch) {
  const u = currentUser(); if (!u) return null;
  const users = getUsers(); const idx = users.findIndex(x => x.id === u.id); if (idx === -1) return null;
  users[idx] = { ...users[idx], ...patch }; saveUsers(users); return users[idx];
}
function freshState() { return structuredClone(DEFAULT_STATE); }

function loadState() {
  try {
    const u = currentUser();
    if (u && u.state) {
      return {
        ...freshState(),
        ...u.state,
        mastery: { ...freshState().mastery, ...((u.state && u.state.mastery) || {}) },
        history: Array.isArray(u.state.history) ? u.state.history : []
      };
    }
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return freshState();
    const parsed = JSON.parse(raw);
    return {
      ...freshState(),
      ...parsed,
      mastery: { ...freshState().mastery, ...(parsed.mastery || {}) },
      history: Array.isArray(parsed.history) ? parsed.history : []
    };
  } catch (e) {
    return freshState();
  }
}

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  const u = currentUser();
  if (u) upsertCurrentUser({ state: JSON.parse(JSON.stringify(state)), role: state.role || u.role });
}

let state = loadState();

/* ============================================
   UTILITIES
   ============================================ */
function $(id) { return document.getElementById(id); }
function $all(sel, ctx = document) { return Array.from(ctx.querySelectorAll(sel)); }

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function pct(correct, total) {
  if (!total) return 0;
  return Math.round((correct / total) * 100);
}

function overallMastery() {
  const topics = Object.values(state.mastery);
  const correct = topics.reduce((s, t) => s + t.correct, 0);
  const total = topics.reduce((s, t) => s + t.total, 0);
  return { correct, total, percent: pct(correct, total) };
}

function topicName(topic) {
  const map = {
    'Anatomy': { en: 'Anatomy', ka: 'ანატომია' },
    'Molecular Biology': { en: 'Molecular Biology', ka: 'მოლეკულური ბიოლოგია' },
    'Chemistry': { en: 'Chemistry', ka: 'ქიმია' }
  };
  return tr(map[topic] || topic);
}

function subjectLabel(key) {
  const map = {
    'all': {en:'All subjects (mixed)', ka:'ყველა საგანი (შერეული)'},
    'anatomy': {en:'Biology: Anatomy', ka:'ბიოლოგია: ანატომია'},
    'molecular': {en:'Biology: Molecular Biology', ka:'ბიოლოგია: მოლეკულური ბიოლოგია'},
    'chemistry': {en:'Chemistry', ka:'ქიმია'}
  };
  return tr(map[key] || key);
}

function difficultyLabel(key) {
  const map = {
    'all': {en:'All levels', ka:'ყველა დონე'},
    'easy': {en:'Easy — Foundations', ka:'მარტივი — საფუძვლები'},
    'medium': {en:'Medium — Applied', ka:'საშუალო — გამოყენებითი'},
    'hard': {en:'Hard — Exam/Advanced', ka:'რთული — საგამოცდო/მოწინავე'}
  };
  return tr(map[key] || key);
}

function topicPercent(topic) {
  const t = state.mastery[topic];
  if (!t || !t.total) return 0;
  return pct(t.correct, t.total);
}

function getStrongestWeakest() {
  const entries = Object.entries(state.mastery).map(([name, v]) => ({
    name,
    percent: v.total ? pct(v.correct, v.total) : null,
    total: v.total
  }));
  const attempted = entries.filter(e => e.total > 0);
  if (attempted.length === 0) return { strongest: null, weakest: null };
  const sorted = [...attempted].sort((a, b) => b.percent - a.percent);
  return { strongest: sorted[0], weakest: sorted[sorted.length - 1] };
}

function locale() { return state.lang === 'ka' ? 'ka-GE' : 'en-US'; }

function formatDate(iso) {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString(locale(), { month: 'short', day: 'numeric', year: 'numeric' });
  } catch (e) { return ''; }
}

function todayLabel() {
  return new Date().toLocaleDateString(locale(), { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
}

function uid() { return Math.random().toString(36).slice(2, 10); }

function tKey(en, ka){ return state.lang === 'ka' ? ka : en; }

function showToast(msg) {
  const container = $('toastContainer');
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

function scrollToTopOfPage() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ============================================
   THEME
   ============================================ */
function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  saveState();
}

function initTheme() {
  applyTheme(state.theme || 'light');
  $('themeToggle').addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  });
}

/* ============================================
   NAVIGATION
   ============================================ */
const PAGES = ['dashboard', 'simulations', 'tests', 'formulas', 'coach', 'admin'];

function navigateTo(page) {
  if (!PAGES.includes(page)) page = 'dashboard';
  if (page === 'admin') {
    const u = currentUser();
    if (!u || !u.isAdmin) { showToast(state.lang==='ka'?'ადმინის გვერდი მხოლოდ ადმინისთვისაა.':'Admin page is for admin only.'); page = 'dashboard'; }
  }
  PAGES.forEach(p => {
    const section = $(`page-${p}`);
    if (section) section.classList.toggle('active', p === page);
  });
  $all('.nav-link[data-page], .nav-btn[data-page]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.page === page);
  });
  // close mobile nav
  const nav = $('mainNav'); if (nav) nav.classList.remove('open');
  const mt = $('mobileNavToggle'); if (mt) mt.setAttribute('aria-expanded', 'false');

  // page-specific refreshes
  if (page === 'dashboard') renderDashboard();
  if (page === 'simulations') renderSimulation();
  if (page === 'tests') renderQuestionBankPreview();
  if (page === 'formulas') renderFormulas();
  if (page === 'coach') renderCoach();
  if (page === 'admin') renderAdmin();

  // remember
  state.lastPage = page;
  saveState();
  scrollToTopOfPage();
}

/* ============================================
   AUTH & ADMIN
   ============================================ */
function setAuthError(id, msg) { const el = $(id); if (el) el.textContent = msg || ''; }
function showAuthModal(tab = 'signin') { $('authModal').classList.add('show'); switchAuthTab(tab); setAuthError('signInError',''); setAuthError('signUpError',''); }
function hideAuthModal() { $('authModal').classList.remove('show'); }
function switchAuthTab(tab) {
  const signin = tab !== 'signup';
  $('authTabSignIn').classList.toggle('active', signin);
  $('authTabSignUp').classList.toggle('active', !signin);
  $('signInForm').style.display = signin ? 'flex' : 'none';
  $('signUpForm').style.display = signin ? 'none' : 'flex';
}
function renderAuthArea() {
  const area = $('authArea');
  const u = currentUser();
  if (!u) {
    area.innerHTML = `<button class="btn btn-ghost btn-sm" id="openAuthBtn">${escapeHTML(t('auth.signIn'))}</button>`;
    $('openAuthBtn').addEventListener('click', () => showAuthModal('signin'));
  } else {
    const initial = (u.name || u.email || 'U').trim().charAt(0).toUpperCase();
    const roleLabel = u.isAdmin ? t('admin.admin') : (ROLE_CONFIG[u.role] ? tr(ROLE_CONFIG[u.role].label) : t('auth.guestUser'));
    area.innerHTML = `
      <div class="user-chip" id="userChip" title="${escapeHTML(u.email || '')}">
        <span class="user-avatar">${escapeHTML(initial)}</span>
        <span class="user-chip-name">${escapeHTML(u.name || u.email)}</span>
        <span class="user-chip-role">${escapeHTML(roleLabel)}</span>
      </div>
      <button class="btn btn-ghost btn-sm" id="logoutBtn">${escapeHTML(t('auth.signOut'))}</button>`;
    $('logoutBtn').addEventListener('click', handleLogout);
    $('userChip').addEventListener('click', () => { if (u.isAdmin) navigateTo('admin'); else showAuthModal('signin'); });
  }
  const adminBtn = $('adminNavBtn');
  if (adminBtn) adminBtn.style.display = (u && u.isAdmin) ? '' : 'none';
}
function handleLogout() {
  clearSession();
  state = loadState();
  renderAuthArea(); applyI18n();
  renderDashboard(); renderSimOrganList(); renderSimulation(); renderFormulas(); renderCoach(); renderQuestionBankPreview(); renderChat(); renderSuggestions();
  if (state.role) applyRole(state.role, { applyDefaults: false }); else applyDefaultFocusBanner();
  if (currentPage === 'admin') navigateTo('dashboard');
  showToast(state.lang==='ka' ? 'გასული ხარ ანგარიშიდან.' : 'Signed out.');
}
function handleSignInSubmit(e) {
  e.preventDefault();
  const email = $('signInEmail').value.trim().toLowerCase();
  const password = $('signInPassword').value;
  const user = findUserByEmail(email);
  if (!user || user.password !== password) { setAuthError('signInError', state.lang==='ka' ? 'არასწორი ელ. ფოსტა ან პაროლი.' : 'Incorrect email or password.'); return; }
  setSession(user.id);
  state = loadState();
  hideAuthModal(); renderAuthArea(); applyI18n();
  renderDashboard(); renderSimOrganList(); renderSimulation(); renderFormulas(); renderCoach(); renderQuestionBankPreview(); renderChat(); renderSuggestions();
  if (state.role) applyRole(state.role, { applyDefaults: false }); else { applyDefaultFocusBanner(); renderDashboard(); }
  showToast(state.lang==='ka' ? `მოგესალმები, ${user.name || user.email}!` : `Welcome, ${user.name || user.email}!`);
  if (user.isAdmin) renderAdmin();
}
function handleSignUpSubmit(e) {
  e.preventDefault();
  const name = $('signUpName').value.trim();
  const email = $('signUpEmail').value.trim().toLowerCase();
  const password = $('signUpPassword').value;
  const role = $('signUpRole').value || 'student';
  if (!name) { setAuthError('signUpError', state.lang==='ka' ? 'სახელი სავალდებულოა.' : 'Name is required.'); return; }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setAuthError('signUpError', state.lang==='ka' ? 'შეიყვანე სწორი ელ. ფოსტა.' : 'Enter a valid email.'); return; }
  if (!password || password.length < 6) { setAuthError('signUpError', state.lang==='ka' ? 'პაროლი მინიმუმ 6 სიმბოლო უნდა იყოს.' : 'Password must be at least 6 characters.'); return; }
  if (findUserByEmail(email)) { setAuthError('signUpError', state.lang==='ka' ? 'ამ ელ. ფოსტით ანგარიში უკვე არსებობს.' : 'An account with this email already exists.'); return; }
  const users = getUsers();
  const newUser = { id: uid(), name, email, password, role, isAdmin: false, createdAt: new Date().toISOString(), state: { ...JSON.parse(JSON.stringify(state)), role } };
  users.push(newUser); saveUsers(users); setSession(newUser.id);
  state = loadState();
  state.role = role; saveState();
  hideAuthModal(); renderAuthArea(); applyI18n();
  renderDashboard(); renderSimOrganList(); renderSimulation(); renderFormulas(); renderCoach(); renderQuestionBankPreview(); renderChat(); renderSuggestions();
  applyRole(role, { applyDefaults: true, toast: false });
  showToast(state.lang==='ka' ? 'ანგარიში შეიქმნა!' : 'Account created!');
}
function initAuth() {
  ensureAdminSeed();
  renderAuthArea();
  $('authTabSignIn').addEventListener('click', () => switchAuthTab('signin'));
  $('authTabSignUp').addEventListener('click', () => switchAuthTab('signup'));
  $('signInForm').addEventListener('submit', handleSignInSubmit);
  $('signUpForm').addEventListener('submit', handleSignUpSubmit);
  $('continueGuestBtn').addEventListener('click', () => { hideAuthModal(); if (!state.role) showRoleModal(); });
  $('authModal').addEventListener('click', (e) => { if (e.target === $('authModal')) hideAuthModal(); });
}
function renderAdmin() {
  const u = currentUser();
  const body = $('adminUsersBody'); const countEl = $('adminUserCount'); const account = $('adminAccountCard');
  if (!body) return;
  if (!u || !u.isAdmin) { body.innerHTML = `<tr><td colspan="6" class="admin-empty">${escapeHTML(state.lang==='ka'?'წვდომა მხოლოდ ადმინისთვისაა.':'Admin access only.')}</td></tr>`; if (countEl) countEl.textContent='—'; if (account) account.innerHTML=''; return; }
  const users = getUsers();
  if (countEl) countEl.textContent = state.lang==='ka' ? `${users.length} მომხმარებელი` : `${users.length} users`;
  body.innerHTML = users.map(user => {
    const mastery = user.state && user.state.mastery ? user.state.mastery : freshState().mastery;
    const totalQ = Object.values(mastery).reduce((a,m)=>a + (m.total||0),0);
    const correctQ = Object.values(mastery).reduce((a,m)=>a + (m.correct||0),0);
    const masteryPct = totalQ ? Math.round((correctQ/totalQ)*100) + '%' : '—';
    const tests = (user.state && Array.isArray(user.state.history)) ? user.state.history.length : 0;
    const isYou = user.id === u.id;
    const roleLabel = user.isAdmin ? t('admin.admin') : (ROLE_CONFIG[user.role] ? tr(ROLE_CONFIG[user.role].label) : '—');
    return `<tr>
      <td><div style="font-weight:600;color:var(--ink);">${escapeHTML(user.name || '—')}</div>${isYou ? `<span class="admin-badge you">${escapeHTML(t('admin.you'))}</span>` : ''}</td>
      <td>${escapeHTML(user.email || '—')}</td>
      <td><span class="admin-badge ${user.isAdmin ? 'admin' : ''}">${escapeHTML(roleLabel)}</span></td>
      <td>${tests}</td><td>${masteryPct}</td>
      <td><div class="admin-actions">
        <button class="btn btn-ghost btn-xs" data-admin-reset="${user.id}">${escapeHTML(t('admin.reset'))}</button>
        ${(!user.isAdmin ? `<button class="btn btn-ghost btn-xs btn-danger" data-admin-delete="${user.id}">${escapeHTML(t('admin.delete'))}</button>` : '')}
      </div></td></tr>`;
  }).join('') || `<tr><td colspan="6" class="admin-empty">${escapeHTML(t('admin.noUsers'))}</td></tr>`;
  $all('[data-admin-reset]', body).forEach(btn => btn.addEventListener('click', () => {
    const id = btn.getAttribute('data-admin-reset'); if (!confirm(t('admin.confirmReset'))) return;
    const users = getUsers(); const idx = users.findIndex(x=>x.id===id); if (idx===-1) return;
    users[idx].state = { ...freshState(), role: users[idx].role || null, theme: state.theme, lang: state.lang };
    saveUsers(users); if (currentUser() && currentUser().id === id) { state = loadState(); renderDashboard(); renderCoach(); renderQuestionBankPreview(); }
    renderAdmin(); showToast(state.lang==='ka' ? 'პროგრესი განულდა.' : 'Progress reset.');
  }));
  $all('[data-admin-delete]', body).forEach(btn => btn.addEventListener('click', () => {
    const id = btn.getAttribute('data-admin-delete'); if (!confirm(t('admin.confirmDelete'))) return;
    saveUsers(getUsers().filter(x => x.id !== id));
    renderAdmin(); showToast(state.lang==='ka' ? 'მომხმარებელი წაიშალა.' : 'User deleted.');
  }));
  if (account) {
    const sessUser = currentUser(); const created = sessUser && sessUser.createdAt ? formatDate(sessUser.createdAt) : '—';
    account.innerHTML = `
      <div class="admin-account-row"><span>${escapeHTML(t('admin.thName'))}</span><span>${escapeHTML(sessUser.name||'—')}</span></div>
      <div class="admin-account-row"><span>${escapeHTML(t('admin.thEmail'))}</span><span>${escapeHTML(sessUser.email||'—')}</span></div>
      <div class="admin-account-row"><span>${escapeHTML(t('admin.thRole'))}</span><span>${escapeHTML(t('admin.admin'))}</span></div>
      <div class="admin-account-row"><span>${escapeHTML(state.lang==='ka'?'შექმნილია':'Created')}</span><span>${escapeHTML(created)}</span></div>
      <div style="margin-top:8px; display:flex; gap:8px; flex-wrap:wrap;">
        <button class="btn btn-ghost btn-sm" id="adminGoDash">${escapeHTML(t('nav.dashboard'))}</button>
        <button class="btn btn-danger btn-sm" id="adminLogoutBtn">${escapeHTML(t('auth.signOut'))}</button>
      </div>`;
    $('adminGoDash').addEventListener('click', () => navigateTo('dashboard'));
    $('adminLogoutBtn').addEventListener('click', handleLogout);
  }
}

function initNav() {
  $all('.nav-link[data-page], .nav-btn[data-page]').forEach(btn => {
    btn.addEventListener('click', () => navigateTo(btn.dataset.page));
  });

  $('brandHome').addEventListener('click', () => navigateTo('dashboard'));
  $('brandHome').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); navigateTo('dashboard'); }
  });

  $('mobileNavToggle').addEventListener('click', () => {
    const nav = $('mainNav');
    const isOpen = nav.classList.toggle('open');
    $('mobileNavToggle').setAttribute('aria-expanded', String(isOpen));
  });

  // Generic data-goto handlers
  document.addEventListener('click', (e) => {
    const target = e.target.closest('[data-goto]');
    if (target) {
      const page = target.getAttribute('data-goto');
      if (PAGES.includes(page)) navigateTo(page);
    }
  });

  // Dashboard quick link
  $('dashGoTests').addEventListener('click', () => navigateTo('tests'));
}

/* ============================================
   ROLE / PROFILE
   ============================================ */
const ROLE_CONFIG = {
  student: {
    label: { en: 'Student', ka: 'მოსწავლე' },
    labelNative: 'მოსწავლე',
    defaultDifficulty: 'easy',
    timed: false,
    questionCount: '5',
    focusKicker: { en: 'Recommended for you, student', ka: 'რეკომენდებულია შენთვის, მოსწავლე' },
    focusTitle: { en: 'Build your foundation, one concept at a time.', ka: 'ააშენე მყარი საფუძველი — ნაბიჯ-ნაბიჯ.' },
    focusText: { en: 'Start with an organ simulation to see biology in action, then try a short practice test to check your understanding. Explanations are written to be clear and visual.', ka: 'დაიწყე ორგანოს სიმულაციით, რომ ბიოლოგია მოქმედებაში ნახო, შემდეგ სცადე მოკლე ტესტი. ახსნა მარტივი და ვიზუალურია.' },
    focusBtn: { en: 'Explore a simulation', ka: 'სიმულაციის ნახვა' },
    focusGoto: 'simulations',
    dashLead: { en: 'Learn with visual explanations, explore living systems, and build confidence step by step. Everything is paced for solid understanding.', ka: 'ისწავლე ვიზუალური ახსნა-განმარტებით, გამოიკვლიე ცოცხალი სისტემები და აიმაღლე თავდაჯერება ნაბიჯ-ნაბიჯ.' },
    planName: { en: 'Student plan', ka: 'მოსწავლის გეგმა' }
  },
  applicant: {
    label: { en: 'Exam Applicant', ka: 'აბიტურიენტი' },
    labelNative: 'აბიტურიენტი',
    defaultDifficulty: 'hard',
    timed: true,
    questionCount: '10',
    focusKicker: { en: 'Recommended for you, applicant', ka: 'რეკომენდებულია შენთვის, აბიტურიენტო' },
    focusTitle: { en: "Train like it's exam day — and fix weak spots fast.", ka: 'ივარჯიშე ისე, როგორც გამოცდაზე — და სწრაფად გააძლიერე სუსტი მხარეები.' },
    focusText: { en: 'Use timed, exam-style tests, review explanations, and follow a focused plan that targets your lowest-scoring topics and key formulas.', ka: 'გამოიყენე დროიანი, საგამოცდო სტილის ტესტები, გადახედე ახსნა-განმარტებებს და მიჰყევი გეგმას, რომელიც შენს სუსტ თემებზეა მორგებული.' },
    focusBtn: { en: 'Start an exam-style test', ka: 'საგამოცდო ტესტის დაწყება' },
    focusGoto: 'tests',
    dashLead: { en: 'Prepare with exam-style questions, timed practice, and targeted review. Your weak areas automatically shape your study plan.', ka: 'მოემზადე საგამოცდო კითხვებით, დროიანი პრაქტიკით და მიზანმიმართული გამეორებით. სუსტი თემები ავტომატურად აყალიბებს შენს გეგმას.' },
    planName: { en: 'Applicant plan', ka: 'აბიტურიენტის გეგმა' }
  },
  teacher: {
    label: { en: 'Teacher', ka: 'მასწავლებელი' },
    labelNative: 'მასწავლებელი',
    defaultDifficulty: 'all',
    timed: false,
    questionCount: '10',
    focusKicker: { en: 'Recommended for you, teacher', ka: 'რეკომენდებულია შენთვის, მასწავლებელო' },
    focusTitle: { en: 'Ready-to-use materials for class and assessment.', ka: 'გაკვეთილისა და შეფასებისთვის მზა მასალები.' },
    focusText: { en: 'Browse the question bank by subject and difficulty, use simulations for demonstrations, and review topic readiness at a glance.', ka: 'დაათვალიერე კითხვების ბანკი საგნისა და სირთულის მიხედვით, გამოიყენე სიმულაციები დემონსტრაციისთვის და ნახე თემების მზადყოფნა.' },
    focusBtn: { en: 'Browse question bank', ka: 'კითხვების ბანკის ნახვა' },
    focusGoto: 'tests',
    dashLead: { en: 'Access ready-to-use questions, interactive demonstrations, and clear topic coverage to support your lessons and assessments.', ka: 'მიიღე წვდომა მზა კითხვებზე, ინტერაქტიულ დემონსტრაციებსა და თემების დაფარვაზე — გაკვეთილებისა და შეფასებისთვის.' },
    planName: { en: 'Teacher plan', ka: 'მასწავლებლის გეგმა' }
  }
};

function tr(obj) {
  if (obj == null) return '';
  if (typeof obj === 'string') return obj;
  const lang = state.lang || 'en';
  return obj[lang] || obj.en || '';
}

function getRole() {
  return state.role && ROLE_CONFIG[state.role] ? state.role : 'student';
}

function getRoleConfig() {
  return ROLE_CONFIG[getRole()];
}

function applyRole(role, options = {}) {
  state.role = role;
  saveState();
  const cfg = ROLE_CONFIG[role];
  $('rolePillLabel').textContent = tr(cfg.label);

  // mark selection in modal
  $all('.role-card[data-role]').forEach(card => {
    card.classList.toggle('selected', card.dataset.role === role);
  });

  // Apply role defaults to test setup (only when explicitly switching or first time)
  if (options.applyDefaults) {
    $('testDifficulty').value = cfg.defaultDifficulty;
    $('testCount').value = cfg.questionCount;
    $('testTimedToggle').checked = cfg.timed;
    renderQuestionBankPreview();
  }

  // Update role-aware copy
  $('dashLead').textContent = tr(cfg.dashLead);
  $('focusBannerKicker').textContent = tr(cfg.focusKicker);
  $('focusBannerTitle').textContent = tr(cfg.focusTitle);
  $('focusBannerText').textContent = tr(cfg.focusText);
  $('focusBannerBtn').textContent = tr(cfg.focusBtn);
  $('focusBannerBtn').onclick = () => navigateTo(cfg.focusGoto);
  $('planRoleTag').textContent = tr(cfg.planName);
  const roleLower = tr(cfg.label).toLowerCase();
  $('planSubtitle').textContent = state.lang === 'ka'
    ? `სტრუქტურირებული გეგმა შენი როლის (${roleLower}) და სუსტი თემების მიხედვით.`
    : `A structured roadmap tailored to your role (${roleLower}) and weak areas.`;

  // Teacher-specific hint
  const qbpSub = $('qbpSub');
  if (role === 'teacher') {
    qbpSub.textContent = state.lang === 'ka'
      ? 'შერჩეული კითხვების ნიმუში. მასწავლებელს შეუძლია გამოიყენოს საკლასო აქტივობისთვის, დავალებისთვის ან შეფასებისთვის.'
      : 'A sample of questions matching your filters. Use this as a ready-to-use question bank for class activities, homework, or assessment.';
  } else if (role === 'applicant') {
    qbpSub.textContent = state.lang === 'ka'
      ? 'შერჩეული კითხვები. ფოკუსირდი რთულებზე და დროიან პრაქტიკაზე გამოცდისთვის მომზადების გასაძლიერებლად.'
      : 'Questions matching your filters. Focus on harder items and timed practice to build exam readiness.';
  } else {
    qbpSub.textContent = state.lang === 'ka'
      ? 'შერჩეული კითხვების ნიმუში. დაიწყე მარტივით და თანდათან გაართულე.'
      : 'A sample of questions matching your filters. Start with easier items and build up as you gain confidence.';
  }

  renderDashboard();
  renderCoach();

  if (options.closeModal) {
    hideRoleModal();
  }
  if (options.toast) {
    showToast(state.lang === 'ka' ? `პროფილი: ${tr(cfg.label)}` : `Profile set to ${tr(cfg.label)}`);
  }
}

function showRoleModal() {
  $('roleModal').classList.add('show');
}

function hideRoleModal() {
  // only allow closing if a role is chosen
  if (!state.role) {
    showToast(state.lang==='ka'?'გასაგრძელებლად აირჩიე პროფილი.':'Please choose a profile to continue.');
    return;
  }
  $('roleModal').classList.remove('show');
}

function initRole() {
  // Role card clicks
  $all('.role-card[data-role]').forEach(card => {
    card.addEventListener('click', () => {
      const role = card.dataset.role;
      const isFirst = !state.role;
      applyRole(role, { applyDefaults: true, closeModal: true, toast: !isFirst });
    });
  });

  $('openRoleSwitcher').addEventListener('click', () => {
    // allow opening even if chosen
    $all('.role-card[data-role]').forEach(card => {
      card.classList.toggle('selected', card.dataset.role === state.role);
    });
    $('roleModal').classList.add('show');
  });

  // Click outside modal to close (only if role already set)
  $('roleModal').addEventListener('click', (e) => {
    if (e.target === $('roleModal') && state.role) {
      $('roleModal').classList.remove('show');
    }
  });

  // Initial role
  if (state.role && ROLE_CONFIG[state.role]) {
    applyRole(state.role, { applyDefaults: false });
  } else {
    // Show onboarding
    // Set sensible defaults in UI but don't lock a role
    $('rolePillLabel').textContent = state.lang==='ka' ? 'აირჩიე პროფილი' : 'Choose profile';
    showRoleModal();
    // apply student defaults behind the scenes for UI consistency
    $('testDifficulty').value = 'easy';
    $('testCount').value = '5';
    $('testTimedToggle').checked = false;
  }
}

/* ============================================
   DASHBOARD
   ============================================ */
function renderDashboard() {
  $('dateBadge').textContent = todayLabel();

  const overall = overallMastery();
  $('statMastery').textContent = overall.total ? `${overall.percent}%` : '0%';
  $('statMasteryNote').textContent = overall.total
    ? (state.lang === 'ka' ? `${overall.total} პასუხგაცემილ კითხვაზე დაყრდნობით` : `Based on ${overall.total} answered question${overall.total === 1 ? '' : 's'}`)
    : t('dash.statMasteryNote');

  $('statTests').textContent = String(state.history.length);
  $('statTestsNote').textContent = state.history.length === 1
    ? (state.lang === 'ka' ? '1 ტესტი დასრულებულია' : '1 test completed')
    : (state.lang === 'ka' ? 'ყველა საგანში' : 'Across all subjects');

  const { strongest, weakest } = getStrongestWeakest();
  $('statStrong').textContent = strongest ? topicName(strongest.name) : '—';
  $('statStrongNote').textContent = strongest ? (state.lang === 'ka' ? `${strongest.percent}% სიზუსტე` : `${strongest.percent}% accuracy`) : t('dash.statStrongNote');
  $('statWeak').textContent = weakest ? topicName(weakest.name) : '—';
  $('statWeakNote').textContent = weakest ? (state.lang === 'ka' ? `${weakest.percent}% სიზუსტე — აქ გაამახვილე ყურადღება` : `${weakest.percent}% accuracy — focus here`) : t('dash.statWeakNote');

  renderMasteryList();
  renderRecentResults();
}

function renderMasteryList() {
  const container = $('masteryList');
  const topics = [
    { name: 'Anatomy', color: 'teal', note: {en:'Organs, systems, physiology', ka:'ორგანოები, სისტემები, ფიზიოლოგია'} },
    { name: 'Molecular Biology', color: 'violet', note: {en:'DNA/RNA, proteins, enzymes', ka:'დნმ/რნმ, ცილები, ფერმენტები'} },
    { name: 'Chemistry', color: 'amber', note: {en:'Equations, pH, stoichiometry', ka:'განტოლებები, pH, სტექიომეტრია'} }
  ];

  container.innerHTML = topics.map(t => {
    const m = state.mastery[t.name] || { correct: 0, total: 0 };
    const p = m.total ? pct(m.correct, m.total) : 0;
    const meta = m.total ? `${m.correct}/${m.total} ${state.lang==='ka'?'სწორი':'correct'}` : (state.lang==='ka'?'ჯერ არ გაქვს მცდელობა':'No attempts yet');
    return `
      <div class="mastery-row">
        <div class="mastery-row-top">
          <div>
            <div class="mastery-name">${escapeHTML(topicName(t.name))}</div>
            <div class="mastery-meta">${escapeHTML(tr(t.note))} · ${escapeHTML(meta)}</div>
          </div>
          <div class="mastery-val">${p}%</div>
        </div>
        <div class="mastery-bar" aria-label="${escapeHTML(topicName(t.name))} ${p}%">
          <div class="mastery-fill ${t.color}" style="width:${p}%"></div>
        </div>
      </div>
    `;
  }).join('');
}

function renderRecentResults() {
  const container = $('recentResults');
  if (!state.history.length) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon" aria-hidden="true">🧪</div>
        <h3>${escapeHTML(t('dash.noTestsTitle'))}</h3>
        <p>${escapeHTML(t('dash.noTestsDesc'))}</p>
        <button class="btn btn-primary btn-sm" data-goto="tests">${escapeHTML(t('dash.startPractice'))}</button>
      </div>
    `;
    return;
  }

  const items = [...state.history].slice(-5).reverse();
  container.innerHTML = items.map(r => {
    const scoreClass = r.percent >= 75 ? 'good' : r.percent >= 50 ? 'mid' : 'low';
    const sLabel = subjectLabel(r.subject || 'all');
    const dLabel = difficultyLabel(r.difficulty || 'all');
    // find weakest topic in that attempt
    let weakNote = '';
    if (r.breakdown) {
      const entries = Object.entries(r.breakdown).filter(([, v]) => v.total > 0);
      if (entries.length) {
        entries.sort((a, b) => (a[1].correct / a[1].total) - (b[1].correct / b[1].total));
        const [weakName, weakVal] = entries[0];
        weakNote = `${topicName(weakName)}: ${pct(weakVal.correct, weakVal.total)}%`;
      }
    }
    return `
      <div class="result-row">
        <div class="result-score-pill ${scoreClass}">${r.percent}%</div>
        <div class="result-main">
          <div class="result-title">${escapeHTML(sLabel)} · ${escapeHTML(dLabel)}</div>
          <div class="result-meta">${formatDate(r.date)} · ${r.correct}/${r.total} ${state.lang==='ka'?'სწორი':'correct'}${r.timed ? (state.lang==='ka'?' · დროიანი':' · Timed') : ''}</div>
        </div>
        <div class="result-topic-bar">
          <div class="result-topic-label"><span>${state.lang==='ka'?'ქულა':'Score'}</span><span>${r.percent}%</span></div>
          <div class="mini-bar"><div class="mini-bar-fill" style="width:${r.percent}%"></div></div>
          ${weakNote ? `<div class="result-meta" style="margin-top:6px;">${state.lang==='ka'?'გასაუმჯობესებელი:':'Needs work:'} ${escapeHTML(weakNote)}</div>` : ''}
        </div>
      </div>
    `;
  }).join('');
}

/* ============================================
   SIMULATIONS
   ============================================ */
let currentSimId = 'heart';

function initSimulations() {
  renderSimOrganList();
  $('simResetBtn').addEventListener('click', () => {
    resetSimulation(currentSimId);
    renderSimulation();
    showToast(state.lang==='ka'?'სიმულაცია საწყის მდგომარეობაზე დაბრუნდა.':'Simulation reset to defaults.');
  });
}

function renderSimOrganList() {
  const container = $('simOrganList');
  const sims = Object.values(SIMULATIONS);
  container.innerHTML = sims.map(sim => {
    const L = getSimLocale(sim);
    return `
    <button class="sim-organ-btn ${sim.id === currentSimId ? 'active' : ''}" data-sim="${sim.id}">
      <span class="sim-organ-btn-icon" aria-hidden="true">${sim.icon}</span>
      <span class="sim-organ-btn-text">
        <span class="sim-organ-btn-name">${escapeHTML(L.name)}</span>
        <span class="sim-organ-btn-sys">${escapeHTML(L.system)}</span>
      </span>
    </button>
  `;
  }).join('');

  $all('.sim-organ-btn[data-sim]', container).forEach(btn => {
    btn.addEventListener('click', () => {
      currentSimId = btn.dataset.sim;
      renderSimOrganList();
      renderSimulation();
    });
  });
}

function getSimValues(sim) {
  const values = {};
  sim.controls.forEach(c => {
    const el = $(`sim-ctrl-${c.id}`);
    values[c.id] = el ? parseFloat(el.value) : c.value;
  });
  return values;
}

function resetSimulation(simId) {
  const sim = SIMULATIONS[simId];
  sim.controls.forEach(c => {
    const el = $(`sim-ctrl-${c.id}`);
    if (el) {
      el.value = c.value;
      syncRangeStyle(el);
      const out = $(`sim-val-${c.id}`);
      if (out) out.textContent = formatControlValue(c, c.value);
    }
  });
}

function formatControlValue(control, value) {
  const v = Number(value);
  if (control.step < 1) return v.toFixed(1) + control.unit;
  return Math.round(v) + control.unit;
}

function syncRangeStyle(input) {
  const min = parseFloat(input.min);
  const max = parseFloat(input.max);
  const val = parseFloat(input.value);
  const pct = ((val - min) / (max - min)) * 100;
  input.style.setProperty('--pct', pct + '%');
}

function getSimLocale(sim) {
  const ka = (state.lang === 'ka' && SIM_TEXT.ka[sim.id]) ? SIM_TEXT.ka[sim.id] : null;
  return {
    name: ka ? ka.name : sim.name,
    system: ka ? ka.system : sim.system,
    description: ka ? ka.description : sim.description,
    controls: sim.controls.map((c, i) => {
      const kc = ka && ka.controls && ka.controls[i] ? ka.controls[i] : null;
      return { ...c, label: kc ? kc.label : c.label, left: kc ? kc.left : c.left, right: kc ? kc.right : c.right, hint: kc ? kc.hint : c.hint };
    }),
    concepts: ka ? ka.concepts : sim.concepts
  };
}

function renderSimulation() {
  const sim = SIMULATIONS[currentSimId];
  if (!sim) return;
  const L = getSimLocale(sim);

  $('simOrganSystem').textContent = L.system;
  $('simOrganTitle').textContent = L.name;
  $('simOrganDesc').textContent = L.description;

  // Controls
  const controlsContainer = $('simControls');
  controlsContainer.innerHTML = L.controls.map(c => `
    <div class="control-group">
      <div class="control-label-row">
        <label class="control-label" for="sim-ctrl-${c.id}">${escapeHTML(c.label)}</label>
        <span class="control-value" id="sim-val-${c.id}">${escapeHTML(formatControlValue(c, c.value))}</span>
      </div>
      <input type="range" class="control-range" id="sim-ctrl-${c.id}" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.value}" aria-label="${escapeHTML(c.label)}">
      <div class="control-ticks"><span>${escapeHTML(c.left)}</span><span>${escapeHTML(c.right)}</span></div>
      <p class="control-hint">${escapeHTML(c.hint)}</p>
    </div>
  `).join('');

  // Attach listeners and sync styles
  sim.controls.forEach(c => {
    const el = $(`sim-ctrl-${c.id}`);
    syncRangeStyle(el);
    el.addEventListener('input', () => {
      syncRangeStyle(el);
      $(`sim-val-${c.id}`).textContent = formatControlValue(c, el.value);
      updateSimulationOutputs();
    });
  });

  // Concepts
  $('simConceptTags').innerHTML = L.concepts.map(c => `<span class="concept-tag">${escapeHTML(c)}</span>`).join('');

  // Initial draw
  updateSimulationOutputs();
}

function updateSimulationOutputs() {
  const sim = SIMULATIONS[currentSimId];
  const values = getSimValues(sim);
  const r = sim.compute(values);
  const ka = (state.lang === 'ka' && SIM_TEXT.ka[sim.id]) ? SIM_TEXT.ka[sim.id] : null;

  // Readouts
  let readouts = sim.readouts(values, r);
  if (ka && ka.readoutLabels) {
    readouts = readouts.map((item, i) => {
      const label = ka.readoutLabels[i] || item.label;
      const unit = (ka.readoutUnits && ka.readoutUnits[i]) || item.unit;
      let note = item.note;
      // map known notes
      if (sim.id === 'heart' && ka.notes) {
        if (i===0) note = ka.notes.hr(r);
        if (i===1) note = ka.notes.co(r);
        if (i===2) note = ka.notes.oxy(r);
        if (i===3) note = ka.notes.bp(r);
      } else if (sim.id === 'lungs' && ka.notes) {
        if (i===0) note = ka.notes.br(values);
        if (i===1) note = ka.notes.vent(r);
        if (i===2) note = ka.notes.oxy(r);
        if (i===3) note = ka.notes.gas(r);
      } else if (sim.id === 'kidney' && ka.notes) {
        if (i===0) note = ka.notes.gfr(r);
        if (i===1) note = ka.notes.adh(r);
        if (i===2) note = ka.notes.water(r);
        if (i===3) note = ka.notes.urine(r);
      } else if (sim.id === 'digestion' && ka.notes) {
        if (i===0) note = ka.notes.pepsin(r);
        if (i===1) note = ka.notes.protein(r);
        if (i===2) note = ka.notes.carb(r);
        if (i===3) note = ka.notes.empty(r);
      } else if (sim.id === 'enzyme' && ka.notes) {
        if (i===0) note = ka.notes.rate(r);
        if (i===1) note = ka.notes.structure(r);
        if (i===2) note = ka.notes.products(r);
        if (i===3) note = ka.notes.collisions(values);
      } else if (sim.id === 'neuron' && ka.notes) {
        if (i===0) note = ka.notes.mem(r);
        if (i===1) note = ka.notes.status(r, values);
        if (i===2) note = ka.notes.speed(r);
        if (i===3) note = ka.notes.freq(r);
      }
      return { ...item, label, unit, note };
    });
  }
  $('simReadouts').innerHTML = readouts.map(item => `
    <div class="readout-card">
      <div class="readout-label"><span>${escapeHTML(item.label)}</span></div>
      <div class="readout-value">${escapeHTML(String(item.value))}<span class="readout-unit">${escapeHTML(item.unit)}</span></div>
      <div class="readout-bar"><div class="readout-bar-fill ${item.tone === 'amber' ? 'amber' : item.tone === 'rose' ? 'rose' : ''}" style="width:${Math.max(0, Math.min(100, item.bar))}%"></div></div>
      <div class="readout-note">${escapeHTML(item.note)}</div>
    </div>
  `).join('');

  // State
  let st = sim.state(values, r);
  if (ka && ka.states) {
    // map by tone+original logic heuristically
    if (sim.id==='heart') {
      if (values.activity > 70) st = { label: ka.states.high, tone: 'amber' };
      else if (values.hydration < 55) st = { label: ka.states.lowVol, tone: 'rose' };
      else if (values.activity > 35) st = { label: ka.states.moderate, tone: 'teal' };
      else st = { label: ka.states.rest, tone: 'teal' };
    } else if (sim.id==='lungs') {
      if (values.airway < 50) st = { label: ka.states.constr, tone: 'rose' };
      else if (values.breathRate > 24) st = { label: ka.states.rapid, tone: 'amber' };
      else if (values.breathRate < 10) st = { label: ka.states.slow, tone: 'amber' };
      else st = { label: ka.states.normal, tone: 'teal' };
    } else if (sim.id==='kidney') {
      if (values.hydration < 40) st = { label: ka.states.dehyd, tone: 'rose' };
      else if (values.bloodPressure < 70) st = { label: ka.states.low, tone: 'amber' };
      else if (values.hydration > 85) st = { label: ka.states.hydrated, tone: 'teal' };
      else st = { label: ka.states.balanced, tone: 'teal' };
    } else if (sim.id==='digestion') {
      if (r.pepsinActivity < 40) st = { label: ka.states.low, tone: 'rose' };
      else if (values.mealType > 70) st = { label: ka.states.protein, tone: 'amber' };
      else st = { label: ka.states.active, tone: 'teal' };
    } else if (sim.id==='enzyme') {
      if (r.denatured > 70) st = { label: ka.states.den, tone: 'rose' };
      else if (r.rate > 70) st = { label: ka.states.opt, tone: 'teal' };
      else if (values.substrate < 20) st = { label: ka.states.sub, tone: 'amber' };
      else st = { label: ka.states.subopt, tone: 'amber' };
    } else if (sim.id==='neuron') {
      if (!r.firing) st = { label: ka.states.rest, tone: 'amber' };
      else if (values.myelin > 70) st = { label: ka.states.fast, tone: 'teal' };
      else st = { label: ka.states.fire, tone: 'teal' };
    }
  }
  const pill = $('simStatePill');
  pill.textContent = st.label;
  pill.className = 'state-pill ' + (st.tone === 'amber' ? 'amber' : st.tone === 'rose' ? 'rose' : '');

  // Explanation
  $('simExplanation').innerHTML = (ka && ka.explain) ? ka.explain(values, r) : sim.explain(values, r);

  // Visual
  $('simVisual').innerHTML = getSimSVG(currentSimId, values, r);
}

/* ============================================
   SIMULATION SVGs
   ============================================ */
function getSimSVG(simId, values, r) {
  if (simId === 'heart') return heartSVG(values, r);
  if (simId === 'lungs') return lungsSVG(values, r);
  if (simId === 'kidney') return kidneySVG(values, r);
  if (simId === 'digestion') return digestionSVG(values, r);
  if (simId === 'enzyme') return enzymeSVG(values, r);
  if (simId === 'neuron') return neuronSVG(values, r);
  return '';
}

function heartSVG(values, r) {
  // pulse speed based on HR
  const dur = Math.max(0.35, 60 / Math.max(40, r.hr)); // seconds per beat
  const pump = Math.max(1.02, 1.02 + (r.hr - 60) / 400);
  const flowOpacity = Math.min(1, 0.35 + r.cardiacOutput / 25);
  const flowDash = Math.max(4, 16 - r.cardiacOutput * 0.4);
  const color = r.oxygenDelivery < 65 ? '#D96C7A' : (r.hr > 140 ? '#D89B2B' : '#D96C7A');
  const artery = '#D96C7A';
  const vein = '#6C8FD9';
  return `
<svg viewBox="0 0 420 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Heart simulation showing heartbeat and blood flow">
  <defs>
    <style>
      .heart-pulse { transform-origin: 210px 165px; animation: heartPulse ${dur.toFixed(2)}s ease-in-out infinite; }
      @keyframes heartPulse {
        0%, 100% { transform: scale(1); }
        15% { transform: scale(${pump.toFixed(3)}); }
        30% { transform: scale(0.99); }
        45% { transform: scale(${(1 + (pump-1)*0.6).toFixed(3)}); }
        60% { transform: scale(1); }
      }
      .flow-line { stroke-dasharray: 10 ${flowDash.toFixed(1)}; animation: flowMove ${(1.8 - Math.min(1.2, r.cardiacOutput/20)).toFixed(2)}s linear infinite; }
      .flow-line-rev { stroke-dasharray: 10 ${flowDash.toFixed(1)}; animation: flowMoveRev ${(1.8 - Math.min(1.2, r.cardiacOutput/20)).toFixed(2)}s linear infinite; }
      @keyframes flowMove { to { stroke-dashoffset: -100; } }
      @keyframes flowMoveRev { to { stroke-dashoffset: 100; } }
    </style>
    <linearGradient id="heartGrad" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0%" stop-color="#E98996"/>
      <stop offset="100%" stop-color="#D46A79"/>
    </linearGradient>
  </defs>

  <!-- Labels / vessels out -->
  <text x="210" y="26" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="11" fill="#7C8A9A">To body (oxygenated)</text>
  <path d="M240 42 C250 30, 290 30, 320 55" fill="none" stroke="${artery}" stroke-width="10" stroke-linecap="round" opacity="0.25"/>
  <path d="M240 42 C250 30, 290 30, 320 55" fill="none" stroke="${artery}" stroke-width="3" class="flow-line" opacity="${flowOpacity}"/>

  <text x="345" y="88" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="11" fill="#7C8A9A">From lungs</text>
  <path d="M340 95 C320 100, 290 105, 265 120" fill="none" stroke="${artery}" stroke-width="8" stroke-linecap="round" opacity="0.25"/>
  <path d="M340 95 C320 100, 290 105, 265 120" fill="none" stroke="${artery}" stroke-width="2.5" class="flow-line-rev" opacity="${flowOpacity}"/>

  <text x="72" y="88" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="11" fill="#7C8A9A">To lungs</text>
  <path d="M80 95 C100 100, 130 105, 155 120" fill="none" stroke="${vein}" stroke-width="8" stroke-linecap="round" opacity="0.25"/>
  <path d="M80 95 C100 100, 130 105, 155 120" fill="none" stroke="${vein}" stroke-width="2.5" class="flow-line" opacity="${flowOpacity}"/>

  <text x="210" y="330" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="11" fill="#7C8A9A">From body (deoxygenated)</text>
  <path d="M180 292 C170 305, 130 312, 95 300" fill="none" stroke="${vein}" stroke-width="10" stroke-linecap="round" opacity="0.25"/>
  <path d="M180 292 C170 305, 130 312, 95 300" fill="none" stroke="${vein}" stroke-width="3" class="flow-line-rev" opacity="${flowOpacity}"/>

  <!-- Heart body -->
  <g class="heart-pulse">
    <!-- outer heart shape -->
    <path d="M210 285 C210 285 105 225 105 155 C105 115 135 90 170 90 C190 90 205 100 210 115 C215 100 230 90 250 90 C285 90 315 115 315 155 C315 225 210 285 210 285 Z"
      fill="url(#heartGrad)" stroke="#C45E6E" stroke-width="2.5"/>

    <!-- chambers divider -->
    <line x1="210" y1="108" x2="210" y2="258" stroke="#B44F60" stroke-width="2" opacity="0.7"/>
    <line x1="130" y1="165" x2="290" y2="165" stroke="#B44F60" stroke-width="2" opacity="0.7"/>

    <!-- chamber highlights -->
    <path d="M135 120 C135 110 150 100 170 100 C185 100 198 108 204 120 L204 158 L135 158 Z" fill="#F2A7B3" opacity="0.55"/>
    <path d="M216 120 C222 108 235 100 250 100 C270 100 285 110 285 120 L285 158 L216 158 Z" fill="#F2A7B3" opacity="0.55"/>
    <path d="M135 172 L204 172 L204 235 C185 250 165 260 150 245 C135 225 130 200 135 172 Z" fill="#E88F9D" opacity="0.45"/>
    <path d="M216 172 L285 172 C290 200 285 225 270 245 C255 260 235 250 216 235 Z" fill="#D97C8B" opacity="0.45"/>

    <!-- vessel stubs -->
    <rect x="170" y="55" width="22" height="45" rx="6" fill="#D96C7A" stroke="#C45E6E" stroke-width="1.5"/>
    <rect x="228" y="45" width="22" height="55" rx="6" fill="#D96C7A" stroke="#C45E6E" stroke-width="1.5"/>
    <rect x="135" y="72" width="18" height="35" rx="5" fill="#7E9BD6" stroke="#6A87C2" stroke-width="1.5"/>
    <rect x="267" y="72" width="18" height="35" rx="5" fill="#D96C7A" stroke="#C45E6E" stroke-width="1.5"/>

    <!-- labels inside -->
    <text x="170" y="145" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" font-weight="700" fill="#8A3A49">RA</text>
    <text x="250" y="145" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" font-weight="700" fill="#8A3A49">LA</text>
    <text x="170" y="205" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" font-weight="700" fill="#7A2F3E">RV</text>
    <text x="250" y="205" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" font-weight="700" fill="#7A2F3E">LV</text>
  </g>

  <!-- heartbeat line -->
  <g transform="translate(70, 300)">
    <rect x="0" y="0" width="280" height="34" rx="8" fill="rgba(255,255,255,0.7)" stroke="#E3E9EF"/>
    <polyline points="10,20 40,20 55,20 65,8 75,28 85,6 95,20 130,20 150,20 160,8 170,28 180,6 190,20 240,20 270,20"
      fill="none" stroke="#D96C7A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <animate attributeName="opacity" values="1;0.4;1" dur="${dur.toFixed(2)}s" repeatCount="indefinite"/>
    </polyline>
    <text x="252" y="13" font-family="DM Sans, sans-serif" font-size="9" fill="#7C8A9A">${r.hr} bpm</text>
  </g>
</svg>`;
}

function lungsSVG(values, r) {
  const breathDur = Math.max(1.2, 60 / Math.max(6, values.breathRate));
  const inflate = 1 + (r.tidalVolume - 300) / 1800;
  const airwayW = 4 + (values.airway / 100) * 10;
  const airOpacity = Math.min(1, 0.3 + values.airway / 140);
  const o2 = r.oxygenSat;
  const lungColor = o2 < 90 ? '#D9A3AA' : '#E8B7BE';
  return `
<svg viewBox="0 0 420 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Lungs simulation showing breathing and gas exchange">
  <defs>
    <style>
      .lung-left { transform-origin: 160px 200px; animation: breathe ${breathDur.toFixed(2)}s ease-in-out infinite; }
      .lung-right { transform-origin: 260px 200px; animation: breathe ${breathDur.toFixed(2)}s ease-in-out infinite; }
      @keyframes breathe {
        0%, 100% { transform: scale(0.96); }
        50% { transform: scale(${inflate.toFixed(3)}); }
      }
      .airflow { stroke-dasharray: 8 10; animation: airMove ${(Math.max(0.6, 2.2 - values.breathRate/20)).toFixed(2)}s linear infinite; }
      @keyframes airMove { to { stroke-dashoffset: -60; } }
      .o2-dot { animation: o2rise ${(Math.max(1.2, 3 - values.breathRate/20)).toFixed(2)}s ease-in-out infinite; }
      @keyframes o2rise { 0% { transform: translateY(0); opacity: 0.2; } 50% { opacity: 0.9; } 100% { transform: translateY(-18px); opacity: 0; } }
    </style>
  </defs>

  <!-- Trachea -->
  <text x="210" y="24" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="11" fill="#7C8A9A">Air in / out</text>
  <rect x="196" y="35" width="28" height="80" rx="8" fill="#D7E6EE" stroke="#AFC4D2" stroke-width="1.5"/>
  <!-- cartilage rings -->
  ${[45,57,69,81,93,105].map(y => `<line x1="198" y1="${y}" x2="222" y2="${y}" stroke="#AFC4D2" stroke-width="2"/>`).join('')}
  <!-- airflow in trachea -->
  <line x1="210" y1="38" x2="210" y2="112" stroke="#7FC7D9" stroke-width="${airwayW/2}" stroke-linecap="round" class="airflow" opacity="${airOpacity}"/>

  <!-- Bronchi -->
  <path d="M210 115 C200 130, 175 140, 155 155" fill="none" stroke="#AFC4D2" stroke-width="${airwayW}" stroke-linecap="round"/>
  <path d="M210 115 C220 130, 245 140, 265 155" fill="none" stroke="#AFC4D2" stroke-width="${airwayW}" stroke-linecap="round"/>
  <path d="M210 115 C200 130, 175 140, 155 155" fill="none" stroke="#7FC7D9" stroke-width="${Math.max(2, airwayW/2.2)}" stroke-linecap="round" class="airflow" opacity="${airOpacity}"/>
  <path d="M210 115 C220 130, 245 140, 265 155" fill="none" stroke="#7FC7D9" stroke-width="${Math.max(2, airwayW/2.2)}" stroke-linecap="round" class="airflow" opacity="${airOpacity}"/>

  <!-- Left lung -->
  <g class="lung-left">
    <path d="M160 150 C125 150, 95 175, 90 215 C85 255, 100 290, 140 300 C165 306, 185 295, 195 275 C205 250, 200 200, 190 170 C182 155, 172 150, 160 150 Z"
      fill="${lungColor}" stroke="#C98A95" stroke-width="2"/>
    <!-- bronchioles -->
    <path d="M155 160 L130 185 M130 185 L115 200 M130 185 L140 210 M155 175 L165 205 M140 230 L120 250 M145 245 L160 265" stroke="#C98A95" stroke-width="2" stroke-linecap="round" fill="none"/>
    <!-- alveoli clusters -->
    ${[[118,205],[135,215],[150,200],[160,230],[125,245],[150,260],[170,245]].map(([x,y],i)=>`<g class="o2-dot" style="animation-delay:${i*0.15}s"><circle cx="${x}" cy="${y}" r="10" fill="#F6D7DB" stroke="#D7A7B1" stroke-width="1"/><circle cx="${x+3}" cy="${y-2}" r="3" fill="#7FC7D9" opacity="0.8"/></g>`).join('')}
  </g>

  <!-- Right lung -->
  <g class="lung-right">
    <path d="M260 150 C295 150, 325 175, 330 215 C335 255, 320 290, 280 300 C255 306, 235 295, 225 275 C215 250, 220 200, 230 170 C238 155, 248 150, 260 150 Z"
      fill="${lungColor}" stroke="#C98A95" stroke-width="2"/>
    <path d="M265 160 L290 185 M290 185 L305 200 M290 185 L280 210 M265 175 L255 205 M280 230 L300 250 M275 245 L260 265" stroke="#C98A95" stroke-width="2" stroke-linecap="round" fill="none"/>
    ${[[302,205],[285,215],[270,200],[260,230],[295,245],[270,260],[250,245]].map(([x,y],i)=>`<g class="o2-dot" style="animation-delay:${i*0.15}s"><circle cx="${x}" cy="${y}" r="10" fill="#F6D7DB" stroke="#D7A7B1" stroke-width="1"/><circle cx="${x-3}" cy="${y-2}" r="3" fill="#7FC7D9" opacity="0.8"/></g>`).join('')}
  </g>

  <!-- Gas exchange panel -->
  <g transform="translate(105, 282)">
    <rect x="0" y="0" width="210" height="48" rx="10" fill="rgba(255,255,255,0.78)" stroke="#E3E9EF"/>
    <circle cx="22" cy="24" r="6" fill="#7FC7D9"/>
    <text x="34" y="21" font-family="DM Sans, sans-serif" font-size="10" fill="#5C6B7E">O₂ into blood</text>
    <text x="34" y="35" font-family="DM Sans, sans-serif" font-size="11" font-weight="700" fill="#1C2433">SpO₂ ${o2}%</text>
    <circle cx="128" cy="24" r="6" fill="#B8C7D8"/>
    <text x="140" y="21" font-family="DM Sans, sans-serif" font-size="10" fill="#5C6B7E">CO₂ out</text>
    <text x="140" y="35" font-family="DM Sans, sans-serif" font-size="11" font-weight="700" fill="#1C2433">${r.co2Clear}%</text>
  </g>
</svg>`;
}

function kidneySVG(values, r) {
  const flowSpeed = Math.max(0.8, 2.6 - (r.gfr / 90));
  const filterOpacity = Math.min(1, 0.3 + r.gfr / 160);
  const urineColor = r.urineConcentration > 65 ? '#E6C86A' : (r.urineConcentration > 40 ? '#F0E29A' : '#EAF6C8');
  const urineFlow = Math.max(0.6, 2.4 - r.urineOutput / 3);
  return `
<svg viewBox="0 0 420 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Kidney simulation showing filtration and urine formation">
  <defs>
    <style>
      .blood-flow { stroke-dasharray: 8 10; animation: flow ${flowSpeed.toFixed(2)}s linear infinite; }
      @keyframes flow { to { stroke-dashoffset: -60; } }
      .urine-flow { stroke-dasharray: 6 8; animation: flow ${urineFlow.toFixed(2)}s linear infinite; }
      .filtrate-dot { animation: filtrate ${(flowSpeed+0.4).toFixed(2)}s ease-in infinite; }
      @keyframes filtrate { 0% { transform: translate(0,0); opacity: 0; } 20% { opacity: 1; } 100% { transform: translate(18px, 28px); opacity: 0; } }
    </style>
  </defs>

  <!-- Title labels -->
  <text x="110" y="28" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="11" fill="#7C8A9A">Blood in</text>
  <text x="320" y="28" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="11" fill="#7C8A9A">Filtered blood out</text>

  <!-- Kidney body -->
  <path d="M210 70 C155 70 120 105 120 155 C120 195 135 225 165 250 C185 268 200 295 210 315 C220 295 235 268 255 250 C285 225 300 195 300 155 C300 105 265 70 210 70 Z"
    fill="#DCC0A8" stroke="#B89274" stroke-width="2.5"/>
  <!-- inner medulla -->
  <path d="M210 110 C175 110 155 135 155 170 C155 200 170 222 190 240 C200 250 206 268 210 282 C214 268 220 250 230 240 C250 222 265 200 265 170 C265 135 245 110 210 110 Z"
    fill="#D4AFA0" stroke="#C79A88" stroke-width="1.5"/>
  <!-- pelvis -->
  <path d="M210 165 C190 165 178 180 178 195 C178 215 192 228 210 240 C228 228 242 215 242 195 C242 180 230 165 210 165 Z"
    fill="#F0E6D8" stroke="#C9B59A" stroke-width="1.5"/>

  <!-- Renal artery / vein -->
  <path d="M90 70 C120 75, 145 95, 165 120" fill="none" stroke="#D96C7A" stroke-width="10" stroke-linecap="round" opacity="0.25"/>
  <path d="M90 70 C120 75, 145 95, 165 120" fill="none" stroke="#D96C7A" stroke-width="3" class="blood-flow" opacity="${filterOpacity}"/>
  <path d="M255 120 C275 95, 300 75, 330 70" fill="none" stroke="#6C8FD9" stroke-width="10" stroke-linecap="round" opacity="0.25"/>
  <path d="M255 120 C275 95, 300 75, 330 70" fill="none" stroke="#6C8FD9" stroke-width="3" class="blood-flow" opacity="${filterOpacity}"/>

  <!-- Glomerulus -->
  <g transform="translate(150, 115)">
    <circle cx="25" cy="25" r="28" fill="#F6ECE6" stroke="#C9A58D" stroke-width="1.5"/>
    <path d="M8 25 C12 12, 25 10, 35 18 C45 26, 42 40, 30 42 C18 44, 8 38, 8 25 Z" fill="none" stroke="#D96C7A" stroke-width="2.5"/>
    <path d="M12 28 C18 18, 30 18, 36 28 C34 38, 20 40, 12 28 Z" fill="none" stroke="#D96C7A" stroke-width="2"/>
    <text x="25" y="58" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="9" fill="#7C8A9A">Glomerulus</text>
    <!-- filtrate dots -->
    <circle class="filtrate-dot" cx="40" cy="30" r="3" fill="#A7D7C9"/>
    <circle class="filtrate-dot" cx="46" cy="24" r="2.5" fill="#A7D7C9" style="animation-delay:0.4s"/>
    <circle class="filtrate-dot" cx="38" cy="36" r="2.5" fill="#A7D7C9" style="animation-delay:0.8s"/>
  </g>

  <!-- Tubule/loop -->
  <path d="M200 150 C230 160, 245 185, 235 210 C225 235, 200 245, 195 260" fill="none" stroke="#A7CFC2" stroke-width="7" stroke-linecap="round"/>
  <path d="M200 150 C230 160, 245 185, 235 210 C225 235, 200 245, 195 260" fill="none" stroke="#5FB7A3" stroke-width="2.5" class="blood-flow" style="animation-duration:${(flowSpeed+0.6).toFixed(2)}s" opacity="0.8"/>
  <text x="252" y="210" font-family="DM Sans, sans-serif" font-size="9" fill="#7C8A9A">Tubule</text>

  <!-- Ureter / urine -->
  <path d="M210 240 L210 305" fill="none" stroke="#D8D2A0" stroke-width="10" stroke-linecap="round" opacity="0.4"/>
  <path d="M210 240 L210 305" fill="none" stroke="${urineColor}" stroke-width="4" class="urine-flow" opacity="0.9"/>
  <text x="210" y="332" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="11" fill="#7C8A9A">Urine to bladder</text>

  <!-- Stats box -->
  <g transform="translate(292, 245)">
    <rect x="0" y="0" width="118" height="74" rx="10" fill="rgba(255,255,255,0.8)" stroke="#E3E9EF"/>
    <text x="12" y="20" font-family="DM Sans, sans-serif" font-size="9" fill="#7C8A9A">GFR</text>
    <text x="12" y="36" font-family="DM Sans, sans-serif" font-size="15" font-weight="700" fill="#1C2433">${r.gfr}<tspan font-size="9" font-weight="500" fill="#7C8A9A"> mL/min</tspan></text>
    <text x="12" y="54" font-family="DM Sans, sans-serif" font-size="9" fill="#7C8A9A">ADH: ${r.adh}%</text>
    <text x="12" y="67" font-family="DM Sans, sans-serif" font-size="9" fill="#7C8A9A">Reabsorb: ${r.waterReabsorption}%</text>
  </g>
</svg>`;
}

function digestionSVG(values, r) {
  const ph = Number(values.ph);
  const pepsin = r.pepsinActivity;
  const protein = values.mealType;
  const churnDur = Math.max(1.2, 3.2 - pepsin / 45);
  const acidOpacity = Math.max(0.25, 1 - (ph - 1) / 6);
  const enzymeCount = Math.max(2, Math.round(pepsin / 12));
  const foodColor = protein > 60 ? '#D7A47A' : (protein < 35 ? '#E8D28A' : '#DDBB86');
  return `
<svg viewBox="0 0 420 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Digestive system simulation showing stomach enzyme activity">
  <defs>
    <style>
      .churn { animation: churn ${churnDur.toFixed(2)}s ease-in-out infinite; transform-origin: 210px 210px; }
      @keyframes churn { 0%,100% { transform: translateY(0px) rotate(0deg); } 25% { transform: translateY(-3px) rotate(-2deg); } 50% { transform: translateY(2px) rotate(1.5deg); } 75% { transform: translateY(-2px) rotate(-1deg); } }
      .bubble { animation: bubbleRise 2.8s ease-in infinite; }
      @keyframes bubbleRise { 0% { transform: translateY(0); opacity: 0; } 20% { opacity: 0.7; } 100% { transform: translateY(-35px); opacity: 0; } }
      .enzyme { animation: floatEnz 3.5s ease-in-out infinite; }
      @keyframes floatEnz { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-5px); } }
    </style>
  </defs>

  <!-- Esophagus -->
  <text x="210" y="24" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="11" fill="#7C8A9A">Food enters (esophagus)</text>
  <path d="M200 35 L200 95 C200 110, 195 120, 185 130" fill="none" stroke="#D8B9AA" stroke-width="18" stroke-linecap="round"/>
  <path d="M220 35 L220 95 C220 110, 225 120, 235 130" fill="none" stroke="#D8B9AA" stroke-width="0"/>
  <path d="M200 35 L200 95 C200 110, 195 120, 185 130" fill="none" stroke="#EBCFC3" stroke-width="10" stroke-linecap="round"/>

  <!-- Stomach shape -->
  <g class="churn">
    <path d="M150 120 C130 120, 110 140, 105 175 C98 220, 110 270, 155 295 C190 315, 250 315, 285 290 C315 268, 325 230, 310 190 C300 160, 280 140, 255 135 C245 133, 238 128, 235 120 L185 120 C182 128, 170 125, 150 120 Z"
      fill="#F0DCD4" stroke="#D2AFA0" stroke-width="2.5"/>
    <!-- inner lining -->
    <path d="M160 145 C145 148, 130 165, 128 195 C126 235, 140 270, 175 285 C205 298, 245 296, 272 275 C295 256, 300 225, 288 192 C280 168, 265 155, 245 152"
      fill="#F7EAE4" stroke="#E3CFC5" stroke-width="1.5"/>

    <!-- Acid pool -->
    <path d="M135 230 C145 220, 175 215, 210 215 C245 215, 275 220, 285 235 C292 255, 280 278, 255 288 C230 298, 190 298, 165 288 C140 278, 128 255, 135 230 Z"
      fill="#E8D98A" opacity="${acidOpacity.toFixed(2)}"/>
    <text x="210" y="262" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="12" font-weight="700" fill="#7A6A1E" opacity="0.8">pH ${ph.toFixed(1)}</text>

    <!-- Food particles -->
    <g>
      <circle cx="175" cy="235" r="10" fill="${foodColor}" stroke="#C79A74" stroke-width="1"/>
      <circle cx="200" cy="225" r="8" fill="${foodColor}" stroke="#C79A74" stroke-width="1"/>
      <circle cx="225" cy="238" r="11" fill="${foodColor}" stroke="#C79A74" stroke-width="1"/>
      <circle cx="250" cy="228" r="7" fill="${foodColor}" stroke="#C79A74" stroke-width="1"/>
      <circle cx="195" cy="248" r="7" fill="${foodColor}" stroke="#C79A74" stroke-width="1"/>
      <circle cx="240" cy="255" r="6" fill="${foodColor}" stroke="#C79A74" stroke-width="1"/>
    </g>

    <!-- Enzymes -->
    ${Array.from({length: enzymeCount}).map((_, i) => {
      const x = 150 + (i * 23) % 140;
      const y = 170 + (i * 17) % 45;
      const d = (i * 0.3).toFixed(2);
      return `<g class="enzyme" style="animation-delay:${d}s"><circle cx="${x}" cy="${y}" r="5" fill="#7FC7B3" opacity="0.85"/><text x="${x}" y="${y+2}" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="5" font-weight="700" fill="#1F6E60">E</text></g>`;
    }).join('')}

    <!-- bubbles -->
    <circle class="bubble" cx="165" cy="250" r="3" fill="#FFF6C9" />
    <circle class="bubble" cx="260" cy="255" r="2.5" fill="#FFF6C9" style="animation-delay:0.8s"/>
    <circle class="bubble" cx="215" cy="245" r="2" fill="#FFF6C9" style="animation-delay:1.6s"/>
  </g>

  <!-- Small intestine exit -->
  <path d="M290 285 C320 295, 340 305, 360 295" fill="none" stroke="#D8B9AA" stroke-width="16" stroke-linecap="round"/>
  <path d="M290 285 C320 295, 340 305, 360 295" fill="none" stroke="#EBCFC3" stroke-width="9" stroke-linecap="round"/>
  <text x="350" y="278" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">To small</text>
  <text x="350" y="290" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">intestine</text>

  <!-- Info box -->
  <g transform="translate(20, 270)">
    <rect x="0" y="0" width="130" height="58" rx="10" fill="rgba(255,255,255,0.8)" stroke="#E3E9EF"/>
    <text x="12" y="20" font-family="DM Sans, sans-serif" font-size="9" fill="#7C8A9A">Pepsin activity</text>
    <text x="12" y="38" font-family="DM Sans, sans-serif" font-size="16" font-weight="700" fill="#1C2433">${pepsin}%</text>
    <text x="62" y="38" font-family="DM Sans, sans-serif" font-size="9" fill="#7C8A9A">${protein > 60 ? 'protein-heavy' : protein < 35 ? 'carb-heavy' : 'mixed meal'}</text>
  </g>
</svg>`;
}

function enzymeSVG(values, r) {
  const temp = Math.round(values.temperature);
  const ph = Number(values.ph).toFixed(1);
  const sub = Math.round(values.substrate);
  const rate = r.rate;
  const den = r.denatured;
  const activeColor = den > 70 ? '#D96C7A' : (rate > 60 ? '#2FA889' : '#D89B2B');
  const activeW = 120 - Math.min(50, den * 0.6);
  const activeH = 60 - Math.min(25, den * 0.3);
  const enzymeY = 160 + Math.min(25, den * 0.25);
  const particles = Math.max(2, Math.round(sub / 12));
  const productCount = Math.max(0, Math.round(rate / 20));
  const shake = den > 70 ? 2.5 : (temp > 50 ? 1.2 : 0);
  const glow = Math.max(0.2, rate / 100);
  return `
<svg viewBox="0 0 420 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Enzyme activity simulation">
  <defs>
    <style>
      .floaty { animation: floaty 3s ease-in-out infinite; }
      @keyframes floaty { 0%,100%{ transform: translateY(0px);} 50%{ transform: translateY(-6px);} }
      .shake { animation: shake 0.5s linear infinite; transform-origin: 210px ${enzymeY}px; }
      @keyframes shake { 0%,100%{ transform: translate(0,0);} 25%{ transform: translate(${shake}px, -${shake}px);} 50%{ transform: translate(-${shake}px, ${shake}px);} 75%{ transform: translate(${shake}px, ${shake}px);} }
      .spark { animation: spark 1.4s ease-in-out infinite; }
      @keyframes spark { 0%,100%{ opacity: .2; } 50%{ opacity: 1; } }
    </style>
    <linearGradient id="enzGrad" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0%" stop-color="#88D7C6"/>
      <stop offset="100%" stop-color="#4FB39A"/>
    </linearGradient>
  </defs>

  <text x="210" y="26" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="13" font-weight="700" fill="#304050">Enzyme–substrate reaction</text>
  <text x="210" y="44" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">Temperature ${temp}°C · pH ${ph} · Substrate ${sub}%</text>

  <!-- Substrate particles -->
  ${Array.from({length: particles}).map((_,i)=>{
    const x = 40 + (i*37)%140;
    const y = 90 + ((i*53)%170);
    const d = (i*0.2).toFixed(2);
    return `<g class="floaty" style="animation-delay:${d}s"><polygon points="${x},${y-10} ${x+10},${y} ${x},${y+10} ${x-10},${y}" fill="#F2C98E" stroke="#D89B2B" stroke-width="1.2"/><text x="${x}" y="${y+3}" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="6" fill="#8A5A12">S</text></g>`;
  }).join('')}

  <!-- Enzyme body -->
  <g class="${den > 20 ? 'shake' : ''}">
    <path d="M150 ${enzymeY} C150 ${enzymeY-60}, 270 ${enzymeY-60}, 270 ${enzymeY}
             L270 ${enzymeY+80} C270 ${enzymeY+120}, 150 ${enzymeY+120}, 150 ${enzymeY+80} Z"
          fill="url(#enzGrad)" stroke="#3E9E86" stroke-width="2.5"/>
    <!-- active site (indent) -->
    <path d="M${210-activeW/2} ${enzymeY-5}
             C${210-activeW/2} ${enzymeY+activeH}, ${210+activeW/2} ${enzymeY+activeH}, ${210+activeW/2} ${enzymeY-5}
             L${210+activeW/2} ${enzymeY-15} L${210-activeW/2} ${enzymeY-15} Z"
          fill="#EEF8F5" stroke="${activeColor}" stroke-width="2"/>
    <text x="210" y="${enzymeY+28}" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="11" font-weight="700" fill="#1F6E60">ENZYME</text>
    <text x="210" y="${enzymeY+44}" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="8" fill="#2F6F62">active site</text>
    ${den > 70 ? `<text x="210" y="${enzymeY+70}" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" font-weight="700" fill="#B84F61">DENATURED</text>` : ''}
  </g>

  <!-- Binding arrow / reaction zone -->
  <g opacity="${glow}">
    <path d="M185 120 C200 130, 205 140, 208 ${enzymeY-18}" fill="none" stroke="#D89B2B" stroke-width="2.5" marker-end="url(#arrowY)"/>
    <defs><marker id="arrowY" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#D89B2B"/></marker></defs>
  </g>

  <!-- Products -->
  ${Array.from({length: productCount}).map((_,i)=>{
    const x = 300 + (i%3)*30;
    const y = 120 + Math.floor(i/3)*35;
    return `<g class="spark" style="animation-delay:${(i*0.25).toFixed(2)}s"><circle cx="${x}" cy="${y}" r="9" fill="#BFEBDD" stroke="#4AAE94" stroke-width="1.2"/><text x="${x}" y="${y+3}" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="6" fill="#1F6E60">P</text></g>`;
  }).join('')}
  <text x="340" y="90" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">Products</text>

  <!-- Rate meter -->
  <g transform="translate(290, 245)">
    <rect x="0" y="0" width="110" height="70" rx="12" fill="rgba(255,255,255,0.85)" stroke="#E3E9EF"/>
    <text x="12" y="22" font-family="DM Sans, sans-serif" font-size="9" fill="#7C8A9A">Reaction rate</text>
    <text x="12" y="46" font-family="DM Sans, sans-serif" font-size="24" font-weight="700" fill="${activeColor}">${rate}%</text>
    <rect x="12" y="54" width="86" height="6" rx="3" fill="#EDF2F6"/>
    <rect x="12" y="54" width="${Math.max(2,86*rate/100)}" height="6" rx="3" fill="${activeColor}"/>
  </g>

  <!-- Denaturation indicator -->
  <g transform="translate(20, 270)">
    <rect x="0" y="0" width="130" height="58" rx="10" fill="rgba(255,255,255,0.82)" stroke="#E3E9EF"/>
    <text x="12" y="20" font-family="DM Sans, sans-serif" font-size="9" fill="#7C8A9A">Structure integrity</text>
    <text x="12" y="40" font-family="DM Sans, sans-serif" font-size="15" font-weight="700" fill="#1C2433">${Math.max(0,100-den)}%</text>
    <text x="52" y="40" font-family="DM Sans, sans-serif" font-size="9" fill="#7C8A9A">${r.structure}</text>
  </g>
</svg>`;
}

function neuronSVG(values, r) {
  const firing = r.firing;
  const myelin = Math.round(values.myelin);
  const stim = Math.round(values.stimulus);
  const speed = r.speed;
  const signalX = firing ? 320 : 140 + (stim/100)*90;
  const pulseColor = firing ? '#45C6A4' : '#D89B2B';
  const axonColor = '#D8CFC8';
  return `
<svg viewBox="0 0 420 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Neuron action potential simulation">
  <defs>
    <style>
      .impulse { animation: impulse ${firing ? Math.max(0.6, 2.2 - speed/60) : 2}s linear infinite; }
      @keyframes impulse { 0% { transform: translateX(0px); opacity: 0;} 10%{opacity:1;} 100% { transform: translateX(${firing ? 170 : 0}px); opacity: ${firing ? 0 : 0.7}; } }
      .dendritePulse { animation: dPulse 1.8s ease-in-out infinite; }
      @keyframes dPulse { 0%,100%{ stroke: #9FB6C8;} 50%{ stroke: ${pulseColor}; } }
    </style>
  </defs>

  <text x="210" y="26" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="13" font-weight="700" fill="#304050">Neuron signal transmission</text>
  <text x="210" y="44" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">Stimulus ${stim}% · Myelination ${myelin}% · ${firing ? 'Action potential' : 'Subthreshold'}</text>

  <!-- Dendrites -->
  <g class="dendritePulse" fill="none" stroke="#9FB6C8" stroke-width="3" stroke-linecap="round">
    <path d="M55 120 L95 150" />
    <path d="M40 170 L95 170" />
    <path d="M55 220 L95 190" />
    <path d="M30 145 L55 120" />
    <path d="M25 200 L55 220" />
  </g>
  <g fill="#CFE1EE" stroke="#9FB6C8" stroke-width="1.5">
    <circle cx="30" cy="145" r="5"/><circle cx="25" cy="200" r="5"/><circle cx="40" cy="170" r="5"/><circle cx="55" cy="120" r="5"/><circle cx="55" cy="220" r="5"/>
  </g>

  <!-- Soma -->
  <circle cx="130" cy="170" r="48" fill="#F3E9E3" stroke="#CBB8AA" stroke-width="2.5"/>
  <circle cx="130" cy="170" r="22" fill="#E7D8CF" stroke="#CBB8AA" stroke-width="1.5"/>
  <text x="130" y="174" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" font-weight="700" fill="#6F625A">Nucleus</text>
  <text x="130" y="236" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">Cell body (soma)</text>

  <!-- Axon -->
  <rect x="175" y="160" width="180" height="20" rx="10" fill="${axonColor}" stroke="#C9BDB4" stroke-width="1.5"/>
  <!-- Myelin segments -->
  ${Array.from({length: 6}).map((_,i)=>{
    const x = 185 + i*28;
    const active = (myelin/100)*6 > i;
    return `<rect x="${x}" y="154" width="18" height="32" rx="6" fill="${active ? '#F2D8A7' : '#EFEAE7'}" stroke="${active ? '#D8B36D' : '#DDD3CC'}" stroke-width="1"/>`;
  }).join('')}
  <text x="265" y="210" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">Axon ${myelin > 0 ? '(myelinated)' : '(unmyelinated)'}</text>

  <!-- Impulse -->
  ${firing ? `
  <g class="impulse">
    <ellipse cx="190" cy="170" rx="16" ry="8" fill="${pulseColor}" opacity="0.85"/>
    <ellipse cx="190" cy="170" rx="26" ry="12" fill="${pulseColor}" opacity="0.18"/>
  </g>` : `
  <g opacity="0.7">
    <ellipse cx="${signalX}" cy="170" rx="10" ry="6" fill="${pulseColor}" opacity="0.6"/>
    <text x="${signalX}" y="150" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="8" fill="#A06A1C">subthreshold</text>
  </g>`}

  <!-- Axon terminals / synapse -->
  <path d="M355 170 L385 145" stroke="#BCAEA5" stroke-width="4" stroke-linecap="round"/>
  <path d="M355 170 L390 170" stroke="#BCAEA5" stroke-width="4" stroke-linecap="round"/>
  <path d="M355 170 L385 195" stroke="#BCAEA5" stroke-width="4" stroke-linecap="round"/>
  <circle cx="392" cy="145" r="8" fill="#DCECF7" stroke="#9BB8D3" stroke-width="1.5"/>
  <circle cx="398" cy="170" r="8" fill="#DCECF7" stroke="#9BB8D3" stroke-width="1.5"/>
  <circle cx="392" cy="195" r="8" fill="#DCECF7" stroke="#9BB8D3" stroke-width="1.5"/>
  <text x="392" y="222" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">Synapse</text>

  <!-- Neurotransmitters when firing -->
  ${firing ? `<g fill="#7FC7F0" opacity="0.9">
    <circle cx="382" cy="158" r="2.5"/><circle cx="388" cy="162" r="2.5"/><circle cx="394" cy="156" r="2.5"/>
  </g>` : ''}

  <!-- Potential chart -->
  <g transform="translate(20, 255)">
    <rect x="0" y="0" width="250" height="72" rx="12" fill="rgba(255,255,255,0.82)" stroke="#E3E9EF"/>
    <text x="12" y="18" font-family="DM Sans, sans-serif" font-size="9" fill="#7C8A9A">Membrane potential (simplified)</text>
    <line x1="20" y1="52" x2="235" y2="52" stroke="#DCE5EE" stroke-width="1"/>
    <line x1="20" y1="36" x2="235" y2="36" stroke="#F0D9D9" stroke-width="1" stroke-dasharray="4 3"/>
    <text x="22" y="34" font-family="DM Sans, sans-serif" font-size="7" fill="#C27A7A">threshold</text>
    <polyline points="${firing ? '20,52 60,50 90,48 110,18 130,58 155,50 235,50' : `20,52 60,50 100,${50 - Math.max(0,(stim-20))*0.15} 140,${50 - Math.max(0,(stim-20))*0.12} 235,50`}"
      fill="none" stroke="${pulseColor}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="205" y="66" font-family="DM Sans, sans-serif" font-size="8" fill="#7C8A9A">time</text>
  </g>

  <!-- Status box -->
  <g transform="translate(285, 260)">
    <rect x="0" y="0" width="115" height="66" rx="12" fill="rgba(255,255,255,0.85)" stroke="#E3E9EF"/>
    <text x="12" y="20" font-family="DM Sans, sans-serif" font-size="9" fill="#7C8A9A">Status</text>
    <text x="12" y="40" font-family="DM Sans, sans-serif" font-size="14" font-weight="700" fill="${firing ? '#1F8A72' : '#A06A1C'}">${firing ? 'FIRING' : 'NO FIRE'}</text>
    <text x="12" y="56" font-family="DM Sans, sans-serif" font-size="9" fill="#7C8A9A">${firing ? speed + ' m/s' : `need ${r.threshold}%`}</text>
  </g>
</svg>`;
}

/* ============================================
   TEST ENGINE
   ============================================ */
let activeTest = null; // { questions, answers: {}, timed, secondsLeft, timerId, startedAt }
let lastTestResult = null;

function initTests() {
  $('startTestBtn').addEventListener('click', startTest);
  $('submitTestBtn').addEventListener('click', submitTest);
  $('cancelTestBtn').addEventListener('click', cancelTest);
  $('resultsNewTestBtn').addEventListener('click', newTest);
  $('resultsReviewBtn').addEventListener('click', () => {
    $('resultsReview').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  $('resultsPlanBtn').addEventListener('click', () => {
    buildAndRenderPlan();
    navigateTo('coach');
    showToast(state.lang==='ka'?'სასწავლო გეგმა განახლდა შენი ბოლო შედეგების მიხედვით.':'Study plan updated based on your latest results.');
  });

  // filters
  ['testSubject', 'testDifficulty', 'testCount'].forEach(id => {
    $(id).addEventListener('change', renderQuestionBankPreview);
  });

  renderQuestionBankPreview();
}

function getFilteredQuestions() {
  const subject = $('testSubject').value;
  const difficulty = $('testDifficulty').value;
  return QUESTION_BANK.filter(q => {
    if (subject !== 'all' && q.subject !== subject) return false;
    if (difficulty !== 'all' && q.difficulty !== difficulty) return false;
    return true;
  });
}

function qText(q){ return (state.lang==='ka' && q.question_ka) ? q.question_ka : q.question; }
function qOptions(q){ return (state.lang==='ka' && q.options_ka) ? q.options_ka : q.options; }
function qExplanation(q){ return (state.lang==='ka' && q.explanation_ka) ? q.explanation_ka : q.explanation; }
function qSubjectLabel(q){ return state.lang==='ka' ? (q.subjectLabel_ka || subjectLabel(q.subject)) : (q.subjectLabel || subjectLabel(q.subject)); }
function diffLabelShort(d){ const m={easy:{en:'Easy',ka:'მარტივი'},medium:{en:'Medium',ka:'საშუალო'},hard:{en:'Hard',ka:'რთული'}}; return tr(m[d]||d); }

function renderQuestionBankPreview() {
  const questions = getFilteredQuestions();
  const count = parseInt($('testCount').value, 10);
  const available = questions.length;
  const willUse = Math.min(available, count);

  $('testSetupInfoText').textContent = available === 0
    ? (state.lang==='ka' ? 'ამ ფილტრს კითხვები არ შეესაბამება. სცადე სხვა საგანი ან სირთულე.' : 'No questions match this filter. Try a different subject or difficulty.')
    : (state.lang==='ka' ? `${available} კითხვა ხელმისაწვდომია. ტესტში იქნება ${willUse}.` : `${available} question${available === 1 ? '' : 's'} available. Your test will include ${willUse}.`);
  $('qbpCount').textContent = state.lang==='ka' ? `${available} კითხვა` : `${available} question${available === 1 ? '' : 's'}`;

  const list = $('qbpList');
  if (!available) {
    list.innerHTML = `<div class="empty-state" style="padding:20px"><p style="margin:0;color:var(--ink-muted);font-size:14px;">${escapeHTML(state.lang==='ka'?'ამ ფილტრს კითხვები არ შეესაბამება.':'No questions match this filter combination.')}</p></div>`;
    return;
  }

  // Show up to 8 preview items
  const preview = questions.slice(0, 8);
  list.innerHTML = preview.map((q, i) => `
    <div class="qbp-item">
      <div class="qbp-num">${i + 1}</div>
      <div class="qbp-body">
        <div class="qbp-question">${escapeHTML(qText(q))}</div>
        <div class="qbp-tags">
          <span class="tag ${subjectTagClass(q.subject)}">${escapeHTML(qSubjectLabel(q))}</span>
          <span class="tag ${difficultyTagClass(q.difficulty)}">${escapeHTML(diffLabelShort(q.difficulty))}</span>
          <span class="tag">${escapeHTML(topicName(q.topic))}</span>
        </div>
      </div>
    </div>
  `).join('') + (available > 8 ? `<div style="font-size:12px;color:var(--ink-faint);padding:6px 4px;">+ ${available - 8} ${state.lang==='ka'?'კითხვა კიდევ':'more question'+(available-8===1?'':'s')}</div>` : '');
}

function subjectTagClass(subject) {
  if (subject === 'chemistry') return 'tag-violet';
  if (subject === 'molecular') return 'tag-teal';
  return 'tag-green';
}
function difficultyTagClass(diff) {
  if (diff === 'easy') return 'tag-green';
  if (diff === 'medium') return 'tag-amber';
  return 'tag-rose';
}
function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }

function pickQuestions() {
  const pool = getFilteredQuestions();
  const count = parseInt($('testCount').value, 10);
  // Shuffle
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}

function startTest() {
  const questions = pickQuestions();
  if (!questions.length) {
    showToast(state.lang==='ka'?'ამ ფილტრს კითხვები არ შეესაბამება.':'No questions match the selected filters.');
    return;
  }

  const timed = $('testTimedToggle').checked;
  const secondsPerQuestion = 75; // 1m15s per question
  activeTest = {
    id: uid(),
    questions,
    answers: {},
    timed,
    secondsLeft: timed ? questions.length * secondsPerQuestion : null,
    timerId: null,
    startedAt: Date.now(),
    subject: $('testSubject').value,
    difficulty: $('testDifficulty').value
  };

  renderActiveTest();
  $('testSetupPanel').classList.add('hidden');
  $('testResultsPanel').classList.add('hidden');
  $('testActivePanel').classList.remove('hidden');

  if (timed) startTimer();
  else {
    $('testTimer').style.display = 'none';
  }

  // Scroll to test
  $('testActivePanel').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function startTimer() {
  const timerEl = $('testTimer');
  const textEl = $('testTimerText');
  timerEl.style.display = 'inline-flex';
  updateTimerDisplay();

  activeTest.timerId = setInterval(() => {
    if (!activeTest) return;
    activeTest.secondsLeft -= 1;
    updateTimerDisplay();
    if (activeTest.secondsLeft <= 0) {
      clearInterval(activeTest.timerId);
      activeTest.timerId = null;
      activeTest.secondsLeft = 0;
      updateTimerDisplay();
      // auto-submit
      showToast(state.lang==='ka'?'დრო ამოიწურა! ტესტი იგზავნება.':"Time's up! Submitting your test.");
      submitTest(true);
    }
  }, 1000);
}

function updateTimerDisplay() {
  if (!activeTest || activeTest.secondsLeft == null) return;
  const s = Math.max(0, activeTest.secondsLeft);
  const m = Math.floor(s / 60);
  const sec = s % 60;
  $('testTimerText').textContent = `${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')}`;
  const timer = $('testTimer');
  timer.classList.toggle('danger', s <= 30);
  timer.classList.toggle('warning', s > 30 && s <= 90);
}

function stopTimer() {
  if (activeTest && activeTest.timerId) {
    clearInterval(activeTest.timerId);
    activeTest.timerId = null;
  }
}

function renderActiveTest() {
  const t = activeTest;
  const subjVal = $('testSubject').value;
  $('testActiveTitle').textContent = subjVal === 'all' ? (state.lang==='ka'?'შერეული სავარჯიშო ტესტი':'Mixed practice test') : subjectLabel(subjVal);
  $('testActiveEyebrow').textContent = t.timed ? (state.lang==='ka'?'დროიანი ტესტი მიმდინარეობს':'Timed test in progress') : (state.lang==='ka'?'ტესტი მიმდინარეობს':'Test in progress');

  const container = $('testQuestions');
  container.innerHTML = t.questions.map((q, idx) => {
    const opts = qOptions(q);
    return `
    <div class="question-card" id="qcard-${q.id}">
      <div class="question-top">
        <div class="question-num">${idx + 1}</div>
        <div class="question-meta">
          <div class="question-tags">
            <span class="tag ${subjectTagClass(q.subject)}">${escapeHTML(topicName(q.topic))}</span>
            <span class="tag ${difficultyTagClass(q.difficulty)}">${escapeHTML(diffLabelShort(q.difficulty))}</span>
          </div>
          <p class="question-text">${escapeHTML(qText(q))}</p>
        </div>
      </div>
      <div class="question-options">
        ${opts.map((opt, oi) => `
          <label class="option-label ${t.answers[q.id] === oi ? 'selected' : ''}" data-qid="${q.id}" data-oi="${oi}">
            <input type="radio" name="q_${q.id}" value="${oi}" ${t.answers[q.id] === oi ? 'checked' : ''}>
            <span>${escapeHTML(opt)}</span>
          </label>
        `).join('')}
      </div>
    </div>
  `;
  }).join('');

  // listeners
  $all('.option-label[data-qid]', container).forEach(label => {
    label.addEventListener('click', () => {
      const qid = label.getAttribute('data-qid');
      const oi = parseInt(label.getAttribute('data-oi'), 10);
      activeTest.answers[qid] = oi;
      // update selected styling within this question
      const card = label.closest('.question-card');
      $all('.option-label', card).forEach(l => l.classList.remove('selected'));
      label.classList.add('selected');
      updateTestProgress();
    });
  });

  updateTestProgress();
}

function updateTestProgress() {
  if (!activeTest) return;
  const total = activeTest.questions.length;
  const answered = Object.keys(activeTest.answers).length;
  $('testProgressText').textContent = state.lang==='ka' ? `${answered} / ${total} პასუხგაცემულია` : `${answered} / ${total} answered`;
  $('testProgressFill').style.width = `${(answered / total) * 100}%`;
  $('testFooterNote').textContent = answered === total
    ? (state.lang==='ka'?'ყველა კითხვას უპასუხე. მზადაა გასაგზავნად!':'All questions answered. Ready to submit!')
    : (state.lang==='ka'? `${total - answered} კითხვა დარჩა. მაინც შეგიძლია გაგზავნა.` : `${total - answered} question${total - answered === 1 ? '' : 's'} left. You can still submit now.`);
}

function cancelTest() {
  if (!activeTest) return;
  const answered = Object.keys(activeTest.answers).length;
  if (answered > 0 && !confirm(state.lang==='ka' ? 'გავაუქმო ტესტი? შენი პასუხები დაიკარგება.' : 'Cancel this test? Your answers will be lost.')) return;
  stopTimer();
  activeTest = null;
  $('testActivePanel').classList.add('hidden');
  $('testSetupPanel').classList.remove('hidden');
  showToast(state.lang==='ka'?'ტესტი გაუქმდა.':'Test cancelled.');
}

function newTest() {
  $('testResultsPanel').classList.add('hidden');
  $('testSetupPanel').classList.remove('hidden');
  renderQuestionBankPreview();
  $('testSetupPanel').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function submitTest(auto = false) {
  if (!activeTest) return;
  const t = activeTest;
  const total = t.questions.length;
  const answered = Object.keys(t.answers).length;

  if (!auto && answered < total) {
    const missing = total - answered;
    const msg = state.lang==='ka'
      ? `გაქვს ${missing} პასუხგაუცემელი კითხვა. მაინც გავაგზავნო?`
      : `You have ${missing} unanswered question${missing === 1 ? '' : 's'}. Submit anyway?`;
    if (!confirm(msg)) return;
  }

  stopTimer();

  // Grade
  let correct = 0;
  const breakdown = {
    'Anatomy': { correct: 0, total: 0 },
    'Molecular Biology': { correct: 0, total: 0 },
    'Chemistry': { correct: 0, total: 0 }
  };
  const review = t.questions.map((q, idx) => {
    const userAnswer = Object.prototype.hasOwnProperty.call(t.answers, q.id) ? t.answers[q.id] : null;
    const isCorrect = userAnswer === q.correctIndex;
    if (isCorrect) correct++;
    if (!breakdown[q.topic]) breakdown[q.topic] = { correct: 0, total: 0 };
    breakdown[q.topic].total += 1;
    if (isCorrect) breakdown[q.topic].correct += 1;
    return { q, idx, userAnswer, isCorrect };
  });

  const percentScore = Math.round((correct / total) * 100);
  const subjectLabel = $('testSubject').options[$('testSubject').selectedIndex].text;
  const difficultyLabel = $('testDifficulty').options[$('testDifficulty').selectedIndex].text;

  // Update mastery (cumulative)
  Object.entries(breakdown).forEach(([topic, v]) => {
    if (!state.mastery[topic]) state.mastery[topic] = { correct: 0, total: 0 };
    state.mastery[topic].correct += v.correct;
    state.mastery[topic].total += v.total;
  });

  // Save history
  const result = {
    id: t.id,
    date: new Date().toISOString(),
    correct,
    total,
    percent: percentScore,
    subject: t.subject,
    subjectLabel,
    difficulty: t.difficulty,
    difficultyLabel,
    timed: t.timed,
    breakdown
  };
  state.history.push(result);
  saveState();

  lastTestResult = { ...result, review };

  // Render results
  renderTestResults(lastTestResult);

  // Reset active test
  activeTest = null;
  $('testActivePanel').classList.add('hidden');
  $('testResultsPanel').classList.remove('hidden');
  $('testResultsPanel').scrollIntoView({ behavior: 'smooth', block: 'start' });

  // Refresh dependent UI
  renderDashboard();
  renderCoach(); // keep coach in sync
}

function renderTestResults(result) {
  const { correct, total, percent, review, breakdown, subjectLabel, difficultyLabel, timed } = result;

  $('resultsScoreValue').textContent = `${percent}%`;
  // ring (circumference 2*pi*52 = 326.7)
  const circumference = 326.7;
  const offset = circumference - (percent / 100) * circumference;
  const ring = $('scoreRingFill');
  ring.style.strokeDashoffset = circumference; // reset
  requestAnimationFrame(() => { ring.style.strokeDashoffset = offset; });
  // color
  ring.style.stroke = percent >= 75 ? '#2E9B6A' : percent >= 50 ? '#D89B2B' : '#D96C7A';

  let title;
  if (percent === 100) title = state.lang==='ka'?'იდეალური შედეგი!':'Perfect score!';
  else if (percent >= 80) title = state.lang==='ka'?'შესანიშნავია!':'Great job!';
  else if (percent >= 60) title = state.lang==='ka'?'კარგი პროგრესია!':'Good progress!';
  else if (percent >= 40) title = state.lang==='ka'?'გააგრძელე!':'Keep going!';
  else title = state.lang==='ka'?'კარგი დასაწყისია!':'A solid starting point!';
  $('resultsTitle').textContent = title;
  $('resultsSummary').textContent = state.lang==='ka'
    ? `სწორად უპასუხე ${total}-დან ${correct} კითხვას. ქვემოთ გადახედე ახსნა-განმარტებებს, რომ შეცდომები გაამყარობდე.`
    : `You answered ${correct} out of ${total} question${total === 1 ? '' : 's'} correctly. Review the explanations below to lock in what you missed.`;

  // meta
  const meta = $('resultsMeta');
  const timeNote = timed ? (state.lang==='ka'?'დროიანი რეჟიმი':'Timed mode') : (state.lang==='ka'?'სავარჯიშო რეჟიმი':'Practice mode');
  meta.innerHTML = `
    <span class="meta-pill">${escapeHTML(subjectLabel)}</span>
    <span class="meta-pill">${escapeHTML(difficultyLabel)}</span>
    <span class="meta-pill">${escapeHTML(timeNote)}</span>
    <span class="meta-pill">${correct}/${total} ${state.lang==='ka'?'სწორი':'correct'}</span>
  `;

  // breakdown
  const breakdownEl = $('resultsBreakdown');
  const topics = ['Anatomy', 'Molecular Biology', 'Chemistry'];
  breakdownEl.innerHTML = topics.map(topic => {
    const b = breakdown[topic] || { correct: 0, total: 0 };
    const p = b.total ? pct(b.correct, b.total) : null;
    const note = b.total ? `${b.correct}/${b.total} ${state.lang==='ka'?'სწორი':'correct'}` : (state.lang==='ka'?'ამ ტესტში ამ თემიდან კითხვა არ იყო':'No questions in this test');
    const barColor = p === null ? '#D5DFE8' : (p >= 75 ? '#2E9B6A' : p >= 50 ? '#D89B2B' : '#D96C7A');
    return `
      <div class="breakdown-card">
        <div class="breakdown-top">
          <span class="breakdown-name">${escapeHTML(topicName(topic))}</span>
          <span class="breakdown-score">${p === null ? '—' : p + '%'}</span>
        </div>
        <div class="breakdown-bar"><div class="breakdown-fill" style="width:${p || 0}%; background:${barColor};"></div></div>
        <div class="breakdown-note">${escapeHTML(note)}</div>
      </div>
    `;
  }).join('');

  // review
  const reviewEl = $('reviewList');
  reviewEl.innerHTML = review.map(item => {
    const { q, idx, userAnswer, isCorrect } = item;
    const unanswered = userAnswer === null || userAnswer === undefined;
    const status = isCorrect ? 'correct' : (unanswered ? 'unanswered' : 'incorrect');
    const statusLabel = isCorrect ? (state.lang==='ka'?'სწორი':'Correct') : (unanswered ? (state.lang==='ka'?'უპასუხო':'Unanswered') : (state.lang==='ka'?'არასწორი':'Incorrect'));
    const opts = qOptions(q);
    const userText = unanswered ? (state.lang==='ka'?'პასუხი არ არჩეულა':'No answer selected') : opts[userAnswer];
    const correctText = opts[q.correctIndex];
    return `
      <div class="review-card ${status}">
        <div class="review-top">
          <span class="review-badge ${status}">${statusLabel}</span>
          <p class="review-q">${idx + 1}. ${escapeHTML(qText(q))}</p>
        </div>
        <div class="review-answers">
          <div class="review-answer-line"><strong>${state.lang==='ka'?'შენი პასუხი:':'Your answer:'}</strong> ${escapeHTML(userText)}</div>
          ${!isCorrect ? `<div class="review-answer-line"><strong>${state.lang==='ka'?'სწორი პასუხი:':'Correct answer:'}</strong> ${escapeHTML(correctText)}</div>` : ''}
        </div>
        <div class="review-explanation"><strong>${state.lang==='ka'?'რატომ:':'Why:'}</strong> ${escapeHTML(qExplanation(q))}</div>
      </div>
    `;
  }).join('');
}

/* ============================================
   FORMULAS
   ============================================ */
let formulaFilter = 'all';
let formulaQuery = '';

function initFormulas() {
  $('formulaSearch').addEventListener('input', (e) => {
    formulaQuery = e.target.value.trim().toLowerCase();
    renderFormulas();
  });

  $('clearFormulaSearch').addEventListener('click', () => {
    $('formulaSearch').value = '';
    formulaQuery = '';
    renderFormulas();
  });

  $all('.filter-chip[data-filter]').forEach(chip => {
    chip.addEventListener('click', () => {
      formulaFilter = chip.dataset.filter;
      $all('.filter-chip[data-filter]').forEach(c => c.classList.toggle('active', c.dataset.filter === formulaFilter));
      renderFormulas();
    });
  });

  // Keyboard shortcut "/" to focus search when on formulas page
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && !isTypingContext(document.activeElement)) {
      const formulasPage = $('page-formulas');
      if (formulasPage && formulasPage.classList.contains('active')) {
        e.preventDefault();
        $('formulaSearch').focus();
      }
    }
  });
}

function isTypingContext(el) {
  if (!el) return false;
  const tag = el.tagName.toLowerCase();
  if (tag === 'input' || tag === 'textarea' || tag === 'select') return true;
  if (el.isContentEditable) return true;
  return false;
}

function renderFormulas() {
  const grid = $('formulasGrid');
  const empty = $('formulasEmpty');
  const q = formulaQuery;

  const filtered = FORMULAS.filter(f => {
    if (formulaFilter !== 'all' && f.category !== formulaFilter) return false;
    if (!q) return true;
    const hay = [f.name, f.expression, f.description, f.categoryLabel, ...(f.variables || []), f.when || ''].join(' ').toLowerCase();
    return hay.includes(q);
  });

  $('formulaCountBadge').textContent = state.lang==='ka' ? `${filtered.length} ფორმულა` : `${filtered.length} formula${filtered.length === 1 ? '' : 's'}`;

  if (!filtered.length) {
    grid.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }

  empty.classList.add('hidden');
  grid.innerHTML = filtered.map(f => `
    <article class="formula-card">
      <div class="formula-card-top">
        <span class="formula-cat ${escapeHTML(f.category)}">${escapeHTML(f.categoryLabel)}</span>
      </div>
      <h3 class="formula-name">${escapeHTML(f.name)}</h3>
      <div class="formula-expression">${escapeHTML(f.expression)}</div>
      <p class="formula-desc">${escapeHTML(f.description)}</p>
      <div class="formula-details">
        <div>
          <span class="formula-detail-label">Variables</span>
          <div class="formula-variables">
            ${(f.variables || []).map(v => `<span class="var-pill">${escapeHTML(v)}</span>`).join('')}
          </div>
        </div>
        <div>
          <span class="formula-detail-label">When to use</span>
          <p class="formula-detail-text">${escapeHTML(f.when)}</p>
        </div>
      </div>
    </article>
  `).join('');
}

/* ============================================
   AI COACH / STUDY PLANNER
   ============================================ */
function initCoach() {
  $('refreshPlanBtn').addEventListener('click', () => {
    buildAndRenderPlan(true);
    showToast(state.lang==='ka'?'სასწავლო გეგმა განახლდა.':'Study plan refreshed.');
  });

  $('chatSendBtn').addEventListener('click', handleChatSend);
  $('chatInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleChatSend();
    }
  });

  // Initial render
  renderCoach();
  initChat();
}

function getLevelInfo() {
  const overall = overallMastery();
  const p = overall.percent;
  const total = overall.total;
  if (total < 4) {
    return { label: 'Not assessed yet', cls: 'beginner', desc: 'Take a test or a quick diagnostic so the coach can evaluate your level.' };
  }
  if (p < 50) return { label: 'Beginner', cls: 'beginner', desc: 'Focus on foundations and core definitions.' };
  if (p < 75) return { label: 'Intermediate', cls: 'intermediate', desc: 'You have a base. Strengthen weak topics and practice application.' };
  return { label: 'Advanced', cls: 'advanced', desc: 'Strong performance. Refine speed, accuracy, and harder exam questions.' };
}

function renderCoach() {
  renderAssessment();
  buildAndRenderPlan(false);
}

function renderAssessment() {
  const overall = overallMastery();
  $('coachOverall').textContent = overall.total ? `${overall.percent}%` : '0%';

  const level = getLevelInfo();
  const badge = $('coachLevelBadge');
  badge.textContent = level.label;
  badge.className = `level-badge ${level.cls}`;

  // bars
  const topics = ['Anatomy', 'Molecular Biology', 'Chemistry'];
  const colors = { 'Anatomy': 'linear-gradient(90deg,#1F8A7A,#5DC2B2)', 'Molecular Biology': 'linear-gradient(90deg,#6D5BD0,#9A8BE3)', 'Chemistry': 'linear-gradient(90deg,#D89B2B,#F0C86A)' };
  $('coachBars').innerHTML = topics.map(t => {
    const m = state.mastery[t] || { correct: 0, total: 0 };
    const p = m.total ? pct(m.correct, m.total) : 0;
    return `
      <div class="assess-bar-row">
        <div class="assess-bar-top">
          <span class="assess-bar-name">${escapeHTML(topicName(t))}</span>
          <span class="assess-bar-val">${m.total ? p + '%' : (state.lang==='ka'?'მონაცემი არ არის':'No data')} ${m.total ? `<span style="color:var(--ink-faint);font-weight:500">(${m.correct}/${m.total})</span>` : ''}</span>
        </div>
        <div class="assess-bar-track">
          <div class="assess-bar-fill" style="width:${p}%; background:${colors[t]};"></div>
        </div>
      </div>
    `;
  }).join('');

  // insights
  const { strongest, weakest } = getStrongestWeakest();
  const insights = [];
  if (!overall.total) {
    insights.push({ type: 'focus', label: 'Get started', text: 'No test data yet. Take a <strong>quick diagnostic test</strong> (mixed, 5 questions) so I can identify your level and build a real plan.' });
    insights.push({ type: 'good', label: 'Tip', text: 'Try the <strong>Organ Simulations</strong> to build intuition before testing. Visual learning helps concepts stick.' });
  } else {
    if (strongest) {
      insights.push({ type: 'good', label: 'Strong area', text: `<strong>${escapeHTML(strongest.name)}</strong> is your strongest topic at <strong>${strongest.percent}%</strong>. Keep it sharp with occasional mixed practice.` });
    }
    if (weakest) {
      const same = strongest && strongest.name === weakest.name;
      if (same) {
        insights.push({ type: 'focus', label: 'Next step', text: `You've only practiced <strong>${escapeHTML(weakest.name)}</strong> so far. Try questions from the other topics to get a full picture of your level.` });
      } else {
        insights.push({ type: 'focus', label: 'Needs focus', text: `<strong>${escapeHTML(weakest.name)}</strong> needs the most attention (${weakest.percent}%). Your plan below prioritizes it.` });
      }
    }
    // add a role-specific insight
    const role = getRole();
    if (role === 'applicant') {
      insights.push({ type: 'focus', label: 'Exam tip', text: overall.percent >= 70 ? 'You are close to exam-ready. Switch to <strong>timed hard mode</strong> and aim for consistency above 80%.' : 'Use <strong>timed mode</strong> and focus on accuracy first, then speed. Review every explanation you miss.' });
    } else if (role === 'teacher') {
      insights.push({ type: 'good', label: 'Class insight', text: 'Use the <strong>Question Bank preview</strong> to select items by topic and difficulty. The topic breakdown highlights where learners typically struggle.' });
    } else {
      insights.push({ type: 'good', label: 'Study tip', text: 'A good rhythm: <strong>learn (simulation/formula) → practice (test) → review (explanations)</strong>. Repeat for your weakest topic.' });
    }
  }

  $('coachInsights').innerHTML = insights.map(i => `
    <div class="insight-card ${i.type}">
      <div class="insight-label">${escapeHTML(i.label)}</div>
      <div class="insight-text">${i.text}</div>
    </div>
  `).join('');
}

function buildAndRenderPlan(forceRefresh = false) {
  const planEl = $('planTimeline');
  const role = getRole();
  const cfg = getRoleConfig();
  const overall = overallMastery();
  const { weakest, strongest } = getStrongestWeakest();

  // Determine priority topics (weakest first)
  const topicEntries = Object.entries(state.mastery).map(([name, v]) => ({
    name,
    percent: v.total ? pct(v.correct, v.total) : -1,
    total: v.total
  }));
  // If no data, default priority
  let priorities;
  if (overall.total === 0) {
    priorities = ['Anatomy', 'Molecular Biology', 'Chemistry'];
  } else {
    priorities = [...topicEntries]
      .sort((a, b) => {
        // unattempted first? no, weakest attempted first, then unattempted
        if (a.total === 0 && b.total === 0) return 0;
        if (a.total === 0) return 1;
        if (b.total === 0) return -1;
        return a.percent - b.percent;
      })
      .map(t => t.name);
  }

  const focus = priorities[0];
  const second = priorities[1] || 'Molecular Biology';
  const third = priorities[2] || 'Chemistry';

  const plan = buildPlanForRole(role, focus, second, third, overall, weakest);

  planEl.innerHTML = plan.map(item => `
    <div class="plan-item">
      <div class="plan-day">
        <span class="plan-day-label ${item.tone || ''}">${escapeHTML(item.day)}</span>
      </div>
      <div class="plan-body">
        <div class="plan-title">${escapeHTML(item.title)}</div>
        <div class="plan-desc">${item.desc}</div>
        <div class="plan-actions">
          ${item.actions.map(a => `
            <button class="plan-action" data-goto="${escapeHTML(a.goto)}" ${a.prefill ? `data-prefill='${escapeHTML(JSON.stringify(a.prefill))}'` : ''}>
              <span class="pa-dot"></span>${escapeHTML(a.label)}
            </button>
          `).join('')}
        </div>
      </div>
    </div>
  `).join('');

  // Attach prefill handlers
  $all('.plan-action[data-prefill]', planEl).forEach(btn => {
    btn.addEventListener('click', () => {
      try {
        const prefill = JSON.parse(btn.getAttribute('data-prefill'));
        applyTestPrefill(prefill);
      } catch (e) { /* ignore */ }
    });
  });

  state.lastPlan = { generatedAt: new Date().toISOString(), role, focus };
  saveState();
}

function applyTestPrefill(prefill) {
  if (prefill.subject) $('testSubject').value = prefill.subject;
  if (prefill.difficulty) $('testDifficulty').value = prefill.difficulty;
  if (prefill.count) $('testCount').value = String(prefill.count);
  if (typeof prefill.timed === 'boolean') $('testTimedToggle').checked = prefill.timed;
  renderQuestionBankPreview();
}

function topicToSubjectValue(topic) {
  if (topic === 'Anatomy') return 'anatomy';
  if (topic === 'Molecular Biology') return 'molecular';
  if (topic === 'Chemistry') return 'chemistry';
  return 'all';
}

function topicFormulaFilter(topic) {
  if (topic === 'Anatomy') return 'anatomy';
  if (topic === 'Molecular Biology') return 'molecular';
  if (topic === 'Chemistry') return 'chemistry';
  return 'all';
}

function buildPlanForRole(role, focus, second, third, overall, weakest) {
  const focusSub = topicToSubjectValue(focus);
  const secondSub = topicToSubjectValue(second);
  const thirdSub = topicToSubjectValue(third);
  const focusFormula = topicFormulaFilter(focus);
  const weakPct = weakest ? weakest.percent : null;
  const hasData = overall.total > 0;
  const ka = state.lang === 'ka';
  const fName = topicName(focus);
  const sName = topicName(second);
  const tName = topicName(third);

  const focusWhy = hasData
    ? (ka
      ? `შენი მიმდინარე სიზუსტე თემაში <strong>${escapeHTML(fName)}</strong> არის ${weakPct !== null && weakest && weakest.name === focus ? `<strong>${weakPct}%</strong>` : 'შენი ყველაზე დაბალი მაჩვენებელი'}. მის პრიორიტეტიზაციას ყველაზე სწრაფად აამაღლებს საერთო ქულას.`
      : `Your current accuracy in <strong>${escapeHTML(focus)}</strong> is ${weakPct !== null && weakest && weakest.name === focus ? `<strong>${weakPct}%</strong>` : 'your lowest area'}. Prioritizing it will raise your overall score fastest.`)
    : (ka
      ? `<strong>${escapeHTML(fName)}</strong> კარგი საწყისი წერტილია. ჯერ მყარი საფუძველი ააშენე აქ.`
      : `<strong>${escapeHTML(focus)}</strong> is a great starting point. Build a solid base here before moving on.`);

  if (role === 'applicant') {
    return [
      {
        day: 'Day 1',
        tone: '',
        title: `Focus: ${focus} fundamentals`,
        desc: `${focusWhy} Review the key formulas/concepts, then run a targeted practice set.`,
        actions: [
          { label: 'Review formulas', goto: 'formulas' },
          { label: `Practice ${focus}`, goto: 'tests', prefill: { subject: focusSub, difficulty: 'medium', count: '8', timed: false } }
        ]
      },
      {
        day: 'Day 2',
        tone: 'violet',
        title: `${focus} — exam-style timed drill`,
        desc: `Push into exam conditions. Take a timed set on <strong>${escapeHTML(focus)}</strong> and carefully read every explanation you miss. Aim for 80%+.`,
        actions: [
          { label: 'Timed drill', goto: 'tests', prefill: { subject: focusSub, difficulty: 'hard', count: '5', timed: true } },
          { label: 'Ask the coach', goto: 'coach' }
        ]
      },
      {
        day: 'Day 3',
        tone: 'amber',
        title: `Strengthen ${second}`,
        desc: `Cover your next priority area. Review related formulas, then take a mixed-difficulty set to expose gaps.`,
        actions: [
          { label: `${second} formulas`, goto: 'formulas' },
          { label: `Practice ${second}`, goto: 'tests', prefill: { subject: secondSub, difficulty: 'medium', count: '8', timed: false } }
        ]
      },
      {
        day: 'Day 4',
        tone: '',
        title: `Simulation + concept reinforcement`,
        desc: `Use an organ simulation to connect theory to process. Then answer follow-up questions in the coach chat about what you observed.`,
        actions: [
          { label: 'Open simulations', goto: 'simulations' },
          { label: 'Ask the coach', goto: 'coach' }
        ]
      },
      {
        day: 'Day 5',
        tone: 'rose',
        title: 'Full mixed mock (timed)',
        desc: `Take a full mixed test across Anatomy, Molecular Biology, and Chemistry. Use the breakdown to confirm your weak spots are improving.`,
        actions: [
          { label: 'Start mock test', goto: 'tests', prefill: { subject: 'all', difficulty: 'hard', count: '10', timed: true } },
          { label: 'Check dashboard', goto: 'dashboard' }
        ]
      }
    ];
  }

  if (role === 'teacher') {
    return [
      {
        day: 'Today',
        tone: '',
        title: 'Review the question bank',
        desc: `Browse questions by subject and difficulty. Use the preview to pick items for class discussion or a quick quiz. Current weakest area in data: <strong>${escapeHTML(focus)}</strong>.`,
        actions: [
          { label: 'Open question bank', goto: 'tests' },
          { label: `Filter ${focus}`, goto: 'tests', prefill: { subject: focusSub, difficulty: 'all', count: '10', timed: false } }
        ]
      },
      {
        day: 'Lesson 1',
        tone: 'violet',
        title: `Demonstrate: ${focus} concept`,
        desc: `Use a simulation or formula reference as a live class demonstration. Ask students to predict outcomes before changing parameters.`,
        actions: [
          { label: 'Open simulations', goto: 'simulations' },
          { label: 'Open formulas', goto: 'formulas' }
        ]
      },
      {
        day: 'Lesson 2',
        tone: 'amber',
        title: `Guided practice: ${second}`,
        desc: `Run a short practice set on <strong>${escapeHTML(second)}</strong>. Use the explanations as discussion prompts for why answers are right or wrong.`,
        actions: [
          { label: `Practice ${second}`, goto: 'tests', prefill: { subject: secondSub, difficulty: 'medium', count: '5', timed: false } }
        ]
      },
      {
        day: 'Check',
        tone: '',
        title: 'Assess readiness & reteach',
        desc: `Review topic mastery on the dashboard. If <strong>${escapeHTML(focus)}</strong> remains low, reteach with the simulation and assign an easy follow-up set.`,
        actions: [
          { label: 'View dashboard', goto: 'dashboard' },
          { label: 'Easy follow-up', goto: 'tests', prefill: { subject: focusSub, difficulty: 'easy', count: '5', timed: false } }
        ]
      }
    ];
  }

  // Student (default)
  return [
    {
      day: 'Step 1',
      tone: '',
      title: `Learn: ${focus} basics`,
      desc: `${focusWhy} Start by exploring the key concept in a visual way.`,
      actions: [
        { label: focus === 'Chemistry' ? 'Review formulas' : 'Try a simulation', goto: focus === 'Chemistry' ? 'formulas' : 'simulations' },
        { label: 'Ask the coach', goto: 'coach' }
      ]
    },
    {
      day: 'Step 2',
      tone: 'violet',
      title: `Practice: ${focus} (easy)`,
      desc: `Take a short, low-pressure quiz on <strong>${escapeHTML(focus)}</strong>. Read each explanation carefully — mistakes are part of learning.`,
      actions: [
        { label: `Start easy quiz`, goto: 'tests', prefill: { subject: focusSub, difficulty: 'easy', count: '5', timed: false } }
      ]
    },
    {
      day: 'Step 3',
      tone: 'amber',
      title: `Build up: ${second}`,
      desc: `Once you feel comfortable, move to <strong>${escapeHTML(second)}</strong>. Review one formula or concept, then try a few questions.`,
      actions: [
        { label: 'Review formulas', goto: 'formulas' },
        { label: `Practice ${second}`, goto: 'tests', prefill: { subject: secondSub, difficulty: 'easy', count: '5', timed: false } }
      ]
    },
    {
      day: 'Step 4',
      tone: '',
      title: 'Mix & check your understanding',
      desc: `Try a mixed practice set to see how well you can switch between topics. This helps prepare you for real tests.`,
      actions: [
        { label: 'Mixed practice', goto: 'tests', prefill: { subject: 'all', difficulty: 'medium', count: '8', timed: false } },
        { label: 'View progress', goto: 'dashboard' }
      ]
    }
  ];
}

/* ============================================
   COACH CHAT (rule-based, local)
   ============================================ */
let chatHistory = [];

function initChat() {
  chatHistory = [];
  const role = getRoleConfig();
  const welcome = buildWelcomeMessage();
  chatHistory.push({ from: 'coach', text: welcome });
  renderChat();
  renderSuggestions();
}

function buildWelcomeMessage() {
  const cfg = getRoleConfig();
  const overall = overallMastery();
  const { weakest } = getStrongestWeakest();
  const name = cfg.label;

  let msg = `<p><span class="chat-label">Your coach</span></p>`;
  msg += `<p>Hi! I'm your ChemBio Lab coach, tuned for a <strong>${escapeHTML(name.toLowerCase())}</strong>.</p>`;
  if (overall.total === 0) {
    msg += `<p>I don't have test results yet, so I'll start with the basics. Ask me about a formula, an organ simulation, or take a quick test and I'll help you understand what to improve.</p>`;
  } else {
    msg += `<p>You've answered <strong>${overall.total}</strong> question${overall.total === 1 ? '' : 's'} so far with <strong>${overall.percent}%</strong> overall accuracy.`;
    if (weakest) msg += ` Your biggest growth area right now is <strong>${escapeHTML(weakest.name)}</strong> (${weakest.percent}%).`;
    msg += `</p><p>Ask me anything — for example, why an answer was wrong, how a formula works, or what's happening in a simulation.</p>`;
  }
  return msg;
}

function renderChat() {
  const container = $('chatMessages');
  container.innerHTML = chatHistory.map(m => {
    const isUser = m.from === 'user';
    return `
      <div class="chat-msg ${isUser ? 'user' : 'coach'}">
        <div class="chat-msg-avatar" aria-hidden="true">${isUser ? 'You' : 'AI'}</div>
        <div class="chat-bubble">${m.text}</div>
      </div>
    `;
  }).join('');
  container.scrollTop = container.scrollHeight;
}

function renderSuggestions() {
  const container = $('chatSuggestions');
  const { weakest } = getStrongestWeakest();
  const suggestions = [];

  if (weakest) {
    suggestions.push(`How can I improve in ${weakest.name}?`);
  } else {
    suggestions.push('How should I start studying?');
  }
  suggestions.push('Explain the cardiac output formula');
  suggestions.push('Why is the pulmonary vein oxygenated?');
  suggestions.push('How do I use the Hardy-Weinberg equation?');

  // keep it to 4
  const picks = suggestions.slice(0, 4);
  container.innerHTML = picks.map(s => `<button class="suggestion-chip" data-suggest="${escapeHTML(s)}">${escapeHTML(s)}</button>`).join('');

  $all('.suggestion-chip[data-suggest]', container).forEach(btn => {
    btn.addEventListener('click', () => {
      $('chatInput').value = btn.getAttribute('data-suggest');
      handleChatSend();
    });
  });
}

function handleChatSend() {
  const input = $('chatInput');
  const text = input.value.trim();
  if (!text) return;

  // add user message
  chatHistory.push({ from: 'user', text: `<p>${escapeHTML(text)}</p>` });
  input.value = '';
  renderChat();

  // generate reply
  const reply = generateCoachReply(text);
  // small natural delay
  setTimeout(() => {
    chatHistory.push({ from: 'coach', text: reply });
    renderChat();
  }, 250);
}

function generateCoachReply(userText) {
  const q = userText.toLowerCase();
  const role = getRole();
  const overall = overallMastery();
  const { weakest, strongest } = getStrongestWeakest();

  // 1) Check for question/explanation lookup (user references "question 1", "missed question", or pastes question text)
  const qMatch = findMentionedQuestion(q);
  if (qMatch) {
    return answerAboutQuestion(qMatch, q);
  }

  // 2) Topic improvement / weak spots
  if (q.includes('improve') || q.includes('weak') || q.includes('focus') || q.includes('what should i study') || q.includes('where to start') || q.includes('how should i start')) {
    return answerStudyAdvice(q);
  }

  // 3) Cardiac output / heart
  if (q.includes('cardiac output') || (q.includes('heart rate') && q.includes('formula')) || (q.includes('stroke volume') && q.includes('formula'))) {
    return `
      <p><span class="chat-label">Formula</span></p>
      <p><strong>Cardiac Output (CO) = Heart Rate (HR) × Stroke Volume (SV)</strong></p>
      <p>It tells you how much blood the heart pumps per minute. For example, HR = 75 bpm and SV = 70 mL/beat gives CO = 5250 mL/min = <strong>5.25 L/min</strong>.</p>
      <p><strong>When to use it:</strong> when you need to understand how the heart responds to exercise, dehydration, or illness. If HR rises but SV falls (e.g., low blood volume), CO may not increase as much as expected.</p>
      <p>Try this in the <strong>Heart Simulation</strong>: raise activity and lower hydration to see the trade-off.</p>
    `;
  }

  // 4) Pulmonary vein question
  if (q.includes('pulmonary vein') && (q.includes('oxygen') || q.includes('why'))) {
    return `
      <p><span class="chat-label">Anatomy</span></p>
      <p>The <strong>pulmonary veins</strong> are oxygenated because they carry blood <em>from the lungs back to the left atrium of the heart</em>.</p>
      <p>Most veins carry deoxygenated blood, but the pulmonary veins are the exception: the blood has just passed through the lung capillaries where it picked up oxygen and released CO₂.</p>
      <p><strong>Quick memory tip:</strong> arteries carry blood <em>away</em> from the heart, veins carry blood <em>toward</em> the heart. The oxygenation depends on whether the blood is coming from the lungs or going to the body.</p>
    `;
  }

  // 5) Hardy-Weinberg
  if (q.includes('hardy') || q.includes('weinberg') || (q.includes('allele') && q.includes('frequency'))) {
    return `
      <p><span class="chat-label">Molecular Biology</span></p>
      <p><strong>Hardy–Weinberg equations:</strong> <code>p + q = 1</code> and <code>p² + 2pq + q² = 1</code></p>
      <p>Where <strong>p</strong> = dominant allele frequency, <strong>q</strong> = recessive allele frequency.</p>
      <p><strong>Example:</strong> if q = 0.2 (recessive allele), then p = 0.8. The carrier frequency (heterozygous) is <strong>2pq = 2 × 0.8 × 0.2 = 0.32 (32%)</strong>.</p>
      <p><strong>Use it when:</strong> you need to estimate carrier rates or genotype frequencies in a population that is not evolving (no selection, mutation, migration, drift, or non-random mating).</p>
    `;
  }

  // 6) pH
  if (q.includes('ph') && (q.includes('formula') || q.includes('calculate') || q.includes('what is') || q.includes('explain'))) {
    return `
      <p><span class="chat-label">Chemistry</span></p>
      <p><strong>pH = -log₁₀[H⁺]</strong></p>
      <p>It converts hydrogen ion concentration into an easy scale. Example: [H⁺] = 1 × 10⁻³ M → pH = 3 (acidic).</p>
      <p><strong>Remember:</strong> lower pH = more acidic (more H⁺). Higher pH = more basic. A change of 1 pH unit means a 10× change in [H⁺].</p>
      <p>You can also see pH in action in the <strong>Digestion simulation</strong>, where stomach pH affects pepsin enzyme activity.</p>
    `;
  }

  // 7) Simulation questions
  if (q.includes('simulation') || q.includes('heart') || q.includes('lung') || q.includes('kidney') || q.includes('digestion') || q.includes('stomach') || q.includes('alveoli') || q.includes('nephron')) {
    return answerSimulationQuestion(q);
  }

  // 8) Formula lookup
  const formulaMatch = findFormulaMatch(q);
  if (formulaMatch) {
    return answerAboutFormula(formulaMatch);
  }

  // 9) Test / score
  if (q.includes('score') || q.includes('result') || q.includes('test') || q.includes('how did i do')) {
    return answerScoreQuestion();
  }

  // 10) DNA / RNA / transcription / translation
  if (q.includes('dna') || q.includes('rna') || q.includes('transcription') || q.includes('translation') || q.includes('codon') || q.includes('mrna')) {
    return `
      <p><span class="chat-label">Molecular Biology</span></p>
      <p><strong>DNA → RNA → Protein</strong> is the central flow of genetic information.</p>
      <ul>
        <li><strong>Transcription</strong> (nucleus): DNA template is copied into mRNA. Base pairing: A→U, T→A, C→G, G→C.</li>
        <li><strong>Translation</strong> (ribosome): mRNA codons (3 bases) are read to assemble amino acids into a protein. AUG is the usual start codon.</li>
      </ul>
      <p>Example: DNA template 3'-TAC GGA TCA-5' becomes mRNA 5'-AUG CCU AGU-3'.</p>
      <p>If you want, ask me about a specific DNA sequence and I'll walk you through the mRNA result.</p>
    `;
  }

  // 11) Enzyme
  if (q.includes('enzyme') || q.includes('denature') || q.includes('active site')) {
    return `
      <p><span class="chat-label">Biology</span></p>
      <p>Enzymes are biological catalysts. Their <strong>active site</strong> shape determines which substrate they can bind (like a specific fit).</p>
      <p><strong>Temperature and pH</strong> affect enzyme activity. Too hot or the wrong pH can <strong>denature</strong> the enzyme (change its shape), so the substrate no longer fits well and the reaction slows down.</p>
      <p>See this in action in the <strong>Digestion simulation</strong> by changing stomach pH — pepsin works best around pH 1.5–2.5.</p>
    `;
  }

  // Fallback
  return fallbackAnswer(q);
}

function findMentionedQuestion(q) {
  // "question 3", "q3", "missed question 2"
  const numMatch = q.match(/(?:question|q)\s*#?\s*(\d{1,2})/);
  if (numMatch) {
    const n = parseInt(numMatch[1], 10);
    // If we have a last result, use that
    if (lastTestResult && lastTestResult.review && lastTestResult.review[n - 1]) {
      return lastTestResult.review[n - 1].q;
    }
    // Otherwise map to bank by index
    if (QUESTION_BANK[n - 1]) return QUESTION_BANK[n - 1];
  }

  // Try to find by keyword overlap
  let best = null;
  let bestScore = 0;
  for (const qb of QUESTION_BANK) {
    const hay = qb.question.toLowerCase();
    let score = 0;
    const words = q.split(/[^a-z0-9]+/).filter(w => w.length > 3);
    words.forEach(w => { if (hay.includes(w)) score++; });
    // boost for distinctive terms
    ['alveoli', 'nephron', 'glomerulus', 'sinoatrial', 'sa node', 'bile', 'hardy', 'weinberg', 'pepsin', 'molarity', 'ideal gas', 'pulmonary'].forEach(term => {
      if (q.includes(term) && hay.includes(term)) score += 3;
    });
    if (score > bestScore) { bestScore = score; best = qb; }
  }
  if (bestScore >= 3) return best;
  return null;
}

function answerAboutQuestion(question, userQ) {
  const correct = question.options[question.correctIndex];
  return `
    <p><span class="chat-label">Question explanation</span></p>
    <p><strong>Question:</strong> ${escapeHTML(question.question)}</p>
    <p><strong>Correct answer:</strong> ${escapeHTML(correct)}</p>
    <p><strong>Why:</strong> ${escapeHTML(question.explanation)}</p>
    <p><strong>Study tip:</strong> ${getTipForTopic(question.topic)}</p>
  `;
}

function getTipForTopic(topic) {
  if (topic === 'Anatomy') return 'Connect this to the organ simulation — seeing the process makes the function easier to remember.';
  if (topic === 'Molecular Biology') return 'Write the sequence/process step-by-step. For DNA/RNA questions, always check direction (5\' to 3\') and base pairing rules.';
  if (topic === 'Chemistry') return 'Write down the formula first, plug in values with units, then calculate. Unit tracking prevents most mistakes.';
  return 'Review the related formula and try a similar practice question.';
}

function answerStudyAdvice(q) {
  const overall = overallMastery();
  const { weakest, strongest } = getStrongestWeakest();
  const role = getRole();

  if (!overall.total) {
    return `
      <p><span class="chat-label">Study advice</span></p>
      <p>The best way to start is with a quick diagnostic:</p>
      <ul>
        <li>Take a <strong>5-question mixed test</strong> to find your baseline.</li>
        <li>Open one <strong>simulation</strong> (Heart or Lungs is a great first pick) and experiment with the controls.</li>
        <li>Review 2–3 <strong>formulas</strong> you recognize and read their "when to use" notes.</li>
      </ul>
      <p>After that, I'll build a plan based on your actual results. Want me to point you to a specific topic?</p>
    `;
  }

  const lines = [];
  lines.push(`<p><span class="chat-label">Personalized advice</span></p>`);
  lines.push(`<p>Based on your results (<strong>${overall.percent}%</strong> overall across ${overall.total} questions):</p>`);
  lines.push('<ul>');
  if (weakest) lines.push(`<li><strong>Priority:</strong> ${escapeHTML(weakest.name)} (${weakest.percent}%). Spend most of your next session here.</li>`);
  if (strongest && strongest.name !== (weakest && weakest.name)) lines.push(`<li><strong>Keep strong:</strong> ${escapeHTML(strongest.name)} (${strongest.percent}%). Maintain with occasional mixed questions.</li>`);
  if (role === 'applicant') lines.push(`<li><strong>Exam strategy:</strong> do timed hard sets, then review every wrong answer explanation immediately.</li>`);
  else if (role === 'teacher') lines.push(`<li><strong>Teaching angle:</strong> use the weakest topic for a demonstration + guided practice sequence.</li>`);
  else lines.push(`<li><strong>Learning rhythm:</strong> simulation/formula → short quiz → review explanations → repeat.</li>`);
  lines.push('</ul>');
  lines.push(`<p>I’ve also updated your <strong>Study Plan</strong> on this page to focus on ${escapeHTML(weakest ? weakest.name : 'your core topics')}.</p>`);
  return lines.join('');
}

function answerSimulationQuestion(q) {
  if (q.includes('heart') || q.includes('cardiac') || q.includes('pulse') || q.includes('blood pressure')) {
    return `
      <p><span class="chat-label">Simulation: Heart</span></p>
      <p>In the Heart simulation, increasing <strong>activity level</strong> raises heart rate and cardiac output to deliver more oxygen. Lowering <strong>hydration</strong> reduces blood volume, which can lower stroke volume and force the heart to beat faster to compensate.</p>
      <p>Watch the <strong>CO = HR × SV</strong> readout — it's the key relationship. Try setting activity high and hydration low to see strain.</p>
    `;
  }
  if (q.includes('lung') || q.includes('breath') || q.includes('alveol') || q.includes('oxygen saturation') || q.includes('spo2')) {
    return `
      <p><span class="chat-label">Simulation: Lungs</span></p>
      <p>The Lungs simulation shows how <strong>breathing rate</strong> and <strong>airway openness</strong> affect ventilation and gas exchange. Alveoli are where oxygen diffuses into blood and CO₂ diffuses out.</p>
      <p>Try narrowing the airway to see oxygen saturation drop — this models what happens when airflow is restricted.</p>
    `;
  }
  if (q.includes('kidney') || q.includes('nephron') || q.includes('urine') || q.includes('filtration') || q.includes('adh') || q.includes('glomerul')) {
    return `
      <p><span class="chat-label">Simulation: Kidney</span></p>
      <p>The Kidney simulation models filtration and water balance. When <strong>hydration is low</strong>, ADH rises, the collecting ducts reabsorb more water, and urine becomes more concentrated.</p>
      <p>When <strong>blood pressure drops</strong>, glomerular filtration rate (GFR) falls. This shows why adequate blood pressure matters for waste removal.</p>
    `;
  }
  if (q.includes('digestion') || q.includes('stomach') || q.includes('pepsin') || q.includes('enzyme') || q.includes('ph')) {
    return `
      <p><span class="chat-label">Simulation: Digestion</span></p>
      <p>The Digestion simulation shows how <strong>stomach pH</strong> controls pepsin activity. Pepsin works best around pH 1.5–2.5. When pH rises (less acidic), protein digestion drops.</p>
      <p>Also try changing meal composition: protein-heavy meals need more enzyme action and tend to stay in the stomach longer.</p>
    `;
  }
  return `
    <p><span class="chat-label">Simulations</span></p>
    <p>We have four interactive simulations: <strong>Heart</strong>, <strong>Lungs</strong>, <strong>Kidney</strong>, and <strong>Stomach & Digestion</strong>. Each one lets you change real parameters and see live readouts with explanations.</p>
    <p>Which one would you like help with?</p>
  `;
}

function findFormulaMatch(q) {
  let best = null;
  let bestScore = 0;
  for (const f of FORMULAS) {
    const hay = (f.name + ' ' + f.description + ' ' + f.expression + ' ' + f.categoryLabel).toLowerCase();
    let score = 0;
    const terms = ['ph', 'ideal gas', 'molarity', 'dilution', 'yield', 'gibbs', 'cardiac', 'blood pressure', 'bmi', 'hardy', 'respiration', 'photosynthesis', 'map'];
    terms.forEach(t => { if (q.includes(t) && hay.includes(t)) score += 3; });
    q.split(/[^a-z0-9]+/).filter(w => w.length > 3).forEach(w => { if (hay.includes(w)) score++; });
    if (score > bestScore) { bestScore = score; best = f; }
  }
  return bestScore >= 2 ? best : null;
}

function answerAboutFormula(f) {
  return `
    <p><span class="chat-label">Formula</span></p>
    <p><strong>${escapeHTML(f.name)}</strong></p>
    <p><code>${escapeHTML(f.expression)}</code></p>
    <p>${escapeHTML(f.description)}</p>
    <p><strong>Variables:</strong> ${escapeHTML(f.variables.join('; '))}</p>
    <p><strong>When to use:</strong> ${escapeHTML(f.when)}</p>
  `;
}

function answerScoreQuestion() {
  const overall = overallMastery();
  if (!overall.total) {
    return `<p><span class="chat-label">Progress</span></p><p>You haven't taken a test yet. Start with a 5-question mixed test and I'll break down your results by topic.</p>`;
  }
  const { weakest, strongest } = getStrongestWeakest();
  const last = state.history[state.history.length - 1];
  let msg = `<p><span class="chat-label">Progress</span></p>`;
  msg += `<p>Your overall accuracy is <strong>${overall.percent}%</strong> (${overall.correct}/${overall.total} correct) across ${state.history.length} test${state.history.length === 1 ? '' : 's'}.</p>`;
  if (last) {
    msg += `<p>Last test: <strong>${last.percent}%</strong> (${last.correct}/${last.total}) on ${escapeHTML(last.subjectLabel)}.</p>`;
  }
  if (weakest) msg += `<p>Focus next on <strong>${escapeHTML(weakest.name)}</strong> (${weakest.percent}%).</p>`;
  if (strongest && strongest.name !== (weakest && weakest.name)) msg += `<p>Strongest area: <strong>${escapeHTML(strongest.name)}</strong> (${strongest.percent}%).</p>`;
  return msg;
}

function fallbackAnswer(q) {
  const { weakest } = getStrongestWeakest();
  const overall = overallMastery();
  const focusHint = weakest ? `Right now your best next focus is <strong>${escapeHTML(weakest.name)}</strong>.` : `Start with a mixed diagnostic test so I can assess your level.`;
  return `
    <p><span class="chat-label">Coach</span></p>
    <p>Good question. I can help with:</p>
    <ul>
      <li><strong>Missed test questions</strong> (ask "explain question 2" or paste the question)</li>
      <li><strong>Formulas</strong> (pH, molarity, cardiac output, Hardy–Weinberg, etc.)</li>
      <li><strong>Simulations</strong> (heart, lungs, kidney, digestion)</li>
      <li><strong>Study planning</strong> (what to focus on next)</li>
    </ul>
    <p>${focusHint}</p>
  `;
}

/* ============================================
   PLAN ACTION PREFILL (formula filter support)
   ============================================ */
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.plan-action[data-goto]');
  if (!btn) return;
  const goto = btn.getAttribute('data-goto');
  // if it's a formula action, try to pick a useful filter based on label
  if (goto === 'formulas') {
    const label = (btn.textContent || '').toLowerCase();
    if (label.includes('anatomy')) setFormulaFilter('anatomy');
    else if (label.includes('molecular')) setFormulaFilter('molecular');
    else if (label.includes('chemistry')) setFormulaFilter('chemistry');
    else setFormulaFilter('all');
  }
});

function setFormulaFilter(filter) {
  formulaFilter = filter;
  $all('.filter-chip[data-filter]').forEach(c => c.classList.toggle('active', c.dataset.filter === formulaFilter));
  // clear search when jumping via plan for clarity
  // (keep query if user typed one? better clear)
  // formulaQuery = '';
  // $('formulaSearch').value = '';
  renderFormulas();
}

/* ============================================
   FOCUS BANNER DEFAULT (before role chosen)
   ============================================ */
function applyDefaultFocusBanner() {
  $('focusBannerKicker').textContent = state.lang==='ka' ? 'შენთვის რეკომენდებული' : 'Recommended for you';
  $('focusBannerTitle').textContent = state.lang==='ka' ? 'ააშენე მყარი საფუძველი — ნაბიჯ-ნაბიჯ.' : 'Build your foundation, one concept at a time.';
  $('focusBannerText').textContent = state.lang==='ka' ? 'აირჩიე პროფილი გამოცდილების მოსარგებად, ან პირდაპირ გადადი სიმულაციაზე.' : 'Choose your profile to personalize the experience, or jump straight into a simulation to see biology in action.';
  $('focusBannerBtn').textContent = state.lang==='ka' ? 'პროფილის არჩევა' : 'Choose your profile';
  $('focusBannerBtn').onclick = () => showRoleModal();
}

/* ============================================
   KEYBOARD / ACCESSIBILITY SMALL HELPERS
   ============================================ */
function initKeyboard() {
  // Escape closes role modal only if role already selected
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const modal = $('roleModal');
      if (modal.classList.contains('show') && state.role) {
        modal.classList.remove('show');
      }
    }
  });
}

/* ============================================
   INIT
   ============================================ */
function init() {
  initTheme();
  initLang();
  initAuth();
  initNav();
  initRole();
  initSimulations();
  initTests();
  initFormulas();
  initCoach();
  initKeyboard();

  // If no role, set default focus banner
  if (!state.role) {
    applyDefaultFocusBanner();
    $('planRoleTag').textContent = state.lang==='ka' ? 'პერსონალური გეგმა' : 'Personalized plan';
  }

  // Default landing
  renderDashboard();
  renderSimulation();
  renderFormulas();

  // Ensure test setup info matches defaults
  renderQuestionBankPreview();

  // Restore last page if sensible
  const startPage = (state.lastPage && PAGES.includes(state.lastPage)) ? state.lastPage : 'dashboard';
  navigateTo(startPage);

  // Show modal on first visit (no role)
  if (!state.role) {
    showRoleModal();
  }
}

// Run
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

/* ============================================
   I18N (Georgian / English)
   ============================================ */
const I18N = {
  en: {
    'nav.dashboard': 'Dashboard', 'nav.simulations': 'Simulations', 'nav.tests': 'Tests', 'nav.formulas': 'Formulas', 'nav.coach': 'AI Coach', 'nav.switchProfile': 'Switch profile',
    'dash.eyebrow': 'Your learning space', 'dash.welcome': 'Welcome to',
    'dash.lead': 'Explore living systems, master molecules, and practice with purpose. Everything adapts to your level.',
    'dash.focusKicker': 'Recommended for you', 'dash.focusTitle': 'Build your foundation, one concept at a time.',
    'dash.focusText': 'Start with an organ simulation to see biology in action, then try a short practice test to check your understanding.',
    'dash.focusBtn': 'Start learning',
    'dash.statMastery': 'Overall mastery', 'dash.statMasteryNote': 'Take a test to measure your level',
    'dash.statTests': 'Tests completed', 'dash.statTestsNote': 'Across all subjects',
    'dash.statStrong': 'Strongest topic', 'dash.statStrongNote': 'Based on your results',
    'dash.statWeak': 'Needs focus', 'dash.statWeakNote': "We'll build a plan around this",
    'dash.topicMastery': 'Topic mastery', 'dash.topicMasterySub': 'Your accuracy by subject area, updated after every test.',
    'dash.takeTest': 'Take a test', 'dash.exploreModules': 'Explore modules', 'dash.exploreModulesSub': 'Jump into an interactive learning module.',
    'dash.modSimTitle': 'Organ Simulations', 'dash.modSimDesc': 'See how the heart, lungs, kidneys, and digestion respond in real time.',
    'dash.modTestTitle': 'Practice & Exam Tests', 'dash.modTestDesc': 'Timed quizzes with instant grading, explanations, and topic breakdowns.',
    'dash.modFormTitle': 'Formulas & Equations', 'dash.modFormDesc': 'A searchable reference hub for chemistry and biology formulas.',
    'dash.modCoachTitle': 'AI Study Coach', 'dash.modCoachDesc': 'Get a personalized study plan based on your real strengths and gaps.',
    'dash.recentResults': 'Recent test results', 'dash.recentResultsSub': 'Your latest attempts and what they mean for your next step.',
    'dash.noTestsTitle': 'No tests taken yet', 'dash.noTestsDesc': 'Complete a practice test and your results, topic breakdown, and personalized plan will appear here.',
    'dash.startPractice': 'Start a practice test',
    'sim.eyebrow': 'Biology in motion', 'sim.title1': 'Interactive', 'sim.title2': 'Organ Simulations',
    'sim.lead': 'Adjust real physiological parameters and watch how organs respond. Each simulation connects what you see to the biology behind it.',
    'sim.chooseOrgan': 'Choose an organ', 'sim.tipLabel': 'Tip:', 'sim.tipText': 'Try extreme values to see how the body compensates. The explanations update live.',
    'sim.live': 'Live simulation', 'sim.controls': 'Controls', 'sim.controlsSub': 'Adjust parameters to change the simulation.',
    'sim.reset': 'Reset', 'sim.whatsHappening': "What's happening", 'sim.whatsHappeningSub': 'A live explanation tied to your settings.', 'sim.keyConcepts': 'Key concepts',
    'tests.eyebrow': 'Practice with purpose', 'tests.title1': 'Interactive', 'tests.title2': 'Test Engine',
    'tests.lead': 'Test your knowledge across Anatomy, Molecular Biology, and Chemistry. Get instant grading, clear explanations, and a topic breakdown that feeds your study plan.',
    'tests.buildTitle': 'Build your test', 'tests.buildSub': 'Choose a subject, topic, and difficulty. Your profile sets a smart default.',
    'tests.subject': 'Subject', 'tests.allSubjects': 'All subjects (mixed)', 'tests.anatomy': 'Biology: Anatomy', 'tests.molecular': 'Biology: Molecular Biology', 'tests.chemistry': 'Chemistry',
    'tests.difficulty': 'Difficulty', 'tests.allLevels': 'All levels', 'tests.easy': 'Easy — Foundations', 'tests.medium': 'Medium — Applied', 'tests.hard': 'Hard — Exam/Advanced',
    'tests.count': 'Number of questions', 'tests.count5': '5 questions (quick)', 'tests.count8': '8 questions', 'tests.count10': '10 questions (full)',
    'tests.timedMode': 'Timed mode', 'tests.start': 'Start test', 'tests.bankPreview': 'Question bank preview',
    'tests.bankSub': 'A sample of questions matching your filters. Teachers can use this to review coverage.',
    'tests.inProgress': 'Test in progress', 'tests.footerNote': 'Answer all questions, then submit for instant grading.',
    'tests.cancel': 'Cancel', 'tests.submit': 'Submit test', 'tests.score': 'Score', 'tests.results': 'Test results',
    'tests.reviewAnswers': 'Review answers', 'tests.newTest': 'New test', 'tests.updatePlan': 'Update my study plan',
    'tests.topicBreakdown': 'Topic breakdown', 'tests.answerReview': 'Answer review & explanations',
    'form.eyebrow': 'Reference hub', 'form.title1': 'Formulas &', 'form.title2': 'Equations',
    'form.lead': 'A searchable reference for the key formulas and equations in Chemistry and Biology. Each entry explains the variables, units, and when to use it.',
    'form.searchPlaceholder': "Search formulas, e.g. 'pH', 'cardiac', 'Hardy-Weinberg'...",
    'form.filterAll': 'All', 'form.filterChem': 'Chemistry', 'form.filterBio': 'Biology', 'form.filterAnat': 'Anatomy/Physiology', 'form.filterMol': 'Molecular Biology',
    'form.emptyTitle': 'No formulas found', 'form.emptyDesc': 'Try a different search term or clear the filter.', 'form.clear': 'Clear search',
    'coach.eyebrow': 'Personal guidance', 'coach.title1': 'AI Learning', 'coach.title2': 'Coach',
    'coach.lead': 'See your current level, understand your weak spots, and follow a study plan built around your goals. Ask follow-up questions anytime.',
    'coach.refresh': 'Refresh plan', 'coach.assessTitle': 'Your level assessment', 'coach.assessSub': 'Based on your test performance across all topics.',
    'coach.overallAccuracy': 'Overall accuracy', 'coach.planTitle': 'Your personalized study plan', 'coach.planSub': 'A structured roadmap tailored to your role and weak areas.',
    'coach.chatTitle': 'Ask the Coach', 'coach.chatSub': 'Ask about a missed question, a formula, or an organ simulation.', 'coach.ready': 'Ready',
    'coach.chatPlaceholder': "Ask a question... (e.g., 'Why is the pulmonary vein oxygenated?')",
    'coach.disclaimer': "The coach uses your test results and built-in subject knowledge to give guidance. For medical or clinical questions, consult a qualified professional.",
    'role.eyebrow': 'Personalize your experience', 'role.title': 'Who is learning today?',
    'role.sub': 'Choose your profile. The platform will adapt its tone, recommendations, and question difficulty for you. You can switch anytime.',
    'role.student': 'Student', 'role.studentDesc': 'Visual, intuitive explanations and guided practice to build strong foundations.',
    'role.studentP1': 'Step-by-step explanations', 'role.studentP2': 'Foundational practice questions', 'role.studentP3': 'Learn by exploring simulations', 'role.chooseStudent': 'Choose Student',
    'role.applicant': 'Exam Applicant', 'role.applicantDesc': 'Intensive prep, exam-style practice, and focused tracking to master every topic.',
    'role.applicantP1': 'Harder, exam-style questions', 'role.applicantP2': 'Timed practice mode', 'role.applicantP3': 'Weak-spot driven study plan', 'role.chooseApplicant': 'Choose Applicant',
    'role.teacher': 'Teacher', 'role.teacherDesc': 'Ready-to-use question banks, difficulty filters, and class readiness insights.',
    'role.teacherP1': 'Browse & filter question bank', 'role.teacherP2': 'Difficulty and topic coverage', 'role.teacherP3': 'Lesson-ready explanations', 'role.chooseTeacher': 'Choose Teacher',
    'role.footerNote': 'Your profile and progress are saved locally in this browser.',
    'footer.tagline': 'an interactive learning space for Chemistry & Biology.', 'footer.note': 'Built for learning. Simulations are simplified models for educational purposes.',
    'auth.signIn': 'Sign in', 'auth.signUp': 'Sign up', 'auth.signOut': 'Sign out',
    'auth.eyebrow': 'Your account', 'auth.welcome': 'Welcome to ChemBio Lab',
    'auth.sub': 'Sign in to save your progress, or create an account. You can also continue as a guest.',
    'auth.email': 'Email', 'auth.password': 'Password', 'auth.name': 'Full name', 'auth.profile': 'Learning profile',
    'auth.signInBtn': 'Sign in', 'auth.signUpBtn': 'Create account', 'auth.guest': 'Continue as guest', 'auth.or': 'or',
    'auth.note': 'Demo auth: accounts are stored locally in this browser (no real server). Admin: admin@chembio.local / admin123',
    'auth.haveAccount': 'Already have an account? Sign in', 'auth.needAccount': 'Need an account? Sign up',
    'auth.signedInAs': 'Signed in as', 'auth.guestUser': 'Guest',
    'nav.admin': 'Admin',
    'admin.eyebrow': 'Management', 'admin.title1': 'Admin', 'admin.title2': 'Panel',
    'admin.lead': 'Manage local user accounts, view learning progress, and maintain the demo platform. This data is stored locally in this browser.',
    'admin.usersTitle': 'Users', 'admin.usersSub': 'Registered accounts on this device.',
    'admin.accountTitle': 'Current account', 'admin.accountSub': 'Your signed-in account details.',
    'admin.thName': 'Name', 'admin.thEmail': 'Email', 'admin.thRole': 'Role', 'admin.thTests': 'Tests', 'admin.thMastery': 'Mastery', 'admin.thActions': 'Actions',
    'admin.noUsers': 'No users found.', 'admin.delete': 'Delete', 'admin.reset': 'Reset progress', 'admin.you': 'You', 'admin.admin': 'Admin',
    'admin.confirmDelete': 'Delete this user account? This cannot be undone.', 'admin.confirmReset': 'Reset this user\'s progress?',
  },
  ka: {
    'nav.dashboard': 'მთავარი', 'nav.simulations': 'სიმულაციები', 'nav.tests': 'ტესტები', 'nav.formulas': 'ფორმულები', 'nav.coach': 'AI მწვრთნელი', 'nav.switchProfile': 'პროფილის შეცვლა',
    'dash.eyebrow': 'შენი სასწავლო სივრცე', 'dash.welcome': 'კეთილი იყოს შენი მობრძანება',
    'dash.lead': 'იკვლიე ცოცხალი სისტემები, დაეუფლე მოლეკულებს და ივარჯიშე მიზანმიმართულად. ყველაფერი შენს დონეს ეგუება.',
    'dash.focusKicker': 'შენთვის რეკომენდებული', 'dash.focusTitle': 'ააშენე მყარი საფუძველი — ნაბიჯ-ნაბიჯ.',
    'dash.focusText': 'დაიწყე ორგანოს სიმულაციით, რომ ბიოლოგია მოქმედებაში ნახო, შემდეგ კი სცადე მოკლე ტესტი ცოდნის შესამოწმებლად.',
    'dash.focusBtn': 'დაწყება',
    'dash.statMastery': 'საერთო ოსტატობა', 'dash.statMasteryNote': 'გააკეთე ტესტი დონის გასაზომად',
    'dash.statTests': 'დასრულებული ტესტები', 'dash.statTestsNote': 'ყველა საგანში',
    'dash.statStrong': 'უძლიერესი თემა', 'dash.statStrongNote': 'შენი შედეგების მიხედვით',
    'dash.statWeak': 'საჭიროებს ყურადღებას', 'dash.statWeakNote': 'ამაზე ავაგებთ გეგმას',
    'dash.topicMastery': 'თემების ოსტატობა', 'dash.topicMasterySub': 'სიზუსტე საგნების მიხედვით — ახლდება ყოველი ტესტის შემდეგ.',
    'dash.takeTest': 'ტესტის დაწყება', 'dash.exploreModules': 'მოდულები', 'dash.exploreModulesSub': 'გადადი ინტერაქტიულ სასწავლო მოდულზე.',
    'dash.modSimTitle': 'ორგანოს სიმულაციები', 'dash.modSimDesc': 'ნახე რეალურ დროში, როგორ რეაგირებს გული, ფილტვები, თირკმელები და საჭმლის მონელება.',
    'dash.modTestTitle': 'სავარჯიშო და საგამოცდო ტესტები', 'dash.modTestDesc': 'დროიანი ქვიზები მომენტალური შეფასებით, ახსნებით და თემატური ანალიზით.',
    'dash.modFormTitle': 'ფორმულები და განტოლებები', 'dash.modFormDesc': 'ქიმიისა და ბიოლოგიის ფორმულების მოსახერხებელი საცნობარო.',
    'dash.modCoachTitle': 'AI სასწავლო მწვრთნელი', 'dash.modCoachDesc': 'მიიღე პერსონალური სასწავლო გეგმა შენი ძლიერი და სუსტი მხარეების მიხედვით.',
    'dash.recentResults': 'ბოლო ტესტის შედეგები', 'dash.recentResultsSub': 'შენი ბოლო მცდელობები და რა უნდა გააკეთო შემდეგ.',
    'dash.noTestsTitle': 'ტესტები ჯერ არ გაქვს', 'dash.noTestsDesc': 'შეასრულე სავარჯიშო ტესტი და აქ გამოჩნდება შედეგები, თემების ანალიზი და პერსონალური გეგმა.',
    'dash.startPractice': 'სავარჯიშო ტესტის დაწყება',
    'sim.eyebrow': 'ბიოლოგია მოძრაობაში', 'sim.title1': 'ინტერაქტიული', 'sim.title2': 'ორგანოს სიმულაციები',
    'sim.lead': 'შეცვალე ფიზიოლოგიური პარამეტრები და ნახე, როგორ რეაგირებენ ორგანოები. თითოეული სიმულაცია უკავშირებს იმას, რასაც ხედავ, ბიოლოგიას.',
    'sim.chooseOrgan': 'აირჩიე ორგანო', 'sim.tipLabel': 'რჩევა:', 'sim.tipText': 'სცადე ექსტრემალური მნიშვნელობები, რომ ნახო როგორ აბალანსებს ორგანიზმი. ახსნა ცოცხლად ახლდება.',
    'sim.live': 'ცოცხალი სიმულაცია', 'sim.controls': 'მართვა', 'sim.controlsSub': 'შეცვალე პარამეტრები სიმულაციისთვის.',
    'sim.reset': 'განულება', 'sim.whatsHappening': 'რა ხდება ახლა', 'sim.whatsHappeningSub': 'ცოცხალი ახსნა შენი პარამეტრების მიხედვით.', 'sim.keyConcepts': 'მთავარი ცნებები',
    'tests.eyebrow': 'ივარჯიშე მიზანმიმართულად', 'tests.title1': 'ინტერაქტიული', 'tests.title2': 'ტესტების სისტემა',
    'tests.lead': 'შეამოწმე ცოდნა ანატომიაში, მოლეკულურ ბიოლოგიასა და ქიმიაში. მიიღე მომენტალური შეფასება, ახსნა და თემატური ანალიზი.',
    'tests.buildTitle': 'შეადგინე ტესტი', 'tests.buildSub': 'აირჩიე საგანი, თემა და სირთულე. პროფილი გთავაზობს ნაგულისხმევ პარამეტრებს.',
    'tests.subject': 'საგანი', 'tests.allSubjects': 'ყველა საგანი (შერეული)', 'tests.anatomy': 'ბიოლოგია: ანატომია', 'tests.molecular': 'ბიოლოგია: მოლეკულური ბიოლოგია', 'tests.chemistry': 'ქიმია',
    'tests.difficulty': 'სირთულე', 'tests.allLevels': 'ყველა დონე', 'tests.easy': 'მარტივი — საფუძვლები', 'tests.medium': 'საშუალო — გამოყენებითი', 'tests.hard': 'რთული — საგამოცდო/მოწინავე',
    'tests.count': 'კითხვების რაოდენობა', 'tests.count5': '5 კითხვა (სწრაფი)', 'tests.count8': '8 კითხვა', 'tests.count10': '10 კითხვა (სრული)',
    'tests.timedMode': 'დროიანი რეჟიმი', 'tests.start': 'ტესტის დაწყება', 'tests.bankPreview': 'კითხვების ბანკის გადახედვა',
    'tests.bankSub': 'შერჩეული კითხვების ნიმუში. მასწავლებელს შეუძლია გამოიყენოს მასალის დასაფარად.',
    'tests.inProgress': 'ტესტი მიმდინარეობს', 'tests.footerNote': 'უპასუხე ყველა კითხვას, შემდეგ გაგზავნე მომენტალური შეფასებისთვის.',
    'tests.cancel': 'გაუქმება', 'tests.submit': 'ტესტის გაგზავნა', 'tests.score': 'ქულა', 'tests.results': 'ტესტის შედეგები',
    'tests.reviewAnswers': 'პასუხების გადახედვა', 'tests.newTest': 'ახალი ტესტი', 'tests.updatePlan': 'სასწავლო გეგმის განახლება',
    'tests.topicBreakdown': 'თემატური ანალიზი', 'tests.answerReview': 'პასუხების განხილვა და ახსნა',
    'form.eyebrow': 'საცნობარო', 'form.title1': 'ფორმულები და', 'form.title2': 'განტოლებები',
    'form.lead': 'ქიმიისა და ბიოლოგიის მნიშვნელოვანი ფორმულებისა და განტოლებების მოსახერხებელი საცნობარო. თითოეული ჩანაწერი ხსნის ცვლადებს, ერთეულებს და გამოყენების წესს.',
    'form.searchPlaceholder': "მოძებნე ფორმულა, მაგ. 'pH', 'გული', 'Hardy-Weinberg'...",
    'form.filterAll': 'ყველა', 'form.filterChem': 'ქიმია', 'form.filterBio': 'ბიოლოგია', 'form.filterAnat': 'ანატომია/ფიზიოლოგია', 'form.filterMol': 'მოლეკულური ბიოლოგია',
    'form.emptyTitle': 'ფორმულა ვერ მოიძებნა', 'form.emptyDesc': 'სცადე სხვა საძიებო სიტყვა ან გაასუფთავე ფილტრი.', 'form.clear': 'გასუფთავება',
    'coach.eyebrow': 'პერსონალური ხელმძღვანელობა', 'coach.title1': 'AI სასწავლო', 'coach.title2': 'მწვრთნელი',
    'coach.lead': 'ნახე შენი დონე, გაიგე სუსტი მხარეები და მიჰყევი შენზე მორგებულ სასწავლო გეგმას. დასვი დამატებითი კითხვებიც.',
    'coach.refresh': 'გეგმის განახლება', 'coach.assessTitle': 'შენი დონის შეფასება', 'coach.assessSub': 'შენი ტესტების შედეგებზე დაყრდნობით ყველა თემაში.',
    'coach.overallAccuracy': 'საერთო სიზუსტე', 'coach.planTitle': 'შენი პერსონალური სასწავლო გეგმა', 'coach.planSub': 'სტრუქტურირებული გეგმა შენი როლისა და სუსტი თემების მიხედვით.',
    'coach.chatTitle': 'ჰკითხე მწვრთნელს', 'coach.chatSub': 'იკითხე შეცდომით პასუხზე, ფორმულაზე ან ორგანოს სიმულაციაზე.', 'coach.ready': 'მზადაა',
    'coach.chatPlaceholder': "დასვი კითხვა... (მაგ.: 'რატომ არის ფილტვის ვენა ჟანგბადით მდიდარი?')",
    'coach.disclaimer': "მწვრთნელი იყენებს შენს ტესტის შედეგებსა და ჩაშენებულ ცოდნას. სამედიცინო საკითხებზე მიმართე სპეციალისტს.",
    'role.eyebrow': 'მოირგე გამოცდილება', 'role.title': 'ვინ სწავლობს დღეს?',
    'role.sub': 'აირჩიე პროფილი. პლატფორმა მოირგება შენს ტონს, რეკომენდაციებსა და კითხვების სირთულეს. შეცვლა jederzeit შეგიძლია.',
    'role.student': 'მოსწავლე', 'role.studentDesc': 'ვიზუალური, მარტივი ახსნა და ნაბიჯ-ნაბიჯ პრაქტიკა მყარი საფუძვლისთვის.',
    'role.studentP1': 'ნაბიჯ-ნაბიჯ ახსნა', 'role.studentP2': 'საფუძვლიანი სავარჯიშო კითხვები', 'role.studentP3': 'სწავლა სიმულაციებით', 'role.chooseStudent': 'აირჩიე მოსწავლე',
    'role.applicant': 'აბიტურიენტი', 'role.applicantDesc': 'ინტენსიური მომზადება, საგამოცდო პრაქტიკა და მიზანმიმართული პროგრესი.',
    'role.applicantP1': 'რთული, საგამოცდო სტილის კითხვები', 'role.applicantP2': 'დროიანი პრაქტიკის რეჟიმი', 'role.applicantP3': 'სუსტი თემებზე დაფუძნებული გეგმა', 'role.chooseApplicant': 'აირჩიე აბიტურიენტი',
    'role.teacher': 'მასწავლებელი', 'role.teacherDesc': 'მზა კითხვების ბანკი, სირთულის ფილტრები და კლასის მზადყოფნის ხედვა.',
    'role.teacherP1': 'კითხვების ბანკის დათვალიერება/ფილტრი', 'role.teacherP2': 'სირთულისა და თემების დაფარვა', 'role.teacherP3': 'გაკვეთილზე მზა ახსნები', 'role.chooseTeacher': 'აირჩიე მასწავლებელი',
    'role.footerNote': 'შენი პროფილი და პროგრესი ინახება ამ ბრაუზერში ლოკალურად.',
    'footer.tagline': 'ქიმიისა და ბიოლოგიის ინტერაქტიული სასწავლო სივრცე.', 'footer.note': 'შექმნილია სწავლისთვის. სიმულაციები გამარტივებული საგანმანათლებლო მოდელია.',
    'auth.signIn': 'შესვლა', 'auth.signUp': 'რეგისტრაცია', 'auth.signOut': 'გასვლა',
    'auth.eyebrow': 'შენი ანგარიში', 'auth.welcome': 'კეთილი იყოს შენი მობრძანება ChemBio Lab-ში',
    'auth.sub': 'შედი პროგრესის შესანახად ან შექმენი ანგარიში. ასევე შეგიძლია სტუმრად გაგრძელება.',
    'auth.email': 'ელ. ფოსტა', 'auth.password': 'პაროლი', 'auth.name': 'სრული სახელი', 'auth.profile': 'სასწავლო პროფილი',
    'auth.signInBtn': 'შესვლა', 'auth.signUpBtn': 'ანგარიშის შექმნა', 'auth.guest': 'სტუმრად გაგრძელება', 'auth.or': 'ან',
    'auth.note': 'დემო ავტორიზაცია: ანგარიშები ინახება ლოკალურად ამ ბრაუზერში (სერვერის გარეშე). ადმინი: admin@chembio.local / admin123',
    'auth.signedInAs': 'შესულია როგორც', 'auth.guestUser': 'სტუმარი',
    'nav.admin': 'ადმინი',
    'admin.eyebrow': 'მართვა', 'admin.title1': 'ადმინის', 'admin.title2': 'პანელი',
    'admin.lead': 'მართე მომხმარებლები, ნახე პროგრესი და ადმინისტრირე დემო პლატფორმა. მონაცემები ინახება ამ ბრაუზერში ლოკალურად.',
    'admin.usersTitle': 'მომხმარებლები', 'admin.usersSub': 'ამ მოწყობილობაზე რეგისტრირებული ანგარიშები.',
    'admin.accountTitle': 'მიმდინარე ანგარიში', 'admin.accountSub': 'შენი ანგარიშის დეტალები.',
    'admin.thName': 'სახელი', 'admin.thEmail': 'ელ. ფოსტა', 'admin.thRole': 'როლი', 'admin.thTests': 'ტესტები', 'admin.thMastery': 'ოსტატობა', 'admin.thActions': 'მოქმედებები',
    'admin.noUsers': 'მომხმარებლები არ არის.', 'admin.delete': 'წაშლა', 'admin.reset': 'პროგრესის განულება', 'admin.you': 'შენ', 'admin.admin': 'ადმინი',
    'admin.confirmDelete': 'წავშალო ეს ანგარიში? ამის გაუქმება შეუძლებელია.', 'admin.confirmReset': 'განვულო ამ მომხმარებლის პროგრესი?'
  }
};

function t(key) {
  const lang = state.lang || 'en';
  return (I18N[lang] && I18N[lang][key]) || (I18N.en && I18N.en[key]) || key;
}

function applyI18n() {
  const lang = state.lang || 'en';
  document.documentElement.lang = lang === 'ka' ? 'ka' : 'en';
  $all('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = t(key);
    if (val) el.textContent = val;
  });
  $all('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    const val = t(key);
    if (val) el.setAttribute('placeholder', val);
  });
  // update lang toggle active state
  $all('.lang-opt[data-lang]').forEach(el => {
    el.classList.toggle('active', el.dataset.lang === lang);
  });
  // Update html lang-specific font hint (Georgian looks fine with DM Sans fallback stack, but keep)
}

function setLang(lang) {
  state.lang = (lang === 'ka') ? 'ka' : 'en';
  saveState();
  applyI18n();
  // re-render dynamic content
  renderAuthArea();
  renderDashboard();
  renderSimOrganList();
  renderSimulation();
  renderQuestionBankPreview();
  renderFormulas();
  renderCoach();
  renderAdmin();
  // refresh role-specific texts
  if (state.role) applyRole(state.role, { applyDefaults: false });
  else applyDefaultFocusBanner();
  renderChat();
  renderSuggestions();
}

function initLang() {
  // toggle button cycles or picks
  $('langToggle').addEventListener('click', (e) => {
    const opt = e.target.closest('.lang-opt[data-lang]');
    if (opt) {
      setLang(opt.dataset.lang);
      return;
    }
    setLang(state.lang === 'ka' ? 'en' : 'ka');
  });
  applyI18n();
}
