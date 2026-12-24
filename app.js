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
    subjectLabel: 'Biology: Molecular Biology', subjectLabel_ka: 'ბიოლოგია: მოლეკულური ბიოლოგია',
    topic: 'Molecular Biology',
    difficulty: 'easy',
    question: 'Which base pairs with adenine (A) in DNA?',
    question_ka: 'დნმ-ში ადენინი (A) რომელ ფუძეს უკავშირდება?',
    options: ['Cytosine (C)', 'Guanine (G)', 'Thymine (T)', 'Uracil (U)'],
    options_ka: ['ციტოზინი (C)', 'გუანინი (G)', 'თიმინი (T)', 'ურაცილი (U)'],
    correctIndex: 2,
    explanation: 'In DNA, adenine (A) pairs with thymine (T) via two hydrogen bonds, and cytosine (C) pairs with guanine (G) via three hydrogen bonds. In RNA, uracil (U) replaces thymine.',
    explanation_ka: 'დნმ-ში ადენინი (A) თიმინს (T) ორი წყალბადური ბმით უკავშირდება, ციტოზინი (C) კი გუანინს (G) — სამით. რნმ-ში თიმინის ნაცვლად ურაცილი (U) გვხვდება.'
  },
  {
    id: 'm2',
    subject: 'molecular',
    subjectLabel: 'Biology: Molecular Biology', subjectLabel_ka: 'ბიოლოგია: მოლეკულური ბიოლოგია',
    topic: 'Molecular Biology',
    difficulty: 'easy',
    question: 'What is the main role of ribosomes in a cell?',
    question_ka: 'რა არის რიბოსომების მთავარი როლი უჯრედში?',
    options: ['Store genetic information', 'Produce ATP through respiration', 'Synthesize proteins by translating mRNA', 'Break down toxins in the liver'],
    options_ka: ['გენეტიკური ინფორმაციის შენახვა', 'რესპირაციით ATP-ის წარმოება', 'რნმ-ის თარგმნით ცილების სინთეზი', 'ღვიძლში ტოქსინების დაშლა'],
    correctIndex: 2,
    explanation: 'Ribosomes read the codon sequence on mRNA and assemble amino acids into a polypeptide chain (translation). They can be free in the cytoplasm or attached to the rough endoplasmic reticulum.',
    explanation_ka: 'რიბოსომები კითხულობენ რნმ-ის კოდონებს და ამინომჟავებს პოლიპეპტიდურ ჯაჭვად აწყობენ (თარგმანი). ისინი შეიძლება თავისუფლად იყვნენ ციტოპლაზმაში ან მიმაგრებული იყვნენ მძიმე ენდოპლაზმურ ბადეზე.'
  },
  {
    id: 'm3',
    subject: 'molecular',
    subjectLabel: 'Biology: Molecular Biology', subjectLabel_ka: 'ბიოლოგია: მოლეკულური ბიოლოგია',
    topic: 'Molecular Biology',
    difficulty: 'medium',
    question: 'During transcription, which molecule is produced from a DNA template?',
    question_ka: 'ტრანსკრიფციისას დნმ-ის შაბლონიდან რომელი მოლეკულა წარმოიქმნება?',
    options: ['A complementary DNA strand', 'Messenger RNA (mRNA)', 'A polypeptide chain', 'A lipid membrane'],
    options_ka: ['კომპლემენტური დნმ-ის ჯაჭვი', 'ინფორმაციული რნმი (mRNA)', 'პოლიპეპტიდური ჯაჭვი', 'ლიპიდური მემბრანა'],
    correctIndex: 1,
    explanation: 'Transcription occurs in the nucleus (in eukaryotes). RNA polymerase reads the DNA template strand and builds a complementary mRNA strand. The mRNA then travels to a ribosome for translation into protein.',
    explanation_ka: 'ეუკარიოტებში ტრანსკრიფცია ბირთვში ხდება. რნმ-პოლიმერაზა კითხულობს დნმ-ის შაბლონს და მის კომპლემენტურ mRNA-ს აშენებს. შემდეგ mRNA რიბოსომაში გადადის და ცილად თარგმნება.'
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
    subjectLabel: 'Biology: Molecular Biology', subjectLabel_ka: 'ბიოლოგია: მოლეკულური ბიოლოგია',
    topic: 'Molecular Biology',
    difficulty: 'hard',
    question: 'A DNA template strand reads 3\'-TAC GGA TCA-5\'. What is the mRNA sequence produced during transcription?',
    question_ka: 'დნმ-ის შაბლონური ჯაჭვი გლობს 3\'-TAC GGA TCA-5\'. რომელი mRNA-თანმიმდევრობა წარმოიქმნება ტრანსკრიფციისას?',
    options: ["5'-AUG CCU AGU-3'", "5'-ATG CCT AGT-3'", "5'-UAC GGA UCA-3'", "5'-TAC GGA TCA-3'"],
    options_ka: ["5'-AUG CCU AGU-3'", "5'-ATG CCT AGT-3'", "5'-UAC GGA UCA-3'", "5'-TAC GGA TCA-3'"],
    correctIndex: 0,
    explanation: "RNA polymerase builds mRNA in the 5' to 3' direction, complementary to the DNA template. A pairs with U (in RNA), T with A, C with G, and G with C. So 3'-TAC GGA TCA-5' becomes 5'-AUG CCU AGU-3'. AUG is also the start codon (methionine).",
    explanation_ka: "რნმ-პოლიმერაზა mRNA-ს 5'-დან 3'-მდე მიმართულებით აშენებს, დნმ-ის შაბლონის კომპლემენტურად. A რნმ-ში U-ს უკავშირდება, T — A-ს, C — G-ს, G — C-ს. ამიტომ 3'-TAC GGA TCA-5' გადაიქცევა 5'-AUG CCU AGU-3'-ად. AUG ასევე სტარტ-კოდონია (მეთიონინი)."
  },
  {
    id: 'm6',
    subject: 'molecular',
    subjectLabel: 'Biology: Molecular Biology', subjectLabel_ka: 'ბიოლოგია: მოლეკულური ბიოლოგია',
    topic: 'Molecular Biology',
    difficulty: 'hard',
    question: 'In a population in Hardy–Weinberg equilibrium, the frequency of a recessive allele (q) is 0.2. What is the expected frequency of heterozygous carriers?',
    question_ka: 'ჰარდი-ვაინბერგის წონასწორობაში მყოფ პოპულაციაში რეცესიული ალელის (q) სიხშირე 0.2-ია. რომელია ჰეტეროზიგოტური მატარებლების მოსალოდნელი სიხშირე?',
    options: ['0.04', '0.16', '0.32', '0.64'],
    options_ka: ['0.04', '0.16', '0.32', '0.64'],
    correctIndex: 2,
    explanation: 'Hardy–Weinberg: p + q = 1 and p² + 2pq + q² = 1. If q = 0.2, then p = 0.8. Heterozygous carriers = 2pq = 2 × 0.8 × 0.2 = 0.32 (32%).',
    explanation_ka: 'ჰარდი-ვაინბერგი: p + q = 1 და p² + 2pq + q² = 1. თუ q = 0.2, მაშინ p = 0.8. ჰეტეროზიგოტური მატარებლები = 2pq = 2 × 0.8 × 0.2 = 0.32 (32%).'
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
   ADVANCED QUESTION BANK
   Compact knowledge maps produce three distinct exam-style questions
   per fact (identify, recall, discriminate) in EN and KA. Every
   subject/difficulty filter now has 40+ questions available.
   ============================================ */
function buildAdvancedQuestions() {
  const META = {
    anatomy: { en:'Biology: Anatomy', ka:'ბიოლოგია: ანატომია', topic:'Anatomy' },
    molecular: { en:'Biology: Molecular Biology', ka:'ბიოლოგია: მოლეკულური ბიოლოგია', topic:'Molecular Biology' },
    chemistry: { en:'Chemistry', ka:'ქიმია', topic:'Chemistry' }
  };
  const SETS = {
    anatomy: {
      easy: [
        ['Heart','გული','A four-chambered muscular pump that moves blood through pulmonary and systemic circuits.','ოთხკამერიანი კუნთოვანი ტუმბო, რომელიც სისხლს ფილტვებისა და სხეულის წრეებში ამოძრავებს.'],
        ['Lungs','ფილტვები','Paired organs that exchange oxygen and carbon dioxide between air and blood.','წყვილი ორგანო, რომელიც ჟანგბადსა და ნახშირორჟანგს ჰაერსა და სისხლს შორის ცვლის.'],
        ['Brain','ტვინი','The control center in the skull for thought, sensation, movement, and autonomic regulation.','თავის ქალაში მდებარე მართვის ცენტრი: აზრი, შეგრძნება, მოძრაობა და ავტონომიური რეგულაცია.'],
        ['Liver','ღვიძლი','Large right-upper-abdominal organ that makes bile, stores glycogen, and detoxifies blood.','მარჯვენა ზედა მუცელში მდებარე დიდი ორგანო: ქმნის ნაღველს, ინახავს გლიკოგენს და ანეიტრალებს სისხლს.'],
        ['Kidneys','თირკმელები','Retroperitoneal paired organs that filter blood and regulate water and electrolytes.','უკანა მუცლის კედელთან მდებარე წყვილი ორგანო: ფილტრავს სისხლს და არეგულირებს წყალსა და ელექტროლიტებს.'],
        ['Stomach','კუჭი','J-shaped upper abdominal organ that mixes food with acid and pepsin.','ზედა მუცელში J-სებრი ორგანო, რომელიც საკვებს მჟავასთან და პეპსინთან ურევს.'],
        ['Small intestine','წვრილი ნაწლავი','Long coiled tube where most nutrient absorption occurs.','გრძელი დახვეული მილაკი, სადაც საკვები ნივთიერებების უმეტესი ნაწილი შეიწოვება.'],
        ['Skin','კანი','The external barrier that protects the body and helps regulate temperature.','გარე ბარიერი, რომელიც სხეულს იცავს და ტემპერატურას არეგულირებს.'],
        ['Pancreas','პანკრეასი','Gland behind the stomach that releases digestive enzymes, insulin, and glucagon.','კუჭის უკან მდებარე ჯირკვალი: გამოყოფს საჭმლის ფერმენტებს, ინსულინს და გლუკაგონს.'],
        ['Thyroid gland','ფარისებრი ჯირკვალი','Butterfly-shaped neck gland that uses iodine to make T3 and T4.','კისერზე პეპელასებრი ჯირკვალი, რომელიც იოდს T3 და T4-ისთვის იყენებს.'],
        ['Urinary bladder','შარდის ბუშტი','Elastic pelvic sac that stores urine before elimination.','ელასტიური მენჯის პარკი, რომელიც შარდს გამოყოფამდე ინახავს.'],
        ['Spleen','ელენთა','Left upper abdominal organ that filters blood and recycles old red cells.','მარცხენა ზედა მუცელში ორგანო: ფილტრავს სისხლს და ძველ სისხლის წითელ უჯრედებს ამუშავებს.'],
        ['Spinal cord','ზურგის ტვინი','Cord in the vertebral canal that conducts nerve signals and mediates reflexes.','ხერხემლის არხში მდებარე ტვინი, რომელიც ნერვულ სიგნალებს ატარებს და რეფლექსებს ახორციელებს.'],
        ['Arteries','არტერიები','Elastic vessels that carry blood away from the heart under high pressure.','ელასტიური ჭურჭლები, რომლებიც სისხლს გულიდან მაღალი წნევით გადააქვთ.']
      ],
      medium: [
        ['Glomerulus','გლომერული',"Capillary tuft in Bowman's capsule that filters plasma into the nephron.",'ბოუმენის კაფსულაში კაპილარული კვანძი, რომელიც პლაზმას ნეფრონში ფილტრავს.'],
        ['Bile salts','ნაღვლის მარილები','Detergent-like molecules that emulsify dietary fats for lipase action.','საპნისმაგვარი მოლეკულები, რომლებიც ცხიმს ემულგირებს ლიპაზის მუშაობისთვის.'],
        ['Pulmonary surfactant','ფილტვის სურფაქტანტი','Phospholipid mixture that lowers alveolar surface tension and prevents collapse.','ფოსფოლიპიდური ნარევი, რომელიც ალვეოლების ზედაპირულ დაჭიმულობას ამცირებს და კოლაფსს უშლის.'],
        ['Parietal cells','პარიეტალური უჯრედები','Stomach cells that secrete HCl and intrinsic factor.','კუჭის უჯრედები, რომლებიც HCl-ს და შინაგან ფაქტორს გამოყოფენ.'],
        ['Enterocytes','ენტეროციტები','Intestinal lining cells with microvilli that absorb nutrients.','ნაწლავის ლორწოვანის უჯრედები მიკროვილუსებით, რომლებიც საკვებს იწოვენ.'],
        ['Hepatic portal vein','ღვიძლის პორტალური ვენი','Vein carrying nutrient-rich blood from the gut to the liver.','ვენი, რომელიც ნაწლავიდან საკვებით მდიდარ სისხლს ღვიძლში ატარებს.'],
        ['ADH','ADH (ანტიდიურეზული ჰორმონი)','Hormone that makes collecting ducts reabsorb more water.','ჰორმონი, რომელიც შემგროვებელ მილაკებს მეტ წყალს უკან ათვისებს.'],
        ['Aldosterone','ალდოსტერონი','Adrenal steroid that increases sodium reabsorption and potassium secretion.','თირკმელზედა სტეროიდი, რომელიც ნატრიუმის უკუშეწოვას და კალიუმის გამოყოფას ზრდის.'],
        ['Synovial fluid','სინოვიალური სითხე','Lubricating liquid inside joint capsules that reduces friction.','სახსრის კაფსულაში არსებული საპოხი სითხე, რომელიც ხახუნს ამცირებს.'],
        ['Neuromuscular junction','ნერვ-კუნთოვანი შეერთება','Synapse where a motor neuron activates a muscle fiber with acetylcholine.','სინაფსი, სადაც მოტორული ნერვი აცეტილქოლინით კუნთის ბოჭკოს ააქტიურებს.'],
        ['Coronary arteries','გვირგვინი არტერიები','Vessels that supply oxygenated blood to the heart muscle itself.','ჭურჭლები, რომლებიც ჟანგბადით მდიდარ სისხლს გულის კუნთს აწვდიან.'],
        ['Cerebrospinal fluid','თავ-ზურგის სითხე','Fluid surrounding brain and spinal cord that cushions and nourishes them.','ტვინისა და ზურგის ტვინის გარშემო სითხე, რომელიც მათ იცავს და კვებავს.'],
        ['Type II pneumocytes','II ტიპის პნევმოციტები','Alveolar cells that produce surfactant.','ალვეოლების უჯრედები, რომლებიც სურფაქტანტს გამოიმუშავებენ.'],
        ['Hepatic lobule','ღვიძლის ლობული','Hexagonal liver unit with a central vein and portal triads at corners.','ექვსკუთხა ღვიძლის ერთეული ცენტრალური ვენით და კუთხეებში პორტალური ტრიადებით.']
      ],
      hard: [
        ['Baroreceptor reflex','ბარორეცეპტორული რეფლექსი','Carotid and aortic stretch receptors adjust heart rate and vessel tone to stabilize blood pressure.','საძილე და აორტის გაჭიმვის რეცეპტორები არეგულირებენ პულსს და ჭურჭლის ტონუსს წნევის სტაბილიზაციისთვის.'],
        ['Starling forces','სტარლინგის ძალები','Hydrostatic and oncotic pressures determine fluid movement across capillaries.','ჰიდროსტატიკური და ონკოტური წნევები განსაზღვრავენ სითხის მოძრაობას კაპილარებში.'],
        ['V/Q mismatch','ვენტილაცია/პერფუზიის დისბალანსი','Uneven airflow-to-blood-flow ratio causes hypoxemia even when total ventilation is normal.','ჰაერისა და სისხლის ნაკადის არათანაბარი ფარდობა ჰიპოქსემიას იწვევს, მიუხედავად ნორმალური ვენტილაციისა.'],
        ['Tubuloglomerular feedback','მილაკ-გლომერულური უკუკავშირი','Macula densa senses distal NaCl and adjusts afferent arteriole resistance and GFR.','მაკულა დენსა აღიქვამს დისტალურ NaCl-ს და არეგულირებს შემყვანი არტერიოლის წინაღობასა და GFR-ს.'],
        ['Proton pump','პროტონური ტუმბო','H+/K+ ATPase in parietal cells is the final step of gastric acid secretion.','პარიეტალურ უჯრედებში H+/K+ ATPაზა კუჭის მჟავის გამოყოფის ბოლო საფეხურია.'],
        ['Cardiac plateau phase','გულის პლატო ფაზა','L-type calcium current balances potassium efflux to prolong ventricular depolarization.','L-ტიპის კალციუმის დენი აბალანსებს კალიუმის გასვლას და ახანგრძლივებს პარკუჭის დეპოლარიზაციას.'],
        ['Blood-brain barrier','სისხლ-ტვინის ბარიერი','Endothelial tight junctions and astrocyte endfeet strictly restrict solute entry into the CNS.','ენდოთელიუმის მჭიდრო შეერთებები და ასტროციტების ფეხები მკაცრად ზღუდავენ ნივთიერებების შეღწევას ცნს-ში.'],
        ['Portal hypertension','პორტალური ჰიპერტენზია','Raised portal venous pressure can open portosystemic collaterals such as esophageal varices.','პორტალური ვენის მაღალი წნევა ხსნის პორტო-სისტემურ კოლატერალებს, მაგალითად საყლაპავის ვარიქსებს.'],
        ['Cortisol negative feedback','კორტიზოლის უარყოფითი უკუკავშირი','Elevated cortisol suppresses hypothalamic CRH and pituitary ACTH.','მაღალი კორტიზოლი თრგუნავს ჰიპოთალამუსის CRH-ს და ჰიპოფიზის ACTH-ს.'],
        ['Zone 3 hepatocytes','III ზონის ჰეპატოციტები','Pericentral liver cells are most vulnerable to hypoxia and acetaminophen toxicity.','ცენტრალური ვენის გარშემო ჰეპატოციტები ყველაზე მგრძნობიარეა ჰიპოქსიისა და აცეტამინოფენის მიმართ.'],
        ['Rigor mortis','სიკვდილის გაშეშება','ATP depletion prevents myosin detachment, locking muscles after death.','ATP-ის ამოწურვა მიოზინს აღარ აძლევს გათავისუფლების საშუალებას და კუნთები სიკვდილის შემდეგ გაშეშებული რჩება.'],
        ['Hering-Breuer reflex','ჰერინგ-ბრიუერის რეფლექსი','Lung stretch receptors limit inspiration and promote expiration to prevent overinflation.','ფილტვის გაჭიმვის რეცეპტორები ზღუდავენ ჩასუნთქვას და ხელს უწყობენ ამოსუნთქვას გადაჭარბებული გაბერვის თავიდან ასაცილებლად.'],
        ['T-tubule','T-მილაკი','Invagination of sarcolemma that carries the action potential deep into the muscle fiber.','სარკოლემის ჩაღრმავება, რომელიც აქციის პოტენციალს კუნთის ბოჭკოს სიღრმეში ატარებს.'],
        ['Cerebral autoregulation','თავის ტვინის ავტორეგულაცია','Cerebral arterioles keep blood flow nearly constant across a range of mean arterial pressures.','თავის ტვინის არტერიოლები სისხლის ნაკადს თითქმის მუდმივს ინარჩუნებენ საშუალო არტერიული წნევის დიაპაზონში.']
      ]
    },
    molecular: {
      easy: [
        ['DNA','დნმ','Double-helix molecule that stores genetic instructions in encoded bases.','ორმაგი სპირალი მოლეკულა, რომელიც გენეტიკურ ინფორმაციას კოდირებულ ფუძეებში ინახავს.'],
        ['Adenine-thymine pair','ადენინ-თიმინის წყვილი','A-T base pair held by two hydrogen bonds in DNA.','A-T ფუძეთა წყვილი, რომელიც დნმ-ში ორი წყალბადური ბმით არის დაკავშირებული.'],
        ['Messenger RNA','ინფორმაციული რნმ','Single-stranded transcript that carries a protein-coding message to ribosomes.','ერთჯაჭვიანი ტრანსკრიპტი, რომელიც ცილის კოდს რიბოსომებს ატარებს.'],
        ['Ribosome','რიბოსომა','Molecular machine that translates mRNA codons into a polypeptide chain.','მოლეკულური მანქანა, რომელიც რნმ-ის კოდონებს პოლიპეპტიდად თარგმნის.'],
        ['Mitochondrion','მიტოქონდრია','Organelle that uses oxidative phosphorylation to produce most cellular ATP.','ორგანელა, რომელიც ჟანგვითი ფოსფორილირებით უჯრედის ATP-ის უმეტეს ნაწილს წარმოქმნის.'],
        ['Codon','კოდონი','Three-nucleotide mRNA unit that specifies an amino acid or stop signal.','რნმ-ის სამ-ნუკლეოტიდიანი ერთეული, რომელიც ამინომჟავას ან სტოპ-სიგნალს განსაზღვრავს.'],
        ['Anticodon','ანტიკოდონი','Three-base tRNA sequence that pairs with an mRNA codon.','ტრნმ-ის სამფუძეანი თანმიმდევრობა, რომელიც რნმ-ის კოდონს უპირისპირდება.'],
        ['Gene','გენი','DNA segment that encodes a functional RNA or polypeptide product.','დნმ-ის უბანი, რომელიც ფუნქციურ რნმ-ს ან პოლიპეპტიდს შეიცავს.'],
        ['Chromosome','ქრომოსომი','Packaged DNA molecule with genes, found in the nucleus of eukaryotes.','შეფუთული დნმ-ის მოლეკულა გენებით, რომელიც ეუკარიოტების ბირთვში მდებარეობს.'],
        ['Phospholipid bilayer','ფოსფოლიპიდური ორშრე','Cell membrane framework with hydrophilic heads outward and hydrophobic tails inward.','უჯრედის მემბრანის ჩარჩო: ჰიდროფილური თავები გარეთ, ჰიდროფობური კუდები შიგნით.'],
        ['Enzyme','ფერმენტი','Biological catalyst that lowers activation energy without being consumed.','ბიოლოგიური კატალიზატორი, რომელიც აქტივაციის ენერგიას ამცირებს და თავად არ იხარჯება.'],
        ['ATP','ATP','Nucleotide that stores and transfers chemical energy in cells.','ნუკლეოტიდი, რომელიც უჯრედებში ქიმიურ ენერგიას ინახავს და გადასცემს.'],
        ['Osmosis','ოსმოზი','Water movement across a selectively permeable membrane toward higher solute concentration.','წყლის მოძრაობა შერჩევით გამტარ მემბრანაზე უფრო მაღალი ნივთიერების კონცენტრაციისკენ.'],
        ['Mutation','მუტაცია','Permanent change in a DNA sequence that may alter gene function.','დნმ-ის თანმიმდევრობის მუდმივი ცვლილება, რომელმაც შეიძლება გენის ფუნქცია შეცვალოს.']
      ],
      medium: [
        ['Transcription','ტრანსკრიფცია','RNA synthesis from a DNA template by RNA polymerase.','რნმ-ის სინთეზი დნმ-ის შაბლონიდან რნმ-პოლიმერაზით.'],
        ['Translation','თარგმანი','Ribosome-mediated synthesis of a polypeptide from an mRNA template.','რიბოსომის მიერ პოლიპეპტიდის სინთეზი ინფორმაციული რნმ-ის შაბლონიდან.'],
        ['RNA polymerase','რნმ-პოლიმერაზა','Enzyme that builds RNA 5-to-3 while reading the DNA template strand.','ფერმენტი, რომელიც დნმ-ის შაბლონს კითხულობს და რნმ-ს 5-დან 3-მდე მიმართულებით აშენებს.'],
        ['Intron splicing','ინტრონების სპლაისინგი','Spliceosome removes introns and joins exons in pre-mRNA.','სპლაისოსომა შლის ინტრონებს და აერთებს ექსონებს წინასწარ რნმ-ში.'],
        ['TATA box','TATA ყუთი','Core promoter element that helps position RNA polymerase for transcription initiation.','პრომოტერის ძირითადი ელემენტი, რომელიც რნმ-პოლიმერაზას ტრანსკრიფციის დაწყებისთვის აყენებს.'],
        ['Semiconservative replication','ნახევრად კონსერვატიული რეპლიკაცია','Each daughter DNA molecule keeps one parental strand and gains one new strand.','თითოეული ახალი დნმ-ის მოლეკულა ინარჩუნებს ერთ მშობელ ჯაჭვს და იძენს ერთ ახალს.'],
        ['Okazaki fragments','ოკაძაკის ფრაგმენტები','Short lagging-strand DNA pieces joined later by DNA ligase.','ჩამორჩენილი ჯაჭვის მოკლე დნმ-ის ნაწილები, რომლებსაც მოგვიანებით ლიგაზა აერთებს.'],
        ['DNA helicase','დნმ-ჰელიკაზა','Enzyme that unwinds the double helix at the replication fork.','ფერმენტი, რომელიც რეპლიკაციის ჩანგალში ორმაგ სპირალს შლის.'],
        ['DNA ligase','დნმ-ლიგაზა','Enzyme that seals nicks between adjacent DNA fragments.','ფერმენტი, რომელიც მეზობელ დნმ-ის ფრაგმენტებს შორის უფსკრულს ხურავს.'],
        ['Start codon AUG','სტარტ-კოდონი AUG','mRNA codon that initiates translation and codes for methionine.','რნმ-ის კოდონი, რომელიც თარგმანს იწყებს და მეთიონინს კოდირებს.'],
        ['Stop codon','სტოპ-კოდონი','UAA, UAG, or UGA terminates translation without coding an amino acid.','UAA, UAG ან UGA ასრულებს თარგმანს ამინომჟავის კოდირების გარეშე.'],
        ['lac operon','lac ოპერონი','Inducible bacterial gene system activated by lactose and low glucose.','ბაქტერიული გენების ინდუცირებადი სისტემა, რომელიც ლაქტოზამ და დაბალმა გლუკოზამ ააქტიურებს.'],
        ['DNA methylation','დნმ-ის მეთილირება','Epigenetic addition of methyl groups that usually lowers gene expression.','ეპიგენეტიკური მეთილის ჯგუფების დამატება, რომელიც ჩვეულებრივ ამცირებს გენის გამოხატვას.'],
        ['Meiosis','მეიოზი','Two-step cell division that produces haploid gametes with crossing over.','ორსაფეხურიანი უჯრედის დაყოფა, რომელიც ჰაპლოიდურ გამეტებს კროსინგოვერით წარმოქმნის.']
      ],
      hard: [
        ['Alternative splicing','ალტერნატიული სპლაისინგი','Different exon combinations let one gene produce multiple proteins.','ექსონების სხვადასხვა კომბინაცია ერთ გენს რამდენიმე ცილის წარმოების საშუალებას აძლევს.'],
        ['miRNA-RISC','miRNA-RISC','MicroRNA guides RISC to target mRNA for degradation or translational repression.','მიკრორნმი RISC-ს სამიზნე რნმ-ზე მიუთითებს მისი დაშლის ან თარგმანის ჩახშობისთვის.'],
        ['Telomerase','ტელომერაზა','Reverse transcriptase that extends telomeres using an RNA template.','უკუ ტრანსკრიპტაზა, რომელიც ტელომერებს რნმ-ის შაბლონით აგრძელებს.'],
        ['Mismatch repair','შეცდომების აღდგენა','Post-replication system that excises mismatched bases using strand discrimination.','რეპლიკაციის შემდგომი სისტემა, რომელიც ჯაჭვების განსხვავების საფუძველზე არასწორ ფუძეებს შლის.'],
        ['Nonsense-mediated decay','უაზრო-კოდონის მიერ დაშლა','Surveillance pathway destroying mRNAs with premature stop codons.','მეთვალყურეობის გზა, რომელიც ნაადრევი სტოპ-კოდონების მქონე რნმ-ებს ანადგურებს.'],
        ['CRISPR-Cas9 PAM','CRISPR-Cas9 PAM','Short neighboring DNA motif required for Cas9 to bind and cut the target.','მოკლე მეზობელი დნმ-ის მოტივი, რომელიც Cas9-ს სამიზნეზე მისამაგრებლად და ჭრისთვის სჭირდება.'],
        ['RNA editing','რნმ-ის რედაქტირება','Post-transcriptional base change such as A-to-I that alters the encoded message.','ტრანსკრიფციის შემდეგი ფუძის ცვლილება, მაგალითად A-დან I-მდე, რომელიც კოდს ცვლის.'],
        ['Prion','პრიონი','Misfolded protein that templates misfolding of the normal counterpart.','არასწორად დაკეცილი ცილა, რომელიც ნორმალურ ცილას იგივე ფორმის მიღებას აიძულებს.'],
        ['Chaperone protein','შაპერონული ცილა','Protein that assists folding and prevents aggregation of newly made polypeptides.','ცილა, რომელიც ახლად წარმოებული პოლიპეპტიდების დაკეცვას ეხმარება და აგრეგაციას უშლის.'],
        ['Ubiquitin-proteasome','უბიკვიტინ-პროტეასომა','Tag-and-destroy pathway for short-lived or damaged proteins.','მონიშვნა-განადგურების გზა მოკლეცხოვრებიანი ან დაზიანებული ცილებისთვის.'],
        ['CpG island','CpG კუნძული','GC-rich promoter region whose methylation can silence a gene.','GC-ით მდიდარი პრომოტერის უბანი, რომლის მეთილირებამ გენი შეიძლება გამორთოს.'],
        ['Mitochondrial inheritance','მიტოქონდრიული მემკვიდრეობა','Mitochondrial DNA is passed almost exclusively through the maternal line.','მიტოქონდრიული დნმი თითქმის მხოლოდ დედის ხაზით გადაეცემა.'],
        ['Riboswitch','რიბოსვიჩი','mRNA aptamer that changes conformation after binding a small metabolite.','რნმ-ის აპტამერი, რომელიც მცირე მეტაბოლიტის შეკავშირებისას კონფორმაციას იცვლის.'],
        ['Gene knockdown','გენის ჩახშობა','RNA interference reduces mRNA levels without changing the DNA sequence.','რნმ-ის ინტერფერენცია ამცირებს რნმ-ის დონეს დნმ-ის თანმიმდევრობის შეცვლის გარეშე.']
      ]
    },
    chemistry: {
      easy: [
        ['pH scale','pH სკალა','Logarithmic measure of hydrogen ion concentration; 7 is neutral at 25 degrees C.','წყალბადის იონების კონცენტრაციის ლოგარითმული საზომი; 25°C-ზე 7 ნეიტრალურია.'],
        ['Mole','მოლი','Amount unit containing 6.022 times 10 to the 23 elementary entities.','რაოდენობის ერთეული, რომელიც 6.022×10²³ ელემენტარულ ერთეულს შეიცავს.'],
        ['Covalent bond','კოვალენტური ბმა','Chemical bond formed by sharing electron pairs between atoms.','ქიმიური ბმა, რომელიც ატომებს შორის ელექტრონების წყვილების გაზიარებით წარმოიქმნება.'],
        ['Ionic bond','იონური ბმა','Electrostatic attraction between oppositely charged ions after electron transfer.','ელექტრონების გადაცემის შემდეგ საპირისპიროდ დამუხტულ იონებს შორის ელექტროსტატიკური მიზიდულობა.'],
        ['Acid','მჟავე','Proton donor that increases hydrogen ion concentration in water.','პროტონის დონორი, რომელიც წყალში წყალბადის იონების კონცენტრაციას ზრდის.'],
        ['Base','ტუტე','Proton acceptor that increases hydroxide ion concentration in water.','პროტონის აქცეპტორი, რომელიც წყალში ჰიდროქსიდის იონების კონცენტრაციას ზრდის.'],
        ['Proton','პროტონი','Positively charged subatomic particle in the atomic nucleus.','დადებითად დამუხტული სუბატომური ნაწილაკი ატომის ბირთვში.'],
        ['Electron shell','ელექტრონული გარსი','Energy level around the nucleus that holds electrons.','ბირთვის გარშემო ენერგეტიკული დონე, რომელიც ელექტრონებს იკავებს.'],
        ['Balancing equations','განტოლებების დაბალანსება','Adjusting coefficients so atoms are conserved on both sides.','კოეფიციენტების შეცვლა ისე, რომ ატომები ორივე მხარეს შენარჩუნდეს.'],
        ['Solute','გახსნილი ნივთიერება','Substance dissolved in a solvent to form a solution.','ნივთიერება, რომელიც გამხსნელში იხსნება და ხსნარს ქმნის.'],
        ['Exothermic','ეგზოთერმული','Reaction that releases heat to the surroundings.','რეაქცია, რომელიც გარემოს სითბოს აძლევს.'],
        ['Endothermic','ენდოთერმული','Reaction that absorbs heat from the surroundings.','რეაქცია, რომელიც გარემოდან სითბოს იწოვს.'],
        ['Oxidation number','დაჟანგვის რიცხვი','Formal charge assigned to track electron transfer in redox reactions.','ფორმალური მუხტი, რომელიც რედოქს-რეაქციებში ელექტრონების გადაცემას აკვირდება.'],
        ['Ideal gas law','იდეალური აირის კანონი','PV equals nRT relates pressure, volume, moles, and temperature of a gas.','PV = nRT აკავშირებს აირის წნევას, მოცულობას, მოლებს და ტემპერატურას.']
      ],
      medium: [
        ['Buffer','ბუფერი','Weak acid and conjugate base pair that resists pH change on small additions.','სუსტი მჟავისა და მისი წყვილი ტუტის სისტემა, რომელიც მცირე დამატებებისას pH-ის ცვლილებას ეწინააღმდეგება.'],
        ["Le Chatelier's principle",'ლე შატელიეს პრინციპი','A system at equilibrium shifts to partially oppose an imposed change.','წონასწორობაში მყოფი სისტემა გადაინაცვლებს ისე, რომ ნაწილობრივ აწინააღმდეგობა გაუწიოს ზემოქმედებას.'],
        ['Equivalence point','ეკვივალენტობის წერტილი','Titration point where stoichiometrically equivalent amounts have reacted.','ტიტრირების წერტილი, სადაც სტექიომეტრიულად ეკვივალენტური რაოდენობები რეაგირებს.'],
        ['Limiting reagent','შემზღუდველი რეაგენტი','Reactant consumed first, determining the maximum product yield.','რეაგენტი, რომელიც პირველი იხარჯება და პროდუქტის მაქსიმალურ რაოდენობას განსაზღვრავს.'],
        ['Empirical formula','ემპირიული ფორმულა','Simplest whole-number ratio of atoms in a compound.','ატომების უმარტივესი მთელრიცხვიანი ფარდობა ნაერთში.'],
        ['Equilibrium constant K','წონასწორობის მუდმივი K','Ratio of product to reactant activities at equilibrium, fixed for a given temperature.','პროდუქტებისა და რეაგენტების აქტივობების ფარდობა წონასწორობაში, მუდმივი მოცემულ ტემპერატურაზე.'],
        ['Solubility product Ksp','ხსნადობის მუდმივი Ksp','Equilibrium constant for a sparingly soluble salt dissolving in water.','წონასწორობის მუდმივი მცირედ ხსნადი მარილის წყალში გახსნისთვის.'],
        ['Electronegativity','ელექტრონეგატივობა','Tendency of an atom to attract bonding electrons.','ატომის უნარი, მიიზიდოს ბმის ელექტრონები.'],
        ['Resonance','რეზონანსი','Delocalized electrons represented by multiple valid Lewis structures.','დელოკალიზებული ელექტრონები, რომლებიც რამდენიმე ვალიდური ლუისის სტრუქტურით გამოისახება.'],
        ['sp3 hybridization','sp3 ჰიბრიდიზაცია','Mixing one s and three p orbitals gives four tetrahedral sigma bonds.','ერთი s და სამი p ორბიტალის შერევა ოთხ ტეტრაედრულ სიგმა-ბმას იძლევა.'],
        ['Colligative property','კოლიგატიური თვისება','Depends on solute particle count rather than identity, e.g. boiling point elevation.','დამოკიდებულია გახსნილი ნაწილაკების რაოდენობაზე და არა მათ ტიპზე, მაგ. დუღილის წერტილის ამაღლება.'],
        ['Redox titration','რედოქს-ტიტრირება','Uses an oxidant or reductant titrant to determine an analyte concentration.','იყენებს დამჟანგველ ან აღმდგენ ტიტრანტს ანალიტის კონცენტრაციის დასადგენად.'],
        ['Molar mass','მოლური მასა','Mass of one mole of a substance, expressed in grams per mole.','ერთი მოლი ნივთიერების მასა გრამებში მოლზე.'],
        ['Vapor pressure','ორთქლის წნევა','Pressure exerted by a vapor in equilibrium with its liquid at a given temperature.','ორთქლის წნევა, რომელიც სითხესთან წონასწორობაშია მოცემულ ტემპერატურაზე.']
      ],
      hard: [
        ['Gibbs free energy','გიბსის თავისუფალი ენერგია','Delta G equals delta H minus T delta S and predicts spontaneity at constant temperature and pressure.','ΔG = ΔH − TΔS მუდმივი ტემპერატურისა და წნევისას პროცესის თვითნებურობას ასაზღვრავს.'],
        ['Henderson-Hasselbalch equation','ჰენდერსონ-ჰასელბალხის განტოლება','pH equals pKa plus log of conjugate base over acid for buffer systems.','pH = pKa + log([A⁻]/[HA]) ბუფერული სისტემებისთვის.'],
        ['Nernst equation','ნერნსტის განტოლება','Relates cell potential to standard potential, temperature, and reaction quotient.','უჯრედის პოტენციალს აკავშირებს სტანდარტულ პოტენციალთან, ტემპერატურასთან და რეაქციის კვოტიენტთან.'],
        ['Arrhenius equation','არენიუსის განტოლება','k equals A times e to the minus Ea over RT, linking activation energy and rate constants.','k = A·e^(−Ea/RT) აჩვენებს, როგორ აკონტროლებს აქტივაციის ენერგია სიჩქარის მუდმივს.'],
        ['Enantiomers','ენანტიომერები','Non-superimposable mirror-image stereoisomers at every chiral center.','არგადაფარებადი სარკისებური სტერეოიზომერები ყველა ქირალურ ცენტრში.'],
        ['Beer-Lambert law','ბეერ-ლამბერტის კანონი','Absorbance equals epsilon times concentration times path length for a monochromatic beam.','აბსორბანსი ტოლია ε·c·l მონოქრომატული სხივისთვის.'],
        ["Hess's law",'ჰესის კანონი','Total enthalpy change is path-independent and equals the sum of step enthalpies.','ენტალპიის საერთო ცვლილება არ არის დამოკიდებული გზაზე და ტოლია საფეხურების ჯამის.'],
        ['Crystal field splitting','კრისტალური ველის გაყოფა','Ligands split d-orbitals into different energy sets in coordination complexes.','ლიგანდები d-ორბიტალებს კომპლექსებში სხვადასხვა ენერგეტიკულ ნაკრებად ყოფენ.'],
        ['Activity coefficient','აქტივობის კოეფიციენტი','Corrects concentration to effective concentration in non-ideal solutions.','ასწორებს კონცენტრაციას ეფექტურ კონცენტრაციამდე არაიდეალურ ხსნარებში.'],
        ['Electrophilic aromatic substitution','ელექტროფილური არომატული ჩანაცვლება','An electrophile replaces an aromatic hydrogen while restoring aromaticity.','ელექტროფილი ანაცვლებს არომატულ წყალბადს არომატულობის აღდგენით.'],
        ['Photoelectric effect','ფოტოელექტრული ეფექტი','Electrons are emitted only if incident light exceeds a threshold frequency.','ელექტრონები გამოიყოფა მხოლოდ მაშინ, როცა დაცემული შუქის სიხშირე ზღურბლს აღემატება.'],
        ['Polymer dispersity','პოლიმერის დისპერსულობა','Ratio of weight-average to number-average molar mass describes chain-length spread.','წონითი და რაოდენობრივი საშუალო მოლური მასების ფარდობა ჯაჭვის სიგრძეთა გაბნევას აღწერს.'],
        ['Singlet oxygen','სინგლეტური ჟანგბადი','An excited photosensitizer transfers energy to oxygen forming reactive singlet oxygen.','აგზნებული ფოტოსენსიბილიზატორი ენერგიას ჟანგბადს გადასცემს და რეაქტიულ სინგლეტურ ჟანგბადს ქმნის.'],
        ['Activity series','აქტივობის რიგი','Ranking of metals by ease of oxidation predicts single-displacement reactions.','ლითონების დაჟანგვის სიადვილის მიხედვით რიგი მარტივი ჩანაცვლების რეაქციებს ასაზღვრავს.']
      ]
    }
  };
  const clean = (s) => String(s).replace(/\.+$/, '');
  const out = [];

  Object.keys(META).forEach(subject => {
    Object.keys(SETS[subject]).forEach(difficulty => {
      const facts = SETS[subject][difficulty];
      facts.forEach((f, i) => {
        const [termEn, termKa, factEn, factKa] = f;
        const distractors = [1, 2, 3].map(step => facts[(i + step) % facts.length]);
        const enTerms = [termEn, ...distractors.map(x => x[0])];
        const kaTerms = [termKa, ...distractors.map(x => x[1])];
        const enFacts = [factEn, ...distractors.map(x => x[2])];
        const kaFacts = [factKa, ...distractors.map(x => x[3])];
        const add = (suffix, qEn, qKa, optionsEn, optionsKa, correctIndex) => out.push({
          id: `adv-${subject}-${difficulty}-${i}-${suffix}`,
          subject, subjectLabel: META[subject].en, subjectLabel_ka: META[subject].ka,
          topic: META[subject].topic, difficulty,
          question: qEn, question_ka: qKa,
          options: optionsEn, options_ka: optionsKa, correctIndex,
          explanation: `${termEn}: ${factEn}`,
          explanation_ka: `${termKa}: ${factKa}`
        });
        add('a', `Which concept matches this description: ${clean(factEn)}?`,
          `რომელი ცნება შეესაბამება აღწერას: ${clean(factKa)}?`, enTerms, kaTerms, 0);
        add('b', `${termEn} — which statement is correct?`,
          `${termKa} — რომელი განცხადებაა სწორი?`, enFacts, kaFacts, 0);
        add('c', `Which description belongs to ${termEn}?`,
          `${termKa} — რომელი აღწერაა სწორი?`,
          [enFacts[1], enFacts[2], enFacts[3], factEn],
          [kaFacts[1], kaFacts[2], kaFacts[3], factKa], 3);
      });
    });
  });
  return out;
}
QUESTION_BANK.push(...buildAdvancedQuestions());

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
    },

    liver: {
      name:'ღვიძლის მეტაბოლიზმი', system:'საჭმლის მომნელებელი სისტემა · დამხმარე ორგანო',
      description:'ღვიძლი ამუშავებს საკვებ ნივთიერებებს, ქმნის ნაღვლს, ინახავს გლიკოგენს და ანეიტრალებს მავნე ნივთიერებებს. შეცვალე ცილისა და ცხიმის რაოდენობა და ნახე დატვირთვის ცვლილება.',
      controls:[
        {label:'საკვები ცილა', left:'ცილა მცირე', right:'ცილა მეტი', hint:'ამინომჟავების აზოტი გარდაიქმნება შარდოვანად, რომელიც თირკმელებს გამოაქვთ.'},
        {label:'საკვები ცხიმი', left:'ცხიმი მცირე', right:'ცხიმი მეტი', hint:'ცხიმი წვრილ ნაწლავში იწვევს ნაღვლის გამოყოფას ნაღვლის ბუშტიდან.'}
      ],
      concepts:['შარდოვანას ციკლი','ნაღვლის გამოყოფა','გლიკოგენის მარაგი','დეტოქსიკაცია'],
      readoutLabels:['შარდოვანას სინთეზი','ნაღვლის წარმოება','გლიკოგენის მარაგი','დეტოქსიკაციის დატვირთვა'],
      readoutUnits:['%','%','%','%'],
      notesList:[
        (v,r)=> `ამიაკი გარდაიქმნება შარდოვანად და სისხლით თირკმელებს ეგზავნება (${r.urea}%).`,
        (v,r)=> `ნაღვლის მჟავები ემულგირებენ ცხიმს წვრილ ნაწლავში (${r.bile}%).`,
        (v,r)=> `ჰეპატოციტები გლუკოზას გლიკოგენად ინახავენ (${r.glycogen}%).`,
        (v,r)=> `I და II ფაზის რეაქციების მოდელური დატვირთვა: ${r.detox}%.`
      ],
      stateFor:(v,r)=> r.detox>85 ? {label:'მაღალი მეტაბოლური დატვირთვა',tone:'amber'} : (v.fat>70 ? {label:'ნაღვლის დომინანტური რეჟიმი',tone:'teal'} : {label:'სტაბილური მეტაბოლიზმი',tone:'teal'}),
      explain:(v,r)=>{
        const parts=[];
        parts.push(`<p>ცილის რაოდენობა <strong>${v.protein}%</strong>-ია. ჰეპატოციტები ამინომჟავების აზოტს შარდოვანად გარდაქმნიან <strong>${r.urea}%</strong> სიჩქარით. ამიაკი ტოქსიკურია, ამიტომ ღვიძლი მას უსაფრთხო შარდოვანად აქცევს.</p>`);
        parts.push(`<p>ცხიმის რაოდენობა <strong>${v.fat}%</strong> ზრდის ნაღვლის წარმოებას <strong>${r.bile}%</strong>-მდე. ნაღველი გროვდება ნაღვლის ბუშტში და გამოიყოფა წვრილ ნაწლავში, სადაც ცხიმს ემულგირებს ლიპაზებისთვის.</p>`);
        parts.push(`<p>გლიკოგენის მარაგი არის <strong>${r.glycogen}%</strong>. ღვიძლი არეგულირებს გლუკოზას: ჭამის შემდეგ ინახავს, შიმშილისას კი სისხლში აბრუნებს.</p>`);
        return parts.join('');
      }
    },

    pancreas: {
      name:'პანკრეასი და გლუკოზის კონტროლი', system:'ენდოკრინული და საჭმლის მომნელებელი სისტემები',
      description:'პანკრეასი ინსულინსა და გლუკაგონს უშვებს სისხლის გლუკოზის დასარეგულირებლად და წვრილ ნაწლავში ფერმენტებს აგზავნის. შეცვალე გლუკოზა და ნახშირწყლოვანი საკვები.',
      controls:[
        {label:'სისხლის გლუკოზა', left:'დაბალი', right:'მაღალი', hint:'β-უჯრედები მაღალ გლუკოზაზე ინსულინს უშვებენ, α-უჯრედები კი დაბალზე — გლუკაგონს.'},
        {label:'ნახშირწყლოვანი საკვები', left:'მცირე', right:'მეტი', hint:'ნახშირწყლოვანი კერძი ზრდის გლუკოზას და ფერმენტების გამოყოფას.'}
      ],
      concepts:['ინსულინი','გლუკაგონი','β-უჯრედები','პანკრეასის ფერმენტები'],
      readoutLabels:['ინსულინის გამოყოფა','გლუკაგონის გამოყოფა','ფერმენტების გამოყოფა','პროგნოზირებული გლუკოზა'],
      readoutUnits:['%','%','%','მგ/დლ'],
      notesList:[
        (v,r)=> `β-უჯრედები უჯრედებს გლუკოზის ათვისებას ეხმარებიან (${r.insulin}%).`,
        (v,r)=> `α-უჯრედები ღვიძლს გლუკოზის გამოშვებას სთხოვენ (${r.glucagon}%).`,
        (v,r)=> `ამილაზა, ლიპაზა და პროტეაზები პანკრეასის სადინრით წვრილ ნაწლავში მიედინებიან (${r.enzymes}%).`,
        (v,r)=> `მოდელური პროგნოზი პანკრეასის პასუხის შემდეგ: ${r.after} მგ/დლ.`
      ],
      stateFor:(v,r)=> r.insulin>75 ? {label:'ინსულინის დომინანტური პასუხი',tone:'amber'} : (r.glucagon>60 ? {label:'გლუკაგონის დომინანტური პასუხი',tone:'amber'} : {label:'გლუკოზა დაბალანსებულია',tone:'teal'}),
      explain:(v,r)=>{
        const parts=[];
        parts.push(`<p>გლუკოზა <strong>${v.glucose} მგ/დლ</strong>-ია, ამიტომ β-უჯრედები ინსულინს <strong>${r.insulin}%</strong>-ზე უშვებენ. ინსულინი უჯრედებს გლუკოზის ათვისებასა და გლიკოგენად შენახვას ეხმარება.</p>`);
        parts.push(`<p>α-უჯრედები გლუკაგონს <strong>${r.glucagon}%</strong>-ზე არეგულირებენ. გლუკაგონი ძირითადად ღვიძლზე მოქმედებს და გლუკოზას სისხლში აბრუნებს — ეს ინსულინის უარყოფითი უკუკავშირის პარტნიორია.</p>`);
        parts.push(`<p>ნახშირწყლოვანი საკვები <strong>${v.carb}%</strong> ფერმენტების გამოყოფას <strong>${r.enzymes}%</strong>-მდე ზრდის. ამ პასუხის შემდეგ სავარაუდო გლუკოზაა <strong>${r.after} მგ/დლ</strong>.</p>`);
        return parts.join('');
      }
    },

    thyroid: {
      name:'ფარისებრი ჯირკვლის უკუკავშირი', system:'ენდოკრინული სისტემა',
      description:'ფარისებრი ჯირკვალი იოდს იყენებს T3/T4 ჰორმონებისთვის, რომლებიც მეტაბოლიზმს განსაზღვრავენ. შეცვალე იოდი და TSH და ნახე უკუკავშირის ციკლი.',
      controls:[
        {label:'იოდის ხელმისაწვდომობა', left:'დეფიციტი', right:'საკმარისი', hint:'იოდი T3 და T4 ჰორმონების შესაქმნელადაა საჭირო.'},
        {label:'TSH სტიმულაცია', left:'დაბალი', right:'მაღალი', hint:'ჰიპოფიზის TSH ასტიმულებს ჯირკვალს; მაღალი T3/T4 კი TSH-ს ამცირებს.'}
      ],
      concepts:['T3 / T4','TSH','უარყოფითი უკუკავშირი','ბაზალური მეტაბოლიზმი'],
      readoutLabels:['T3/T4 გამოყოფა','ბაზალური მეტაბოლიზმი','გულის ცემის ტენდენცია','სხეულის ტემპერატურა'],
      readoutUnits:['%','%','დარტყმა/წთ','°C'],
      notesList:[
        (v,r)=> `იოდის ჩართვა თირეოგლობულინში ჰორმონებს ქმნის (${r.hormone}%).`,
        (v,r)=> `მეტაბოლიზმის შეფარებითი დონე: ${r.bmr}%.`,
        (v,r)=> `თირეოიდული ჰორმონი გულის ცემას აჩქარებს (${r.hr} დარტყმა/წთ).`,
        (v,r)=> `თერმოგენური ეფექტი: სავარაუდო ტემპერატურა ${r.temp.toFixed(1)}°C.`
      ],
      stateFor:(v,r)=> r.hormone<30 ? {label:'ჰორმონის დაბალი გამოყოფა',tone:'rose'} : (r.hormone>80 ? {label:'ჰორმონის მაღალი გამოყოფა',tone:'amber'} : {label:'ევთირეოიდული დიაპაზონი',tone:'teal'}),
      explain:(v,r)=>{
        const parts=[];
        parts.push(`<p>იოდი <strong>${v.iodine}%</strong> და ჰიპოფიზის TSH <strong>${v.tsh}%</strong> T3/T4-ის გამოყოფას <strong>${r.hormone}%</strong>-ზე განსაზღვრავენ. იოდი თირეოგლობულინში შედის და ამ ჰორმონებს ქმნის.</p>`);
        parts.push(`<p>ჰორმონები ბაზალურ მეტაბოლიზმს <strong>${r.bmr}%</strong>-მდე ზრდიან, გულის ცემას <strong>${r.hr} დარტყმა/წთ</strong>-მდე აჩქარებენ და სხეულის ტემპერატურას <strong>${r.temp.toFixed(1)}°C</strong>-მდე ზრდიან.</p>`);
        parts.push(`<p><strong>უარყოფითი უკუკავშირი:</strong> როცა T3/T4 მაღალია, ჰიპოფიზი TSH-ს ამცირებს; როცა დაბალია — ზრდის. ასე მეტაბოლიზმი სტაბილურ დიაპაზონში რჩება.</p>`);
        return parts.join('');
      }
    },

    vision: {
      name:'თვალი და აკომოდაცია', system:'ნერვული სისტემა · გრძნობის ორგანო',
      description:'თვალი სინათლის მიხედვით გუგას ავიწროებს, ლინზას კი სიშორის მიხედვით აფორმებს. შეცვალე სინათლე და ფოკუსირების მოთხოვნა.',
      controls:[
        {label:'სინათლის ინტენსივობა', left:'მკრთალი', right:'კაშკაშა', hint:'კაშკაშა შუქზე გუგა ვიწროვდება, რათა ბადურა დაიცვას.'},
        {label:'აკომოდაციის მოთხოვნა', left:'შორეული', right:'ახლო', hint:'ახლო საგნისთვის ცილიარული კუნთი ლინზას უფრო ამრგვალებს.'}
      ],
      concepts:['გუგის რეფლექსი','ლინზის აკომოდაცია','ბადურა','მხედველობის სიმახვილე'],
      readoutLabels:['გუგის დიამეტრი','ლინზის აკომოდაცია','ბადურას გაღიზიანება','სავარაუდო სიმახვილე'],
      readoutUnits:['%','%','%','%'],
      notesList:[
        (v,r)=> `გუგა ${r.pupil}%-ია: კაშკაშა შუქზე ვიწროვდება, მკრთალზე — ფართოვდება.`,
        (v,r)=> `ცილიარული კუნთი ლინზას აკომოდაციის ${r.accommodation}%-ზე ცვლის.`,
        (v,r)=> `ფოტორეცეპტორების გააქტიურება: ${r.retinal}%.`,
        (v,r)=> `ფოკუსის ხარისხი ფოვეაზე: ${r.acuity}%.`
      ],
      stateFor:(v,r)=> r.acuity<60 ? {label:'ფოკუსი დაძაბულია',tone:'amber'} : (v.light>85 ? {label:'გუგის შეკუმშვა კაშკაშა შუქზე',tone:'teal'} : {label:'მკაფიო ფოკუსი',tone:'teal'}),
      explain:(v,r)=>{
        const parts=[];
        parts.push(`<p>სინათლე <strong>${v.light}%</strong> გუგას ზომას <strong>${r.pupil}%</strong>-მდე ცვლის. კაშკაშა შუქზე გუგა ვიწროვდება და ბადურას ნაკლები შუქი აღწევს; მკრთალზე ფართოვდება და მეტ ფოტონს იჭერს.</p>`);
        parts.push(`<p>ფოკუსირების მოთხოვნა <strong>${v.focus}%</strong> ლინზის აკომოდაციას <strong>${r.accommodation}%</strong>-მდე ზრდის. ახლო მხედველობისას ცილიარული კუნთი იკუმშება და ლინზა უფრო მრგვალი და ძლიერი ხდება.</p>`);
        parts.push(`<p>ბადურას გაღიზიანება <strong>${r.retinal}%</strong>, სავარაუდო სიმახვილე კი <strong>${r.acuity}%</strong>-ია. მკაფიო მხედველობისთვის საჭიროა როგორც საკმარისი შუქი, ისე სწორი ფოკუსი ფოვეაზე.</p>`);
        return parts.join('');
      }
    },

    hearing: {
      name:'ყური და სმენა', system:'ნერვული სისტემა · გრძნობის ორგანო',
      description:'კოხლეა ბგერას სიხშირის მიხედვით ანაწილებს, თმის უჯრედები კი ვიბრაციას ნერვულ სიგნალად აქცევენ. შეცვალე სიხშირე და ხმის სიძლიერე.',
      controls:[
        {label:'ბგერის სიხშირე', left:'დაბალი ტონი', right:'მაღალი ტონი', hint:'მაღალი სიხშირე კოხლეის ფუძესთან მწვერვალობს, დაბალი — წვერთან.'},
        {label:'ბგერის ინტენსივობა', left:'ჩუმი', right:'ხმამაღალი', hint:'უფრო ხმამაღალი ბგერა თმის უჯრედების ბევრ ღრძილს ახრის და იმპულსებს ახშირებს.'}
      ],
      concepts:['კოხლეა','ბაზილარული მემბრანა','თმის უჯრედები','ტონოტოპია'],
      readoutLabels:['მაქსიმალური ადგილი','თმის უჯრედების აქტივობა','აღქმული ხმამაღლება','ხმაურის რისკის ინდექსი'],
      readoutUnits:['%','%','%','%'],
      notesList:[
        (v,r)=> `ბაზილარული მემბრანის მაქსიმალური რხევა: ${r.place}% (ფუძე = მაღალი ტონი, წვერი = დაბალი).`,
        (v,r)=> `მექანოტრანსდუქცია ნერვულ სიგნალად გარდაიქმნება (${r.hair}%).`,
        (v,r)=> `აღქმული სიძლიერე: ${r.loudness}%.`,
        (v,r)=> r.risk>0 ? `ხანგრძლივმა ხმამაღალმა ზემოქმედებამ შეიძლება თმის უჯრედები დააზიანოს (${r.risk}%).` : 'ხმაურის რისკი ამ დონეზე მცირეა.'
      ],
      stateFor:(v,r)=> r.risk>25 ? {label:'ხმამაღალი ზემოქმედება',tone:'rose'} : (r.hair<15 ? {label:'სმენის ზღურბლთან ახლოს',tone:'amber'} : {label:'სმენადი სიგნალი',tone:'teal'}),
      explain:(v,r)=>{
        const parts=[];
        parts.push(`<p><strong>${v.freq} ჰც</strong> ტონი ბაზილარულ მემბრანას ყველაზე მეტად ააქტიურებს კოხლეის <strong>${r.place}%</strong>-ზე. მაღალი სიხშირეები მყარ ფუძესთან მწვერვალობენ, დაბალები უფრო შორს, მოქნილ წვერთან მიედინებიან.</p>`);
        parts.push(`<p>ინტენსივობა <strong>${v.intensity}%</strong> თმის უჯრედების სტერეოცილიებს ახრის და მათ აქტივობას <strong>${r.hair}%</strong>-მდე ზრდის. სმენის ნერვი ამ ნიმუშს ტვინს გადასცემს.</p>`);
        if (r.risk>0) parts.push(`<p><strong>ხმაურის რისკის ინდექსი ${r.risk}%:</strong> ხანგრძლივმა ხმამაღალმა ზემოქმედებამ შეიძლება თმის უჯრედები დააზიანოს, ხოლო ადამიანის თმის უჯრედები არ აღდგება.</p>`);
        return parts.join('');
      }
    },

    skin: {
      name:'კანი და თერმორეგულაცია', system:'კანის სისტემა',
      description:'კანი სხეულის უდიდესი ორგანოა. შეცვალე გარემოს ტემპერატურა და ოფლის გამოყოფა და ნახე, როგორ არეგულირებს სისხლის ნაკადი და აორთქლება სხეულის ტემპერატურას.',
      controls:[
        {label:'გარემოს ტემპერატურა', left:'ცივი', right:'ცხელი', hint:'ცხელ გარემოში მცირდება სითბოს დაკარგვა გამოსხივებით და კონვექციით.'},
        {label:'ოფლის გამოყოფა', left:'მინიმალური', right:'უხვი', hint:'ოფლის აორთქლება კანის ზედაპირიდან სითბოს აშორებს.'}
      ],
      concepts:['ვაზოდილატაცია','საოფლე ჯირკვლები','აორთქლებით გაგრილება','ჰომეოსტაზი'],
      readoutLabels:['კანის სისხლის ნაკადი','სითბოს დაკარგვის უნარი','კანის ტემპერატურა','აორთქლებით გაგრილება'],
      readoutUnits:['%','%','°C','%'],
      notesList:[
        (v,r)=> `ვაზოდილატაცია თბილ სისხლს კანის ზედაპირზე მოაქვს (${r.vaso}%).`,
        (v,r)=> `გამოსხივება, კონვექცია და ოფლი ერთად სითბოს დაკარგვას უზრუნველყოფენ (${r.heatLoss}%).`,
        (v,r)=> `სავარაუდო ზედაპირის ტემპერატურა: ${r.skinTemp.toFixed(1)}°C.`,
        (v,r)=> `ოფლის აორთქლება ფარულ სითბოს აშორებს (${r.evap}%).`
      ],
      stateFor:(v,r)=> r.heatLoss<25 ? {label:'სითბოს შენარჩუნება',tone:'amber'} : (r.evap>60 ? {label:'აქტიური გაგრილება',tone:'teal'} : {label:'თერმორეგულაცია',tone:'teal'}),
      explain:(v,r)=>{
        const parts=[];
        parts.push(`<p>გარემოს ტემპერატურა <strong>${v.ambient}°C</strong>-ია, კანის სისხლის ნაკადი კი <strong>${r.vaso}%</strong>-ია. სიცხეში დერმის ჭურჭლები ფართოვდებიან და მეტი თბილი სისხლი ზედაპირზე მოდის; სიცივეში ვიწროვდებიან და სითბოს ინახავენ.</p>`);
        parts.push(`<p>ოფლის გამოყოფა <strong>${v.sweat}%</strong> აორთქლებით გაგრილებას <strong>${r.evap}%</strong>-მდე ზრდის. ოფლის აორთქლებისას კანიდან ფარული სითბო აშორდება, თუნდაც ჰაერი ცხელი იყოს.</p>`);
        parts.push(`<p>საერთო სითბოს დაკარგვის უნარი <strong>${r.heatLoss}%</strong>-ია, სავარაუდო კანის ტემპერატურა კი <strong>${r.skinTemp.toFixed(1)}°C</strong>. კანი ასევე ბარიერია, გრძნობის ზედაპირი და იმუნური დაცვის ნაწილი.</p>`);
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
  },

  liver: {
    id: 'liver',
    name: 'Liver Metabolism',
    icon: '🫀',
    system: 'Digestive system · Accessory organ',
    description: 'The liver processes nutrients, makes bile, stores glycogen, and detoxifies blood. Change dietary protein and fat to see how its workloads shift.',
    controls: [
      { id: 'protein', label: 'Dietary protein', min: 0, max: 100, value: 50, step: 1, unit: '%', left: 'Low protein', right: 'High protein', hint: 'Amino-acid nitrogen is converted into urea for safe excretion.' },
      { id: 'fat', label: 'Dietary fat', min: 0, max: 100, value: 30, step: 1, unit: '%', left: 'Low fat', right: 'High fat', hint: 'Fat in the duodenum triggers bile release from the gallbladder.' }
    ],
    concepts: ['Urea cycle', 'Bile production', 'Glycogen storage', 'Detoxification'],
    compute(values) {
      const urea = Math.max(20, Math.min(100, Math.round(30 + values.protein * 0.65)));
      const bile = Math.max(10, Math.min(100, Math.round(20 + values.fat * 0.75)));
      const glycogen = Math.max(20, Math.min(100, Math.round(90 - values.protein * 0.25 - values.fat * 0.2)));
      const detox = Math.max(40, Math.min(100, Math.round(70 + values.protein * 0.2)));
      return { urea, bile, glycogen, detox };
    },
    readouts(values, r) {
      return [
        { label: 'Urea synthesis', value: r.urea, unit: '%', note: 'Ammonia → urea for safe kidney excretion.', bar: r.urea, tone: r.urea > 85 ? 'amber' : 'teal' },
        { label: 'Bile production', value: r.bile, unit: '%', note: 'Emulsifies dietary fats in the duodenum.', bar: r.bile, tone: 'teal' },
        { label: 'Glycogen storage', value: r.glycogen, unit: '%', note: 'Hepatocytes store glucose as glycogen.', bar: r.glycogen, tone: r.glycogen < 45 ? 'amber' : 'teal' },
        { label: 'Detoxification load', value: r.detox, unit: '%', note: 'Phase I / II metabolic capacity model.', bar: r.detox, tone: r.detox > 85 ? 'amber' : 'teal' }
      ];
    },
    state(values, r) {
      if (r.detox > 85) return { label: 'High metabolic load', tone: 'amber' };
      if (values.fat > 70) return { label: 'Bile-dominant', tone: 'teal' };
      return { label: 'Stable metabolism', tone: 'teal' };
    },
    explain(values, r) {
      const parts = [];
      parts.push(`<p>With protein intake <strong>${values.protein}%</strong>, hepatocytes convert amino-acid nitrogen into urea at <strong>${r.urea}%</strong> capacity. Ammonia is toxic, so the liver packages it into urea for the kidneys to excrete.</p>`);
      parts.push(`<p>Fat intake <strong>${values.fat}%</strong> raises bile production to <strong>${r.bile}%</strong>. Bile is stored in the gallbladder and released into the duodenum, where it emulsifies fat so lipases can work.</p>`);
      parts.push(`<p>Glycogen storage is <strong>${r.glycogen}%</strong>. The liver balances storage and release of glucose to keep blood sugar steady between meals.</p>`);
      return parts.join('');
    }
  },

  pancreas: {
    id: 'pancreas',
    name: 'Pancreas & Glucose Control',
    icon: '🧬',
    system: 'Endocrine & digestive systems',
    description: 'The pancreas releases insulin and glucagon to control blood glucose, and digestive enzymes into the small intestine. Adjust glucose and carbohydrate load.',
    controls: [
      { id: 'glucose', label: 'Blood glucose', min: 60, max: 240, value: 95, step: 1, unit: ' mg/dL', left: 'Low', right: 'High', hint: 'β-cells sense high glucose and release insulin; α-cells respond to low glucose.' },
      { id: 'carb', label: 'Carbohydrate load', min: 0, max: 100, value: 40, step: 1, unit: '%', left: 'Low', right: 'High', hint: 'A carbohydrate-rich meal raises glucose and stimulates digestive enzyme output.' }
    ],
    concepts: ['Insulin', 'Glucagon', 'β-cells', 'Digestive enzymes'],
    compute(values) {
      const insulin = Math.max(0, Math.min(100, Math.round((values.glucose - 70) * 0.8 + values.carb * 0.25)));
      const glucagon = Math.max(5, Math.min(100, Math.round((100 - values.glucose) * 0.9 + 20)));
      const enzymes = Math.max(10, Math.min(100, Math.round(30 + values.carb * 0.65)));
      const after = Math.max(65, Math.min(240, Math.round(values.glucose - values.carb * 0.35 - insulin * 0.12)));
      return { insulin, glucagon, enzymes, after };
    },
    readouts(values, r) {
      return [
        { label: 'Insulin secretion', value: r.insulin, unit: '%', note: 'β-cells lower blood glucose.', bar: r.insulin, tone: r.insulin > 75 ? 'amber' : 'teal' },
        { label: 'Glucagon secretion', value: r.glucagon, unit: '%', note: 'α-cells raise blood glucose.', bar: r.glucagon, tone: r.glucagon > 60 ? 'amber' : 'teal' },
        { label: 'Digestive enzyme output', value: r.enzymes, unit: '%', note: 'Pancreatic juice enters the duodenum.', bar: r.enzymes, tone: 'teal' },
        { label: 'Projected glucose', value: r.after, unit: 'mg/dL', note: 'After the pancreatic response (model).', bar: Math.min(100, (r.after / 240) * 100), tone: r.after > 180 ? 'rose' : r.after > 140 ? 'amber' : 'teal' }
      ];
    },
    state(values, r) {
      if (r.insulin > 75) return { label: 'Insulin-dominant', tone: 'amber' };
      if (r.glucagon > 60) return { label: 'Glucagon-dominant', tone: 'amber' };
      return { label: 'Glucose balanced', tone: 'teal' };
    },
    explain(values, r) {
      const parts = [];
      parts.push(`<p>At glucose <strong>${values.glucose} mg/dL</strong>, pancreatic β-cells release insulin at <strong>${r.insulin}%</strong>. Insulin helps cells take up glucose and stores excess as glycogen.</p>`);
      parts.push(`<p>α-cells adjust glucagon to <strong>${r.glucagon}%</strong>. Glucagon acts mainly on the liver, raising blood glucose when it falls too low — a negative-feedback pair with insulin.</p>`);
      parts.push(`<p>A carbohydrate load of <strong>${values.carb}%</strong> drives enzyme output to <strong>${r.enzymes}%</strong>. Pancreatic amylase, lipase, and proteases reach the duodenum through the pancreatic duct.</p>`);
      parts.push(`<p>The projected glucose after this response is <strong>${r.after} mg/dL</strong> in this simplified model.</p>`);
      return parts.join('');
    }
  },

  thyroid: {
    id: 'thyroid',
    name: 'Thyroid Feedback Loop',
    icon: '🦋',
    system: 'Endocrine system',
    description: 'The thyroid uses iodine to make T3/T4, which set metabolic rate. Adjust iodine availability and TSH stimulation to explore the feedback loop.',
    controls: [
      { id: 'iodine', label: 'Iodine availability', min: 0, max: 100, value: 70, step: 1, unit: '%', left: 'Deficient', right: 'Abundant', hint: 'Iodine is required to synthesize thyroid hormones T3 and T4.' },
      { id: 'tsh', label: 'TSH stimulation', min: 0, max: 100, value: 45, step: 1, unit: '%', left: 'Low', right: 'High', hint: 'Pituitary TSH stimulates the thyroid; high T3/T4 feeds back to reduce TSH.' }
    ],
    concepts: ['T3 / T4', 'TSH', 'Negative feedback', 'Basal metabolic rate'],
    compute(values) {
      const hormone = Math.max(5, Math.min(100, Math.round(values.iodine * 0.65 + values.tsh * 0.45)));
      const bmr = Math.max(60, Math.min(130, Math.round(60 + hormone * 0.65)));
      const hr = Math.max(55, Math.min(115, Math.round(58 + hormone * 0.45)));
      const temp = Math.max(36.1, Math.min(38.2, +(36.4 + hormone * 0.02).toFixed(1)));
      return { hormone, bmr, hr, temp };
    },
    readouts(values, r) {
      return [
        { label: 'T3/T4 output', value: r.hormone, unit: '%', note: 'Thyroid hormone synthesis.', bar: r.hormone, tone: r.hormone < 30 ? 'rose' : r.hormone > 80 ? 'amber' : 'teal' },
        { label: 'Basal metabolic rate', value: r.bmr, unit: '%', note: 'Relative to reference metabolism.', bar: Math.min(100, r.bmr), tone: 'teal' },
        { label: 'Heart-rate tendency', value: r.hr, unit: 'bpm', note: 'Thyroid hormone increases chronotropy.', bar: Math.min(100, r.hr), tone: r.hr > 95 ? 'amber' : 'teal' },
        { label: 'Core temperature', value: r.temp.toFixed(1), unit: '°C', note: 'Thermogenic effect of T3/T4.', bar: Math.min(100, (r.temp / 40) * 100), tone: r.temp > 37.5 ? 'amber' : 'teal' }
      ];
    },
    state(values, r) {
      if (r.hormone < 30) return { label: 'Low thyroid output', tone: 'rose' };
      if (r.hormone > 80) return { label: 'High thyroid output', tone: 'amber' };
      return { label: 'Euthyroid range', tone: 'teal' };
    },
    explain(values, r) {
      const parts = [];
      parts.push(`<p>Iodine <strong>${values.iodine}%</strong> and pituitary TSH <strong>${values.tsh}%</strong> set T3/T4 output near <strong>${r.hormone}%</strong>. Iodine is incorporated into thyroglobulin to make these hormones.</p>`);
      parts.push(`<p>Thyroid hormone raises basal metabolic rate to <strong>${r.bmr}%</strong> and nudges heart rate toward <strong>${r.hr} bpm</strong>. It also increases heat production, giving an estimated core temperature of <strong>${r.temp.toFixed(1)}°C</strong>.</p>`);
      parts.push(`<p><strong>Negative feedback:</strong> when T3/T4 is high, the pituitary reduces TSH; when it is low, TSH rises to stimulate the gland. This keeps metabolism within a workable range.</p>`);
      return parts.join('');
    }
  },

  vision: {
    id: 'vision',
    name: 'Eye & Accommodation',
    icon: '👁️',
    system: 'Nervous system · Sense organ',
    description: 'The eye adjusts pupil size for light and lens shape for focus. Change light intensity and focusing demand to see pupil, lens, and acuity responses.',
    controls: [
      { id: 'light', label: 'Light intensity', min: 0, max: 100, value: 60, step: 1, unit: '%', left: 'Dim', right: 'Bright', hint: 'Bright light constricts the pupil to protect the retina.' },
      { id: 'focus', label: 'Accommodation demand', min: 0, max: 100, value: 70, step: 1, unit: '%', left: 'Distant', right: 'Near', hint: 'Near objects require the ciliary muscle to thicken the lens.' }
    ],
    concepts: ['Pupil reflex', 'Lens accommodation', 'Retina', 'Visual acuity'],
    compute(values) {
      const pupil = Math.max(8, Math.min(75, Math.round(75 - values.light * 0.55)));
      const accommodation = Math.max(0, Math.min(100, Math.round(values.focus * 0.9)));
      const retinal = Math.max(5, Math.min(100, Math.round(values.light * 0.9)));
      const acuity = Math.max(35, Math.min(100, Math.round(100 - Math.abs(values.focus - 60) * 0.55)));
      return { pupil, accommodation, retinal, acuity };
    },
    readouts(values, r) {
      return [
        { label: 'Pupil diameter', value: r.pupil, unit: '%', note: 'Constricts in bright light.', bar: r.pupil, tone: 'teal' },
        { label: 'Lens accommodation', value: r.accommodation, unit: '%', note: 'Ciliary muscle changes lens shape.', bar: r.accommodation, tone: 'teal' },
        { label: 'Retinal stimulus', value: r.retinal, unit: '%', note: 'Photoreceptor activation.', bar: r.retinal, tone: r.retinal < 15 ? 'amber' : 'teal' },
        { label: 'Estimated acuity', value: r.acuity, unit: '%', note: 'Focus quality (model).', bar: r.acuity, tone: r.acuity < 60 ? 'amber' : 'teal' }
      ];
    },
    state(values, r) {
      if (r.acuity < 60) return { label: 'Focus strained', tone: 'amber' };
      if (values.light > 85) return { label: 'Bright-light constriction', tone: 'teal' };
      return { label: 'Clear focus', tone: 'teal' };
    },
    explain(values, r) {
      const parts = [];
      parts.push(`<p>Light intensity <strong>${values.light}%</strong> changes pupil size to <strong>${r.pupil}%</strong>. In bright light the pupil constricts, reducing the light reaching the retina; in dim light it dilates to capture more photons.</p>`);
      parts.push(`<p>Focus demand <strong>${values.focus}%</strong> drives lens accommodation to <strong>${r.accommodation}%</strong>. The ciliary muscle contracts for near vision, making the lens rounder and more powerful.</p>`);
      parts.push(`<p>Retinal stimulus is <strong>${r.retinal}%</strong> and estimated acuity <strong>${r.acuity}%</strong>. Sharp vision requires both enough light and correct focus onto the fovea.</p>`);
      return parts.join('');
    }
  },

  hearing: {
    id: 'hearing',
    name: 'Ear & Hearing',
    icon: '👂',
    system: 'Nervous system · Sense organ',
    description: 'The cochlea separates sound by frequency and hair cells convert vibrations into nerve signals. Adjust pitch and loudness to explore tonotopy.',
    controls: [
      { id: 'freq', label: 'Sound frequency', min: 100, max: 8000, value: 1000, step: 10, unit: ' Hz', left: 'Low pitch', right: 'High pitch', hint: 'High frequencies peak near the cochlear base; low frequencies near the apex.' },
      { id: 'intensity', label: 'Sound intensity', min: 0, max: 100, value: 50, step: 1, unit: '%', left: 'Quiet', right: 'Loud', hint: 'Louder sounds bend more hair-cell stereocilia and raise firing rate.' }
    ],
    concepts: ['Cochlea', 'Basilar membrane', 'Hair cells', 'Tonotopy'],
    compute(values) {
      const place = Math.max(0, Math.min(100, Math.round(((Math.log10(values.freq) - 2) / 1.9) * 100)));
      const hair = Math.max(0, Math.min(100, Math.round(values.intensity * (0.6 + place / 300))));
      const loudness = Math.max(0, Math.min(100, Math.round(values.intensity * 0.9)));
      const risk = values.intensity > 75 ? Math.max(0, Math.min(100, Math.round((values.intensity - 70) * 3))) : 0;
      return { place, hair, loudness, risk };
    },
    readouts(values, r) {
      return [
        { label: 'Peak location', value: r.place, unit: '%', note: 'Base = high pitch, apex = low pitch.', bar: r.place, tone: 'teal' },
        { label: 'Hair-cell activation', value: r.hair, unit: '%', note: 'Mechanotransduction into nerve signals.', bar: r.hair, tone: r.hair < 15 ? 'amber' : 'teal' },
        { label: 'Perceived loudness', value: r.loudness, unit: '%', note: 'Intensity model.', bar: r.loudness, tone: 'teal' },
        { label: 'Noise-risk index', value: r.risk, unit: '%', note: 'Prolonged loud exposure risk.', bar: r.risk, tone: r.risk > 25 ? 'rose' : 'teal' }
      ];
    },
    state(values, r) {
      if (r.risk > 25) return { label: 'Loud exposure', tone: 'rose' };
      if (r.hair < 15) return { label: 'Near threshold', tone: 'amber' };
      return { label: 'Audible signal', tone: 'teal' };
    },
    explain(values, r) {
      const parts = [];
      parts.push(`<p>A tone of <strong>${values.freq} Hz</strong> makes the basilar membrane vibrate maximally near <strong>${r.place}%</strong> along the cochlea. High frequencies peak at the stiff base; low frequencies travel farther to the flexible apex.</p>`);
      parts.push(`<p>Intensity <strong>${values.intensity}%</strong> bends stereocilia on hair cells, activating them to <strong>${r.hair}%</strong> and producing a perceived loudness of <strong>${r.loudness}%</strong>. The auditory nerve carries this pattern to the brain.</p>`);
      if (r.risk > 0) parts.push(`<p><strong>Noise-risk index ${r.risk}%:</strong> prolonged loud exposure can damage hair cells, which do not regenerate in humans.</p>`);
      return parts.join('');
    }
  },

  skin: {
    id: 'skin',
    name: 'Skin & Thermoregulation',
    icon: '🌡️',
    system: 'Integumentary system',
    description: 'Skin is the largest organ. Adjust ambient temperature and sweating to see how blood flow and evaporation regulate body temperature.',
    controls: [
      { id: 'ambient', label: 'Ambient temperature', min: 0, max: 40, value: 22, step: 1, unit: '°C', left: 'Cold', right: 'Hot', hint: 'Hot surroundings reduce heat loss by radiation and convection.' },
      { id: 'sweat', label: 'Sweating response', min: 0, max: 100, value: 30, step: 1, unit: '%', left: 'Minimal', right: 'Profuse', hint: 'Evaporation of sweat removes heat from the skin surface.' }
    ],
    concepts: ['Vasodilation', 'Sweat glands', 'Evaporative cooling', 'Homeostasis'],
    compute(values) {
      const vaso = Math.max(5, Math.min(100, Math.round(30 + (values.ambient - 18) * 4 + values.sweat * 0.25)));
      const heatLoss = Math.max(5, Math.min(100, Math.round(25 + (values.ambient - 15) * 2.2 + values.sweat * 0.55)));
      const skinTemp = Math.max(30, Math.min(37, +(32 + (values.ambient - 20) * 0.08 - values.sweat * 0.02).toFixed(1)));
      const evap = Math.max(0, Math.min(100, Math.round(values.sweat * 0.85)));
      return { vaso, heatLoss, skinTemp, evap };
    },
    readouts(values, r) {
      return [
        { label: 'Cutaneous blood flow', value: r.vaso, unit: '%', note: 'Vasodilation brings warm blood to the surface.', bar: r.vaso, tone: 'teal' },
        { label: 'Heat-loss capacity', value: r.heatLoss, unit: '%', note: 'Radiation, convection, and sweat.', bar: r.heatLoss, tone: r.heatLoss < 25 ? 'amber' : 'teal' },
        { label: 'Skin temperature', value: r.skinTemp.toFixed(1), unit: '°C', note: 'Estimated surface temperature.', bar: Math.min(100, (r.skinTemp / 40) * 100), tone: 'teal' },
        { label: 'Evaporative cooling', value: r.evap, unit: '%', note: 'Sweat evaporation removes heat.', bar: r.evap, tone: r.evap > 60 ? 'amber' : 'teal' }
      ];
    },
    state(values, r) {
      if (r.heatLoss < 25) return { label: 'Conserving heat', tone: 'amber' };
      if (r.evap > 60) return { label: 'Cooling actively', tone: 'teal' };
      return { label: 'Thermoregulating', tone: 'teal' };
    },
    explain(values, r) {
      const parts = [];
      parts.push(`<p>At ambient <strong>${values.ambient}°C</strong>, skin blood flow is <strong>${r.vaso}%</strong>. In heat, dermal vessels dilate so more warm blood reaches the surface; in cold, they constrict to conserve heat.</p>`);
      parts.push(`<p>Sweating <strong>${values.sweat}%</strong> adds evaporative cooling <strong>${r.evap}%</strong>. As sweat evaporates, it takes latent heat from the skin, cooling the body even when air temperature is high.</p>`);
      parts.push(`<p>Combined heat-loss capacity is <strong>${r.heatLoss}%</strong>, giving an estimated skin temperature of <strong>${r.skinTemp.toFixed(1)}°C</strong>. The skin also acts as a barrier, sensory surface, and immune defense.</p>`);
      return parts.join('');
    }
  }
};

/* ============================================
   GENERATED ORGAN SIMULATIONS
   ============================================ */
function genClamp(v, min, max) { return Math.max(min, Math.min(max, v)); }
const GEN_CONTROLS = {
  demand: ["demand", "Functional demand", 0, 100, 40, "%", "Rest", "Maximum", "Higher activity increases workload.", "ფუნქციური მოთხოვნა", "დასვენება", "მაქსიმუმი", "მეტი აქტივობა დატვირთვას ზრდის."],
  supply: ["supply", "Blood flow / supply", 40, 100, 80, "%", "Reduced", "Optimal", "Better perfusion supports function.", "სისხლის ნაკადი", "შემცირებული", "ოპტიმალური", "უკეთესი მიმოქცევა ფუნქციას ეხმარება."],
  oxygen: ["oxygen", "Oxygen availability", 40, 100, 85, "%", "Low", "High", "Oxygen delivery limits metabolic processes.", "ჟანგბადის ხელმისაწვდომობა", "დაბალი", "მაღალი", "ჟანგბადი მეტაბოლურ პროცესებს განსაზღვრავს."],
  nutrient: ["nutrient", "Nutrient availability", 20, 100, 65, "%", "Low", "High", "More substrate supports synthesis and energy.", "საკვები ნივთიერებები", "დაბალი", "მაღალი", "მეტი სუბსტრატი ენერგიას ეხმარება."],
  fluid: ["fluid", "Fluid load", 20, 100, 60, "%", "Low", "High", "Fluid balance affects filtration and transit.", "სითხის დატვირთვა", "დაბალი", "მაღალი", "სითხის ბალანსი ფილტრაციას ეხმარება."],
  stimulus: ["stimulus", "Stimulus strength", 0, 100, 45, "%", "Weak", "Strong", "A stronger stimulus increases the response.", "სტიმულის ძალა", "სუსტი", "ძლიერი", "ძლიერი სტიმული პასუხს აძლიერებს."],
  hormone: ["hormone", "Hormone level", 0, 100, 50, "%", "Low", "High", "Hormones regulate target tissues via feedback.", "ჰორმონის დონე", "დაბალი", "მაღალი", "ჰორმონები უკუკავშირით არეგულირებენ."],
  load: ["load", "Workload", 0, 100, 40, "%", "Light", "Heavy", "Higher workload raises demand and strain.", "დატვირთვა", "მსუბუქი", "მძიმე", "მაღალი დატვირთვა მოთხოვნას ზრდის."],
  airway: ["airway", "Airway openness", 30, 100, 80, "%", "Narrow", "Open", "Wider airways reduce airflow resistance.", "სასუნთქი გზები", "ვიწრო", "ღია", "ფართო გზები წინაღობას ამცირებს."],
  enzyme: ["enzyme", "Enzyme activity", 20, 100, 70, "%", "Low", "High", "Enzymes speed digestion when conditions are favorable.", "ფერმენტული აქტივობა", "დაბალი", "მაღალი", "ფერმენტები მონელებას აჩქარებენ."],
  movement: ["movement", "Movement demand", 0, 100, 40, "%", "Still", "Active", "Movement drives muscle pumps and transport.", "მოძრაობა", "უძრავი", "აქტიური", "მოძრაობა კუნთის ტუმბოს ააქტიურებს."],
  temp: ["temp", "Temperature challenge", 0, 100, 50, "%", "Cold", "Hot", "Temperature shifts can stress enzymes and tissues.", "ტემპერატურული ზემოქმედება", "ცივი", "ცხელი", "ტემპერატურა ქსოვილებს მოქმედებს."],
  light: ["light", "Light intensity", 0, 100, 60, "%", "Dim", "Bright", "Light changes hormonal and sensory signaling.", "სინათლე", "მკრთალი", "კაშკაშა", "სინათლე ჰორმონულ სიგნალებს ცვლის."],
};

function G(id,n,i,s,ka,kas,f,m,c,r,st,kast,warn) { return {id,n,i,s,ka,kas,f,m,c,r,st,kast,warn:warn||'high'}; }
const ORGAN_SIM_LIBRARY = [
  G("brain","Brain","🧠","Nervous system","ტვინი","ნერვული სისტემა","The brain integrates sensory input, controls movement, and regulates body systems.","Neurons communicate by electrical impulses and chemical synapses; oxygen supply and demand change signal output.",["demand", "oxygen"],[["Neural output", "%", 60, 0.55, 0.25, 0, 100, "high"], ["Conduction speed", "m/s", 70, 0.35, 0.2, 20, 120, "low"], ["Processing focus", "%", 72, 0.45, 0.18, 0, 100, "low"], ["Metabolic load", "%", 45, 0.5, -0.3, 0, 100, "high"]],["Low neural activity", "Balanced signaling", "High neural activity"],["დაბალი ნერვული აქტივობა", "დაბალანსებული სიგნალი", "მაღალი ნერვული აქტივობა"],"high"),
  G("spinal-cord","Spinal Cord","🦴","Nervous system","ზურგის ტვინი","ნერვული სისტემა","The spinal cord carries signals between brain and body and coordinates rapid reflexes.","Reflex arcs respond before the brain processes the stimulus; conduction depends on intact pathways.",["stimulus", "supply"],[["Reflex strength", "%", 55, 0.6, 0.2, 0, 100, "high"], ["Signal transmission", "%", 78, 0.25, 0.25, 0, 100, "low"], ["Sensory input", "%", 60, 0.55, 0.1, 0, 100, "high"], ["Motor output", "%", 58, 0.5, 0.15, 0, 100, "high"]],["Weak reflex", "Normal reflex", "Strong reflex"],["სუსტი რეფლექსი", "ნორმალური რეფლექსი", "ძლიერი რეფლექსი"],"high"),
  G("nerves","Nerves","⚡","Nervous system","ნერვები","ნერვული სისტემა","Nerves transmit electrical signals between the CNS and muscles, organs, and skin.","Myelinated axons conduct faster; stronger stimuli increase firing frequency up to a maximum.",["stimulus", "supply"],[["Firing rate", "Hz", 42, 0.7, 0.15, 0, 100, "high"], ["Conduction speed", "m/s", 55, 0.2, 0.35, 5, 110, "low"], ["Signal reach", "%", 82, 0.2, 0.25, 0, 100, "low"], ["Neural load", "%", 40, 0.55, 0.1, 0, 100, "high"]],["Quiet nerves", "Active signaling", "Intense firing"],["მშვიდი ნერვები", "აქტიური სიგნალი", "ინტენსიური გატარება"],"high"),
  G("smell","Nose & Smell","👃","Nervous system · Sensory","ცხვირი და ყნოსვა","ნერვული სისტემა · გრძნობა","The nasal cavity detects odor molecules and sends smell information to the brain.","Odorants bind receptors in the olfactory epithelium; higher concentration increases receptor activation.",["stimulus", "airway"],[["Odor detection", "%", 58, 0.65, 0.2, 0, 100, "high"], ["Receptor activation", "%", 62, 0.55, 0.25, 0, 100, "high"], ["Nasal airflow", "%", 70, 0.15, 0.45, 0, 100, "low"], ["Adaptation", "%", 35, 0.4, 0.1, 0, 100, "high"]],["Faint odor", "Clear odor", "Strong odor"],["სუსტი სუნი", "მკაფიო სუნი", "ძლიერი სუნი"],"high"),
  G("taste","Tongue & Taste","👅","Nervous system · Sensory","ენა და გემო","ნერვული სისტემა · გრძნობა","Taste buds detect sweet, sour, salty, bitter, and umami chemicals in food.","Dissolved molecules stimulate taste receptor cells, which signal through gustatory nerves.",["stimulus", "nutrient"],[["Taste intensity", "%", 60, 0.7, 0.15, 0, 100, "high"], ["Taste-bud activation", "%", 64, 0.6, 0.2, 0, 100, "high"], ["Saliva mixing", "%", 68, 0.2, 0.35, 0, 100, "low"], ["Adaptation", "%", 30, 0.35, 0.1, 0, 100, "high"]],["Mild taste", "Balanced taste", "Strong taste"],["სუსტი გემო", "დაბალანსებული გემო", "ძლიერი გემო"],"high"),
  G("arteries","Arteries","🩸","Circulatory system","არტერიები","სისხლძარღვთა სისტემა","Arteries carry oxygen-rich blood away from the heart under relatively high pressure.","Elastic walls expand and recoil with each heartbeat, smoothing pulsatile flow.",["demand", "supply"],[["Arterial flow", "%", 68, 0.55, 0.3, 0, 100, "high"], ["Wall pressure", "mmHg", 90, 0.6, 0.25, 50, 160, "high"], ["Oxygen delivery", "%", 88, 0.25, 0.25, 40, 100, "low"], ["Vessel stress", "%", 42, 0.5, 0.2, 0, 100, "high"]],["Low flow", "Stable circulation", "High flow"],["დაბალი ნაკადი", "სტაბილური მიმოქცევა", "მაღალი ნაკადი"],"high"),
  G("veins","Veins","💙","Circulatory system","ვენები","სისხლძარღვთა სისტემა","Veins return oxygen-poor blood to the heart using valves and muscle pumps.","Venous return depends on skeletal muscle contraction, breathing, and one-way valves.",["movement", "supply"],[["Venous return", "%", 66, 0.55, 0.25, 0, 100, "low"], ["Valve efficiency", "%", 82, 0.15, 0.3, 0, 100, "low"], ["Blood pooling", "%", 30, -0.45, 0.2, 0, 100, "high"], ["Venous pressure", "mmHg", 12, 0.35, 0.2, 2, 30, "high"]],["Slow return", "Steady return", "Fast return"],["ნელი დაბრუნება", "მუდმივი დაბრუნება", "სწრაფი დაბრუნება"],"high"),
  G("capillaries","Capillaries","🕸️","Circulatory system","კაპილარები","სისხლძარღვთა სისტემა","Capillaries are thin exchange vessels where oxygen, nutrients, and wastes move between blood and tissues.","Tiny diffusion distance means exchange is driven by concentration gradients and blood flow.",["oxygen", "nutrient"],[["Exchange rate", "%", 72, 0.3, 0.3, 0, 100, "low"], ["Oxygen transfer", "%", 80, 0.45, 0.1, 0, 100, "low"], ["Nutrient transfer", "%", 70, 0.1, 0.45, 0, 100, "low"], ["Waste clearance", "%", 65, 0.25, 0.25, 0, 100, "low"]],["Limited exchange", "Effective exchange", "Maximal exchange"],["შეზღუდული გაცვლა", "ეფექტური გაცვლა", "მაქსიმალური გაცვლა"],"high"),
  G("spleen","Spleen","🫀","Circulatory & Lymphatic","ელენთა","სისხლძარღვთა და ლიმფური სისტემა","The spleen filters old red blood cells and helps mount immune responses.","Macrophages remove damaged cells while lymphocytes detect antigens in splenic tissue.",["demand", "supply"],[["Filtration", "%", 70, 0.35, 0.3, 0, 100, "low"], ["Immune response", "%", 58, 0.55, 0.2, 0, 100, "high"], ["Red-cell recycling", "%", 64, 0.3, 0.25, 0, 100, "low"], ["Workload", "%", 45, 0.5, 0.15, 0, 100, "high"]],["Low activity", "Normal filtering", "High activity"],["დაბალი აქტივობა", "ნორმალური ფილტრაცია", "მაღალი აქტივობა"],"high"),
  G("thymus","Thymus","🛡️","Circulatory & Lymphatic","თიმუსი","სისხლძარღვთა და ლიმფური სისტემა","The thymus trains T-lymphocytes to recognize pathogens without attacking body tissues.","Developing T cells are selected in the thymus; successful cells leave to patrol the body.",["stimulus", "hormone"],[["T-cell training", "%", 66, 0.35, 0.35, 0, 100, "low"], ["Selection rate", "%", 72, 0.3, 0.25, 0, 100, "low"], ["Mature T-cells", "%", 60, 0.4, 0.3, 0, 100, "low"], ["Maturation load", "%", 44, 0.45, 0.2, 0, 100, "high"]],["Low training", "Balanced training", "High training"],["დაბალი მომზადება", "დაბალანსებული მომზადება", "მაღალი მომზადება"],"high"),
  G("lymph-nodes","Lymph Nodes","🟢","Circulatory & Lymphatic","ლიმფური კვანძები","ლიმფური სისტემა","Lymph nodes filter lymph and activate immune cells when infection is detected.","Antigens are trapped in the node, where B and T lymphocytes respond.",["stimulus", "fluid"],[["Lymph filtering", "%", 68, 0.25, 0.35, 0, 100, "low"], ["Immune activation", "%", 55, 0.65, 0.15, 0, 100, "high"], ["Lymph flow", "%", 64, 0.15, 0.45, 0, 100, "low"], ["Reactive swelling", "%", 25, 0.45, 0.2, 0, 100, "high"]],["Resting node", "Active surveillance", "Strong response"],["მოსვენებული კვანძი", "აქტიური მეთვალყურეობა", "ძლიერი პასუხი"],"high"),
  G("lymphatic-vessels","Lymphatic Vessels","🛤️","Circulatory & Lymphatic","ლიმფური ჭურჭლები","ლიმფური სისტემა","Lymphatic vessels drain excess tissue fluid and return it to the bloodstream.","One-way valves and muscle movement push lymph forward through the vessels.",["movement", "fluid"],[["Drainage", "%", 65, 0.45, 0.35, 0, 100, "low"], ["Lymph flow", "%", 62, 0.4, 0.3, 0, 100, "low"], ["Valve efficiency", "%", 80, 0.15, 0.25, 0, 100, "low"], ["Congestion", "%", 28, -0.4, 0.25, 0, 100, "high"]],["Slow drainage", "Steady drainage", "High drainage"],["ნელი დრენაჟი", "მუდმივი დრენაჟი", "მაღალი დრენაჟი"],"high"),
  G("bone-marrow","Bone Marrow","🦴","Circulatory & Lymphatic","ძვლის ტვინი","სისხლძარღვთა სისტემა","Bone marrow produces red cells, white cells, and platelets.","Hematopoietic stem cells divide and mature into blood cells according to body demand.",["stimulus", "nutrient"],[["Blood-cell output", "%", 62, 0.55, 0.3, 0, 100, "high"], ["Red-cell line", "%", 66, 0.45, 0.25, 0, 100, "low"], ["White-cell line", "%", 55, 0.6, 0.2, 0, 100, "high"], ["Marrow load", "%", 42, 0.5, 0.15, 0, 100, "high"]],["Low production", "Balanced output", "High production"],["დაბალი წარმოება", "დაბალანსებული გამოყოფა", "მაღალი წარმოება"],"high"),
  G("nasal-cavity","Nasal Cavity","👃","Respiratory system","ცხვირის ღრუ","სასუნთქი სისტემა","The nasal cavity warms, humidifies, and filters air before it reaches the lungs.","Mucus and cilia trap particles while a rich blood supply warms incoming air.",["airway", "temp"],[["Nasal airflow", "%", 70, 0.55, -0.1, 0, 100, "low"], ["Air warming", "%", 68, 0.2, 0.45, 0, 100, "low"], ["Particle filtering", "%", 74, 0.25, 0.2, 0, 100, "low"], ["Airway resistance", "%", 30, -0.5, 0.2, 0, 100, "high"]],["Restricted airflow", "Comfortable breathing", "High airflow"],["შეზღუდული ნაკადი", "კომფორტული სუნთქვა", "მაღალი ნაკადი"],"high"),
  G("pharynx","Pharynx","🫁","Respiratory & Digestive","ხახა","სასუნთქი და საჭმლის მომნელებელი სისტემა","The pharynx is a shared passage for air and food, directing each to the correct tube.","Swallowing coordinates with breathing so food enters the esophagus, not the airway.",["airway", "load"],[["Airway patency", "%", 78, 0.45, 0.2, 0, 100, "low"], ["Swallow coordination", "%", 72, 0.2, 0.45, 0, 100, "low"], ["Air/food flow", "%", 66, 0.35, 0.35, 0, 100, "high"], ["Aspiration risk", "%", 18, 0.25, 0.35, 0, 100, "high"]],["Compromised passage", "Coordinated passage", "Busy passage"],["დარღვეული გასასვლელი", "კოორდინირებული გასასვლელი", "დატვირთული გასასვლელი"],"high"),
  G("larynx","Larynx","🎙️","Respiratory system","ხორხი","სასუნთქი სისტემა","The larynx protects the airway and produces sound as air passes through the vocal cords.","Vocal folds vibrate when air pressure and muscle tension are balanced.",["airway", "stimulus"],[["Airflow", "%", 72, 0.5, 0.15, 0, 100, "low"], ["Airway protection", "%", 80, 0.2, 0.3, 0, 100, "low"], ["Voice production", "%", 58, 0.2, 0.6, 0, 100, "high"], ["Vocal strain", "%", 28, 0.15, 0.55, 0, 100, "high"]],["Quiet airway", "Balanced function", "Active phonation"],["მშვიდი გასასვლელი", "დაბალანსებული ფუნქცია", "აქტიური ხმის წარმოება"],"high"),
  G("trachea","Trachea","🛃","Respiratory system","ტრაქეა","სასუნთქი სისტემა","The trachea conducts air to the bronchi and traps particles with ciliated mucosa.","Cartilage rings keep the airway open while cilia move mucus upward.",["airway", "stimulus"],[["Air conduction", "%", 76, 0.55, 0.15, 0, 100, "low"], ["Mucus clearance", "%", 68, 0.2, 0.45, 0, 100, "low"], ["Airway patency", "%", 82, 0.45, 0.15, 0, 100, "low"], ["Irritation", "%", 22, 0.2, 0.5, 0, 100, "high"]],["Low airflow", "Clear airway", "High airflow"],["დაბალი ნაკადი", "სუფთა გასასვლელი", "მაღალი ნაკადი"],"high"),
  G("bronchi","Bronchi","🌿","Respiratory system","ბრონქები","სასუნთქი სისტემა","The bronchi split the trachea into left and right airways leading to each lung.","Smooth muscle adjusts airway diameter, changing resistance and airflow distribution.",["airway", "demand"],[["Bronchial flow", "%", 72, 0.55, 0.25, 0, 100, "low"], ["Airway resistance", "%", 28, -0.5, 0.2, 0, 100, "high"], ["Air distribution", "%", 74, 0.3, 0.3, 0, 100, "low"], ["Breathing work", "%", 40, 0.2, 0.5, 0, 100, "high"]],["Restricted flow", "Balanced airflow", "High flow"],["შეზღუდული ნაკადი", "დაბალანსებული ნაკადი", "მაღალი ნაკადი"],"high"),
  G("bronchioles","Bronchioles","🌱","Respiratory system","ბრონქიოლები","სასუნთქი სისტემა","Bronchioles are small airways that regulate airflow into the alveoli.","Their smooth muscle can constrict or relax, directing air to areas with the best gas exchange.",["airway", "oxygen"],[["Small-airway flow", "%", 68, 0.55, 0.2, 0, 100, "low"], ["Muscle tone", "%", 50, 0.15, 0.4, 0, 100, "high"], ["Alveolar ventilation", "%", 74, 0.4, 0.3, 0, 100, "low"], ["Resistance", "%", 30, -0.5, 0.15, 0, 100, "high"]],["Constricted", "Balanced tone", "Dilated"],["შევიწროებული", "დაბალანსებული ტონუსი", "გაფართოებული"],"high"),
  G("diaphragm","Diaphragm & Breathing Muscles","💨","Respiratory system","დიაფრაგმა და სუნთქვის კუნთები","სასუნთქი სისტემა","The diaphragm and intercostal muscles create pressure changes that move air in and out.","Contraction lowers thoracic pressure for inhalation; relaxation allows passive exhalation.",["demand", "load"],[["Contraction strength", "%", 65, 0.55, 0.25, 0, 100, "high"], ["Tidal volume", "mL", 500, 3.5, 1.5, 200, 900, "low"], ["Breathing rate", "/min", 14, 0.15, 0.12, 6, 32, "high"], ["Muscle work", "%", 42, 0.35, 0.5, 0, 100, "high"]],["Shallow breathing", "Normal breathing", "Deep breathing"],["ზედაპირული სუნთქვა", "ნორმალური სუნთქვა", "ღრმა სუნთქვა"],"high"),
  G("mouth","Mouth","😬","Digestive system","პირი","საჭმლის მომნელებელი სისტემა","The mouth begins digestion by chewing food and mixing it with saliva.","Mechanical breakdown increases surface area for enzymes to act on.",["load", "enzyme"],[["Chewing effort", "%", 60, 0.55, 0.2, 0, 100, "high"], ["Saliva mixing", "%", 70, 0.2, 0.45, 0, 100, "low"], ["Food breakdown", "%", 64, 0.45, 0.35, 0, 100, "low"], ["Oral workload", "%", 42, 0.5, 0.15, 0, 100, "high"]],["Minimal chewing", "Effective chewing", "Heavy chewing"],["მინიმალური ღეჭვა", "ეფექტური ღეჭვა", "ინტენსიური ღეჭვა"],"high"),
  G("salivary-glands","Salivary Glands","💧","Digestive system","სანერწყვო ჯირკვლები","საჭმლის მომნელებელი სისტემა","Salivary glands produce saliva that lubricates food and begins starch digestion.","Amylase breaks starch into smaller sugars while saliva protects the oral mucosa.",["stimulus", "nutrient"],[["Saliva flow", "%", 65, 0.6, 0.2, 0, 100, "low"], ["Amylase activity", "%", 68, 0.25, 0.45, 0, 100, "low"], ["Lubrication", "%", 74, 0.35, 0.25, 0, 100, "low"], ["Secretory load", "%", 40, 0.5, 0.15, 0, 100, "high"]],["Low secretion", "Balanced secretion", "High secretion"],["დაბალი გამოყოფა", "დაბალანსებული გამოყოფა", "მაღალი გამოყოფა"],"high"),
  G("esophagus","Esophagus","🥢","Digestive system","საყლაპავი","საჭმლის მომნელებელი სისტემა","The esophagus moves swallowed food to the stomach using coordinated muscular waves.","Peristalsis propels the bolus; the lower sphincter prevents reflux.",["load", "movement"],[["Peristaltic wave", "%", 70, 0.45, 0.4, 0, 100, "low"], ["Transit speed", "%", 66, 0.35, 0.35, 0, 100, "high"], ["Sphincter tone", "%", 78, 0.15, 0.3, 0, 100, "low"], ["Transport load", "%", 40, 0.5, 0.2, 0, 100, "high"]],["Slow transit", "Normal transit", "Fast transit"],["ნელი გადაადგილება", "ნორმალური გადაადგილება", "სწრაფი გადაადგილება"],"high"),
  G("small-intestine","Small Intestine","🌀","Digestive system","წვრილი ნაწლავი","საჭმლის მომნელებელი სისტემა","The small intestine completes digestion and absorbs most nutrients into the blood.","Villi and microvilli increase surface area for absorption of sugars, amino acids, and fats.",["nutrient", "enzyme"],[["Digestion", "%", 72, 0.3, 0.45, 0, 100, "low"], ["Absorption", "%", 76, 0.45, 0.25, 0, 100, "low"], ["Motility", "%", 64, 0.2, 0.4, 0, 100, "high"], ["Nutrient load", "%", 48, 0.55, 0.1, 0, 100, "high"]],["Low absorption", "Efficient absorption", "Maximal absorption"],["დაბალი ათვისება", "ეფექტური ათვისება", "მაქსიმალური ათვისება"],"high"),
  G("large-intestine","Large Intestine","🟤","Digestive system","მსხვილი ნაწლავი","საჭმლის მომნელებელი სისტემა","The large intestine reclaims water and electrolytes and forms feces.","Colonic bacteria ferment remaining fiber and produce short-chain fatty acids.",["fluid", "nutrient"],[["Water reabsorption", "%", 74, 0.5, 0.15, 0, 100, "low"], ["Electrolyte balance", "%", 76, 0.4, 0.25, 0, 100, "low"], ["Bacterial fermentation", "%", 58, 0.15, 0.5, 0, 100, "high"], ["Transit time", "h", 28, 0.25, 0.35, 8, 60, "high"]],["Fast transit", "Balanced transit", "Slow transit"],["სწრაფი გადაადგილება", "დაბალანსებული გადაადგილება", "ნელი გადაადგილება"],"high"),
  G("rectum","Rectum","📦","Digestive system","სწორი ნაწლავი","საჭმლის მომნელებელი სისტემა","The rectum stores feces until elimination and helps sense when defecation is appropriate.","Stretch receptors in the rectal wall signal the need to defecate.",["fluid", "load"],[["Storage capacity", "%", 68, 0.35, 0.35, 0, 100, "low"], ["Sensation", "%", 66, 0.3, 0.4, 0, 100, "low"], ["Sphincter control", "%", 78, 0.2, 0.35, 0, 100, "low"], ["Rectal pressure", "%", 40, 0.4, 0.35, 0, 100, "high"]],["Low urge", "Normal urge", "Strong urge"],["სუსტი სურვილი", "ნორმალური სურვილი", "ძლიერი სურვილი"],"high"),
  G("anus","Anus","⭕","Digestive system","ანუსი","საჭმლის მომნელებელი სისტემა","The anus controls the final release of feces through internal and external sphincters.","Internal sphincter is involuntary; external sphincter allows voluntary control.",["stimulus", "load"],[["Sphincter tone", "%", 78, 0.2, 0.3, 0, 100, "low"], ["Voluntary control", "%", 72, 0.25, 0.45, 0, 100, "low"], ["Release readiness", "%", 50, 0.55, 0.2, 0, 100, "high"], ["Anal pressure", "%", 42, 0.35, 0.35, 0, 100, "high"]],["Closed", "Controlled", "Ready"],["დახურული", "კონტროლირებული", "მზადაა"],"high"),
  G("gallbladder","Gallbladder","🫛","Digestive system","ნაღვლის ბუშტი","საჭმლის მომნელებელი სისტემა","The gallbladder stores and concentrates bile made by the liver.","Fat in the duodenum triggers contraction, sending bile into the intestine to emulsify fats.",["nutrient", "hormone"],[["Bile storage", "%", 70, 0.2, 0.35, 0, 100, "low"], ["Bile release", "%", 58, 0.55, 0.3, 0, 100, "high"], ["Bile concentration", "%", 72, 0.15, 0.4, 0, 100, "low"], ["Fat-handling load", "%", 45, 0.55, 0.15, 0, 100, "high"]],["Storing bile", "Releasing bile", "High bile demand"],["ნაღვლის შენახვა", "ნაღვლის გამოყოფა", "ნაღვლის მაღალი მოთხოვნა"],"high"),
  G("mesentery","Mesentery","🕸️","Digestive system","მეზენტერიუმი","საჭმლის მომნელებელი სისტემა","The mesentery folds of peritoneum support the intestines and carry vessels, nerves, and lymphatics.","It keeps the bowel attached while allowing movement and supplying blood to intestinal tissue.",["supply", "movement"],[["Structural support", "%", 76, 0.2, 0.35, 0, 100, "low"], ["Intestinal blood supply", "%", 72, 0.45, 0.25, 0, 100, "low"], ["Lymph drainage", "%", 66, 0.2, 0.45, 0, 100, "low"], ["Bowel mobility", "%", 60, 0.25, 0.5, 0, 100, "high"]],["Stable support", "Balanced support", "High mobility"],["სტაბილური მხარდაჭერა", "დაბალანსებული მხარდაჭერა", "მაღალი მობილობა"],"high"),
  G("ureters","Ureters","🚰","Urinary system","შარდსაწვევები","შარდ-სასქესო სისტემა","The ureters carry urine from the kidneys to the bladder using rhythmic peristalsis.","Smooth muscle waves move urine even against gravity; the entry angle helps prevent backflow.",["fluid", "movement"],[["Urine transport", "%", 68, 0.5, 0.3, 0, 100, "low"], ["Peristaltic waves", "%", 70, 0.3, 0.45, 0, 100, "low"], ["Backflow risk", "%", 18, 0.25, 0.35, 0, 100, "high"], ["Transport load", "%", 42, 0.5, 0.15, 0, 100, "high"]],["Slow transport", "Steady transport", "Fast transport"],["ნელი გადაადგილება", "მუდმივი გადაადგილება", "სწრაფი გადაადგილება"],"high"),
  G("bladder","Urinary Bladder","🎈","Urinary system","შარდის ბუშტი","შარდ-სასქესო სისტემა","The bladder stores urine until a socially appropriate time for release.","Stretch receptors signal fullness; the detrusor muscle contracts during urination.",["fluid", "stimulus"],[["Storage capacity", "%", 72, 0.45, 0.2, 0, 100, "high"], ["Wall stretch", "%", 55, 0.55, 0.2, 0, 100, "high"], ["Urge to void", "%", 48, 0.35, 0.55, 0, 100, "high"], ["Sphincter control", "%", 80, 0.15, 0.35, 0, 100, "low"]],["Empty / low urge", "Comfortable fullness", "Strong urge"],["ცარიელი / სუსტი სურვილი", "კომფორტული სისრულე", "ძლიერი სურვილი"],"high"),
  G("urethra","Urethra","🚿","Urinary system","შარდსადენი","შარდ-სასქესო სისტემა","The urethra is the final channel through which urine leaves the body.","Sphincter muscles regulate flow; in males the urethra also carries semen.",["fluid", "stimulus"],[["Urine flow", "%", 66, 0.5, 0.3, 0, 100, "high"], ["Sphincter tone", "%", 76, 0.15, 0.35, 0, 100, "low"], ["Channel patency", "%", 82, 0.25, 0.25, 0, 100, "low"], ["Flow control", "%", 74, 0.2, 0.45, 0, 100, "low"]],["Low flow", "Controlled flow", "High flow"],["დაბალი ნაკადი", "კონტროლირებული ნაკადი", "მაღალი ნაკადი"],"high"),
  G("pituitary","Pituitary Gland","🧠","Endocrine system","ჰიპოფიზი","ენდოკრინული სისტემა","The pituitary gland releases hormones that control growth, metabolism, and other endocrine glands.","Hypothalamic signals regulate the pituitary, which controls thyroid, adrenal, and reproductive axes.",["stimulus", "hormone"],[["Hormone output", "%", 62, 0.55, 0.3, 0, 100, "high"], ["Feedback control", "%", 74, 0.25, 0.35, 0, 100, "low"], ["Target-gland response", "%", 66, 0.3, 0.4, 0, 100, "high"], ["Secretory load", "%", 42, 0.45, 0.2, 0, 100, "high"]],["Low output", "Balanced output", "High output"],["დაბალი გამოყოფა", "დაბალანსებული გამოყოფა", "მაღალი გამოყოფა"],"high"),
  G("pineal","Pineal Gland","🌙","Endocrine system","პინელური ჯირკვალი","ენდოკრინული სისტემა","The pineal gland produces melatonin, which helps regulate sleep-wake cycles.","Darkness stimulates melatonin release; light suppresses it through retinal signals.",["light", "hormone"],[["Melatonin", "%", 70, -0.55, 0.2, 0, 100, "low"], ["Sleep readiness", "%", 66, -0.45, 0.25, 0, 100, "low"], ["Circadian alignment", "%", 72, -0.4, 0.25, 0, 100, "low"], ["Light suppression", "%", 28, 0.55, 0.1, 0, 100, "high"]],["Low melatonin", "Balanced rhythm", "High melatonin"],["დაბალი მელატონინი", "დაბალანსებული რიტმი", "მაღალი მელატონინი"],"high"),
  G("parathyroid","Parathyroid Glands","🦴","Endocrine system","პარაფარისებრი ჯირკვლები","ენდოკრინული სისტემა","The parathyroid glands regulate blood calcium and phosphate levels.","Low blood calcium triggers parathyroid hormone, which raises calcium via bone, kidney, and vitamin D.",["nutrient", "hormone"],[["Blood calcium", "mg/dL", 9.4, 0.35, 0.25, 7, 12, "high"], ["PTH release", "%", 55, 0.55, 0.3, 0, 100, "high"], ["Bone resorption", "%", 42, 0.35, 0.4, 0, 100, "high"], ["Mineral balance", "%", 76, 0.3, 0.25, 0, 100, "low"]],["Low calcium", "Balanced calcium", "High calcium"],["დაბალი კალციუმი", "დაბალანსებული კალციუმი", "მაღალი კალციუმი"],"high"),
  G("adrenal","Adrenal Glands","⚡","Endocrine system","თირკმელზედა ჯირკვლები","ენდოკრინული სისტემა","The adrenal glands release stress hormones and hormones that regulate salt and metabolism.","The medulla releases adrenaline; the cortex releases cortisol and aldosterone.",["stimulus", "hormone"],[["Stress response", "%", 55, 0.6, 0.25, 0, 100, "high"], ["Cortisol", "%", 52, 0.45, 0.35, 0, 100, "high"], ["Aldosterone", "%", 48, 0.2, 0.5, 0, 100, "high"], ["Adrenal load", "%", 44, 0.5, 0.25, 0, 100, "high"]],["Resting", "Moderate response", "High stress response"],["მოსვენება", "საშუალო პასუხი", "მაღალი სტრეს პასუხი"],"high"),
  G("ovaries","Ovaries","🥚","Reproductive system · Female","საკვერცხეები","რეპროდუქციული სისტემა · ქალი","The ovaries produce eggs and the hormones estrogen and progesterone.","Follicles mature under hormonal control and release an egg during ovulation.",["stimulus", "hormone"],[["Follicle development", "%", 58, 0.45, 0.4, 0, 100, "high"], ["Estrogen", "%", 60, 0.3, 0.5, 0, 100, "high"], ["Ovulation readiness", "%", 52, 0.4, 0.45, 0, 100, "high"], ["Cycle progression", "%", 62, 0.35, 0.35, 0, 100, "high"]],["Early cycle", "Mid-cycle", "Late / high output"],["ადრეული ციკლი", "ციკლის შუა ფაზა", "გვიანი / მაღალი გამოყოფა"],"high"),
  G("fallopian-tubes","Fallopian Tubes","🧫","Reproductive system · Female","ფალოპის მილები","რეპროდუქციული სისტემა · ქალი","The fallopian tubes transport the egg toward the uterus and are the usual site of fertilization.","Cilia and muscular waves move the egg while sperm travel upward.",["movement", "hormone"],[["Egg transport", "%", 66, 0.45, 0.3, 0, 100, "low"], ["Ciliary action", "%", 72, 0.35, 0.3, 0, 100, "low"], ["Fertilization chance", "%", 54, 0.35, 0.45, 0, 100, "high"], ["Transport load", "%", 42, 0.45, 0.2, 0, 100, "high"]],["Slow transport", "Balanced transport", "High transport"],["ნელი გადაადგილება", "დაბალანსებული გადაადგილება", "მაღალი გადაადგილება"],"high"),
  G("uterus","Uterus","🤰","Reproductive system · Female","საშვილოსნო","რეპროდუქციული სისტემა · ქალი","The uterus supports a developing fetus and contracts during childbirth.","The endometrium thickens each cycle under estrogen and progesterone.",["hormone", "stimulus"],[["Endometrial thickness", "%", 58, 0.35, 0.45, 0, 100, "high"], ["Uterine blood flow", "%", 68, 0.3, 0.4, 0, 100, "low"], ["Contractility", "%", 44, 0.25, 0.55, 0, 100, "high"], ["Implantation readiness", "%", 56, 0.35, 0.45, 0, 100, "high"]],["Thin lining", "Balanced lining", "Thick lining"],["თხელი საფარი", "დაბალანსებული საფარი", "სქელი საფარი"],"high"),
  G("vagina","Vagina","🌸","Reproductive system · Female","საშო","რეპროდუქციული სისტემა · ქალი","The vagina is the muscular canal connecting the uterus to the outside of the body.","Its lining changes with hormones and provides lubrication and protection.",["stimulus", "hormone"],[["Lubrication", "%", 62, 0.55, 0.3, 0, 100, "low"], ["Muscle tone", "%", 72, 0.2, 0.3, 0, 100, "low"], ["Protective barrier", "%", 76, 0.15, 0.35, 0, 100, "low"], ["Readiness", "%", 58, 0.45, 0.35, 0, 100, "high"]],["Low readiness", "Balanced state", "High readiness"],["დაბალი მზადყოფნა", "დაბალანსებული მდგომარეობა", "მაღალი მზადყოფნა"],"high"),
  G("mammary-glands","Mammary Glands","🍼","Reproductive system · Female","სარძევე ჯირკვლები","რეპროდუქციული სისტემა · ქალი","Mammary glands produce milk to nourish a newborn.","Prolactin stimulates milk production; oxytocin triggers milk ejection.",["hormone", "stimulus"],[["Milk production", "%", 58, 0.45, 0.45, 0, 100, "high"], ["Milk ejection", "%", 54, 0.25, 0.6, 0, 100, "high"], ["Glandular blood flow", "%", 70, 0.3, 0.3, 0, 100, "low"], ["Secretory load", "%", 44, 0.5, 0.25, 0, 100, "high"]],["Resting", "Active secretion", "High output"],["მოსვენება", "აქტიური გამოყოფა", "მაღალი გამოყოფა"],"high"),
  G("testicles","Testicles","🧬","Reproductive system · Male","სათესლე ჯირკვლები","რეპროდუქციული სისტემა · ვაჟი","The testicles produce sperm and the hormone testosterone.","Spermatogenesis depends on temperature, hormones, and supportive cells.",["hormone", "temp"],[["Sperm production", "%", 64, 0.45, 0.3, 0, 100, "low"], ["Testosterone", "%", 66, 0.55, 0.2, 0, 100, "high"], ["Sperm quality", "%", 68, 0.25, 0.45, 0, 100, "low"], ["Gonadal load", "%", 42, 0.45, 0.25, 0, 100, "high"]],["Low output", "Balanced output", "High output"],["დაბალი გამოყოფა", "დაბალანსებული გამოყოფა", "მაღალი გამოყოფა"],"high"),
  G("prostate","Prostate","🫘","Reproductive system · Male","პროსტატა","რეპროდუქციული სისტემა · ვაჟი","The prostate gland produces fluid that nourishes and transports sperm.","Prostatic secretion contributes to semen and is influenced by androgens.",["stimulus", "hormone"],[["Prostatic secretion", "%", 62, 0.5, 0.35, 0, 100, "high"], ["Semen contribution", "%", 66, 0.35, 0.4, 0, 100, "low"], ["Duct flow", "%", 64, 0.4, 0.3, 0, 100, "low"], ["Secretory load", "%", 40, 0.5, 0.2, 0, 100, "high"]],["Low secretion", "Balanced secretion", "High secretion"],["დაბალი გამოყოფა", "დაბალანსებული გამოყოფა", "მაღალი გამოყოფა"],"high"),
  G("penis","Penis","🚹","Reproductive system · Male","პენისი","რეპროდუქციული სისტემა · ვაჟი","The penis delivers sperm and is also part of the urinary outlet.","Erection results from increased blood flow and trapped blood in erectile tissue.",["stimulus", "supply"],[["Blood filling", "%", 60, 0.55, 0.35, 0, 100, "low"], ["Erectile response", "%", 58, 0.6, 0.3, 0, 100, "low"], ["Arterial flow", "%", 68, 0.4, 0.4, 0, 100, "low"], ["Vascular load", "%", 42, 0.45, 0.25, 0, 100, "high"]],["Low response", "Moderate response", "Strong response"],["დაბალი პასუხი", "საშუალო პასუხი", "ძლიერი პასუხი"],"high"),
  G("scrotum","Scrotum","🌡️","Reproductive system · Male","სათესლე ჩანთა","რეპროდუქციული სისტემა · ვაჟი","The scrotum holds the testicles outside the body to keep sperm production cool.","Muscles adjust testicular position in response to temperature.",["temp", "stimulus"],[["Cooling efficiency", "%", 72, 0.45, -0.35, 0, 100, "low"], ["Testicular position", "%", 64, 0.3, 0.4, 0, 100, "high"], ["Protection", "%", 78, 0.15, 0.25, 0, 100, "low"], ["Heat stress", "%", 24, 0.2, 0.5, 0, 100, "high"]],["Cool & relaxed", "Balanced", "Warm & contracted"],["გრილი და მოდუნებული", "დაბალანსებული", "თბილი და შეკუმშული"],"high"),
  G("bones","Bones","🦴","Musculoskeletal system","ძვლები","ჩონჩხ-კუნთოვანი სისტემა","Bones provide support, protect organs, store minerals, and produce blood cells.","Bone remodeling balances formation by osteoblasts and resorption by osteoclasts.",["load", "nutrient"],[["Bone strength", "%", 76, 0.25, 0.35, 0, 100, "low"], ["Remodeling", "%", 58, 0.45, 0.35, 0, 100, "high"], ["Mineral storage", "%", 72, 0.2, 0.4, 0, 100, "low"], ["Mechanical stress", "%", 44, 0.55, 0.15, 0, 100, "high"]],["Low remodeling", "Balanced remodeling", "High remodeling"],["დაბალი განახლება", "დაბალანსებული განახლება", "მაღალი განახლება"],"high"),
  G("skeletal-muscles","Skeletal Muscles","💪","Musculoskeletal system","ჩონჩხის კუნთები","ჩონჩხ-კუნთოვანი სისტემა","Skeletal muscles move the body, stabilize joints, and generate heat.","Motor units recruit muscle fibers; more recruitment produces greater force.",["load", "oxygen"],[["Muscle force", "%", 62, 0.6, 0.25, 0, 100, "high"], ["Fiber recruitment", "%", 58, 0.65, 0.15, 0, 100, "high"], ["Endurance", "%", 70, 0.2, 0.45, 0, 100, "low"], ["Fatigue", "%", 30, 0.55, 0.3, 0, 100, "high"]],["Low contraction", "Moderate contraction", "Strong contraction"],["დაბალი შეკუმშვა", "საშუალო შეკუმშვა", "ძლიერი შეკუმშვა"],"high"),
  G("joints","Joints","🔗","Musculoskeletal system","სახსრები","ჩონჩხ-კუნთოვანი სისტემა","Joints connect bones and allow movement while providing stability.","Ligaments, cartilage, and synovial fluid reduce friction and absorb shock.",["movement", "load"],[["Joint mobility", "%", 68, 0.55, 0.2, 0, 100, "low"], ["Stability", "%", 76, 0.2, 0.35, 0, 100, "low"], ["Synovial lubrication", "%", 72, 0.2, 0.4, 0, 100, "low"], ["Joint stress", "%", 34, 0.5, 0.35, 0, 100, "high"]],["Stiff joint", "Balanced joint", "Highly mobile joint"],["შეზღუდული სახსარი", "დაბალანსებული სახსარი", "მოძრავი სახსარი"],"high"),
];

/* ============================================
   PER-ORGAN DETAIL: unique controls, mechanisms, visuals
   cl = [control1 EN, control1 KA, control2 EN, control2 KA]
   cv = [default1, default2]
   v  = visual family, n = variant within family
   steps = 3 mechanism steps [EN, KA]
   ============================================ */
const ORGAN_DETAIL = {
  brain: { cl:['Task difficulty','დავალების სირთულე','Oxygen supply','ჟანგბადის მიწოდება'], cv:[45,85], v:'neural', n:0, steps:[
    ['Harder tasks recruit more cortical networks, so neurons fire more often and consume more ATP.','მძიმე დავალება რთავს მეტ ნერვულ ქსელს: ნეირონები უფრო ხშირად ისვრიან და მეტ ATP-ს მოიხმარენ.'],
    ['Astrocytes and blood vessels match local blood flow to active regions, delivering oxygen and glucose.','ასტროციტები და სისხლძარღვები აქტიურ უბნებს მეტ სისხლს აწვდიან — ჟანგბადს და გლუკოზას.'],
    ['Neural output rises with difficulty but drops when oxygen falls, because ATP production becomes limited.','გამოყოფა იზრდება სირთულესთან ერთად, მაგრამ ჟანგბადის ნაკლებობისას ATP წარმოება შეფერხდება.']]},
  'spinal-cord': { cl:['Stimulus intensity','სტიმულის ძალა','Pathway integrity','გზების მთლიანობა'], cv:[50,88], v:'neural', n:1, steps:[
    ['A sensory neuron enters the dorsal horn and synapses with an interneuron in the reflex arc.','გრძნობითი ნეირონი ზურგის ტვინის უკანა რქაში შედის და რეფლექსის რკალში შუალედურ უჯრედს უერთდება.'],
    ['Stronger stimuli raise firing frequency, while damage to the pathway weakens transmission.','ძლიერი სტიმული ზრდის გატარების სიხშირეს; გზის დაზიანება სიგნალს ასუსტებს.'],
    ['The motor neuron exits the ventral horn and contracts the muscle before the brain registers pain.','მოძრავი ნეირონი წინა რქიდან გამოდის და კუნთს აკუმშვს, სანამ ტვინი ტკივილს აღიქვამს.']]},
  nerves: { cl:['Stimulus strength','სტიმულის ძალა','Myelination','მიელინიზაცია'], cv:[55,80], v:'neural', n:2, steps:[
    ['A stimulus opens ion channels, producing a depolarization that travels as an action potential.','სტიმული ხსნის იონურ არხებს და წარმოიქმნება დეპოლარიზაცია — მოქმედების პოტენციალი.'],
    ['Myelin insulates the axon, so the impulse jumps between nodes of Ranvier and travels faster.','მიელინი აქსონს აიზოლირებს: იმპულსი რანვიეს კვანძებს შორის „ხტომით“ გადაადგილდება.'],
    ['Firing frequency encodes stimulus strength; a stronger stimulus means more impulses per second.','გატარების სიხშირე სტიმულის ძალას ასახავს: ძლიერი სტიმული = მეტი იმპულსი წამში.']]},
  smell: { cl:['Odor concentration','სუნის კონცენტრაცია','Nasal airflow','ცხვირის ნაკადი'], cv:[50,70], v:'sense', n:0, steps:[
    ['Airflow carries odor molecules into the nasal cavity and up to the olfactory epithelium.','ჰაერის ნაკადი სუნის მოლეკულებს ცხვირის ღრუში და ყნოსვით ეპითელუმში ატანს.'],
    ['Odorants bind receptors; more molecules activate more receptors and strengthen the signal.','სუნის მოლეკულები რეცეპტორებს უკავშირდებიან: მეტი მოლეკულა = ძლიერი სიგნალი.'],
    ['Signals travel through the olfactory nerve to the brain, where adaptation reduces continued sensing.','სიგნალი ყნოსვითი ნერვით ტვინში მიდის; ადაპტაცია ხანგრძლივ შეგრძნებას ასუსტებს.']]},
  taste: { cl:['Tastant concentration','გემოს ნივთიერების კონცენტრაცია','Saliva mixing','ნერწყვის შერევა'], cv:[55,72], v:'sense', n:1, steps:[
    ['Food molecules dissolve in saliva before they can reach the taste receptors.','საკვების მოლეკულები ჯერ ნერწყვში იხსნებიან და მხოლოდ შემდეგ აღწევენ რეცეპტორებს.'],
    ['Sweet, sour, salty, bitter and umami receptor cells respond to different chemical shapes.','ტკბილი, მჟავე, მარილიანი, მწარე და უმამი რეცეპტორები სხვადასხვა ქიმიურ ფორმას ამოიცნობენ.'],
    ['Stronger solutions activate more taste buds; prolonged exposure causes adaptation.','უფრო კონცენტრირებული ხსნარი მეტ გემოს კვირტს ააქტიურებს; ხანგრძლივობა ადაპტაციას იწვევს.']]},
  arteries: { cl:['Cardiac output demand','გულის გამოყოფის მოთხოვნა','Wall pressure','კედლის წნევა'], cv:[45,88], v:'vessel', n:0, steps:[
    ['The left ventricle ejects blood into elastic arteries at high pressure with each beat.','მარცხენა პარკუჭი ყოველ დარტყმაზე სისხლს მაღალი წნევით არტერიებში აგდებს.'],
    ['Elastic walls stretch during systole and recoil during diastole, smoothing the pulsatile flow.','ელასტიური კედლები სისტოლაში იჭიმება და დიასტოლაში უბრუნდება — ნაკადი გლუვდება.'],
    ['Higher output raises pressure and wall stress; chronic high pressure stiffens the arteries.','მეტი გამოყოფა ზრდის წნევას და კედლის სტრესს; მუდმივი მაღალი წნევა არტერიებს ამკვრივებს.']]},
  veins: { cl:['Muscle pump activity','კუნთის ტუმბოს აქტივობა','Venous return pressure','ვენური დაბრუნების წნევა'], cv:[50,70], v:'vessel', n:1, steps:[
    ['Veins carry blood back to the heart at low pressure through larger, thinner-walled channels.','ვენები სისხლს გულში დაბალი წნევით აბრუნებენ ფართო, თხელკედლიანი არხებით.'],
    ['Contracting skeletal muscles squeeze veins; one-way valves stop blood from flowing backward.','კუნთების შეკუმშვა ვენებს აჭყლეტს; ცალმხრივი სარქვლები უკუდინებას უშლის.'],
    ['Prolonged standing weakens the pump, so blood pools and venous return falls.','ხანგრძლივი დგომა ტუმბოს ასუსტებს: სისხლი გროვდება და დაბრუნება მცირდება.']]},
  capillaries: { cl:['Oxygen gradient','ჟანგბადის გრადიენტი','Nutrient concentration','საკვები ნივთიერების კონცენტრაცია'], cv:[75,70], v:'vessel', n:2, steps:[
    ['Capillaries are only one cell thick, so gases and nutrients diffuse across a tiny distance.','კაპილარები ერთუჯრედიანია: აირები და საკვები მცირე მანძილზე დიფუნდირდება.'],
    ['Oxygen leaves blood for tissues while carbon dioxide and wastes move in the opposite direction.','ჟანგბადი სისხლიდან ქსოვილში გადადის, CO₂ და ნარჩენები — საპირისპიროდ.'],
    ['Steeper gradients and slower flow give more time for exchange before blood leaves the bed.','უფრო დიდი გრადიენტი და ნელი ნაკადი გაცვლას მეტ დროს აძლევს.']]},
  spleen: { cl:['Pathogen load','პათოგენების რაოდენობა','Splenic blood flow','ელენთის სისხლის ნაკადი'], cv:[45,80], v:'lymph', n:0, steps:[
    ['Blood enters the red pulp, where macrophages remove old or damaged red cells.','სისხლი წითელ რბილობაში შედის, სადაც მაკროფაგები ძველ წითელ უჯრედებს შლიან.'],
    ['In the white pulp, lymphocytes sample antigens and start an immune response if needed.','თეთრ რბილობაში ლიმფოციტები ანტიგენებს „ამოწმებენ“ და საჭიროებისას იმუნურ პასუხს იწყებენ.'],
    ['More flow and more pathogens raise filtration work and antibody production.','მეტი ნაკადი და პათოგენი ზრდის ფილტრაციას და ანტისხეულების გამოყოფას.']]},
  thymus: { cl:['T-cell precursor supply','T-უჯრედების წინამორბედები','Selection signal','შერჩევის სიგნალი'], cv:[70,60], v:'lymph', n:1, steps:[
    ['Immature T cells arrive from the bone marrow and develop inside the thymic cortex.','მოუმწიფებელი T-უჯრედები ძვლის ტვინიდან მოდიან და თიმუსის ქერქში ვითარდებიან.'],
    ['Cells that recognize self-antigens too strongly are removed; useful cells survive selection.','რომლებიც საკუთარ ანტიგენებს ძლიერ ამოიცნობენ, იხსნებიან; სასარგებლოები შერჩევას გადიან.'],
    ['Mature, self-tolerant T cells leave to patrol the body for infection.','მომწიფებული, თვითტოლერანტული T-უჯრედები გამოდიან და ინფექციას ეძებენ.']]},
  'lymph-nodes': { cl:['Antigen load','ანტიგენების რაოდენობა','Lymph flow','ლიმფის ნაკადი'], cv:[45,70], v:'lymph', n:2, steps:[
    ['Lymph enters through afferent vessels and slows down in the sinuses of the node.','ლიმფი შემომყვანი ჭურჭლით შედის და კვანძის სინუსებში ნელდება.'],
    ['Macrophages trap antigens while B and T lymphocytes gather in separate zones.','მაკროფაგები ანტიგენებს იჭერენ, B და T ლიმფოციტები კი ცალკე ზონებში გროვდებიან.'],
    ['Stronger antigen load activates more lymphocytes, which can make the node swell.','მეტი ანტიგენი ააქტიურებს მეტ ლიმფოციტს — კვანძი შეიძლება გაიზარდოს.']]},
  'lymphatic-vessels': { cl:['Muscle movement','კუნთის მოძრაობა','Tissue fluid load','ქსოვილის სითხის დატვირთვა'], cv:[55,70], v:'lymph', n:3, steps:[
    ['Excess fluid and proteins leave tissues and enter blind-ended lymphatic capillaries.','ჭარბი სითხე და ცილები ქსოვილიდან ბრმაბოლოიან ლიმფურ კაპილარებში გადადის.'],
    ['One-way valves and nearby muscle contractions push lymph toward the thoracic duct.','ცალმხრივი სარქვლები და კუნთების შეკუმშვა ლიმფს გულმკერდის სადინრისკენ ამოძრავებს.'],
    ['More tissue fluid raises drainage demand; poor movement allows congestion and swelling.','მეტი სითხე ზრდის დრენაჟის მოთხოვნას; მოძრაობის ნაკლებობა შეგუბებას იწვევს.']]},
  'bone-marrow': { cl:['Blood cell demand','სისხლის უჯრედების მოთხოვნა','Nutrient supply','საკვები ნივთიერებები'], cv:[55,72], v:'lymph', n:4, steps:[
    ['Hematopoietic stem cells in red marrow divide to replace blood cells throughout life.','წითელ ტვინში ჰემატოპოეზური ღეროვანი უჯრედები მუდმივად იყოფიან.'],
    ['Hormones such as erythropoietin steer cells toward red cells when oxygen is low.','ერითროპოეტინი და სხვა ჰორმონები უჯრედებს წითელი რიგისკენ მიმართავენ, როცა ჟანგბადი მცირეა.'],
    ['High demand speeds production; poor nutrition limits how many cells can be made.','მაღალი მოთხოვნა აჩქარებს წარმოებას; ცუდი კვება ზღუდავს უჯრედების რაოდენობას.']]},
  'nasal-cavity': { cl:['Airflow','ჰაერის ნაკადი','Ambient temperature','გარემოს ტემპერატურა'], cv:[70,50], v:'airway', n:0, steps:[
    ['Turbinates create turbulence, giving air more contact time with the warm moist lining.','ცხვირის ჭურჭელი ჰაერს ატრიალებს: მეტი კონტაქტი = უკეთესი გათბობა და დატენიანება.'],
    ['Mucus traps dust and microbes, while cilia sweep the film toward the throat.','ლორწო მტვერს და მიკრობებს იჭერს; წამწამები მას ყელისკენ ატანს.'],
    ['Cold dry air increases the work of conditioning and can dry the mucosa.','ცივი მშრალი ჰაერი ართულებს მომზადებას და ლორწოვანს აშრობს.']]},
  pharynx: { cl:['Swallow effort','ყლაპვის ძალისხმევა','Airway openness','სასუნთქი გზების გამართულობა'], cv:[60,78], v:'airway', n:1, steps:[
    ['The pharynx is a shared passage: air goes to the larynx, food to the esophagus.','ხახა საერთო გზაა: ჰაერი ხორხში მიდის, საკვები — საყლაპავში.'],
    ['During swallowing the soft palate lifts and the epiglottis folds over the airway.','ყლაპვისას რბილი სასწორი იწევა, ეპიგლოტისი კი სასუნთქ გზას ფარავს.'],
    ['Poor coordination lets food approach the airway, raising aspiration risk.','კოორდინაციის დარღვევისას საკვები სასუნთქ გზას უახლოვდება — იზრდება ასპირაციის რისკი.']]},
  larynx: { cl:['Airflow','ჰაერის ნაკადი','Vocal effort','ხმის ძალისხმევა'], cv:[70,50], v:'airway', n:2, steps:[
    ['Air pressure from the lungs sets the vocal folds vibrating in the larynx.','ფილტვებიდან მომავალი ჰაერის წნევა ხმის იოგებს არყევს.'],
    ['Muscle tension changes fold length and thickness, which sets the pitch of the voice.','კუნთების დაჭიმულობა ცვლის იოგების სიგრძეს და სისქეს — ეს განსაზღვრავს ხმის სიმაღლეს.'],
    ['The epiglottis closes during swallowing to protect the airway from food.','ყლაპვისას ეპიგლოტისი იკეტება და საკვებს სასუნთქი გზისგან იცავს.']]},
  trachea: { cl:['Airflow','ჰაერის ნაკადი','Mucus irritation','ლორწოს გაღიზიანება'], cv:[72,40], v:'airway', n:3, steps:[
    ['C-shaped cartilage rings keep the trachea open as air moves toward the bronchi.','C-ფორმის ხრტილის რგოლები ტრაქეას ღიად ინახავენ, სანამ ჰაერი ბრონქებში გადადის.'],
    ['Goblet cells make mucus that traps particles; cilia sweep it upward like an escalator.','ლორწოს უჯრედები ნაწილაკებს იჭერენ; წამწამები ლორწოს ზემოთ, ყელისკენ ატანს.'],
    ['Irritation increases mucus and coughing, which helps clear the airway.','გაღიზიანება ზრდის ლორწოს და ხველას — ეს გზის გაწმენდას ეხმარება.']]},
  bronchi: { cl:['Ventilation demand','ვენტილაციის მოთხოვნა','Airway diameter','სასუნთქი გზის დიამეტრი'], cv:[55,80], v:'airway', n:4, steps:[
    ['The trachea splits into left and right bronchi, each entering a lung.','ტრაქეა მარცხენა და მარჯვენა ბრონქებად იყოფა — თითოეული ფილტვში შედის.'],
    ['Smooth muscle adjusts bronchial diameter: wider means less resistance and more airflow.','გლუვი კუნთი არეგულირებს დიამეტრს: უფრო ფართო = ნაკლები წინაღობა და მეტი ჰაერი.'],
    ['Higher ventilation demand needs open airways; narrowing raises the work of breathing.','მეტი ვენტილაცია ღია გზებს საჭიროებს; შევიწროება სუნთქვას ართულებს.']]},
  bronchioles: { cl:['Airflow demand','ჰაერის მოთხოვნა','Oxygen need','ჟანგბადის საჭიროება'], cv:[60,75], v:'airway', n:5, steps:[
    ['Bronchioles branch repeatedly and end in clusters of alveoli.','ბრონქიოლები მრავალჯერ იტოტება და ალვეოლების გროვებით მთავრდება.'],
    ['Their smooth muscle directs air toward alveoli with the best ventilation and perfusion.','მათი გლუვი კუნთი ჰაერს იმ ალვეოლებში მიმართავს, სადაც ვენტილაცია და პერფუზია კარგია.'],
    ['Greater oxygen need increases flow; constriction limits ventilation to those regions.','ჟანგბადის მეტი საჭიროება ნაკადს ზრდის; შეკუმშვა ვენტილაციას ზღუდავს.']]},
  diaphragm: { cl:['Breathing effort','სუნთქვის ძალისხმევა','Lung load','ფილტვების დატვირთვა'], cv:[50,60], v:'airway', n:6, steps:[
    ['The diaphragm contracts and flattens, enlarging the chest cavity for inhalation.','დიაფრაგმა იკუმშება და ბრტყელდება — გულმკერდის ღრუ ფართოვდება ჩასუნთქვისას.'],
    ['Thoracic pressure falls below atmospheric pressure, so air flows into the lungs.','გულმკერდის წნევა ატმოსფერულზე დაბალი ხდება და ჰაერი ფილტვებში შედის.'],
    ['Relaxation allows passive exhalation; heavier loads need stronger, faster contractions.','მოდუნება პასიურ ამოსუნთქვას იძლევა; მეტი დატვირთვა ძლიერ და ხშირ შეკუმშვას მოითხოვს.']]},
  mouth: { cl:['Chewing force','ღეჭვის ძალა','Saliva enzyme','ნერწყვის ფერმენტი'], cv:[60,70], v:'digest', n:0, steps:[
    ['Teeth cut and grind food, increasing the surface area available to enzymes.','კბილები საკვებს ჭრიან და ფქვიან — იზრდება ფერმენტებისთვის ხელმისაწვდომი ზედაპირი.'],
    ['Saliva moistens the bolus and salivary amylase starts breaking starch into sugars.','ნერწყვი ლუკმას ატენიანებს და ამილაზა სახამებელს შაქრებად იწყებს დაშლას.'],
    ['The tongue shapes the bolus and pushes it to the pharynx for swallowing.','ენა ლუკმას აყალიბებს და ყლაპვისთვის ხახაში აგდებს.']]},
  'salivary-glands': { cl:['Taste stimulus','გემოს სტიმული','Food nutrients','საკვები ნივთიერებები'], cv:[55,70], v:'digest', n:1, steps:[
    ['Parotid, submandibular and sublingual glands secrete saliva into the mouth.','ყბისშორისი, ყბისქვეშა და ენისქვეშა ჯირკვლები ნერწყვს პირში გამოყოფენ.'],
    ['Saliva contains amylase, mucus and antibodies that start digestion and protect tissues.','ნერწყვი შეიცავს ამილაზას, ლორწოს და ანტისხეულებს — იწყებს მონელებას და იცავს ქსოვილს.'],
    ['Stronger taste or chewing raises secretion; dehydration reduces saliva flow.','ძლიერი გემო ან ღეჭვა გამოყოფას ზრდის; დეჰიდრატაცია ნერწყვს ამცირებს.']]},
  esophagus: { cl:['Bolus size','ლუკმის ზომა','Peristaltic wave','პერისტალტური ტალღა'], cv:[55,70], v:'digest', n:2, steps:[
    ['The swallowed bolus enters the esophagus behind the epiglottis.','გადაყლაპული ლუკმა ეპიგლოტისის უკან საყლაპავში შედის.'],
    ['Circular muscle contracts behind the bolus and relaxes ahead, pushing it downward.','წრიული კუნთი ლუკმის უკან იკუმშება, წინ კი მოდუნდება — ლუკმა ქვემოთ მიდის.'],
    ['The lower sphincter opens briefly, then closes to prevent stomach contents from refluxing.','ქვედა სფინქტერი მცირე ხნით იხსნება, შემდეგ იკეტება და რეფლუქსს უშლის.']]},
  'small-intestine': { cl:['Nutrient load','საკვების დატვირთვა','Enzyme activity','ფერმენტული აქტივობა'], cv:[60,75], v:'digest', n:3, steps:[
    ['Chyme from the stomach mixes with bile and pancreatic enzymes in the duodenum.','კუჭიდან მოსული ქიმუსი თორმეტგოჯაში ნაღველს და პანკრეასის ფერმენტებს ერევა.'],
    ['Villi and microvilli hugely increase surface area for absorbing sugars, amino acids and fats.','ღირს წარმონაქცევები და მიკროღირსები ზრდიან ზედაპირს შაქრების, ამინომჟავების და ცხიმების ათვისებისთვის.'],
    ['Segmental contractions mix contents while slow waves move them toward the colon.','სეგმენტური შეკუმშვა შიგთავსს ურევს, ნელი ტალღები კი მსხვილი ნაწლავისკენ ატანს.']]},
  'large-intestine': { cl:['Fluid load','სითხის დატვირთვა','Fiber intake','ბოჭკოს მიღება'], cv:[65,60], v:'digest', n:4, steps:[
    ['The colon reclaims water and electrolytes from the remaining liquid residue.','მსხვილი ნაწლავი დარჩენილი სითხიდან წყალს და ელექტროლიტებს იბრუნებს.'],
    ['Gut bacteria ferment fiber into short-chain fatty acids that feed colon cells.','ნაწლავის ბაქტერიები ბოჭკოს აფერმენტირებენ მოკლეჯაჭვიან ცხიმოვან მჟავებად, რომლებიც კვებავენ უჯრედებს.'],
    ['Slower transit means more water removal; fiber speeds transit and softens stool.','ნელი გადაადგილება მეტ წყალს აშორებს; ბოჭკო აჩქარებს გადაადგილებას და არბილებს განავალს.']]},
  rectum: { cl:['Fecal volume','განავლის მოცულობა','Stretch stimulus','გაჭიმვის სტიმული'], cv:[55,60], v:'digest', n:5, steps:[
    ['The rectum stores feces until elimination is convenient.','სწორი ნაწლავი განავალს ინახავს, სანამ გამოყოფა შესაძლებელი იქნება.'],
    ['Wall stretch receptors signal fullness and create the urge to defecate.','კედლის გაჭიმვის რეცეპტორები სისრულეს აღნიშნავენ და გამოყოფის სურვილს იწვევენ.'],
    ['The internal sphincter relaxes automatically; the external sphincter allows voluntary control.','შიგნითა სფინქტერი ავტომატურად მოდუნდება; გარეთა სფინქტერი ნებაყოფლობით კონტროლს იძლევა.']]},
  anus: { cl:['Rectal urge','სწორი ნაწლავის სურვილი','Bolus pressure','ლუკმის წნევა'], cv:[55,60], v:'digest', n:6, steps:[
    ['The anal canal has an internal involuntary and an external voluntary sphincter.','ანუსის არხს აქვს შიგნითა უნებაყოფლობითი და გარეთა ნებაყოფლობითი სფინქტერი.'],
    ['Rectal pressure triggers the gastrocolic reflex and relaxation of the internal sphincter.','წნევა იწვევს კუჭ-მსხვილი ნაწლავის რეფლექსს და შიგნითა სფინქტერის მოდუნებას.'],
    ['The external sphincter decides when release happens; higher pressure makes control harder.','გარეთა სფინქტერი წყვეტს გამოყოფის დროს; მაღალი წნევა კონტროლს ართულებს.']]},
  gallbladder: { cl:['Dietary fat','საკვები ცხიმი','CCK hormone','CCK ჰორმონი'], cv:[45,60], v:'digest', n:7, steps:[
    ['The liver makes bile continuously; the gallbladder stores and concentrates it.','ღვიძლი ნაღველს მუდმივად გამოიმუშავებს; ნაღვლის ბუშტი მას ინახავს და აკონცენტრირებს.'],
    ['Fat in the duodenum triggers CCK, which contracts the gallbladder and relaxes the duct.','თორმეტგოჯაში ცხიმი იწვევს CCK-ს: ბუშტი იკუმშება, სადინარი იხსნება.'],
    ['Bile emulsifies fat into small droplets so pancreatic lipase can digest it efficiently.','ნაღველი ცხიმს წვრილ წვეთებად ემულსირებს, რომ ლიპაზამ ეფექტურად დაშალოს.']]},
  mesentery: { cl:['Intestinal blood supply','ნაწლავების სისხლმომარაგება','Bowel movement','ნაწლავების მოძრაობა'], cv:[72,60], v:'digest', n:8, steps:[
    ['The mesentery attaches the bowel to the back wall and carries its vessels and nerves.','მეზენტერიუმი ნაწლავებს უკანა კედელთან ამაგრებს და მათ ჭურჭლებს ატარებს.'],
    ['Its fan-like folds let the intestines move while keeping blood and lymph drainage connected.','მისი ვენტილატორისებრი ნაკეცები ნაწლავებს მოძრაობის საშუალებას აძლევს, სისხლის და ლიმფის კავშირს კი ინარჩუნებს.'],
    ['Better perfusion supports absorption; strong movement tests the structural support.','უკეთესი პერფუზია ათვისებას ეხმარება; ძლიერი მოძრაობა სტრუქტურას ამოწმებს.']]},
  ureters: { cl:['Urine output','შარდის გამოყოფა','Peristaltic activity','პერისტალტური აქტივობა'], cv:[60,70], v:'urinary', n:0, steps:[
    ['Urine leaves each kidney through a ureter, a narrow muscular tube.','შარდი თითოეული თირკმელიდან ვიწრო კუნთოვანი შარდსაწვევით გამოდის.'],
    ['Smooth-muscle waves push urine downward, even against gravity.','გლუვი კუნთის ტალღები შარდს ქვემოთ ამოძრავებს — გრავიტაციის წინააღმდეგაც კი.'],
    ['The angled entry into the bladder acts as a valve that limits backflow.','ბუშტში დახრილი შესასვლელი სარქვლის როლს ასრულებს და უკუდინებას ზღუდავს.']]},
  bladder: { cl:['Urine volume','შარდის მოცულობა','Stretch stimulus','გაჭიმვის სტიმული'], cv:[55,60], v:'urinary', n:1, steps:[
    ['The detrusor muscle relaxes so the bladder can store urine at low pressure.','დეტრუზორი მოდუნდება, რათა ბუშტმა შარდი დაბალი წნევით ინახოს.'],
    ['As volume rises, stretch receptors in the wall send signals to the spinal cord.','მოცულობის ზრდასთან ერთად კედლის რეცეპტორები სიგნალს ზურგის ტვინში აგზავნიან.'],
    ['Voiding occurs when the detrusor contracts and the sphincters relax together.','გამოყოფა ხდება, როცა დეტრუზორი იკუმშება და სფინქტერები ერთდროულად მოდუნდებიან.']]},
  urethra: { cl:['Bladder pressure','ბუშტის წნევა','Sphincter relaxation','სფინქტერის მოდუნება'], cv:[60,55], v:'urinary', n:2, steps:[
    ['The urethra is the final channel from the bladder to the outside of the body.','შარდსადენი ბუშტიდან გარეთ გამავალი ბოლო არხია.'],
    ['Internal and external sphincters keep it closed until voiding is appropriate.','შიგნითა და გარეთა სფინქტერები არხს დახურულს ინახავენ, სანამ გამოყოფა შესაფერისი არ იქნება.'],
    ['When they relax, bladder pressure drives urine out through the channel.','როცა ისინი მოდუნდებიან, ბუშტის წნევა შარდს არხში აგდებს.']]},
  pituitary: { cl:['Hypothalamic signal','ჰიპოთალამუსის სიგნალი','Target-gland feedback','სამიზნე ჯირკვლის უკუკავშირი'], cv:[55,70], v:'endocrine', n:0, steps:[
    ['The hypothalamus sends releasing hormones to the anterior pituitary.','ჰიპოთალამუსი წინა ჰიპოფიზს გამათავისუფლებელ ჰორმონებს უგზავნის.'],
    ['The pituitary releases tropic hormones that control the thyroid, adrenals and gonads.','ჰიპოფიზი გამოყოფს ტროპულ ჰორმონებს, რომლებიც ფარისებრ, თირკმელზედა და სასქესო ჯირკვლებს არეგულირებენ.'],
    ['Rising target hormones feed back to reduce pituitary output and keep the system stable.','სამიზნე ჰორმონების მატება უკუკავშირით ამცირებს ჰიპოფიზის გამოყოფას და სისტემას ასტაბილურებს.']]},
  pineal: { cl:['Light exposure','სინათლის ზემოქმედება','Melatonin drive','მელატონინის სიგნალი'], cv:[35,70], v:'endocrine', n:1, steps:[
    ['Darkness allows the pineal gland to convert serotonin into melatonin.','სიბნელეში პინელური ჯირკვალი სეროტონინს მელატონინად გარდაქმნის.'],
    ['Light detected by the retina suppresses melatonin release through a neural pathway.','ბადურას მიერ აღმოჩენილი სინათლე ნერვული გზით მელატონინის გამოყოფას აჩერებს.'],
    ['Melatonin signals night length and helps align sleep with the circadian clock.','მელატონინი ღამის ხანგრძლივობას ამცნობს და ძილს ცირკადულ რიტმთან ასინქრონიზებს.']]},
  parathyroid: { cl:['Calcium intake','კალციუმის მიღება','PTH level','PTH დონე'], cv:[60,50], v:'endocrine', n:2, steps:[
    ['Low blood calcium is detected by calcium-sensing receptors on parathyroid cells.','სისხლის დაბალი კალციუმი პარაფარისებრი ჯირკვლის რეცეპტორებით აღმოჩნდება.'],
    ['PTH raises calcium by increasing bone resorption, kidney reabsorption and vitamin D activation.','PTH ზრდის კალციუმს: აძლიერებს ძვლის რეზორბციას, თირკმელში უკუთვისებას და D ვიტამინის აქტივაციას.'],
    ['As calcium returns to normal, PTH secretion falls — a classic negative feedback loop.','კალციუმის ნორმალიზებისას PTH გამოყოფა მცირდება — ეს უარყოფითი უკუკავშირია.']]},
  adrenal: { cl:['Stress stimulus','სტრესის სტიმული','Cortex signal','ქერქის სიგნალი'], cv:[55,60], v:'endocrine', n:3, steps:[
    ['The adrenal medulla releases adrenaline and noradrenaline during acute stress.','თირკმელზედა ჯირკვლის ტვინი მწვავე სტრესისას ადრენალინს და ნორადრენალინს გამოყოფს.'],
    ['The cortex releases cortisol for longer-term stress and aldosterone for salt balance.','ქერქი გამოყოფს კორტიზოლს ხანგრძლივი სტრესისთვის და ალდოსტერონს მარილის ბალანსისთვის.'],
    ['These hormones raise heart rate, glucose and blood volume to prepare the body for action.','ეს ჰორმონები ზრდიან გულის რიტმს, გლუკოზას და სისხლის მოცულობას — ორგანიზმი მოქმედებისთვის ემზადება.']]},
  ovaries: { cl:['Follicle stimulus','ფოლიკულის სტიმული','Estrogen level','ესტროგენის დონე'], cv:[60,60], v:'reproF', n:0, steps:[
    ['Follicles containing immature eggs grow under FSH stimulation each cycle.','მოუმწიფებელ კვერცხებს შემცველი ფოლიკულები ყოველ ციკლში FSH-ის გავლენით იზრდებიან.'],
    ['Growing follicles release estrogen, which thickens the uterine lining.','მზარდი ფოლიკულები ესტროგენს გამოყოფენ — ის საშვილოსნოს ლორწოვანს ასქელებს.'],
    ['A surge of LH triggers ovulation; progesterone then supports a possible pregnancy.','LH-ის მკვეთრი მატება იწვევს ოვულაციას; პროგესტერონი კი შესაძლო ორსულობას უჭერს მხარს.']]},
  'fallopian-tubes': { cl:['Ciliary movement','წამწამების მოძრაობა','Cycle hormone','ციკლის ჰორმონი'], cv:[70,60], v:'reproF', n:1, steps:[
    ['Fimbriae sweep the released egg from the ovary into the tube.','ფიმბრიები გამოყოფილ კვერცხს საკვერცხიდან მილში ატანს.'],
    ['Cilia and muscular waves carry the egg toward the uterus over several days.','წამწამები და კუნთის ტალღები კვერცხს რამდენიმე დღეში საშვილოსნოსკენ მიატანს.'],
    ['Fertilization usually occurs in the tube; hormones adjust cilia and muscle activity.','განაყოფიერება უმეტესად მილში ხდება; ჰორმონები არეგულირებენ წამწამებს და კუნთს.']]},
  uterus: { cl:['Cycle hormone','ციკლის ჰორმონი','Implantation signal','იმპლანტაციის სიგნალი'], cv:[60,50], v:'reproF', n:2, steps:[
    ['Estrogen rebuilds the endometrium after menstruation.','ესტროგენი მენსტრუაციის შემდეგ ენდომეტრიუმს აღადგენს.'],
    ['Progesterone makes the lining secretory and ready to receive an embryo.','პროგესტერონი საფარს სეკრეტორულს და ემბრიონის მისაღებად მზადს ხდის.'],
    ['If no pregnancy occurs, hormone withdrawal causes shedding; contractions help expel the lining.','ორსულობის არარსებობისას ჰორმონების ვარდნა საფარს აშორებს; შეკუმშვები გამოდევნას ეხმარებიან.']]},
  vagina: { cl:['Arousal stimulus','აღგზნების სტიმული','Estrogen level','ესტროგენის დონე'], cv:[50,60], v:'reproF', n:3, steps:[
    ['The vaginal lining changes thickness and acidity under estrogen control.','საშოს ლორწოვანი ესტროგენის გავლენით იცვლის სისქეს და მჟავიანობას.'],
    ['Arousal increases blood flow and lubrication from the vaginal walls and glands.','აღგზნება ზრდის სისხლის ნაკადს და კედლების შეზეთვას.'],
    ['The muscular wall and normal flora form a protective barrier against infection.','კუნთოვანი კედელი და ნორმალური ფლორა ინფექციისგან დამცავ ბარიერს ქმნიან.']]},
  'mammary-glands': { cl:['Prolactin level','პროლაქტინის დონე','Suckling stimulus','წოვის სტიმული'], cv:[55,60], v:'reproF', n:4, steps:[
    ['Estrogen and progesterone prepare the duct system during pregnancy.','ესტროგენი და პროგესტერონი ორსულობისას სადინრების სისტემას ამზადებენ.'],
    ['After birth, prolactin stimulates milk synthesis in the glandular cells.','მშობიარობის შემდეგ პროლაქტინი ჯირკვლის უჯრედებში რძის სინთეზს ასტიმულირებს.'],
    ['Suckling triggers oxytocin, which contracts the ducts and ejects milk.','წოვა იწვევს ოქსიტოცინს: სადინრები იკუმშებიან და რძე გამოდის.']]},
  testicles: { cl:['FSH / LH signal','FSH / LH სიგნალი','Scrotal temperature','სათესლე ჩანთის ტემპერატურა'], cv:[65,55], v:'reproM', n:0, steps:[
    ['Seminiferous tubules produce sperm through meiosis and maturation.','თესლის მილაკები სპერმას მეიოზით და მომწიფებით წარმოქმნიან.'],
    ['Leydig cells release testosterone under LH stimulation, supporting sperm development.','ლეიდიგის უჯრედები LH-ის გავლენით ტესტოსტერონს გამოყოფენ, რაც სპერმის განვითარებას ეხმარება.'],
    ['Spermatogenesis needs temperatures below core body temperature; heat reduces sperm quality.','სპერმატოგენეზს სჭირდება სხეულის ტემპერატურაზე დაბალი სითბო; გადახურება ამცირებს ხარისხს.']]},
  prostate: { cl:['Androgen level','ანდროგენის დონე','Secretory stimulus','გამოყოფის სტიმული'], cv:[65,55], v:'reproM', n:1, steps:[
    ['The prostate surrounds the urethra and produces fluid for semen.','პროსტატა შარდსადენს გარს აკრავს და სპერმის სითხეს აწარმოებს.'],
    ['Androgens keep the glandular cells active and maintain secretion.','ანდროგენები ჯირკვლის უჯრედებს აქტიურს და გამომყოფს ინახავენ.'],
    ['During ejaculation smooth muscle contracts, pushing prostatic fluid into the urethra.','ეიაკულაციისას გლუვი კუნთი იკუმშება და პროსტატის სითხეს შარდსადენში აგდებს.']]},
  penis: { cl:['Sexual stimulus','სექსუალური სტიმული','Arterial supply','არტერიული მიწოდება'], cv:[60,75], v:'reproM', n:2, steps:[
    ['Sexual arousal relaxes arteries in the erectile tissue, increasing blood inflow.','აღგზნება ერექციული ქსოვილის არტერიებს ამოდუნებს და სისხლის შემოდინებას ზრდის.'],
    ['Expanded sinusoids compress veins, trapping blood and producing an erection.','გაფართოებული სინუსები ვენებს აჭყლეტენ: სისხლი ჩერდება და ერექცია წარმოიქმნება.'],
    ['After arousal, sympathetic tone contracts arteries and blood drains away.','აღგზნების შემდეგ სიმპათიკური ტონუსი არტერიებს იკუმშებს და სისხლი გამოდის.']]},
  scrotum: { cl:['Ambient temperature','გარემოს ტემპერატურა','Muscle response','კუნთის პასუხი'], cv:[50,60], v:'reproM', n:3, steps:[
    ['The scrotum keeps the testes slightly cooler than the abdomen for sperm production.','სათესლე ჩანთა ჯირკვლებს მუცელზე ოდნავ გრილად ინახავს — სპერმისთვის ეს აუცილებელია.'],
    ['In cold, the cremaster and dartos muscles pull the testes closer to the body for warmth.','სიცივეში კრემასტერი და დარტოსი ჯირკვლებს სხეულთან აახლოებენ გათბობისთვის.'],
    ['In heat they relax and drop the testes, increasing surface cooling; heat stress lowers sperm quality.','სიცხეში ისინი მოდუნდებიან და ჯირკვლებს აქვეითებენ; გადახურება სპერმის ხარისხს ამცირებს.']]},
  bones: { cl:['Mechanical load','მექანიკური დატვირთვა','Calcium supply','კალციუმის მიწოდება'], cv:[60,70], v:'musculo', n:0, steps:[
    ['Osteoblasts lay down new matrix while osteoclasts resorb old bone.','ოსტეობლასტები ახალ მატრიქსს აშენებენ, ოსტეოკლასტები კი ძველ ძვალს შლიან.'],
    ['Mechanical loading stimulates formation, so weight-bearing exercise increases density.','მექანიკური დატვირთვა ფორმირებას ასტიმულირებს — წონითი ვარჯიში სიმკვრივეს ზრდის.'],
    ['Adequate calcium and vitamin D mineralize the matrix; deficiency weakens bone.','საკმარისი კალციუმი და D ვიტამინი ამინერალიზებს მატრიქსს; ნაკლებობა ძვალს ასუსტებს.']]},
  'skeletal-muscles': { cl:['Workload','დატვირთვა','Oxygen supply','ჟანგბადის მიწოდება'], cv:[55,78], v:'musculo', n:1, steps:[
    ['Motor units recruit fibers; more units produce a stronger contraction.','მოტორული ერთეულები ბოჭკოებს აერთიანებენ: მეტი ერთეული = ძლიერი შეკუმშვა.'],
    ['Actin and myosin slide past each other, shortening sarcomeres using ATP.','აქტინი და მიოზინი ATP-ის გამოყენებით ერთმანეთზე გადაადგილდებიან — სარკომერი მოკლდება.'],
    ['When oxygen or fuel is short, anaerobic metabolism adds lactate and fatigue develops.','ჟანგბადის ან საწვავის ნაკლებობისას ანაერობული მეტაბოლიზმი ლაქტატს ამატებს და დაღლილობა იწყება.']]},
  joints: { cl:['Range of motion','მოძრაობის დიაპაზონი','Load bearing','დატვირთვა'], cv:[60,55], v:'musculo', n:2, steps:[
    ['Synovial joints have cartilage-covered bone ends inside a fluid-filled capsule.','სინოვიალურ სახსარში ძვლის ბოლოები ხრტილითაა დაფარული და სითხით სავსე კაფსულაში მდებარეობს.'],
    ['Synovial fluid lubricates the surfaces while ligaments limit excessive movement.','სინოვიალური სითხე ზედაპირებს აზეთებს, იოგები კი ზედმეტ მოძრაობას ზღუდავენ.'],
    ['More load compresses cartilage; controlled movement keeps it healthy and mobile.','მეტი დატვირთვა ხრტილს აჭყლეტს; კონტროლირებული მოძრაობა მას ჯანსაღს და მოძრავს ინახავს.']]}
};

function makeGeneratedOrganSim(def) {
  const D = ORGAN_DETAIL[def.id] || {};
  const controls = def.c.map((key, i) => {
    const x = GEN_CONTROLS[key];
    const label = (D.cl && D.cl[i*2]) || x[1];
    const value = (D.cv && typeof D.cv[i] === 'number') ? D.cv[i] : x[4];
    return { id:x[0], label, min:x[2], max:x[3], value, step:1, unit:x[5], left:x[6], right:x[7], hint:x[8] };
  });
  const defaults = Object.fromEntries(controls.map(c => [c.id, c.value]));
  const c1 = controls[0], c2 = controls[1];
  const metrics = def.r.map((x, i) => ({ key:"m"+i, label:x[0], unit:x[1], base:x[2], d1:x[3], d2:x[4], lo:x[5], hi:x[6], warn:x[7] }));
  function stateFor(r, labels) {
    const m = metrics[0], val = r[m.key], span = m.hi - m.lo;
    if (m.warn === 'low' && val < m.lo + span*0.33) return { label:labels[0], tone:'rose' };
    if (val > m.lo + span*0.72) return { label:labels[2], tone:'amber' };
    if (val < m.lo + span*0.28) return { label:labels[0], tone:'amber' };
    return { label:labels[1], tone:'teal' };
  }
  const sim = {
    id:def.id, name:def.n, icon:def.i, system:def.s, description:def.f, controls,
    concepts:[def.n, def.s, 'Homeostasis', 'Feedback'],
    compute(values) { const out={}; metrics.forEach(m => { const raw = m.base + (values[c1.id]-defaults[c1.id])*m.d1 + (values[c2.id]-defaults[c2.id])*m.d2; out[m.key] = Math.round(genClamp(raw, m.lo, m.hi)); }); return out; },
    readouts(values, r) { return metrics.map((m, i) => { const span = Math.max(1, m.hi-m.lo); const bar = m.unit === "%" ? r[m.key] : genClamp(((r[m.key]-m.lo)/span)*100, 0, 100); const tone = (m.warn === "high" && r[m.key] > m.lo+span*0.78) ? "amber" : (m.warn === "low" && r[m.key] < m.lo+span*0.22) ? "rose" : "teal"; const step = (D.steps && D.steps[i % D.steps.length]) ? D.steps[i % D.steps.length][0] : (def.m || ''); const note = step.length > 105 ? step.slice(0,102).trim() + '…' : step; return { label:m.label, value:r[m.key], unit:m.unit, note, bar, tone }; }); },
    state(values, r) { return stateFor(r, def.st); },
    explain(values, r) {
      const st = (D.steps || []).map(x => x[0]);
      if (!st.length) return `<p>${def.f}</p><p>${def.m}</p>`;
      const st0 = st[0].replace(/\.$/, '') + ` with ${c1.label.toLowerCase()} at <strong>${values[c1.id]}${c1.unit}</strong> and ${c2.label.toLowerCase()} at <strong>${values[c2.id]}${c2.unit}</strong>.`;
      const stLast = st[st.length-1].replace(/\.$/, '') + `. Current ${metrics[0].label.toLowerCase()} is <strong>${r[metrics[0].key]}${metrics[0].unit}</strong> and ${metrics[1].label.toLowerCase()} is <strong>${r[metrics[1].key]}${metrics[1].unit}</strong>.`;
      const steps = [st0, ...st.slice(1, -1), stLast];
      return `<p style="font-weight:700;margin-bottom:8px;">${escapeHTML(def.n)} — step by step</p><ol class="sim-steps">${steps.map(x => `<li>${x}</li>`).join('')}</ol>`;
    }
  };
  SIM_TEXT.ka[def.id] = {
    name:def.ka, system:def.kas, description:`${def.ka} — ${def.kas}. შეცვალე პარამეტრები და ნახე ფუნქციის ცვლილება.`,
    controls:def.c.map((key, i) => { const x=GEN_CONTROLS[key]; return { label:(D.cl && D.cl[i*2+1]) || x[9], left:x[10], right:x[11], hint:x[12] }; }),
    concepts:[def.ka, def.kas, 'ჰომეოსტაზი', 'უკუკავშირი'],
    readoutLabels:(KA_METRIC_LABELS[def.id] || metrics.map(m => m.label)), readoutUnits:metrics.map(m => m.unit),
    notesList:metrics.map((m, i) => { const st = (D.steps && D.steps[i % D.steps.length]) ? D.steps[i % D.steps.length][1] : ''; const note = st.length > 105 ? st.slice(0,102).trim() + '…' : st; return note || `${(KA_METRIC_LABELS[def.id] || [])[i] || m.label}: მიმდინარე პარამეტრების მიხედვით.`; }),
    stateFor:(values, r) => stateFor(r, def.kast),
    explain:(values, r) => {
      const st = (D.steps || []).map(x => x[1]);
      if (!st.length) return `<p><strong>${def.ka}</strong> — ${def.kas}.</p>`;
      const kaLabels = KA_METRIC_LABELS[def.id] || metrics.map(m => m.label);
      const st0 = st[0].replace(/\.$/, '') + `. ${(D.cl && D.cl[1]) || GEN_CONTROLS[def.c[0]][9]} — <strong>${values[c1.id]}${c1.unit}</strong>, ${(D.cl && D.cl[3]) || GEN_CONTROLS[def.c[1]][9]} — <strong>${values[c2.id]}${c2.unit}</strong>.`;
      const stLast = st[st.length-1].replace(/\.$/, '') + `. ${kaLabels[0] || metrics[0].label} — <strong>${r[metrics[0].key]}${metrics[0].unit}</strong>, ${kaLabels[1] || metrics[1].label} — <strong>${r[metrics[1].key]}${metrics[1].unit}</strong>.`;
      const steps = [st0, ...st.slice(1, -1), stLast];
      return `<p style="font-weight:700;margin-bottom:8px;"><strong>${def.ka}</strong> — ნაბიჯ-ნაბიჯ</p><ol class="sim-steps">${steps.map(x => `<li>${x}</li>`).join('')}</ol>`;
    }
  };
  return sim;
}
const KA_METRIC_LABELS = {
  "brain": ["ნერვული გამოყოფა", "გატარების სიჩქარე", "დამუშავების ფოკუსი", "მეტაბოლური დატვირთვა"],
  "spinal-cord": ["რეფლექსის ძალა", "სიგნალის გადაცემა", "გრძნობითი შეყვანა", "მოძრავი გამოყოფა"],
  "nerves": ["გატარების სიხშირე", "გატარების სიჩქარე", "სიგნალის მიღწევა", "ნერვული დატვირთვა"],
  "smell": ["სუნის აღმოჩენა", "რეცეპტორების აქტივაცია", "ცხვირის ნაკადი", "ადაპტაცია"],
  "taste": ["გემოს ინტენსივობა", "გემოს კვირტების აქტივაცია", "ნერწყვის შერევა", "ადაპტაცია"],
  "arteries": ["არტერიული ნაკადი", "კედლის წნევა", "ჟანგბადის მიწოდება", "ჭურჭლის სტრესი"],
  "veins": ["ვენური დაბრუნება", "სარქვლის ეფექტურობა", "სისხლის შეგროვება", "ვენური წნევა"],
  "capillaries": ["გაცვლის სიჩქარე", "ჟანგბადის გადაცემა", "საკვები ნივთიერებების გადაცემა", "ნარჩენების გატანა"],
  "spleen": ["ფილტრაცია", "იმუნური პასუხი", "სისხლის წითელი უჯრედების გადამუშავება", "დატვირთვა"],
  "thymus": ["T-უჯრედების მომზადება", "შერჩევის სიჩქარე", "მომწიფებული T-უჯრედები", "მომწიფების დატვირთვა"],
  "lymph-nodes": ["ლიმფის ფილტრაცია", "იმუნური აქტივაცია", "ლიმფის ნაკადი", "რეაქტიული შეშუპება"],
  "lymphatic-vessels": ["დრენაჟი", "ლიმფის ნაკადი", "სარქვლის ეფექტურობა", "შეგუბება"],
  "bone-marrow": ["სისხლის უჯრედების გამოყოფა", "წითელი უჯრედების ხაზი", "თეთრი უჯრედების ხაზი", "ტვინის დატვირთვა"],
  "nasal-cavity": ["ცხვირის ნაკადი", "ჰაერის გათბობა", "ნაწილაკების ფილტრაცია", "სასუნთქი გზების წინაღობა"],
  "pharynx": ["სასუნთქი გზების გამართულობა", "ყლაპვის კოორდინაცია", "ჰაერის/საკვების ნაკადი", "ასპირაციის რისკი"],
  "larynx": ["ჰაერის ნაკადი", "სასუნთქი გზების დაცვა", "ხმის წარმოება", "ხმის დატვირთვა"],
  "trachea": ["ჰაერის გატარება", "ლორწოს გატანა", "სასუნთქი გზების გამართულობა", "გაღიზიანება"],
  "bronchi": ["ბრონქიული ნაკადი", "სასუნთქი გზების წინაღობა", "ჰაერის განაწილება", "სუნთქვის მუშაობა"],
  "bronchioles": ["მცირე გზების ნაკადი", "კუნთის ტონუსი", "ალვეოლური ვენტილაცია", "წინაღობა"],
  "diaphragm": ["შეკუმშვის ძალა", "სუნთქვის მოცულობა", "სუნთქვის სიხშირე", "კუნთის მუშაობა"],
  "mouth": ["ღეჭვის ძალისხმევა", "ნერწყვის შერევა", "საკვების დაშლა", "პირის დატვირთვა"],
  "salivary-glands": ["ნერწყვის ნაკადი", "ამილაზის აქტივობა", "შეზეთვა", "გამოყოფის დატვირთვა"],
  "esophagus": ["პერისტალტური ტალღა", "გადაადგილების სიჩქარე", "სფინქტერის ტონუსი", "ტრანსპორტის დატვირთვა"],
  "small-intestine": ["მონელება", "ათვისება", "მოძრაობა", "საკვები დატვირთვა"],
  "large-intestine": ["წყლის უკუთვისება", "ელექტროლიტების ბალანსი", "ბაქტერიული ფერმენტაცია", "გადაადგილების დრო"],
  "rectum": ["შენახვის ტევადობა", "შეგრძნება", "სფინქტერის კონტროლი", "სწორი ნაწლავის წნევა"],
  "anus": ["სფინქტერის ტონუსი", "ნებაყოფლობითი კონტროლი", "გამოყოფის მზადყოფნა", "ანუსის წნევა"],
  "gallbladder": ["ნაღვლის შენახვა", "ნაღვლის გამოყოფა", "ნაღვლის კონცენტრაცია", "ცხიმების დამუშავების დატვირთვა"],
  "mesentery": ["სტრუქტურული მხარდაჭერა", "ნაწლავების სისხლის მომარაგება", "ლიმფის დრენაჟი", "ნაწლავების მობილობა"],
  "ureters": ["შარდის ტრანსპორტი", "პერისტალტური ტალღები", "უკუდინების რისკი", "ტრანსპორტის დატვირთვა"],
  "bladder": ["შენახვის ტევადობა", "კედლის გაჭიმვა", "შარდვის სურვილი", "სფინქტერის კონტროლი"],
  "urethra": ["შარდის ნაკადი", "სფინქტერის ტონუსი", "არხის გამართულობა", "ნაკადის კონტროლი"],
  "pituitary": ["ჰორმონების გამოყოფა", "უკუკავშირის კონტროლი", "სამიზნე ჯირკვლის პასუხი", "გამოყოფის დატვირთვა"],
  "pineal": ["მელატონინი", "ძილის მზადყოფნა", "ცირკადული რიტმი", "სინათლის ჩახშობა"],
  "parathyroid": ["სისხლის კალციუმი", "PTH გამოყოფა", "ძვლის რეზორბცია", "მინერალური ბალანსი"],
  "adrenal": ["სტრესული პასუხი", "კორტიზოლი", "ალდოსტერონი", "თირკმელზედა ჯირკვლის დატვირთვა"],
  "ovaries": ["ფოლიკულების განვითარება", "ესტროგენი", "ოვულაციის მზადყოფნა", "ციკლის პროგრესი"],
  "fallopian-tubes": ["კვერცხის ტრანსპორტი", "წამწამების მოქმედება", "განაყოფიერების ალბათობა", "ტრანსპორტის დატვირთვა"],
  "uterus": ["ენდომეტრიუმის სისქე", "საშვილოსნოს სისხლის ნაკადი", "შეკუმშვადობა", "იმპლანტაციის მზადყოფნა"],
  "vagina": ["შეზეთვა", "კუნთის ტონუსი", "დამცავი ბარიერი", "მზადყოფნა"],
  "mammary-glands": ["რძის წარმოება", "რძის გამოყოფა", "ჯირკვლის სისხლის ნაკადი", "გამოყოფის დატვირთვა"],
  "testicles": ["სპერმის წარმოება", "ტესტოსტერონი", "სპერმის ხარისხი", "ჯირკვლის დატვირთვა"],
  "prostate": ["პროსტატის სეკრეცია", "სპერმის შემადგენელი", "სადინრის ნაკადი", "გამოყოფის დატვირთვა"],
  "penis": ["სისხლით ავსება", "ერექციული პასუხი", "არტერიული ნაკადი", "სისხლძარღვთა დატვირთვა"],
  "scrotum": ["გაგრილების ეფექტურობა", "სათესლე ჯირკვლის პოზიცია", "დაცვა", "სითბური სტრესი"],
  "bones": ["ძვლის სიმტკიცე", "განახლება", "მინერალების შენახვა", "მექანიკური სტრესი"],
  "skeletal-muscles": ["კუნთის ძალა", "ბოჭკოების მოზიდვა", "გამძლეობა", "დაღლილობა"],
  "joints": ["სახსრის მობილობა", "სტაბილურობა", "სინოვიალური შეზეთვა", "სახსრის სტრესი"],
};

ORGAN_SIM_LIBRARY.forEach(def => { SIMULATIONS[def.id] = makeGeneratedOrganSim(def); });
const GENERATED_SIM_BY_ID = Object.fromEntries(ORGAN_SIM_LIBRARY.map(d => [d.id, d]));



/* ============================================
   STATE
   ============================================ */
const STORAGE_KEY = 'chembio-lab-v1';
const USERS_KEY = 'chembio-lab-users-v1';
const SESSION_KEY = 'chembio-lab-session-v1';
const EXPLORED_ORGANS_KEY = 'chembio-lab-explored-organs-v1';
function recordExploredOrgan(info){
  try {
    const raw = localStorage.getItem(EXPLORED_ORGANS_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    const list = Array.isArray(arr) ? arr : [];
    const id = info && info.id;
    if (!id) return;
    const existing = list.filter(x=>x && x.id !== id);
    existing.unshift({ id, name: info.name||id, system: info.system||'', at: Date.now() });
    localStorage.setItem(EXPLORED_ORGANS_KEY, JSON.stringify(existing.slice(0,20)));
    if (typeof window.renderCoach === 'function') { /* no-op; coach renders on page */ }
  } catch(e) {}
}
function getExploredOrgans(){
  try { const arr = JSON.parse(localStorage.getItem(EXPLORED_ORGANS_KEY) || '[]'); return Array.isArray(arr)?arr:[]; } catch(e){ return []; }
}
window.ChemBioLab = window.ChemBioLab || {};
window.ChemBioLab.recordExploredOrgan = recordExploredOrgan;
window.ChemBioLab.getExploredOrgans = getExploredOrgans;
window.addEventListener('anatomy:select', (e)=>{ if (e && e.detail) recordExploredOrgan(e.detail); });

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
  lastPlan: null,
  plan: 'free' // 'free' | 'pro' | 'ultra' (1-month subscription, demo)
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
const PAGES = ['dashboard', 'simulations', 'tests', 'formulas', 'coach', 'pricing', 'admin', 'anatomy3d'];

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
  if (page === 'pricing') renderPricing();
  if (page === 'admin') renderAdmin();
  if (page === 'anatomy3d' && window.Anatomy3D) window.Anatomy3D.onShow();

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
      if (ka.notesList) {
        const nf = ka.notesList[i];
        if (typeof nf === 'function') note = nf(values, r);
        else if (typeof nf === 'string') note = nf;
      }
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
  if (ka && typeof ka.stateFor === 'function') st = ka.stateFor(values, r);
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
  if (simId === 'liver') return liverSVG(values, r);
  if (simId === 'pancreas') return pancreasSVG(values, r);
  if (simId === 'thyroid') return thyroidSVG(values, r);
  if (simId === 'vision') return visionSVG(values, r);
  if (simId === 'hearing') return hearingSVG(values, r);
  if (simId === 'skin') return skinSVG(values, r);
  const generated = GENERATED_SIM_BY_ID[simId];
  if (generated) return generatedOrganSVG(generated, values, r);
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

function liverSVG(values, r) {
  const flowDur = Math.max(0.7, 2.4 - r.urea / 60);
  const bileW = 2 + r.bile / 22;
  const glycogenCount = Math.round(r.glycogen / 12);
  return `
<svg viewBox="0 0 420 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Liver metabolism simulation">
  <defs>
    <style>
      .urea-flow { stroke-dasharray: 7 9; animation: ureaMove ${flowDur.toFixed(2)}s linear infinite; }
      @keyframes ureaMove { to { stroke-dashoffset: -64; } }
      .detox-spark { animation: spark 1.6s ease-in-out infinite; }
      @keyframes spark { 0%,100%{ opacity:0.25; } 50%{ opacity:1; } }
    </style>
    <linearGradient id="liverGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#B9725F"/><stop offset="100%" stop-color="#8E4E42"/>
    </linearGradient>
  </defs>
  <text x="210" y="26" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="13" font-weight="700" fill="#304050">Liver metabolism hub</text>
  <text x="210" y="44" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">Protein ${values.protein}% · Fat ${values.fat}%</text>

  <!-- Portal blood in -->
  <text x="52" y="118" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">Portal blood (nutrients)</text>
  <path d="M70 130 C110 132 130 150 158 160" fill="none" stroke="#D89B5A" stroke-width="9" opacity="0.25" stroke-linecap="round"/>
  <path d="M70 130 C110 132 130 150 158 160" fill="none" stroke="#D89B5A" stroke-width="2.5" class="urea-flow"/>

  <!-- Liver -->
  <path d="M150 148 C175 120 255 112 315 128 C342 136 348 170 330 200 C310 232 245 246 190 232 C155 224 138 176 150 148 Z"
    fill="url(#liverGrad)" stroke="#7B4037" stroke-width="2.5"/>
  <path d="M232 130 C236 160 232 202 218 236" fill="none" stroke="#D99A8B" stroke-width="2" opacity="0.6"/>
  <text x="240" y="186" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="15" font-weight="700" fill="#FBE4DC">LIVER</text>
  <text x="240" y="204" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="9" fill="#F2C9BE">hepatocytes</text>

  <!-- Glycogen granules -->
  ${Array.from({length: glycogenCount}).map((_,i)=>{
    const x = 175 + (i % 6) * 22, y = 214 + Math.floor(i / 6) * 12;
    return `<circle cx="${x}" cy="${y}" r="4" fill="#F0C36B" opacity="0.9"/>`;
  }).join('')}
  <text x="240" y="258" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="9" fill="#A5792E">Glycogen stores: ${r.glycogen}%</text>

  <!-- Urea out to kidney -->
  <text x="360" y="120" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">Urea → blood</text>
  <path d="M320 150 C350 140 372 130 392 118" fill="none" stroke="#7BC7A6" stroke-width="8" opacity="0.25" stroke-linecap="round"/>
  <path d="M320 150 C350 140 372 130 392 118" fill="none" stroke="#2E9E7B" stroke-width="2.5" class="urea-flow"/>
  <text x="392" y="106" text-anchor="end" font-family="DM Sans, sans-serif" font-size="9" fill="#2E9E7B">${r.urea}%</text>

  <!-- Bile to gallbladder -->
  <text x="120" y="278" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">Bile → gallbladder</text>
  <path d="M190 224 C168 246 140 258 118 270" fill="none" stroke="#D8A93B" stroke-width="${bileW.toFixed(1)}" opacity="0.35" stroke-linecap="round"/>
  <path d="M190 224 C168 246 140 258 118 270" fill="none" stroke="#C49225" stroke-width="2" class="urea-flow"/>
  <ellipse cx="106" cy="278" rx="18" ry="12" fill="#8DBF7A" stroke="#5F9452" stroke-width="2"/>
  <text x="106" y="282" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="8" fill="#315B2A">bile</text>

  <!-- Detox sparks -->
  <g class="detox-spark" fill="#8E7CC3">
    <circle cx="285" cy="150" r="4"/><circle cx="300" cy="162" r="3"/><circle cx="272" cy="166" r="3"/>
  </g>
  <text x="292" y="140" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="9" fill="#6A5A9B">Detox ${r.detox}%</text>
</svg>`;
}

function pancreasSVG(values, r) {
  const insulinW = 2 + r.insulin / 22;
  const glucagonW = 2 + r.glucagon / 30;
  const glucoseDots = Math.max(3, Math.round(values.glucose / 26));
  return `
<svg viewBox="0 0 420 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pancreas glucose control simulation">
  <defs>
    <style>
      .g-moving { animation: gMove 2.2s linear infinite; }
      @keyframes gMove { 0%{ transform:translateX(0); opacity:0; } 20%{opacity:1;} 100%{ transform:translateX(70px); opacity:0; } }
    </style>
  </defs>
  <text x="210" y="26" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="13" font-weight="700" fill="#304050">Pancreas: glucose control</text>
  <text x="210" y="44" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">Glucose ${values.glucose} mg/dL · Carbs ${values.carb}%</text>

  <!-- Glucose stream -->
  <g transform="translate(34, 96)">
    <rect x="0" y="0" width="120" height="46" rx="12" fill="#FDF3E2" stroke="#E7C98F"/>
    <text x="60" y="18" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="9" fill="#A5792E">Blood glucose</text>
    <text x="60" y="37" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="14" font-weight="700" fill="#8A5B18">${values.glucose}</text>
  </g>
  ${Array.from({length: glucoseDots}).map((_,i)=>`<circle cx="${40 + i*12}" cy="${158 + (i%3)*10}" r="3.5" fill="#E0A93C" class="g-moving" style="animation-delay:${(i*0.12).toFixed(2)}s"/>`).join('')}

  <!-- Pancreas -->
  <path d="M132 170 C170 142 252 142 300 166 C316 174 316 190 296 200 C250 218 170 216 134 196 C122 189 122 178 132 170 Z"
    fill="#E5B77E" stroke="#C49257" stroke-width="2.5"/>
  <path d="M160 178 C190 168 240 168 278 180" fill="none" stroke="#D19B5E" stroke-width="2" opacity="0.7"/>
  <text x="216" y="194" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="14" font-weight="700" fill="#7A4D16">PANCREAS</text>
  <text x="216" y="210" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="9" fill="#936A31">Islets of Langerhans</text>

  <!-- Beta cells insulin -->
  <g transform="translate(216, 150)">
    <circle cx="0" cy="0" r="10" fill="#6FB7D6" stroke="#3D8FB3"/>
    <text x="0" y="4" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="9" font-weight="700" fill="#fff">β</text>
  </g>
  <!-- Alpha cells glucagon -->
  <g transform="translate(258, 156)">
    <circle cx="0" cy="0" r="9" fill="#E3A45C" stroke="#BF7B31"/>
    <text x="0" y="4" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="9" font-weight="700" fill="#fff">α</text>
  </g>

  <!-- Hormone arrows -->
  <path d="M216 140 C216 110 250 96 288 96" fill="none" stroke="#3D8FB3" stroke-width="${insulinW.toFixed(1)}" opacity="0.35" stroke-linecap="round"/>
  <text x="290" y="88" text-anchor="end" font-family="DM Sans, sans-serif" font-size="10" fill="#2B7CA0">Insulin ${r.insulin}%</text>
  <path d="M258 146 C270 124 300 118 330 124" fill="none" stroke="#D08A33" stroke-width="${glucagonW.toFixed(1)}" opacity="0.35" stroke-linecap="round"/>
  <text x="332" y="116" text-anchor="end" font-family="DM Sans, sans-serif" font-size="10" fill="#A86A1C">Glucagon ${r.glucagon}%</text>

  <!-- Enzyme duct -->
  <path d="M216 214 C216 246 246 262 286 268" fill="none" stroke="#B98252" stroke-width="3" opacity="0.4"/>
  <text x="288" y="272" text-anchor="end" font-family="DM Sans, sans-serif" font-size="10" fill="#8A5B31">Enzymes ${r.enzymes}% → duodenum</text>

  <!-- Projected glucose gauge -->
  <g transform="translate(38, 250)">
    <rect x="0" y="0" width="180" height="64" rx="12" fill="rgba(255,255,255,0.85)" stroke="#E3E9EF"/>
    <text x="12" y="18" font-family="DM Sans, sans-serif" font-size="9" fill="#7C8A9A">Projected glucose after response</text>
    <rect x="12" y="28" width="156" height="10" rx="5" fill="#EDE3D2"/>
    <rect x="12" y="28" width="${Math.min(156, (r.after/240)*156).toFixed(1)}" height="10" rx="5" fill="${r.after>180?'#D96C7A':r.after>140?'#D89B2B':'#45C6A4'}"/>
    <text x="90" y="56" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="13" font-weight="700" fill="#304050">${r.after} mg/dL</text>
  </g>
</svg>`;
}

function thyroidSVG(values, r) {
  const particleCount = Math.max(2, Math.round(r.hormone / 16));
  return `
<svg viewBox="0 0 420 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Thyroid hormone feedback simulation">
  <defs>
    <style>
      .t4 { animation: t4Float 2.4s ease-in-out infinite; }
      @keyframes t4Float { 0%,100%{ transform: translateY(0); opacity:0.6; } 50%{ transform: translateY(-10px); opacity:1; } }
      .tsH { stroke-dasharray: 6 7; animation: tshMove 1.8s linear infinite; }
      @keyframes tshMove { to { stroke-dashoffset: -52; } }
    </style>
  </defs>
  <text x="210" y="26" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="13" font-weight="700" fill="#304050">Thyroid feedback loop</text>
  <text x="210" y="44" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">Iodine ${values.iodine}% · TSH ${values.tsh}%</text>

  <!-- Pituitary -->
  <g transform="translate(70, 110)">
    <circle cx="0" cy="0" r="24" fill="#DCD3EA" stroke="#A794C6" stroke-width="2"/>
    <text x="0" y="4" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="9" font-weight="700" fill="#5F5087">Pituitary</text>
  </g>
  <text x="70" y="150" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="9" fill="#7C8A9A">TSH ${values.tsh}%</text>
  <path d="M96 116 C140 116 166 138 186 156" fill="none" stroke="#8E7CC3" stroke-width="3" class="tsH"/>

  <!-- Thyroid butterfly -->
  <g transform="translate(210, 180)">
    <path d="M-8 -6 C-30 -34 -76 -30 -78 0 C-80 30 -46 50 -20 34 C-12 28 -8 14 -8 -6 Z" fill="#D9A4B6" stroke="#B47488" stroke-width="2"/>
    <path d="M8 -6 C30 -34 76 -30 78 0 C80 30 46 50 20 34 C12 28 8 14 8 -6 Z" fill="#D9A4B6" stroke="#B47488" stroke-width="2"/>
    <rect x="-8" y="-14" width="16" height="44" rx="8" fill="#C68BA0" stroke="#A96479" stroke-width="2"/>
    <text x="0" y="60" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="12" font-weight="700" fill="#7B4457">THYROID</text>
  </g>

  <!-- T3/T4 particles -->
  ${Array.from({length: particleCount}).map((_,i)=>`<g class="t4" style="animation-delay:${(i*0.2).toFixed(2)}s"><circle cx="${288 + i*14}" cy="${164 + (i%2)*18}" r="7" fill="#E3B35C" stroke="#B98A32"/><text x="${288 + i*14}" y="${168 + (i%2)*18}" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="7" font-weight="700" fill="#fff">T4</text></g>`).join('')}
  <text x="330" y="140" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#A5792E">T3/T4 ${r.hormone}%</text>

  <!-- Negative feedback loop -->
  <path d="M330 118 C360 90 300 70 100 82" fill="none" stroke="#8E7CC3" stroke-width="2" stroke-dasharray="4 5" opacity="0.7"/>
  <text x="220" y="74" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="9" fill="#7C6AA8">negative feedback</text>

  <!-- metabolic outputs -->
  <g transform="translate(40, 250)">
    <rect x="0" y="0" width="340" height="66" rx="12" fill="rgba(255,255,255,0.85)" stroke="#E3E9EF"/>
    <text x="14" y="20" font-family="DM Sans, sans-serif" font-size="9" fill="#7C8A9A">Metabolic effects</text>
    <text x="14" y="45" font-family="DM Sans, sans-serif" font-size="12" fill="#8A5B18">BMR ${r.bmr}%</text>
    <text x="120" y="45" font-family="DM Sans, sans-serif" font-size="12" fill="#B45662">HR ${r.hr} bpm</text>
    <text x="228" y="45" font-family="DM Sans, sans-serif" font-size="12" fill="#4E8FA8">Temp ${r.temp.toFixed(1)}°C</text>
  </g>
</svg>`;
}

function visionSVG(values, r) {
  const pupil = Math.max(6, r.pupil * 0.32);
  const lensRx = 6 + r.accommodation * 0.09;
  const lensRy = 34 - r.accommodation * 0.12;
  const rayOpacity = Math.min(1, 0.25 + r.retinal / 110);
  return `
<svg viewBox="0 0 420 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Eye accommodation and pupil reflex simulation">
  <defs>
    <clipPath id="eyeClip"><ellipse cx="210" cy="170" rx="150" ry="92"/></clipPath>
  </defs>
  <text x="210" y="26" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="13" font-weight="700" fill="#304050">Eye: pupil &amp; accommodation</text>
  <text x="210" y="44" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">Light ${values.light}% · Focus demand ${values.focus}%</text>

  <!-- incoming rays -->
  <g opacity="${rayOpacity.toFixed(2)}" stroke="#E0B84C" stroke-width="2">
    <line x1="20" y1="110" x2="150" y2="150"/><line x1="20" y1="170" x2="150" y2="170"/><line x1="20" y1="230" x2="150" y2="190"/>
  </g>
  <text x="28" y="98" font-family="DM Sans, sans-serif" font-size="9" fill="#A5792E">light rays</text>

  <!-- eyeball -->
  <ellipse cx="210" cy="170" rx="150" ry="92" fill="#F4F7FA" stroke="#B9C9D6" stroke-width="3"/>
  <g clip-path="url(#eyeClip)">
    <!-- sclera/choroid -->
    <ellipse cx="210" cy="170" rx="142" ry="84" fill="#F7FAFC"/>
    <path d="M70 170 A140 84 0 0 0 350 170" fill="none" stroke="#C98E8E" stroke-width="8" opacity="0.55"/>
    <!-- cornea -->
    <path d="M72 118 C48 140 48 200 72 222" fill="none" stroke="#8FC6DA" stroke-width="10" opacity="0.65"/>
    <!-- iris -->
    <ellipse cx="104" cy="170" rx="14" ry="52" fill="#7FA9BE" stroke="#4F7E96" stroke-width="2"/>
    <!-- pupil -->
    <ellipse cx="104" cy="170" rx="7" ry="${pupil.toFixed(1)}" fill="#1E2A33"/>
    <!-- lens -->
    <ellipse cx="152" cy="170" rx="${lensRx.toFixed(1)}" ry="${lensRy.toFixed(1)}" fill="#DCEBF2" stroke="#7FA9BE" stroke-width="2" opacity="0.95"/>
    <!-- vitreous -->
    <ellipse cx="250" cy="170" rx="70" ry="66" fill="#EAF3F7" opacity="0.6"/>
    <!-- retina/fovea -->
    <path d="M342 128 C356 150 356 190 342 212" fill="none" stroke="#9B7BB8" stroke-width="8"/>
    <circle cx="344" cy="170" r="7" fill="#E3B35C"/>
    <!-- focused rays -->
    <g opacity="${rayOpacity.toFixed(2)}" stroke="#E0B84C" stroke-width="1.5">
      <line x1="${104}" y1="150" x2="344" y2="170"/><line x1="${152}" y1="140" x2="344" y2="170"/><line x1="${152}" y1="200" x2="344" y2="170"/>
    </g>
  </g>
  <text x="344" y="238" text-anchor="end" font-family="DM Sans, sans-serif" font-size="9" fill="#7C6AA8">Retina / fovea</text>
  <text x="152" y="270" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="9" fill="#4F7E96">Lens ${r.accommodation}%</text>

  <!-- readouts -->
  <g transform="translate(24, 282)">
    <rect x="0" y="0" width="372" height="46" rx="10" fill="rgba(255,255,255,0.85)" stroke="#E3E9EF"/>
    <text x="14" y="18" font-family="DM Sans, sans-serif" font-size="9" fill="#7C8A9A">Pupil ${r.pupil}% · Retinal stimulus ${r.retinal}%</text>
    <text x="14" y="36" font-family="DM Sans, sans-serif" font-size="12" font-weight="700" fill="${r.acuity<60?'#A86A1C':'#2B8A73'}">Acuity ${r.acuity}%</text>
    <text x="300" y="34" font-family="DM Sans, sans-serif" font-size="9" fill="#7C8A9A">${r.acuity<60?'focus strained':'clear focus'}</text>
  </g>
</svg>`;
}

function hearingSVG(values, r) {
  const posX = 220 + r.place * 1.2;
  const waveCount = Math.max(2, Math.round(values.intensity / 20));
  return `
<svg viewBox="0 0 420 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cochlear tonotopy and hair cell simulation">
  <defs>
    <style>
      .soundwave { animation: wavePulse 1.4s ease-in-out infinite; }
      @keyframes wavePulse { 0%,100%{ opacity:0.3; } 50%{ opacity:1; } }
      .hairbend { transform-origin: 300px 196px; animation: bend 1.1s ease-in-out infinite; }
      @keyframes bend { 0%,100%{ transform: rotate(-6deg); } 50%{ transform: rotate(6deg); } }
    </style>
  </defs>
  <text x="210" y="26" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="13" font-weight="700" fill="#304050">Cochlea: tonotopy &amp; hair cells</text>
  <text x="210" y="44" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">${values.freq} Hz · Intensity ${values.intensity}%</text>

  <!-- Sound waves -->
  ${Array.from({length: waveCount}).map((_,i)=>`<path d="M${30-i*12} 120 Q${48-i*12} 170 ${30-i*12} 220" fill="none" stroke="#7FA9BE" stroke-width="2.5" class="soundwave" style="animation-delay:${(i*0.15).toFixed(2)}s"/>`).join('')}
  <text x="26" y="112" font-family="DM Sans, sans-serif" font-size="9" fill="#5F8497">sound</text>

  <!-- Outer/middle ear -->
  <path d="M96 120 C72 132 72 208 96 220" fill="none" stroke="#D8A98E" stroke-width="8" stroke-linecap="round"/>
  <path d="M104 140 C124 150 128 190 104 200" fill="none" stroke="#C98E6E" stroke-width="5"/>
  <circle cx="118" cy="170" r="12" fill="#E8C4A8" stroke="#B9825E" stroke-width="2"/>
  <text x="96" y="244" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="9" fill="#8A5B31">tympanic membrane</text>

  <!-- Cochlea spiral -->
  <g transform="translate(230, 170)">
    <path d="M0 -10 C20 -40 70 -34 76 0 C82 34 42 58 12 40 C-10 26 -4 0 18 -2 C34 -4 38 14 26 20"
      fill="none" stroke="#CDB8D8" stroke-width="22" stroke-linecap="round"/>
    <path d="M0 -10 C20 -40 70 -34 76 0 C82 34 42 58 12 40 C-10 26 -4 0 18 -2 C34 -4 38 14 26 20"
      fill="none" stroke="#8E7CC3" stroke-width="2"/>
    <text x="36" y="72" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="11" font-weight="700" fill="#6A5A9B">COCHLEA</text>
  </g>

  <!-- Basilar membrane marker -->
  <line x1="222" y1="126" x2="368" y2="206" stroke="#B9C9D6" stroke-width="2" stroke-dasharray="4 4"/>
  <circle cx="${posX.toFixed(1)}" cy="${(126 + (posX-222)*(80/146)).toFixed(1)}" r="8" fill="#E3B35C" stroke="#B98A32" stroke-width="2"/>
  <text x="${posX.toFixed(1)}" y="${(112 + (posX-222)*(80/146)).toFixed(1)}" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="9" fill="#A5792E">peak</text>
  <text x="222" y="118" font-family="DM Sans, sans-serif" font-size="8" fill="#7C8A9A">base (high f)</text>
  <text x="360" y="222" text-anchor="end" font-family="DM Sans, sans-serif" font-size="8" fill="#7C8A9A">apex (low f)</text>

  <!-- Hair cells -->
  <g class="hairbend" stroke="#8E7CC3" stroke-width="2" stroke-linecap="round">
    <line x1="300" y1="200" x2="298" y2="186"/><line x1="306" y1="202" x2="308" y2="188"/><line x1="312" y1="204" x2="312" y2="190"/>
  </g>
  <text x="306" y="234" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="9" fill="#6A5A9B">hair cells ${r.hair}%</text>

  <!-- Status -->
  <g transform="translate(24, 266)">
    <rect x="0" y="0" width="372" height="58" rx="10" fill="rgba(255,255,255,0.85)" stroke="#E3E9EF"/>
    <text x="14" y="20" font-family="DM Sans, sans-serif" font-size="9" fill="#7C8A9A">Loudness ${r.loudness}% · Peak location ${r.place}%</text>
    <text x="14" y="42" font-family="DM Sans, sans-serif" font-size="12" font-weight="700" fill="${r.risk>25?'#C45665':'#2B8A73'}">${r.risk>25?'Noise-risk exposure':'Audible signal'}</text>
  </g>
</svg>`;
}

function skinSVG(values, r) {
  const vesselW = 3 + r.vaso / 16;
  const dropletCount = Math.max(0, Math.round(r.evap / 20));
  return `
<svg viewBox="0 0 420 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Skin thermoregulation simulation">
  <defs>
    <style>
      .sweat-drop { animation: drop 1.8s ease-in-out infinite; }
      @keyframes drop { 0%{ transform: translateY(0); opacity:0; } 30%{opacity:1;} 100%{ transform: translateY(30px); opacity:0; } }
      .blood-flow { stroke-dasharray: 8 8; animation: bloodMove ${Math.max(0.8, 2.4-r.vaso/50).toFixed(2)}s linear infinite; }
      @keyframes bloodMove { to { stroke-dashoffset: -64; } }
    </style>
  </defs>
  <text x="210" y="26" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="13" font-weight="700" fill="#304050">Skin: thermoregulation</text>
  <text x="210" y="44" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">Ambient ${values.ambient}°C · Sweating ${values.sweat}%</text>

  <!-- environment -->
  <rect x="0" y="58" width="420" height="52" fill="${values.ambient>28?'#FBE3D8':'#E7F1F7'}" opacity="0.7"/>
  <text x="20" y="82" font-family="DM Sans, sans-serif" font-size="10" fill="#8A6B5B">Environment ${values.ambient}°C</text>

  <!-- epidermis / dermis / hypodermis -->
  <rect x="24" y="110" width="372" height="42" rx="6" fill="#F0D6C4" stroke="#D9B49B"/>
  <rect x="24" y="152" width="372" height="86" fill="#E8BFAE" stroke="#D9A38E"/>
  <rect x="24" y="238" width="372" height="54" rx="6" fill="#F3DEB8" stroke="#E0C58C"/>
  <text x="36" y="136" font-family="DM Sans, sans-serif" font-size="10" font-weight="700" fill="#9B6A51">EPIDERMIS</text>
  <text x="36" y="176" font-family="DM Sans, sans-serif" font-size="10" font-weight="700" fill="#9B6A51">DERMIS</text>
  <text x="36" y="266" font-family="DM Sans, sans-serif" font-size="10" font-weight="700" fill="#9B7A42">HYPODERMIS (fat)</text>

  <!-- blood vessels -->
  <path d="M40 214 C110 190 160 236 220 208 C280 180 330 228 384 200" fill="none" stroke="#D97A7A" stroke-width="${vesselW.toFixed(1)}" opacity="0.35"/>
  <path d="M40 214 C110 190 160 236 220 208 C280 180 330 228 384 200" fill="none" stroke="#C45665" stroke-width="2" class="blood-flow"/>
  <text x="220" y="244" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="9" fill="#A84B58">Cutaneous blood flow ${r.vaso}%</text>

  <!-- sweat gland coil -->
  <path d="M300 250 C300 234 288 232 288 216 C288 200 306 198 306 184" fill="none" stroke="#7FA9BE" stroke-width="3"/>
  <path d="M306 184 C306 170 318 166 318 150" fill="none" stroke="#7FA9BE" stroke-width="3"/>
  <path d="M304 150 C314 144 326 148 328 140" fill="none" stroke="#9FC6D8" stroke-width="4" stroke-linecap="round"/>
  <text x="316" y="272" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="9" fill="#4F7E96">Sweat gland</text>
  ${Array.from({length: dropletCount}).map((_,i)=>`<g class="sweat-drop" style="animation-delay:${(i*0.25).toFixed(2)}s"><circle cx="${304+i*10}" cy="${108}" r="4" fill="#7FC7E8" opacity="0.85"/></g>`).join('')}

  <!-- EN/KA-neutral evaporation label; localized text is rendered in the readouts. -->
  <text x="352" y="94" text-anchor="end" font-family="DM Sans, sans-serif" font-size="9" fill="#3E8FB5">Evaporation ${r.evap}%</text>

  <!-- status -->
  <g transform="translate(24, 306)">
    <rect x="0" y="0" width="372" height="30" rx="8" fill="rgba(255,255,255,0.85)" stroke="#E3E9EF"/>
    <text x="12" y="20" font-family="DM Sans, sans-serif" font-size="10" fill="#304050">Heat loss ${r.heatLoss}% · Skin temp ${r.skinTemp.toFixed(1)}°C</text>
  </g>
</svg>`;
}

function oDur(r, min, max) {
  const level = genClamp((r.m0 || 50), 0, 100) / 100;
  return (max - (max-min)*level).toFixed(2);
}
function oChip(x, y, label, value, unit, color) {
  return `<g transform="translate(${x},${y})">
    <rect x="0" y="0" width="128" height="26" rx="8" fill="#FFFFFF" stroke="#E3E9EF"/>
    <circle cx="12" cy="13" r="4" fill="${color}"/>
    <text x="22" y="17" font-family="DM Sans, sans-serif" font-size="9" fill="#7C8A9A">${escapeHTML(label)}</text>
    <text x="120" y="17" text-anchor="end" font-family="DM Sans, sans-serif" font-size="10" font-weight="700" fill="#304050">${escapeHTML(String(value))}${escapeHTML(unit)}</text>
  </g>`;
}
function oDot(pathD, color, dur, delay, rad) {
  const rr = rad || 4;
  return `<circle cx="0" cy="0" r="${rr}" fill="${color}" opacity="0.92">
    <animateMotion dur="${dur}s" begin="${delay || 0}s" repeatCount="indefinite" path="${pathD}"/>
  </circle>`;
}
function oPulse(content, dur, cx, cy) {
  return `<g class="oPulse" style="animation-duration:${dur}s;transform-origin:${cx}px ${cy}px">${content}</g>`;
}

function artNeural(def, values, r, D) {
  const n = D.n || 0, dur = oDur(r, 2.6, 0.8);
  if (n === 0) {
    const brainPath = 'M210 74 C176 62 142 78 138 108 C120 116 118 144 136 156 C132 184 158 200 184 194 C196 208 224 208 236 194 C262 200 288 184 284 156 C302 144 300 116 282 108 C278 78 244 62 210 74 Z';
    const syn = [[172,108],[196,132],[224,118],[246,146],[186,166],[232,174]].map((p,i) =>
      `<circle cx="${p[0]}" cy="${p[1]}" r="${3 + (r.m0/40)}" fill="#FFFFFF" opacity="0.85"/><circle cx="${p[0]}" cy="${p[1]}" r="${1.5 + (r.m2/60)}" fill="#6E62B8"/>`).join('');
    return `${oPulse(`<path d="${brainPath}" fill="#B9AEE0" stroke="#6E62B8" stroke-width="2.5"/><path d="M160 120 C180 110 190 128 176 142 M204 84 C222 100 208 116 224 128 M252 100 C238 116 260 128 246 142 M170 170 C190 158 196 178 184 186 M232 160 C252 150 258 172 244 182" fill="none" stroke="#8F82C9" stroke-width="2" opacity="0.7"/>${syn}<text x="210" y="150" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" font-weight="700" fill="#463B86">CORTEX</text>`, dur, 210, 135)}
      ${oDot('M136 134 C160 96 200 100 236 122', '#FFFFFF', dur, 0, 3)}
      ${oDot('M284 150 C250 180 210 176 176 154', '#FFD98A', dur, 0.6, 3)}
      ${oChip(24, 62, 'Neural output', r.m0, '%', '#6E62B8')}${oChip(268, 62, 'Oxygen', values.oxygen, '%', '#45C6A4')}
      <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">synapses · local blood flow · ATP use</text>`;
  }
  if (n === 1) {
    const vert = [80,106,132,158,184].map(y => `<path d="M170 ${y} Q210 ${y+14} 250 ${y} Q244 ${y+18} 210 ${y+22} Q176 ${y+18} 170 ${y}Z" fill="#E7EDF4" stroke="#B7C5D4" stroke-width="1.5"/>`).join('');
    return `${oPulse(`<rect x="194" y="70" width="32" height="136" rx="16" fill="#C8D8E8" stroke="#6C8FD9" stroke-width="2.5"/><path d="M210 76 V200" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="6 8" opacity="0.8"/>`, dur, 210, 140)}${vert}
      ${oDot('M210 206 C210 164 210 122 210 72', '#D96C7A', dur, 0, 4)}
      ${oDot('M210 72 C210 118 210 162 210 206', '#6C8FD9', dur, 0.7, 4)}
      <text x="150" y="100" font-family="DM Sans, sans-serif" font-size="9" fill="#7C8A9A">sensory in</text><text x="264" y="190" font-family="DM Sans, sans-serif" font-size="9" fill="#7C8A9A">motor out</text>
      ${oChip(24, 62, 'Reflex strength', r.m0, '%', '#D96C7A')}${oChip(268, 62, 'Pathway', values.supply, '%', '#45C6A4')}
      <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">reflex arc · dorsal horn · ventral horn</text>`;
  }
  const myelin = [0,1,2,3,4,5].map(i => `<rect x="${112+i*36}" y="118" width="28" height="22" rx="7" fill="#F1D9A8" stroke="#C79A4A" stroke-width="1.5"/>`).join('');
  return `<path d="M92 129 H340" stroke="#8E7BB8" stroke-width="10" stroke-linecap="round"/>${myelin}
    <path d="M92 129 H340" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="4 10" opacity="0.7"/>
    ${oDot('M96 129 H336', '#D96C7A', dur, 0, 5)}${oDot('M96 129 H336', '#D96C7A', dur, 0.8, 5)}
    <text x="210" y="94" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">myelin · nodes of Ranvier · saltatory conduction</text>
    ${oChip(24, 62, 'Firing rate', r.m0, 'Hz', '#6E62B8')}${oChip(268, 62, 'Myelination', values.supply, '%', '#D8A93B')}
    <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">axon signal · insulation · impulse speed</text>`;
}

function artSense(def, values, r, D) {
  const n = D.n || 0, dur = oDur(r, 2.4, 0.9);
  if (n === 0) {
    return `<path d="M118 186 C118 130 142 92 178 84 C196 80 210 88 222 104 C234 120 250 124 262 116 C274 108 280 118 276 132 C272 146 258 152 246 150 C254 166 248 184 230 190 Z" fill="#F3D6C8" stroke="#C98E78" stroke-width="2.5"/>
      <path d="M150 160 C176 142 190 118 196 96 M166 172 C190 150 208 130 216 112" fill="none" stroke="#D9A992" stroke-width="3"/>
      <circle cx="206" cy="102" r="9" fill="#8F82C9"/><circle cx="224" cy="118" r="7" fill="#8F82C9" opacity="0.75"/>
      <text x="160" y="200" font-family="DM Sans, sans-serif" font-size="9" fill="#7C8A9A">olfactory epithelium</text>
      ${oDot('M152 178 C178 150 196 120 206 102', '#D8A93B', dur, 0, 4)}${oDot('M166 180 C192 150 212 128 224 118', '#D8A93B', dur, 0.6, 4)}
      ${oChip(24, 62, 'Odor detection', r.m0, '%', '#C98E78')}${oChip(268, 62, 'Airflow', values.airway, '%', '#7FA9BE')}
      <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">odorants · receptors · adaptation</text>`;
  }
  const buds = [0,1,2,3,4,5,6].map(i => `<circle cx="${132+i*25}" cy="${116 + (i%2)*10}" r="6" fill="#F0A6A6" stroke="#D96C7A" stroke-width="1.4"/><circle cx="${132+i*25}" cy="${116 + (i%2)*10}" r="2" fill="#FFFFFF"/>`).join('');
  return `<path d="M110 168 C130 106 178 86 226 96 C268 104 300 130 306 164 C262 184 158 190 110 168 Z" fill="#F6C0C0" stroke="#D96C7A" stroke-width="2.5"/>
    <path d="M150 150 C196 136 250 138 286 156" fill="none" stroke="#D98E8E" stroke-width="2"/>${buds}
    ${oDot('M124 176 C170 150 232 140 292 160', '#D8A93B', dur, 0, 4)}
    ${oDot('M130 186 C180 166 240 160 292 170', '#7FA9BE', dur, 0.7, 3)}
    ${oChip(24, 62, 'Taste intensity', r.m0, '%', '#D96C7A')}${oChip(268, 62, 'Saliva mixing', values.nutrient, '%', '#45C6A4')}
    <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">taste buds · dissolved molecules · cranial nerves</text>`;
}

function artVessel(def, values, r, D) {
  const n = D.n || 0, dur = oDur(r, 2.2, 0.8);
  if (n === 0) {
    const rings = [0,1,2,3,4].map(i => `<path d="M${128+i*42} 112 Q${140+i*42} 129 ${128+i*42} 146" fill="none" stroke="#E7B6B6" stroke-width="3"/>`).join('');
    return `<rect x="98" y="104" width="224" height="50" rx="25" fill="#F6D5D5" stroke="#D96C7A" stroke-width="2.5"/>${rings}
      <path d="M104 129 H316" stroke="#FFFFFF" stroke-width="2" opacity="0.55"/>
      ${oDot('M110 129 H312', '#C8445A', dur, 0, 5)}${oDot('M110 129 H312', '#C8445A', dur, 0.5, 5)}${oDot('M110 129 H312', '#C8445A', dur, 1, 5)}
      <text x="210" y="88" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">elastic wall · systolic expansion · recoil</text>
      ${oChip(24, 62, 'Arterial flow', r.m0, '%', '#D96C7A')}${oChip(268, 62, 'Wall pressure', r.m1, 'mmHg', '#D8A93B')}
      <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">oxygen-rich blood away from the heart</text>`;
  }
  if (n === 1) {
    const valves = [0,1,2].map(i => `<path d="M${150+i*62} 108 Q${166+i*62} 129 ${150+i*62} 150" fill="#FFFFFF" stroke="#6C8FD9" stroke-width="2" opacity="0.9"/>`).join('');
    return `<rect x="98" y="100" width="224" height="58" rx="24" fill="#DCE6F6" stroke="#6C8FD9" stroke-width="2.5"/>${valves}
      ${oDot('M316 129 H106', '#3F68B8', dur, 0, 5)}${oDot('M316 129 H106', '#3F68B8', dur, 0.7, 5)}
      <text x="210" y="88" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">one-way valves · muscle pump · low pressure</text>
      ${oChip(24, 62, 'Venous return', r.m0, '%', '#6C8FD9')}${oChip(268, 62, 'Pooling risk', r.m2, '%', '#D8A93B')}
      <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">oxygen-poor blood toward the heart</text>`;
  }
  const cells = [[148,104],[196,104],[244,104],[292,104]].map(p => `<rect x="${p[0]}" y="${p[1]}" width="26" height="20" rx="7" fill="#DDECE6" stroke="#8FB8A8" stroke-width="1.5"/>`).join('');
  return `<rect x="104" y="120" width="212" height="22" rx="10" fill="#F3C7C7" stroke="#D96C7A" stroke-width="2"/>
    <path d="M140 120 V106 M190 120 V106 M240 120 V106 M286 120 V106" stroke="#8FB8A8" stroke-width="1.5" stroke-dasharray="3 4"/>${cells}
    ${oDot('M112 131 H308', '#C8445A', dur, 0, 4)}
    ${oDot('M154 118 C170 100 180 96 196 90', '#45C6A4', dur, 0.2, 3)}
    ${oDot('M244 118 C260 100 270 96 286 90', '#45C6A4', dur, 0.9, 3)}
    <text x="210" y="86" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">one-cell-thick wall · diffusion distance</text>
    ${oChip(24, 62, 'Exchange', r.m0, '%', '#45C6A4')}${oChip(268, 62, 'O2 transfer', r.m1, '%', '#D96C7A')}
    <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">blood ⇄ tissue gases, nutrients, wastes</text>`;
}

function artLymph(def, values, r, D) {
  const n = D.n || 0, dur = oDur(r, 2.5, 0.9);
  if (n === 0) return `${oPulse(`<path d="M150 92 C118 92 108 128 124 160 C140 192 180 198 220 186 C260 174 288 142 276 112 C264 82 226 78 200 92 C184 84 164 84 150 92Z" fill="#D7C6E6" stroke="#8B6FAE" stroke-width="2.5"/>`, dur, 210, 138)}
    <ellipse cx="242" cy="120" rx="26" ry="18" fill="#F1E8F7" stroke="#B99BD2" stroke-width="1.5"/><ellipse cx="170" cy="160" rx="30" ry="22" fill="#EBD8EE" stroke="#B99BD2" stroke-width="1.5"/>
    <text x="242" y="124" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="8" fill="#6E518C">white pulp</text><text x="170" y="164" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="8" fill="#6E518C">red pulp</text>
    ${oDot('M126 150 C160 170 206 172 260 138', '#D96C7A', dur, 0, 4)}
    ${oChip(24, 62, 'Filtration', r.m0, '%', '#8B6FAE')}${oChip(268, 62, 'Immune response', r.m1, '%', '#D96C7A')}
    <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">old red cells · antigen sampling · antibodies</text>`;
  if (n === 1) return `${oPulse(`<path d="M178 92 C150 82 132 104 138 134 C142 160 164 170 184 164 C194 184 226 184 236 164 C258 170 278 156 276 132 C274 104 254 84 226 94 C210 84 192 84 178 92Z" fill="#E6D9F2" stroke="#8B6FAE" stroke-width="2.5"/>`, dur, 210, 132)}
    <circle cx="186" cy="130" r="9" fill="#FFFFFF" opacity="0.85"/><circle cx="228" cy="138" r="9" fill="#FFFFFF" opacity="0.85"/><circle cx="208" cy="158" r="8" fill="#FFFFFF" opacity="0.85"/>
    ${oDot('M166 120 C186 110 206 118 220 138', '#7FA9BE', dur, 0, 3)}
    <text x="210" y="94" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="9" fill="#6E518C">cortex → medulla selection</text>
    ${oChip(24, 62, 'T-cell training', r.m0, '%', '#8B6FAE')}${oChip(268, 62, 'Selection', r.m1, '%', '#45C6A4')}
    <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">self-tolerance · mature T cells</text>`;
  if (n === 2) return `${oPulse(`<ellipse cx="210" cy="134" rx="78" ry="50" fill="#DCE9D8" stroke="#6FA86F" stroke-width="2.5"/>`, dur, 210, 134)}
    <path d="M154 112 C180 124 240 124 266 112 M150 150 C180 138 240 138 270 150" fill="none" stroke="#A9CCA5" stroke-width="3"/>
    <circle cx="190" cy="134" r="12" fill="#F1F7EF" stroke="#8BBA87"/><circle cx="232" cy="134" r="12" fill="#F1F7EF" stroke="#8BBA87"/>
    ${oDot('M138 134 H282', '#7FA9BE', dur, 0, 4)}${oDot('M138 134 H282', '#D8A93B', dur, 0.8, 3)}
    ${oChip(24, 62, 'Lymph filtering', r.m0, '%', '#6FA86F')}${oChip(268, 62, 'Immune activation', r.m1, '%', '#D96C7A')}
    <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">antigens · B/T zones · lymphocyte response</text>`;
  if (n === 3) return `<rect x="104" y="112" width="212" height="42" rx="18" fill="#E1EFDD" stroke="#6FA86F" stroke-width="2.5"/>
    ${[0,1,2].map(i => `<path d="M${146+i*62} 112 Q${162+i*62} 133 ${146+i*62} 154" fill="#FFFFFF" stroke="#6FA86F" stroke-width="2"/>`).join('')}
    ${oDot('M112 133 H308', '#7FA9BE', dur, 0, 4)}${oDot('M112 133 H308', '#7FA9BE', dur, 0.7, 4)}
    <text x="210" y="94" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="9" fill="#557F55">valves · muscle-driven flow · tissue drainage</text>
    ${oChip(24, 62, 'Drainage', r.m0, '%', '#6FA86F')}${oChip(268, 62, 'Congestion', r.m3, '%', '#D8A93B')}
    <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">excess fluid returns to the bloodstream</text>`;
  return `<path d="M146 92 C116 100 112 150 146 172 C176 190 232 190 268 168 C296 148 292 108 262 94 C232 82 176 80 146 92Z" fill="#F3E7DA" stroke="#C79A6A" stroke-width="2.5"/>
    <path d="M176 96 C164 130 170 160 192 182 M214 90 C204 128 210 162 228 184" fill="none" stroke="#D9B692" stroke-width="2"/>
    ${[[176,120],[208,132],[242,118],[190,158],[228,162],[252,148]].map((p,i) => `<circle cx="${p[0]}" cy="${p[1]}" r="${4+(i%2)*2}" fill="${i%2 ? '#D96C7A' : '#6C8FD9'}" opacity="0.85"/>`).join('')}
    ${oPulse(`<circle cx="210" cy="140" r="26" fill="none" stroke="#C79A6A" stroke-width="2" stroke-dasharray="5 6"/>`, dur, 210, 140)}
    ${oChip(24, 62, 'Blood-cell output', r.m0, '%', '#C79A6A')}${oChip(268, 62, 'Marrow load', r.m3, '%', '#D8A93B')}
    <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">stem cells · red / white lines · platelets</text>`;
}

function artAirway(def, values, r, D) {
  const n = D.n || 0, dur = oDur(r, 2.4, 0.7);
  if (n === 0) return `<path d="M130 176 C130 118 156 86 194 84 C216 82 226 96 236 112 C246 128 262 132 272 124 C282 116 288 128 282 142 C276 156 260 160 248 156 C256 170 246 186 228 190 Z" fill="#F3D6C8" stroke="#C98E78" stroke-width="2.5"/>
    <path d="M158 150 C180 130 188 104 194 88 M172 166 C196 142 210 118 216 104" fill="none" stroke="#D9A992" stroke-width="4"/>
    ${oDot('M148 175 C176 144 192 112 198 92', '#7FA9BE', dur, 0, 5)}
    ${oDot('M166 180 C196 150 212 124 220 108', '#7FA9BE', dur, 0.6, 5)}
    ${oChip(24, 62, 'Nasal airflow', r.m0, '%', '#7FA9BE')}${oChip(268, 62, 'Particle filtering', r.m2, '%', '#45C6A4')}
    <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">turbinates · mucus · cilia · warming</text>`;
  if (n === 1) return `<path d="M124 92 C150 78 176 88 186 112 C196 136 208 150 232 152 C262 154 284 168 286 186" fill="none" stroke="#E3B9A9" stroke-width="30" stroke-linecap="round"/>
    <path d="M124 92 C150 78 176 88 186 112 C196 136 208 150 232 152 C262 154 284 168 286 186" fill="none" stroke="#FFFFFF" stroke-width="14" stroke-dasharray="5 7" opacity="0.6"/>
    ${oDot('M132 96 C166 88 184 112 200 140 C220 166 252 164 280 182', '#7FA9BE', dur, 0, 5)}
    ${oDot('M132 96 C166 88 184 112 200 140 C220 166 252 164 280 182', '#D8A93B', dur, 0.9, 5)}
    <text x="128" y="72" font-family="DM Sans, sans-serif" font-size="9" fill="#7C8A9A">nasal</text><text x="292" y="176" font-family="DM Sans, sans-serif" font-size="9" fill="#7C8A9A">esophagus</text>
    ${oChip(24, 62, 'Swallow control', r.m1, '%', '#45C6A4')}${oChip(268, 62, 'Aspiration risk', r.m3, '%', '#D96C7A')}
    <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">shared passage · epiglottis · coordination</text>`;
  if (n === 2) return `${oPulse(`<path d="M172 92 C158 108 158 156 172 174 M248 92 C262 108 262 156 248 174" fill="none" stroke="#C98E78" stroke-width="10" stroke-linecap="round"/>`, dur, 210, 133)}
    <path d="M180 112 C196 124 196 142 180 154 M240 112 C224 124 224 142 240 154" fill="none" stroke="#D96C7A" stroke-width="6" stroke-linecap="round"/>
    <path d="M210 102 V166" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="4 6" opacity="0.8"/>
    ${oDot('M210 178 V90', '#7FA9BE', dur, 0, 5)}
    <text x="210" y="86" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="9" fill="#7C8A9A">vocal folds vibrate as air passes</text>
    ${oChip(24, 62, 'Voice production', r.m2, '%', '#D96C7A')}${oChip(268, 62, 'Airway protection', r.m1, '%', '#45C6A4')}
    <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">pitch · airflow · epiglottis</text>`;
  if (n === 3) return `<rect x="170" y="88" width="80" height="104" rx="16" fill="#E7F0F6" stroke="#7FA9BE" stroke-width="2.5"/>
    ${[0,1,2,3,4].map(i => `<path d="M170 ${98+i*20} Q210 ${108+i*20} 250 ${98+i*20}" fill="none" stroke="#A9C4D6" stroke-width="4"/>`).join('')}
    ${oDot('M210 196 C210 154 210 112 210 84', '#7FA9BE', dur, 0, 5)}
    ${oDot('M196 182 C186 150 190 120 196 96', '#D8A93B', dur, 0.8, 3)}
    <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">cartilage rings · mucus escalator · airflow</text>
    ${oChip(24, 62, 'Air conduction', r.m0, '%', '#7FA9BE')}${oChip(268, 62, 'Mucus clearance', r.m1, '%', '#D8A93B')}`;
  if (n === 4) return `<path d="M210 96 V132 M210 132 C180 148 148 158 132 184 M210 132 C240 148 272 158 288 184" fill="none" stroke="#B7D2DC" stroke-width="16" stroke-linecap="round"/>
    <path d="M210 96 V132 M210 132 C180 148 148 158 132 184 M210 132 C240 148 272 158 288 184" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-dasharray="5 7" opacity="0.65"/>
    ${oDot('M210 88 C210 120 210 132 210 140 C182 154 148 166 132 186', '#7FA9BE', dur, 0, 4)}
    ${oDot('M210 88 C210 120 210 132 210 140 C238 154 272 166 288 186', '#7FA9BE', dur, 0.7, 4)}
    ${oChip(24, 62, 'Bronchial flow', r.m0, '%', '#7FA9BE')}${oChip(268, 62, 'Airway resistance', r.m1, '%', '#D8A93B')}
    <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">left / right branching · smooth muscle tone</text>`;
  if (n === 5) return `${[0,1,2,3,4,5].map(i => `<circle cx="${150+i*25}" cy="${132+(i%2)*24}" r="${11+(r.m0/12)}" fill="#DCEEF0" stroke="#8FBFC6" stroke-width="1.8"/>`).join('')}
    <path d="M126 118 H296" stroke="#B7D2DC" stroke-width="8" stroke-linecap="round"/>
    ${oDot('M130 118 H292', '#7FA9BE', dur, 0, 4)}
    ${oDot('M160 132 C170 146 178 154 190 158', '#D96C7A', dur, 0.4, 3)}
    <text x="210" y="88" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="9" fill="#7C8A9A">terminal bronchioles → alveoli</text>
    ${oChip(24, 62, 'Small-airway flow', r.m0, '%', '#7FA9BE')}${oChip(268, 62, 'Alveolar ventilation', r.m2, '%', '#45C6A4')}
    <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">muscle tone · gas-exchange surface</text>`;
  const dome = 150 - (r.m1/40);
  return `<path d="M112 186 C120 120 168 92 210 92 C252 92 300 120 308 186 Z" fill="#E3B7B7" stroke="#C96C6C" stroke-width="2.5"/>
    <path d="M116 ${dome+10} C150 ${dome-14} 270 ${dome-14} 304 ${dome+10}" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="7 6" opacity="0.7"/>
    ${[0,1,2,3,4].map(i => `<path d="M${146+i*32} 180 V${150-i*8}" stroke="#D98E8E" stroke-width="3" opacity="0.5"/>`).join('')}
    ${oDot('M210 92 C210 130 210 160 210 190', '#7FA9BE', dur, 0, 5)}
    ${oDot('M210 190 C210 160 210 130 210 92', '#D96C7A', dur, 0.8, 5)}
    ${oChip(24, 62, 'Contraction', r.m0, '%', '#C96C6C')}${oChip(268, 62, 'Tidal volume', r.m1, 'mL', '#7FA9BE')}
    <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">dome muscle · thoracic pressure · breathing</text>`;
}

function artDigest(def, values, r, D) {
  const n = D.n || 0, dur = oDur(r, 2.5, 0.8);
  if (n === 0) return `<path d="M128 170 C128 112 164 90 210 90 C256 90 292 112 292 170 C256 190 164 190 128 170Z" fill="#F6C0C0" stroke="#D96C7A" stroke-width="2.5"/>
    ${[0,1,2,3,4,5].map(i => `<rect x="${150+i*22}" y="112" width="16" height="22" rx="4" fill="#FFFFFF" stroke="#E0A0A0" stroke-width="1.2"/>`).join('')}
    <path d="M160 158 C196 146 240 146 272 158" fill="none" stroke="#D98E8E" stroke-width="3"/>
    ${oDot('M150 176 C190 152 240 152 276 176', '#D8A93B', dur, 0, 4)}
    ${oChip(24, 62, 'Chewing effort', r.m0, '%', '#D96C7A')}${oChip(268, 62, 'Saliva mixing', r.m1, '%', '#45C6A4')}
    <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">teeth · amylase · bolus formation</text>`;
  if (n === 1) return `${[0,1,2,3].map(i => `<circle cx="${152+i*36}" cy="130" r="17" fill="#EAF3E6" stroke="#8FB889" stroke-width="2"/><circle cx="${152+i*36}" cy="130" r="7" fill="#FFFFFF" opacity="0.85"/>`).join('')}
    <path d="M140 156 C180 168 250 168 286 156" fill="none" stroke="#8FB889" stroke-width="8" stroke-linecap="round"/>
    ${oDot('M150 130 C190 144 240 144 278 130', '#D8A93B', dur, 0, 4)}
    <text x="210" y="90" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="9" fill="#557F55">acini → duct → mouth</text>
    ${oChip(24, 62, 'Saliva flow', r.m0, '%', '#8FB889')}${oChip(268, 62, 'Amylase', r.m1, '%', '#D8A93B')}
    <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">lubrication · starch digestion · protection</text>`;
  if (n === 2) return `<rect x="176" y="80" width="68" height="118" rx="30" fill="#F3D4D4" stroke="#D96C7A" stroke-width="2.5"/>
    ${oPulse(`<ellipse cx="210" cy="${140-(r.m0/12)}" rx="25" ry="16" fill="#D8A93B" opacity="0.8"/>`, dur, 210, 132)}
    ${oDot('M210 196 V86', '#D8A93B', dur, 0, 5)}
    <path d="M246 190 Q272 176 258 156" fill="none" stroke="#C96C6C" stroke-width="3"/>
    ${oChip(24, 62, 'Peristaltic wave', r.m0, '%', '#D96C7A')}${oChip(268, 62, 'Sphincter tone', r.m2, '%', '#45C6A4')}
    <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">circular muscle · bolus transit · anti-reflux</text>`;
  if (n === 3) return `<path d="M112 128 C150 104 180 152 220 128 C260 104 290 152 316 128" fill="none" stroke="#EAB6B6" stroke-width="34" stroke-linecap="round"/>
    ${[0,1,2,3,4,5,6,7].map(i => `<path d="M${130+i*23} ${118+(i%2)*18} l8 -12 l8 12" fill="#F6D9D9" stroke="#D98E8E" stroke-width="1.4"/>`).join('')}
    ${oDot('M116 140 C160 112 180 156 222 132 C262 108 288 152 312 132', '#D8A93B', dur, 0, 4)}
    ${oDot('M146 128 C154 112 160 106 168 100', '#45C6A4', dur, 0.5, 3)}
    ${oChip(24, 62, 'Digestion', r.m0, '%', '#D96C7A')}${oChip(268, 62, 'Absorption', r.m1, '%', '#45C6A4')}
    <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">villi · microvilli · villus capillary</text>`;
  if (n === 4) return `<path d="M126 100 H294 C284 128 300 146 288 176 H134 C122 146 138 128 126 100Z" fill="#E7D6C6" stroke="#B99572" stroke-width="2.5"/>
    ${[0,1,2,3,4].map(i => `<path d="M${142+i*32} 104 C${134+i*32} 130 ${150+i*32} 152 ${142+i*32} 174" fill="none" stroke="#C9A887" stroke-width="2"/>`).join('')}
    ${oDot('M150 110 C146 136 154 156 150 172', '#7FA9BE', dur, 0, 4)}
    ${oDot('M272 110 C278 136 270 156 274 172', '#7FA9BE', dur, 0.7, 4)}
    <circle cx="210" cy="138" r="18" fill="#F1E2D2" stroke="#C9A887" stroke-width="1.5"/><text x="210" y="142" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="8" fill="#8B6C4E">microbiota</text>
    ${oChip(24, 62, 'Water reclaim', r.m0, '%', '#7FA9BE')}${oChip(268, 62, 'Fermentation', r.m2, '%', '#D8A93B')}
    <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">haustra · electrolytes · short-chain fats</text>`;
  if (n === 5) return `${oPulse(`<ellipse cx="210" cy="138" rx="66" ry="50" fill="#E7D6C6" stroke="#B99572" stroke-width="2.5"/>`, dur, 210, 138)}
    <ellipse cx="210" cy="138" rx="${30+(r.m0/5)}" ry="${22+(r.m0/8)}" fill="#D8C3A8" opacity="0.8"/>
    ${[0,1,2,3,4,5].map(i => `<circle cx="${170+i*16}" cy="158" r="2.5" fill="#B99572"/>`).join('')}
    <text x="210" y="112" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="9" fill="#8B6C4E">stretch receptors</text>
    ${oChip(24, 62, 'Storage capacity', r.m0, '%', '#B99572')}${oChip(268, 62, 'Urge', r.m2, '%', '#D96C7A')}
    <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">wall stretch · defecation reflex</text>`;
  if (n === 6) return `<circle cx="210" cy="136" r="64" fill="#F2DEDE" stroke="#D96C7A" stroke-width="2.5"/>
    <circle cx="210" cy="136" r="${34-r.m0/8}" fill="#FFFFFF" stroke="#C96C6C" stroke-width="3"/>
    <circle cx="210" cy="136" r="${18-r.m1/6}" fill="#E9C7C7" stroke="#C96C6C" stroke-width="2"/>
    ${oDot('M210 200 C210 172 210 148 210 132', '#D8A93B', dur, 0, 5)}
    <text x="210" y="90" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="9" fill="#8B5A5A">internal + external sphincter</text>
    ${oChip(24, 62, 'Sphincter tone', r.m0, '%', '#D96C7A')}${oChip(268, 62, 'Release readiness', r.m2, '%', '#D8A93B')}
    <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">voluntary control · continence</text>`;
  if (n === 7) return `${oPulse(`<path d="M166 92 C138 92 130 132 142 164 C154 194 196 198 224 178 C250 160 260 126 244 104 C230 84 192 82 166 92Z" fill="#D9E7C7" stroke="#8FA96F" stroke-width="2.5"/>`, dur, 194, 140)}
    <path d="M230 128 C262 128 282 142 298 164" fill="none" stroke="#8FA96F" stroke-width="8" stroke-linecap="round"/>
    ${oDot('M164 150 C190 166 218 158 236 136 C262 130 280 142 296 162', '#D8A93B', dur, 0, 4)}
    <circle cx="320" cy="172" r="10" fill="#F2D9A0" stroke="#D8A93B" stroke-width="1.5"/>
    ${oChip(24, 62, 'Bile storage', r.m0, '%', '#8FA96F')}${oChip(268, 62, 'Bile release', r.m1, '%', '#D8A93B')}
    <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">CCK · fat emulsification · bile duct</text>`;
  return `<path d="M210 88 L210 184" stroke="#D9B692" stroke-width="4"/>
    ${[0,1,2,3].map(i => `<path d="M210 ${100+i*22} C180 ${92+i*22} 150 ${108+i*22} 132 ${128+i*16} M210 ${100+i*22} C240 ${92+i*22} 270 ${108+i*22} 288 ${128+i*16}" fill="none" stroke="#E3C6A6" stroke-width="8" stroke-linecap="round"/>`).join('')}
    ${oDot('M210 90 C210 120 210 150 210 184', '#D96C7A', dur, 0, 4)}
    ${oDot('M210 90 C210 120 210 150 210 184', '#6C8FD9', dur, 0.7, 4)}
    ${oChip(24, 62, 'Support', r.m0, '%', '#B99572')}${oChip(268, 62, 'Bowel perfusion', r.m1, '%', '#D96C7A')}
    <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">peritoneal fold · vessels · lymphatics</text>`;
}

function artUrinary(def, values, r, D) {
  const n = D.n || 0, dur = oDur(r, 2.3, 0.8);
  if (n === 0) return `<path d="M158 82 C140 116 148 156 168 190 M262 82 C280 116 272 156 252 190" fill="none" stroke="#E0C79A" stroke-width="14" stroke-linecap="round"/>
    <path d="M158 82 C140 116 148 156 168 190 M262 82 C280 116 272 156 252 190" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-dasharray="6 8" opacity="0.6"/>
    ${oDot('M158 84 C142 118 150 156 168 188', '#D8A93B', dur, 0, 5)}
    ${oDot('M262 84 C278 118 270 156 252 188', '#D8A93B', dur, 0.8, 5)}
    ${oChip(24, 62, 'Urine transport', r.m0, '%', '#D8A93B')}${oChip(268, 62, 'Peristalsis', r.m1, '%', '#D96C7A')}
    <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">smooth-muscle waves · oblique entry · no backflow</text>`;
  if (n === 1) return `${oPulse(`<path d="M148 102 C128 126 128 168 148 190 C176 208 244 208 272 190 C292 168 292 126 272 102 C244 86 176 86 148 102Z" fill="#F2E3BE" stroke="#C9A44E" stroke-width="2.5"/>`, dur, 210, 146)}
    <path d="M158 190 C180 202 240 202 262 190" fill="none" stroke="#B9953E" stroke-width="3"/>
    ${[0,1,2,3,4].map(i => `<circle cx="${170+i*20}" cy="${120+(i%2)*10}" r="3" fill="#C9A44E"/>`).join('')}
    ${oDot('M168 102 C150 132 152 166 172 188', '#D8A93B', dur, 0, 5)}
    <text x="210" y="92" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="9" fill="#8B7030">detrusor · stretch receptors</text>
    ${oChip(24, 62, 'Wall stretch', r.m1, '%', '#C9A44E')}${oChip(268, 62, 'Urge to void', r.m2, '%', '#D96C7A')}
    <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">low-pressure storage · voluntary release</text>`;
  return `<rect x="184" y="84" width="52" height="112" rx="22" fill="#F2E3BE" stroke="#C9A44E" stroke-width="2.5"/>
    <path d="M184 132 H236" stroke="#C96C6C" stroke-width="8" stroke-linecap="round" opacity="0.85"/>
    ${oDot('M210 194 C210 160 210 122 210 88', '#D8A93B', dur, 0, 5)}
    <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">sphincters · channel patency · urine flow</text>
    ${oChip(24, 62, 'Urine flow', r.m0, '%', '#D8A93B')}${oChip(268, 62, 'Sphincter tone', r.m1, '%', '#C96C6C')}`;
}

function artEndocrine(def, values, r, D) {
  const n = D.n || 0, dur = oDur(r, 2.6, 0.9);
  if (n === 0) return `${oPulse(`<path d="M178 92 C154 96 146 124 154 148 C160 170 182 180 210 180 C238 180 260 168 266 146 C274 122 264 96 242 92 C228 84 192 84 178 92Z" fill="#D7C6E6" stroke="#8B6FAE" stroke-width="2.5"/>`, dur, 210, 136)}
    <circle cx="210" cy="136" r="12" fill="#FFFFFF" opacity="0.8"/>
    ${[0,1,2,3,4].map(i => `<path d="M250 ${112+i*16} C278 ${108+i*16} 300 ${104+i*16} 322 ${100+i*16}" fill="none" stroke="#B99BD2" stroke-width="2"/>`).join('')}
    ${oDot('M226 136 C260 124 288 112 320 100', '#D96C7A', dur, 0, 4)}
    ${oDot('M226 148 C260 156 288 168 320 176', '#D8A93B', dur, 0.7, 4)}
    ${oChip(24, 62, 'Hormone output', r.m0, '%', '#8B6FAE')}${oChip(268, 62, 'Feedback control', r.m1, '%', '#45C6A4')}
    <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">hypothalamus · tropic hormones · target glands</text>`;
  if (n === 1) return `<circle cx="210" cy="136" r="40" fill="#CFC4E8" stroke="#7A6BAA" stroke-width="2.5"/>
    <circle cx="210" cy="136" r="14" fill="#F4F1FB" stroke="#A99BD0" stroke-width="1.5"/>
    <path d="M74 96 H138 M282 96 H346" stroke="#D8A93B" stroke-width="5" stroke-linecap="round" opacity="0.6"/>
    <circle cx="98" cy="96" r="14" fill="#F6DF9A" stroke="#D8A93B" stroke-width="2"/>
    ${oDot('M104 98 C140 106 170 120 190 132', '#D8A93B', dur, 0, 4)}
    ${oDot('M232 138 C262 150 292 166 326 180', '#8B6FAE', dur, 0.6, 4)}
    <text x="98" y="128" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="8" fill="#8B7030">light</text>
    ${oChip(24, 62, 'Melatonin', r.m0, '%', '#7A6BAA')}${oChip(268, 62, 'Light suppression', r.m3, '%', '#D8A93B')}
    <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">darkness · retina signal · circadian clock</text>`;
  if (n === 2) return `<path d="M152 110 C152 86 268 86 268 110 C268 138 152 138 152 110Z" fill="#E3C7CF" stroke="#C98E9E" stroke-width="2.5"/>
    ${[0,1,2,3].map(i => `<circle cx="${172+i*24}" cy="162" r="12" fill="#EED9DC" stroke="#C98E9E" stroke-width="2"/>`).join('')}
    ${oDot('M210 190 C210 168 210 146 210 128', '#D8A93B', dur, 0, 4)}
    ${oDot('M180 130 C160 148 148 166 140 186', '#D96C7A', dur, 0.6, 3)}
    <text x="210" y="92" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="9" fill="#8B5A68">PTH · calcium feedback</text>
    ${oChip(24, 62, 'Blood calcium', r.m0, 'mg/dL', '#D8A93B')}${oChip(268, 62, 'PTH release', r.m1, '%', '#C98E9E')}
    <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">bone · kidney · vitamin D axis</text>`;
  return `${[0,1].map(i => { const x = i ? 252 : 120; return `<path d="M${x} 92 C${x-16} 100 ${x-16} 128 ${x} 138 C${x+16} 128 ${x+16} 100 ${x} 92Z" fill="#D7C6E6" stroke="#8B6FAE" stroke-width="2.5"/><ellipse cx="${x}" cy="166" rx="28" ry="18" fill="#EAD9C8" stroke="#B99572" stroke-width="2"/>`; }).join('')}
    <path d="M150 166 C176 176 226 176 250 166" stroke="#C9A887" stroke-width="3" fill="none"/>
    ${oDot('M120 100 C122 132 138 154 148 176', '#D96C7A', dur, 0, 4)}
    ${oDot('M252 100 C250 132 234 154 224 176', '#D8A93B', dur, 0.7, 4)}
    ${oChip(24, 62, 'Stress response', r.m0, '%', '#8B6FAE')}${oChip(268, 62, 'Cortisol', r.m1, '%', '#D8A93B')}
    <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">medulla · cortex · adrenaline / aldosterone</text>`;
}

function artReproF(def, values, r, D) {
  const n = D.n || 0, dur = oDur(r, 2.5, 0.9);
  if (n === 0) return `${oPulse(`<ellipse cx="210" cy="136" rx="62" ry="48" fill="#F0CFDA" stroke="#C97A96" stroke-width="2.5"/>`, dur, 210, 136)}
    ${[0,1,2,3,4].map(i => `<circle cx="${178+i*16}" cy="${118+(i%2)*30}" r="${6+r.m0/18}" fill="#FBE4EC" stroke="#D996AC" stroke-width="1.5"/>`).join('')}
    ${oDot('M180 122 C200 110 228 118 248 138', '#D96C7A', dur, 0, 4)}
    <text x="210" y="94" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="9" fill="#8B5068">developing follicles</text>
    ${oChip(24, 62, 'Follicles', r.m0, '%', '#C97A96')}${oChip(268, 62, 'Estrogen', r.m1, '%', '#D96C7A')}
    <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">FSH · LH surge · ovulation</text>`;
  if (n === 1) return `<path d="M142 128 C168 100 186 100 210 128 C234 156 252 156 278 128" fill="none" stroke="#E8BFCF" stroke-width="18" stroke-linecap="round"/>
    ${[0,1,2,3,4].map(i => `<path d="M${140+i*4} ${130+i*2} l-12 -8 M${276-i*4} ${130+i*2} l12 -8" stroke="#D996AC" stroke-width="3"/>`).join('')}
    <circle cx="210" cy="128" r="${9+r.m0/15}" fill="#F6E2A8" stroke="#D8A93B" stroke-width="2"/>
    ${oDot('M148 122 C172 100 188 104 210 128 C232 152 252 152 274 130', '#D96C7A', dur, 0, 4)}
    ${oChip(24, 62, 'Egg transport', r.m0, '%', '#C97A96')}${oChip(268, 62, 'Ciliary action', r.m1, '%', '#45C6A4')}
    <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">fimbriae · cilia · fertilization site</text>`;
  if (n === 2) return `${oPulse(`<path d="M160 92 C136 110 136 166 160 184 C186 200 234 200 260 184 C284 166 284 110 260 92 C234 78 186 78 160 92Z" fill="#F0CFDA" stroke="#C97A96" stroke-width="2.5"/>`, dur, 210, 138)}
    <path d="M170 178 C190 188 230 188 250 178" fill="none" stroke="#C97A96" stroke-width="4"/>
    <path d="M166 ${168-r.m0/4} C190 ${158-r.m0/4} 230 ${158-r.m0/4} 254 ${168-r.m0/4}" fill="none" stroke="#E39BB4" stroke-width="6"/>
    <text x="210" y="124" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="9" fill="#8B5068">endometrium</text>
    ${oChip(24, 62, 'Lining thickness', r.m0, '%', '#C97A96')}${oChip(268, 62, 'Contractility', r.m2, '%', '#D8A93B')}
    <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">estrogen · progesterone · implantation</text>`;
  if (n === 3) return `<path d="M170 84 C150 112 150 164 170 190 C196 204 224 204 250 190 C270 164 270 112 250 84 Z" fill="#F0CFDA" stroke="#C97A96" stroke-width="2.5"/>
    ${[0,1,2,3].map(i => `<path d="M180 ${110+i*20} C200 ${118+i*20} 220 ${118+i*20} 240 ${110+i*20}" fill="none" stroke="#E39BB4" stroke-width="2"/>`).join('')}
    ${oDot('M210 194 C210 160 210 116 210 88', '#45C6A4', dur, 0, 4)}
    ${oChip(24, 62, 'Lubrication', r.m0, '%', '#45C6A4')}${oChip(268, 62, 'Muscle tone', r.m1, '%', '#C97A96')}
    <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">lining · flora · protective barrier</text>`;
  return `${[0,1,2,3].map(i => `<path d="M${150+i*40} 182 C${146+i*40} 150 ${156+i*40} 120 ${170+i*40} 100" fill="none" stroke="#E8BFCF" stroke-width="5" stroke-linecap="round"/>`).join('')}
    ${oPulse(`<circle cx="210" cy="126" r="46" fill="#F0CFDA" stroke="#C97A96" stroke-width="2.5"/>`, dur, 210, 126)}
    ${oDot('M210 162 C210 148 210 134 210 120', '#F6E2A8', dur, 0, 4)}${oDot('M210 162 C210 148 210 134 210 120', '#F6E2A8', dur, 0.6, 4)}
    ${oChip(24, 62, 'Milk production', r.m0, '%', '#C97A96')}${oChip(268, 62, 'Milk ejection', r.m1, '%', '#D8A93B')}
    <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">ducts · alveoli · prolactin / oxytocin</text>`;
}

function artReproM(def, values, r, D) {
  const n = D.n || 0, dur = oDur(r, 2.5, 0.9);
  if (n === 0) return `${oPulse(`<ellipse cx="210" cy="136" rx="66" ry="50" fill="#D8C8E6" stroke="#8B6FAE" stroke-width="2.5"/>`, dur, 210, 136)}
    ${[0,1,2,3,4,5].map(i => `<path d="M${166+i*16} 104 C${158+i*16} 128 ${174+i*16} 148 ${166+i*16} 170" fill="none" stroke="#A99BD0" stroke-width="2"/>`).join('')}
    ${oDot('M180 118 C196 134 208 148 224 160', '#F6E2A8', dur, 0, 3)}
    ${oChip(24, 62, 'Sperm output', r.m0, '%', '#8B6FAE')}${oChip(268, 62, 'Testosterone', r.m1, '%', '#D96C7A')}
    <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">seminiferous tubules · Leydig cells · meiosis</text>`;
  if (n === 1) return `${oPulse(`<path d="M170 92 C142 96 136 132 148 160 C158 184 190 192 210 184 C238 192 264 178 270 152 C278 124 266 96 242 94 C224 84 188 84 170 92Z" fill="#E6CFD8" stroke="#B97C96" stroke-width="2.5"/>`, dur, 210, 138)}
    ${[0,1,2,3].map(i => `<circle cx="${178+i*22}" cy="136" r="7" fill="#F4E2E8" stroke="#D996AC" stroke-width="1.5"/>`).join('')}
    <path d="M210 186 V196" stroke="#D996AC" stroke-width="10" stroke-linecap="round"/>
    ${oDot('M210 196 V180', '#D8A93B', dur, 0, 4)}
    ${oChip(24, 62, 'Prostatic secretion', r.m0, '%', '#B97C96')}${oChip(268, 62, 'Duct flow', r.m2, '%', '#D8A93B')}
    <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">androgens · semen fluid · ejaculation</text>`;
  if (n === 2) return `<path d="M182 96 H238 C238 126 250 142 250 172 C250 188 232 196 210 196 C188 196 170 188 170 172 C170 142 182 126 182 96Z" fill="#E6CFD8" stroke="#B97C96" stroke-width="2.5"/>
    ${[0,1,2].map(i => `<ellipse cx="210" cy="${126+i*22}" rx="${18+r.m0/8}" ry="9" fill="#F4E2E8" stroke="#D996AC" stroke-width="1.5"/>`).join('')}
    ${oDot('M210 90 C210 124 210 160 210 194', '#D96C7A', dur, 0, 5)}
    ${oDot('M186 180 C186 160 186 140 186 122', '#6C8FD9', dur, 0.7, 3)}
    ${oChip(24, 62, 'Blood filling', r.m0, '%', '#D96C7A')}${oChip(268, 62, 'Arterial supply', values.supply, '%', '#6C8FD9')}
    <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">sinusoids · trapped blood · erection</text>`;
  return `${oPulse(`<path d="M148 96 C124 118 124 164 148 186 C176 204 244 204 272 186 C296 164 296 118 272 96 C244 80 176 80 148 96Z" fill="#E6D5C8" stroke="#B99572" stroke-width="2.5"/>`, dur, 210, 140)}
    <ellipse cx="210" cy="140" rx="46" ry="34" fill="#D8C8E6" stroke="#8B6FAE" stroke-width="2"/>
    <path d="M164 106 C178 96 196 92 210 92" stroke="#D96C7A" stroke-width="4" fill="none"/>
    <text x="210" y="146" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="8" fill="#6E518C">testes</text>
    ${oChip(24, 62, 'Cooling', r.m0, '%', '#7FA9BE')}${oChip(268, 62, 'Heat stress', r.m3, '%', '#D96C7A')}
    <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">cremaster · dartos · temperature control</text>`;
}

function artMusculo(def, values, r, D) {
  const n = D.n || 0, dur = oDur(r, 2.4, 0.8);
  if (n === 0) return `<path d="M148 88 C128 112 126 160 148 184 C172 204 248 204 272 184 C294 160 292 112 272 88 C248 70 172 70 148 88Z" fill="#EDE6D8" stroke="#B9A98A" stroke-width="2.5"/>
    ${[0,1,2,3,4,5].map(i => `<circle cx="${172+(i%3)*34}" cy="${112+Math.floor(i/3)*44}" r="12" fill="#F8F4EA" stroke="#C7B79A" stroke-width="1.5"/><circle cx="${172+(i%3)*34}" cy="${112+Math.floor(i/3)*44}" r="4" fill="#D9C7A6"/>`).join('')}
    ${oDot('M160 110 C190 128 230 128 262 110', '#D8A93B', dur, 0, 3)}
    ${oChip(24, 62, 'Bone strength', r.m0, '%', '#B9A98A')}${oChip(268, 62, 'Remodeling', r.m1, '%', '#D8A93B')}
    <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">osteons · osteoblasts / osteoclasts · mineral</text>`;
  if (n === 1) return `<path d="M110 122 H310 V158 H110 Z" fill="#E7B7B7" stroke="#C96C6C" stroke-width="2.5"/>
    ${[0,1,2,3,4,5,6,7].map(i => `<path d="M${122+i*23} 126 V154" stroke="#FFFFFF" stroke-width="${3-r.m0/30}" opacity="0.8"/>`).join('')}
    ${oPulse(`<path d="M110 140 H310" stroke="#D96C7A" stroke-width="4" stroke-dasharray="8 6"/>`, dur, 210, 140)}
    ${oDot('M116 140 H304', '#D8A93B', dur, 0, 4)}
    ${oChip(24, 62, 'Muscle force', r.m0, '%', '#C96C6C')}${oChip(268, 62, 'Fatigue', r.m3, '%', '#D8A93B')}
    <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">sarcomeres · actin/myosin · motor units</text>`;
  return `<path d="M110 96 C136 86 166 92 184 112 L184 128 L110 128 Z" fill="#EDE6D8" stroke="#B9A98A" stroke-width="2.5"/>
    <path d="M310 96 C284 86 254 92 236 112 L236 128 L310 128 Z" fill="#EDE6D8" stroke="#B9A98A" stroke-width="2.5"/>
    <path d="M184 112 C196 104 224 104 236 112 L236 126 C224 118 196 118 184 126 Z" fill="#DCE7E1" stroke="#8FB8A8" stroke-width="2"/>
    <rect x="168" y="128" width="84" height="34" rx="10" fill="#EAF2EE" stroke="#8FB8A8" stroke-width="2"/>
    ${oDot('M184 140 C200 132 220 132 236 140', '#7FA9BE', dur, 0, 3)}
    ${oDot('M180 120 C196 112 224 112 240 120', '#D8A93B', dur, 0.6, 3)}
    ${oChip(24, 62, 'Joint mobility', r.m0, '%', '#8FB8A8')}${oChip(268, 62, 'Stability', r.m1, '%', '#B9A98A')}
    <text x="210" y="214" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">cartilage · synovial fluid · ligaments</text>`;
}

const ORGAN_ART = { neural:artNeural, sense:artSense, vessel:artVessel, lymph:artLymph, airway:artAirway, digest:artDigest, urinary:artUrinary, endocrine:artEndocrine, reproF:artReproF, reproM:artReproM, musculo:artMusculo };

function generatedOrganSVG(def, values, r) {
  const D = ORGAN_DETAIL[def.id] || {};
  const primary = def.r[0], secondary = def.r[1];
  const bars = def.r.map((x, i) => {
    const label = x[0], unit = x[1], lo = x[5], hi = x[6], val = r['m'+i];
    const w = Math.round(genClamp(unit === '%' ? val : ((val-lo)/(hi-lo))*100, 4, 100));
    const y = 230 + i * 26;
    const color = i===0 ? '#45C6A4' : i===1 ? '#7FA9BE' : i===2 ? '#D8A93B' : '#A98BC6';
    return `<text x="24" y="${y+8}" font-family="DM Sans, sans-serif" font-size="9" fill="#7C8A9A">${escapeHTML(label)}</text>
      <rect x="136" y="${y}" width="232" height="12" rx="6" fill="#E9EEF3"/>
      <rect x="136" y="${y}" width="${w*2.32}" height="12" rx="6" fill="${color}"/>
      <text x="392" y="${y+9}" text-anchor="end" font-family="DM Sans, sans-serif" font-size="9" font-weight="700" fill="#304050">${val}${escapeHTML(unit)}</text>`;
  }).join('');
  const artist = ORGAN_ART[D.v] || artNeural;
  const body = artist(def, values, r, D);
  const ka = getLang() === 'ka';
  return `
<svg viewBox="0 0 420 356" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHTML(def.n)} simulation">
  <defs>
    <style>
      .oPulse { animation: oPulseKey 1.8s ease-in-out infinite; transform-box: view-box; will-change: transform; }
      @keyframes oPulseKey { 0%,100%{ transform:scale(1); opacity:0.95; } 50%{ transform:scale(1.035); opacity:1; } }
    </style>
  </defs>
  <rect x="0" y="0" width="420" height="356" rx="14" fill="#F8FAFB"/>
  <text x="210" y="24" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="13" font-weight="700" fill="#304050">${escapeHTML(ka && SIM_TEXT.ka[def.id] ? SIM_TEXT.ka[def.id].name : def.n)}</text>
  <text x="210" y="42" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="10" fill="#7C8A9A">${escapeHTML(ka && SIM_TEXT.ka[def.id] ? SIM_TEXT.ka[def.id].system : def.s)}</text>
  ${body}
  ${bars}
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
  const ka = getLang() === 'ka';
  let msg = `<p><span class="chat-label">${ka ? 'ვებ-ძიების მწვრთნელი' : 'Web search coach'}</span></p>`;
  msg += `<p>${ka
    ? 'გამარჯობა! მე ვარ შენი ChemBio Lab მწვრთნელი. ყოველ შეტყობინებაზე <strong>ვებში ვეძებ</strong> და გიჩვენებ ნამდვილ, წყაროიან შედეგებს.'
    : "Hi! I'm your ChemBio Lab coach. For <strong>every message</strong>, I <strong>search the web</strong> and show you real, sourced results."}</p>`;
  msg += `<p style="color:var(--ink-muted);font-size:13px;">${ka
    ? 'იკითხე ნებისმიერი რამ — მაგ.: „როგორ მუშაობს ნეფრონი?“ ან „რა არის ჰარდი-ვაინბერგის კანონი?“.'
    : 'Ask me anything — e.g. “How does the nephron work?” or “What is the Hardy–Weinberg principle?”.'}</p>`;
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
  const ka = getLang() === 'ka';

  suggestions.push(ka ? 'როგორ მუშაობს ნეფრონი?' : 'How does the nephron work?');
  suggestions.push(ka ? 'რა არის ჰარდი-ვაინბერგის კანონი?' : 'What is the Hardy–Weinberg principle?');
  suggestions.push(ka ? 'რა არის pH და როგორ გამოითვლება?' : 'What is pH and how is it calculated?');
  suggestions.push(ka ? 'რა არის ავოგადროს რიცხვი?' : 'What is Avogadro’s number?');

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

function getLang() { return (state && state.lang) || 'en'; }

// JSONP helper (DuckDuckGo Instant Answer API supports JSONP, not plain CORS)
function jsonp(url, timeoutMs = 8000) {
  return new Promise((resolve) => {
    const cb = 'cblab_' + Math.random().toString(36).slice(2);
    const s = document.createElement('script');
    const sep = url.indexOf('?') >= 0 ? '&' : '?';
    let done = false;
    const finish = (data) => {
      if (done) return;
      done = true;
      try { delete window[cb]; } catch (e) { window[cb] = undefined; }
      if (s.parentNode) s.parentNode.removeChild(s);
      resolve(data);
    };
    window[cb] = finish;
    s.src = url + sep + 'callback=' + cb;
    s.onerror = () => finish(null);
    document.head.appendChild(s);
    setTimeout(() => finish(null), timeoutMs);
  });
}

// Fetch real web results from CORS/JSONP-friendly sources
async function performWebSearch(query) {
  const q = (query || '').trim();
  const results = [];
  if (!q) return results;

  // 1) DuckDuckGo Instant Answer API (JSONP)
  try {
    const url = 'https://api.duckduckgo.com/?q=' + encodeURIComponent(q) + '&format=json&no_html=1&skip_disambig=1';
    const d = await jsonp(url);
    if (d) {
      if (d.AbstractText) results.push({
        title: d.AbstractTopic || d.Heading || q,
        excerpt: d.AbstractText,
        url: d.AbstractURL || '',
        source: d.AbstractSource || 'DuckDuckGo'
      });
      const addTopic = (t) => {
        if (t && t.FirstURL && t.Text) results.push({
          title: (String(t.Text).split(' - ')[0] || t.Text).slice(0, 140),
          excerpt: t.Text,
          url: t.FirstURL,
          source: 'DuckDuckGo'
        });
      };
      (d.RelatedTopics || []).forEach(t => {
        if (t.Topics && t.Topics.length) t.Topics.forEach(addTopic);
        else addTopic(t);
      });
    }
  } catch (e) {}

  // 2) Wikipedia search API (CORS via origin=*)
  try {
    const url = 'https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=' +
      encodeURIComponent(q) + '&gsrlimit=5&prop=extracts&exintro=1&explaintext=1&format=json&origin=*';
    const res = await fetch(url, { headers: { 'accept': 'application/json' } });
    if (res.ok) {
      const d = await res.json();
      const pages = (d && d.query && d.query.pages) ? Object.values(d.query.pages) : [];
      pages.sort((a, b) => (a.index || 0) - (b.index || 0));
      pages.forEach(p => {
        if (p.title && p.extract) results.push({
          title: p.title,
          excerpt: p.extract,
          url: 'https://en.wikipedia.org/wiki/' + encodeURIComponent(String(p.title).replace(/ /g, '_')),
          source: 'Wikipedia'
        });
      });
    }
  } catch (e) {}

  return results;
}

function webResultsHtml(query, results) {
  const ka = getLang() === 'ka';
  const enc = encodeURIComponent((query || '').trim());
  const google = 'https://www.google.com/search?q=' + enc;
  const ddg = 'https://duckduckgo.com/?q=' + enc;
  let h = `<p><span class="chat-label">${ka ? 'ვებ ძიება' : 'Web search'}</span></p>`;
  h += `<p>${ka ? 'ვებში მოძებნა:' : 'Searched the web for:'} <strong>${escapeHTML((query || '').trim())}</strong></p>`;
  if (results && results.length) {
    h += '<div class="web-results">';
    results.slice(0, 6).forEach(r => {
      const u = (r.url && /^https?:\/\//i.test(r.url)) ? r.url : google;
      h += `<div class="web-result-item">
        <div class="web-result-src">${escapeHTML(r.source || 'Web')}</div>
        <a href="${u}" target="_blank" rel="noopener" class="web-result-title">${escapeHTML(r.title || '')}</a>
        <div class="web-result-excerpt">${escapeHTML(String(r.excerpt || '').slice(0, 340))}</div>
      </div>`;
    });
    h += '</div>';
  } else {
    h += `<p style="color:var(--ink-muted);font-size:13px;">${ka ? 'პირდაპირი შედეგები მიუწვდომელია — გამოიყენე ქვემოთ მოცემული ბმულები.' : 'Direct results are unavailable right now — use the links below.'}</p>`;
  }
  h += `<p style="margin-top:8px;"><a href="${google}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">${ka ? 'Google-ზე ძიება' : 'Search Google'}</a> <a href="${ddg}" target="_blank" rel="noopener" class="btn btn-ghost btn-sm" style="margin-left:8px;">DuckDuckGo</a></p>`;
  return h;
}

function localChatReply(text) {
  const raw = (text || '').trim();
  const q = raw.toLowerCase().replace(/[!?.،]+/g, '').replace(/\s+/g, ' ').trim();
  const ka = getLang() === 'ka';
  if (!q) return null;

  const thanks = ['thanks','thank you','thx','ty','მადლობა','დიდი მადლობა','გმადლობ'];
  const how = ['how are you','how r u','hru','how are you doing','როგორ ხარ','როგორა ხარ','რა ხდება','რა ხარ'];
  const who = ['who are you','what can you do','what do you do','help','ვინ ხარ','რა შეგიძლია','დამეხმარე','რას აკეთებ'];
  const bye = ['bye','goodbye','see you','cya','ნახვამდის','კარგად'];
  const confirm = ['ok','okay','kk','k','cool','nice','great','good','sure','yes','no','კარგი','კაი','დიახ','არა','მიდი'];
  const mood = ['im sad','i am sad','im tired','i am tired','im stressed','i am stressed','დაღლილი ვარ','დაწყენილი ვარ','სტრესში ვარ'];

  const hasStudyQuestion = /\b(what is|how does|why|when|where|which|explain|define|calculate|solve|formula|heart|lung|kidney|brain|cell|dna|rna|ph|blood|anatomy|chemistry|biology|test|mitosis|meiosis|nephron|alveoli|რა არის|როგორ მუშაობს|რატომ|როდის|სად|რომელი|ახსენი|განმარტე|გამოთვალე|ფორმულა|გული|ფილტვი|თირკმელი|ტვინი|უჯრედი|სისხლი|ანატომია|ქიმია|ბიოლოგია)\b/.test(q);
  const shortSocial = q.length <= 60 && !hasStudyQuestion;

  const greetings = /^(hi+|hello+|hey+|yo+|sup|hola|good morning|good afternoon|good evening|gamarjoba+|გამარჯობა+|სალამი+|მოგესალმები+|ჰაი+|ჰეი+)\b/.test(q);
  if (greetings && shortSocial) {
    return ka
      ? `<p><span class="chat-label">კოუჩი</span></p><p>გამარჯობა 🙂 რაზე გინდა ვისაუბროთ? შეგვიძლია ბიოლოგია/ქიმია ავხსნათ, ან უბრალოდ მომიყევი რა გჭირდება.</p>`
      : `<p><span class="chat-label">Coach</span></p><p>Hi 🙂 What do you want to talk about? We can go over biology/chemistry, or you can just tell me what you need.</p>`;
  }
  if (shortSocial && how.some(t => q === t || q.includes(t))) {
    return ka
      ? `<p><span class="chat-label">კოუჩი</span></p><p>კარგად ვარ, მადლობა რომ მკითხე. შენ როგორ ხარ? გინდა რამე ვისწავლოთ ერთად?</p>`
      : `<p><span class="chat-label">Coach</span></p><p>I'm doing good, thanks for asking. How are you doing? Want to study something together?</p>`;
  }
  if (shortSocial && thanks.some(t => q === t || q.includes(t))) {
    return ka
      ? `<p><span class="chat-label">კოუჩი</span></p><p>მიხარია 😊 კიდევ რით შემიძლია დაგეხმარო?</p>`
      : `<p><span class="chat-label">Coach</span></p><p>Anytime 😊 What else can I help you with?</p>`;
  }
  if (shortSocial && who.some(t => q.includes(t))) {
    return ka
      ? `<p><span class="chat-label">კოუჩი</span></p><p>მე შენი ChemBio Lab კოუჩი ვარ. შეგიძლია ჩემთან უბრალოდ საუბარიც და კითხვების დასმაც — ბიოლოგიაზე, ქიმიაზე, ტესტებზე, ფორმულებზე, ანატომიაზე.</p>`
      : `<p><span class="chat-label">Coach</span></p><p>I'm your ChemBio Lab coach. You can just chat with me or ask questions — biology, chemistry, tests, formulas, anatomy, whatever you need.</p>`;
  }
  if (shortSocial && bye.some(t => q === t || q.includes(t))) {
    return ka
      ? `<p><span class="chat-label">კოუჩი</span></p><p>ნახვამდის! როცა გინდა, აქ ვარ.</p>`
      : `<p><span class="chat-label">Coach</span></p><p>See you! I’ll be here when you need me.</p>`;
  }
  if (shortSocial && mood.some(t => q.includes(t))) {
    return ka
      ? `<p><span class="chat-label">კოუჩი</span></p><p>მესმის. თუ გინდა, შეგვიძლია ნელა და მარტივად დავიწყოთ — პატარა თემით ან ერთით-ორი კითხვით. რა გაწუხებს ყველაზე მეტად?</p>`
      : `<p><span class="chat-label">Coach</span></p><p>I get that. If you want, we can take it slow — one small topic or just a couple of questions. What's weighing on you most?</p>`;
  }
  if (shortSocial && confirm.some(t => q === t || q.includes(t))) {
    return ka
      ? `<p><span class="chat-label">კოუჩი</span></p><p>კარგი 👍 გინდა გავაგრძელოთ სწავლა, თუ უბრალოდ სასაუბროდ ხარ?</p>`
      : `<p><span class="chat-label">Coach</span></p><p>Alright 👍 Do you want to keep studying, or are you just here to chat?</p>`;
  }

  // For normal conversational (non-study) messages, reply conversationally.
  if (!hasStudyQuestion && q.length <= 140) {
    return ka
      ? `<p><span class="chat-label">კოუჩი</span></p><p>გასაგებია. მინდა კარგად გავიგო — ცოტა უფრო დაწვრილებით მომიყევი? ${raw ? `შენ თქვი: “${escapeHTML(raw)}”.` : ''}</p>`
      : `<p><span class="chat-label">Coach</span></p><p>I hear you. Tell me a bit more so I can understand. ${raw ? `You said: “${escapeHTML(raw)}”.` : ''}</p>`;
  }

  // For longer non-study text, be conversational but helpful.
  if (!hasStudyQuestion) {
    return ka
      ? `<p><span class="chat-label">კოუჩი</span></p><p>მადლობა, რომ გაიზიარე. რას ფიქრობ ამაზე? თუ გინდა, შემიძლია ამაზეც მოგიწყვო აზრი ან დავუკავშიროთ ბიოლოგია/ქიმიის თემას.</p>`
      : `<p><span class="chat-label">Coach</span></p><p>Thanks for sharing that. What do you think about it? If you want, I can respond to it or connect it to a biology/chemistry topic.</p>`;
  }

  return null;
}

function generateCoachReply(userText) {
  const q = (userText || '').toLowerCase();
  const role = getRole();
  const overall = overallMastery();
  const { weakest, strongest } = getStrongestWeakest();
  const explored = (typeof getExploredOrgans === 'function' ? getExploredOrgans() : []).slice(0,5);
  const exploredHtml = explored.length ? `<div style="margin-top:10px;padding:10px 12px;border:1px solid var(--line);border-radius:12px;background:var(--bg-soft,#f7faf9);"><div style="font-weight:700;margin-bottom:6px;">${getLang()==='ka' ? 'თქვენი 3D ანატომიის კვლევის მიხედვით' : 'Based on your 3D anatomy exploration'}</div><div style="color:var(--ink-muted);font-size:13px;">${getLang()==='ka' ? 'ბოლოს ნახული: ' : 'Recently explored: '}${explored.map(x=>escapeHTML(x.name)).join(', ')}.</div></div>` : '';
  const _withNotes = (html) => html + ((q.includes('plan')||q.includes('what should i study')||q.includes('next')||q.includes('anatomy')||q.includes('organ')||q.includes('3d')) ? exploredHtml : '');

  // 1) Check for question/explanation lookup (user references "question 1", "missed question", or pastes question text)
  const qMatch = findMentionedQuestion(q);
  if (qMatch) {
    return _withNotes(answerAboutQuestion(qMatch, q));
  }

  // 2) Topic improvement / weak spots
  if (q.includes('improve') || q.includes('weak') || q.includes('focus') || q.includes('what should i study') || q.includes('where to start') || q.includes('how should i start')) {
    return _withNotes(answerStudyAdvice(q));
  }

  // 3) Cardiac output / heart
  if (q.includes('cardiac output') || (q.includes('heart rate') && q.includes('formula')) || (q.includes('stroke volume') && q.includes('formula'))) {
    return _withNotes(`
      <p><span class="chat-label">Formula</span></p>
      <p><strong>Cardiac Output (CO) = Heart Rate (HR) × Stroke Volume (SV)</strong></p>
      <p>It tells you how much blood the heart pumps per minute. For example, HR = 75 bpm and SV = 70 mL/beat gives CO = 5250 mL/min = <strong>5.25 L/min</strong>.</p>
      <p><strong>When to use it:</strong> when you need to understand how the heart responds to exercise, dehydration, or illness. If HR rises but SV falls (e.g., low blood volume), CO may not increase as much as expected.</p>
      <p>Try this in the <strong>Heart Simulation</strong>: raise activity and lower hydration to see the trade-off.</p>
    `);
  }

  // 4) Pulmonary vein question
  if (q.includes('pulmonary vein') && (q.includes('oxygen') || q.includes('why'))) {
    return _withNotes(`
      <p><span class="chat-label">Anatomy</span></p>
      <p>The <strong>pulmonary veins</strong> are oxygenated because they carry blood <em>from the lungs back to the left atrium of the heart</em>.</p>
      <p>Most veins carry deoxygenated blood, but the pulmonary veins are the exception: the blood has just passed through the lung capillaries where it picked up oxygen and released CO₂.</p>
      <p><strong>Quick memory tip:</strong> arteries carry blood <em>away</em> from the heart, veins carry blood <em>toward</em> the heart. The oxygenation depends on whether the blood is coming from the lungs or going to the body.</p>
    `);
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
    return _withNotes(answerSimulationQuestion(q));
  }

  // 8) Formula lookup
  const formulaMatch = findFormulaMatch(q);
  if (formulaMatch) {
    return _withNotes(answerAboutFormula(formulaMatch));
  }

  // 9) Test / score
  if (q.includes('score') || q.includes('result') || q.includes('test') || q.includes('how did i do')) {
    return _withNotes(answerScoreQuestion());
  }

  // 10) DNA / RNA / transcription / translation
  if (q.includes('dna') || q.includes('rna') || q.includes('transcription') || q.includes('translation') || q.includes('codon') || q.includes('mrna')) {
    return _withNotes(`
      <p><span class="chat-label">Molecular Biology</span></p>
      <p><strong>DNA → RNA → Protein</strong> is the central flow of genetic information.</p>
      <ul>
        <li><strong>Transcription</strong> (nucleus): DNA template is copied into mRNA. Base pairing: A→U, T→A, C→G, G→C.</li>
        <li><strong>Translation</strong> (ribosome): mRNA codons (3 bases) are read to assemble amino acids into a protein. AUG is the usual start codon.</li>
      </ul>
      <p>Example: DNA template 3'-TAC GGA TCA-5' becomes mRNA 5'-AUG CCU AGU-3'.</p>
      <p>If you want, ask me about a specific DNA sequence and I'll walk you through the mRNA result.</p>
    `);
  }

  // 11) Enzyme
  if (q.includes('enzyme') || q.includes('denature') || q.includes('active site')) {
    return _withNotes(`
      <p><span class="chat-label">Biology</span></p>
      <p>Enzymes are biological catalysts. Their <strong>active site</strong> shape determines which substrate they can bind (like a specific fit).</p>
      <p><strong>Temperature and pH</strong> affect enzyme activity. Too hot or the wrong pH can <strong>denature</strong> the enzyme (change its shape), so the substrate no longer fits well and the reaction slows down.</p>
      <p>See this in action in the <strong>Digestion simulation</strong> by changing stomach pH — pepsin works best around pH 1.5–2.5.</p>
    `);
  }

  return null;
}

function shouldWebSearch(text) {
  const q = (text || '').toLowerCase().trim();
  if (!q) return false;
  if (/^(search|google|web)\b/.test(q)) return true;
  return /(search|look up|look it up|find online|on the web|internet|latest|news|who is|what happened|current|price|მოძებნე|ინტერნეტში|ვებში|გუგლ)/.test(q);
}

function handleChatSend() {
  const input = $('chatInput');
  const text = input.value.trim();
  if (!text) return;
  chatHistory.push({ from: 'user', text: `<p>${escapeHTML(text)}</p>` });
  input.value = '';

  const local = localChatReply(text);
  if (local) {
    chatHistory.push({ from: 'coach', text: local });
    renderChat();
    return;
  }

  const localAnswer = generateCoachReply(text);
  const forceWeb = shouldWebSearch(text);
  if (localAnswer && !forceWeb) {
    chatHistory.push({ from: 'coach', text: localAnswer });
    renderChat();
    return;
  }

  const ka = getLang() === 'ka';
  const resultIndex = chatHistory.length;
  chatHistory.push({
    from: 'coach',
    text: `<p><span class="chat-label">${ka ? 'ვებ ძიება' : 'Web search'}</span></p><p class="chat-searching">${ka ? 'ვებში ვეძებთ…' : 'Searching the web…'}</p>`
  });
  renderChat();

  performWebSearch(text).then(results => {
    if (chatHistory[resultIndex]) {
      if (results && results.length) {
        chatHistory[resultIndex] = { from: 'coach', text: webResultsHtml(text, results) };
      } else if (localAnswer) {
        chatHistory[resultIndex] = { from: 'coach', text: localAnswer };
      } else {
        chatHistory[resultIndex] = { from: 'coach', text: fallbackAnswer(text) };
      }
      renderChat();
    }
  });
}

function generateCoachReply(userText) {
  const q = (userText || '').toLowerCase();
  const role = getRole();
  const overall = overallMastery();
  const { weakest, strongest } = getStrongestWeakest();
  const explored = (typeof getExploredOrgans === 'function' ? getExploredOrgans() : []).slice(0,5);
  const exploredHtml = explored.length ? `<div style="margin-top:10px;padding:10px 12px;border:1px solid var(--line);border-radius:12px;background:var(--bg-soft,#f7faf9);"><div style="font-weight:700;margin-bottom:6px;">${getLang()==='ka' ? 'თქვენი 3D ანატომიის კვლევის მიხედვით' : 'Based on your 3D anatomy exploration'}</div><div style="color:var(--ink-muted);font-size:13px;">${getLang()==='ka' ? 'ბოლოს ნახული: ' : 'Recently explored: '}${explored.map(x=>escapeHTML(x.name)).join(', ')}.</div></div>` : '';
  const _withNotes = (html) => html + ((q.includes('plan')||q.includes('what should i study')||q.includes('next')||q.includes('anatomy')||q.includes('organ')||q.includes('3d')) ? exploredHtml : '');

  // Explicit web search request
  if (q.startsWith('search ') || q.startsWith('google ') || q.startsWith('web ') || q.includes('search in browser') || q.includes('search the web') || q.includes('look it up') || q.includes('მოძებნე') || q.includes('ინტერნეტში') || q.includes('გუგლი')) {
    const raw = (userText || '').replace(/^(search|google|web)\s*[:\-]?\s*/i,'').trim() || (userText || '').trim();
    return fallbackAnswer(raw);
  }

  // 1) Check for question/explanation lookup (user references "question 1", "missed question", or pastes question text)
  const qMatch = findMentionedQuestion(q);
  if (qMatch) {
    return _withNotes(answerAboutQuestion(qMatch, q));
  }

  // 2) Topic improvement / weak spots
  if (q.includes('improve') || q.includes('weak') || q.includes('focus') || q.includes('what should i study') || q.includes('where to start') || q.includes('how should i start')) {
    return _withNotes(answerStudyAdvice(q));
  }

  // 3) Cardiac output / heart
  if (q.includes('cardiac output') || (q.includes('heart rate') && q.includes('formula')) || (q.includes('stroke volume') && q.includes('formula'))) {
    return _withNotes(`
      <p><span class="chat-label">Formula</span></p>
      <p><strong>Cardiac Output (CO) = Heart Rate (HR) × Stroke Volume (SV)</strong></p>
      <p>It tells you how much blood the heart pumps per minute. For example, HR = 75 bpm and SV = 70 mL/beat gives CO = 5250 mL/min = <strong>5.25 L/min</strong>.</p>
      <p><strong>When to use it:</strong> when you need to understand how the heart responds to exercise, dehydration, or illness. If HR rises but SV falls (e.g., low blood volume), CO may not increase as much as expected.</p>
      <p>Try this in the <strong>Heart Simulation</strong>: raise activity and lower hydration to see the trade-off.</p>
    `);
  }

  // 4) Pulmonary vein question
  if (q.includes('pulmonary vein') && (q.includes('oxygen') || q.includes('why'))) {
    return _withNotes(`
      <p><span class="chat-label">Anatomy</span></p>
      <p>The <strong>pulmonary veins</strong> are oxygenated because they carry blood <em>from the lungs back to the left atrium of the heart</em>.</p>
      <p>Most veins carry deoxygenated blood, but the pulmonary veins are the exception: the blood has just passed through the lung capillaries where it picked up oxygen and released CO₂.</p>
      <p><strong>Quick memory tip:</strong> arteries carry blood <em>away</em> from the heart, veins carry blood <em>toward</em> the heart. The oxygenation depends on whether the blood is coming from the lungs or going to the body.</p>
    `);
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
    return _withNotes(answerSimulationQuestion(q));
  }

  // 8) Formula lookup
  const formulaMatch = findFormulaMatch(q);
  if (formulaMatch) {
    return _withNotes(answerAboutFormula(formulaMatch));
  }

  // 9) Test / score
  if (q.includes('score') || q.includes('result') || q.includes('test') || q.includes('how did i do')) {
    return _withNotes(answerScoreQuestion());
  }

  // 10) DNA / RNA / transcription / translation
  if (q.includes('dna') || q.includes('rna') || q.includes('transcription') || q.includes('translation') || q.includes('codon') || q.includes('mrna')) {
    return _withNotes(`
      <p><span class="chat-label">Molecular Biology</span></p>
      <p><strong>DNA → RNA → Protein</strong> is the central flow of genetic information.</p>
      <ul>
        <li><strong>Transcription</strong> (nucleus): DNA template is copied into mRNA. Base pairing: A→U, T→A, C→G, G→C.</li>
        <li><strong>Translation</strong> (ribosome): mRNA codons (3 bases) are read to assemble amino acids into a protein. AUG is the usual start codon.</li>
      </ul>
      <p>Example: DNA template 3'-TAC GGA TCA-5' becomes mRNA 5'-AUG CCU AGU-3'.</p>
      <p>If you want, ask me about a specific DNA sequence and I'll walk you through the mRNA result.</p>
    `);
  }

  // 11) Enzyme
  if (q.includes('enzyme') || q.includes('denature') || q.includes('active site')) {
    return _withNotes(`
      <p><span class="chat-label">Biology</span></p>
      <p>Enzymes are biological catalysts. Their <strong>active site</strong> shape determines which substrate they can bind (like a specific fit).</p>
      <p><strong>Temperature and pH</strong> affect enzyme activity. Too hot or the wrong pH can <strong>denature</strong> the enzyme (change its shape), so the substrate no longer fits well and the reaction slows down.</p>
      <p>See this in action in the <strong>Digestion simulation</strong> by changing stomach pH — pepsin works best around pH 1.5–2.5.</p>
    `);
  }

  // Fallback
  return _withNotes(fallbackAnswer(q));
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
  const raw = (q || '').trim();
  const query = encodeURIComponent(raw);
  const google = `https://www.google.com/search?q=${query}`;
  const ddg = `https://duckduckgo.com/?q=${query}`;
  const ka = getLang() === 'ka';
  const label = ka ? 'კოუჩი' : 'Coach';
  const msg = ka
    ? `კარგი კითხვაა. ამ თემაზე ზუსტი ლოკალური პასუხი ახლა ჩემს ბაზაში არ მაქვს, მაგრამ შემიძლია ვებში მოვიძებო: <strong>${escapeHTML(raw)}</strong>.`
    : `Good question. I don't have a detailed local answer for that in my built-in notes, but I can look it up on the web for you: <strong>${escapeHTML(raw)}</strong>.`;
  const hint = ka
    ? 'თუ გინდა, შემიძლია ამავე თემის დაკავშირება ანატომიასთან, ფორმულასთან ან ტესტთანაც.'
    : 'If you want, I can also connect this to anatomy, formulas, simulations, or a practice test in the app.';
  return `
    <p><span class="chat-label">${label}</span></p>
    <p>${msg}</p>
    <p><a href="${google}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">${ka ? 'ვებში მოძებნა' : 'Search the web'}</a> <a href="${ddg}" target="_blank" rel="noopener" class="btn btn-ghost btn-sm" style="margin-left:8px;">DuckDuckGo</a></p>
    <p style="margin-top:8px;color:var(--ink-muted);font-size:13px;">${hint}</p>
  `;
}

/* ============================================
   PRICING / PLANS (demo, 1-month subscriptions)
   ============================================ */
const PLAN_PRICES = { free: 0, pro: 5, ultra: 10 };

function renderPricing() {
  const current = state.plan || 'free';
  $all('.pricing-card[data-plan]').forEach(card => {
    const isCurrent = card.dataset.plan === current;
    card.classList.toggle('is-current', isCurrent);
    const cur = card.querySelector('.pricing-current');
    if (cur) cur.style.display = isCurrent ? '' : 'none';
    const btn = card.querySelector('[data-select-plan]');
    if (btn) {
      btn.textContent = t(isCurrent ? 'pricing.selected' : 'pricing.choose');
      btn.classList.toggle('active', isCurrent);
    }
  });
}

function initPricing() {
  $all('[data-select-plan]').forEach(btn => {
    if (btn.dataset.bound) return;
    btn.dataset.bound = '1';
    btn.addEventListener('click', () => {
      const plan = btn.getAttribute('data-select-plan');
      if (!Object.prototype.hasOwnProperty.call(PLAN_PRICES, plan)) return;
      state.plan = plan;
      saveState();
      renderPricing();
      const name = t('pricing.' + plan + '.name');
      const price = PLAN_PRICES[plan];
      showToast(state.lang === 'ka'
        ? `არჩეული გეგმა: ${name} · ${price} ლარი/თვე (დემო)`
        : `Plan selected: ${name} · ${price} GEL/month (demo)`);
    });
  });
  renderPricing();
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
  initPricing();
  initKeyboard();

  // If no role, set default focus banner
  if (!state.role) {
    applyDefaultFocusBanner();
    $('planRoleTag').textContent = state.lang==='ka' ? 'პერსონალური გეგმა' : 'Personalized plan';
  }

  // 3D anatomy (module initializes itself; keep hook safe)
  if (window.Anatomy3D && typeof window.Anatomy3D.init === 'function') window.Anatomy3D.init();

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
    'tests.count15': '15 questions', 'tests.count20': '20 questions', 'tests.count30': '30 questions', 'tests.count40': '40 questions (max)',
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
    'coach.chatTitle': 'Web Search Coach', 'coach.chatSub': 'Ask anything — the coach searches the web and shows real results.', 'coach.ready': 'Online',
    'coach.chatPlaceholder': "Ask anything... (e.g., 'Why is the pulmonary vein oxygenated?')",
    'coach.disclaimer': "The coach searches the web for every message and shows sourced results. Verify important information, and for medical questions consult a qualified professional.",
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
    'nav.anatomy3d': '3D Anatomy',
    'nav.pricing': 'Plans',
    'pricing.eyebrow': 'Simple, transparent pricing',
    'pricing.title1': 'Choose your', 'pricing.title2': 'plan',
    'pricing.lead': 'Start for free and upgrade anytime. Every plan is a 1-month subscription — cancel whenever you like.',
    'pricing.currency': 'GEL', 'pricing.period': 'per month · 1-month subscription',
    'pricing.popular': 'Most popular', 'pricing.current': 'Current plan',
    'pricing.choose': 'Choose plan', 'pricing.selected': 'Current plan',
    'pricing.free.name': 'Free', 'pricing.pro.name': 'Pro', 'pricing.ultra.name': 'Ultra',
    'pricing.free.desc': 'Everything you need to explore and start learning.',
    'pricing.pro.desc': 'More tools, deeper practice, and web-powered answers.',
    'pricing.ultra.desc': 'The complete experience with every module unlocked.',
    'pricing.feat.sim': 'All organ simulations', 'pricing.feat.anatomy': '3D anatomy viewer',
    'pricing.feat.tests': 'Practice tests & formulas', 'pricing.feat.progress': 'Local progress tracking',
    'pricing.feat.allfree': 'Everything in Free', 'pricing.feat.webcoach': 'Web-search AI coach',
    'pricing.feat.timed': 'Unlimited timed tests', 'pricing.feat.plans': 'Detailed study plans',
    'pricing.feat.full3d': 'Full 3D anatomy library', 'pricing.feat.allpro': 'Everything in Pro',
    'pricing.feat.priority': 'Priority web search & deeper explanations',
    'pricing.feat.allsims': 'All 60+ organ simulations unlocked',
    'pricing.feat.export': 'Export progress reports', 'pricing.feat.early': 'Early access to new modules',
    'pricing.note': 'Demo plans: selecting a plan saves it locally in this browser. No payment is collected.',
    'a3d.eyebrow': 'Human anatomy in 3D',
    'a3d.title1': '3D Human Anatomy &',
    'a3d.title2': 'Organ Simulation',
    'a3d.lead': 'Explore male and female anatomy in an interactive 3D model. Click any structure or search to inspect it and run a physiology simulation with real-time readouts.',
    'a3d.browserTitle': 'Structures & systems',
    'a3d.browserSub': 'Search or filter, then click to focus and simulate.',
    'admin.eyebrow': 'Management', 'admin.title1': 'Admin', 'admin.title2': 'Panel',
    'admin.lead': 'Manage local user accounts, view learning progress, and maintain the demo platform. This data is stored locally in this browser.',
    'admin.usersTitle': 'Users', 'admin.usersSub': 'Registered accounts on this device.',
    'admin.accountTitle': 'Current account', 'admin.accountSub': 'Your signed-in account details.',
    'admin.thName': 'Name', 'admin.thEmail': 'Email', 'admin.thRole': 'Role', 'admin.thTests': 'Tests', 'admin.thMastery': 'Mastery', 'admin.thActions': 'Actions',
    'admin.noUsers': 'No users found.', 'admin.delete': 'Delete', 'admin.reset': 'Reset progress', 'admin.you': 'You', 'admin.admin': 'Admin',
    'admin.confirmDelete': 'Delete this user account? This cannot be undone.', 'admin.confirmReset': 'Reset this user\'s progress?',
    'a3d.viewerTitle':'Interactive 3D Model','a3d.viewerSub':'Rotate, zoom, pan. Click a structure to inspect it.',
    'a3d.jumpPlaceholder':'Jump to a structure…',
    'a3d.prev':'Previous structure','a3d.next':'Next structure',
    'a3d.selectStructure':'Select a structure','a3d.selectStructureSub':'Click any structure in the 3D model or use the search above to inspect it and run a physiology simulation.',
    'a3d.controlsPlaceholder':'Select a structure to see its simulation controls.','a3d.noStructure':'No structure selected.',
    'a3d.explainPlaceholder':'Select a structure to see the explanation.','a3d.hoverPlaceholder':'Hover over a structure…',
    'a3d.tip':'Tip: click a structure to select it. Use mouse wheel / pinch to zoom, drag to rotate. Use ','a3d.tip2':' to focus on the selected system.',
    'a3d.sexMale':'Male','a3d.sexFemale':'Female',
    'a3d.photo':'Photo','a3d.photoOn':'Photo on','a3d.photoOff':'Photo off','a3d.photoUnavailable':'Photo unavailable',
    'a3d.resetView':'Reset view','a3d.isolate':'Isolate','a3d.showAll':'Show all',
    'a3d.opacity':'X-ray / opacity','a3d.explode':'Explode layers','a3d.autoRotate':'Auto-rotate',
    'a3d.layers':'Layers:','a3d.layerSkin':'Skin','a3d.layerBones':'Skeleton','a3d.layerOrgans':'Organs','a3d.layerVessels':'Vessels/Nerves','a3d.layerNote':'Toggle anatomical layers',
    'a3d.maleModel':'Male model','a3d.femaleModel':'Female model',
    'a3d.canvasHint':'Drag to rotate · Scroll to zoom · Right-drag to pan · Click to select',
    'a3d.selectedLabel':'Selected:','a3d.none':'None',
    'a3d.browserSub':'Search or filter, then click to focus and simulate.',
    'a3d.searchPlaceholder':'Search organ or structure (e.g. heart, alveoli, femur)...',
    'a3d.searchHint':'Search an organ, system, or body region — each result shows where it is and focuses the model.',
    'a3d.allSystems':'All systems',
    'a3d.sys.nervous':'Nervous & Sense Organs','a3d.sys.digestive':'Digestive','a3d.sys.respiratory':'Respiratory','a3d.sys.cardiovascular':'Cardiovascular','a3d.sys.immune':'Immune & Lymphatic','a3d.sys.endocrine':'Endocrine','a3d.sys.urinary':'Urinary / Excretory','a3d.sys.reproductive':'Reproductive','a3d.sys.integumentary':'Integumentary & Musculoskeletal','a3d.sys.skeletal':'Skeletal','a3d.sys.muscular':'Muscular','a3d.sys.circulatory':'Circulatory & Lymphatic','a3d.sys.lymphatic':'Lymphatic','a3d.sys.sensory':'Sensory','a3d.sys.musculoskeletal':'Musculoskeletal',
    'a3d.detailSystem':'System','a3d.detailSelect':'Select a structure',
    'a3d.detailDesc':'Click a structure in the 3D model or the list to see its anatomy, function, and a live physiological simulation.',
    'a3d.ready':'Ready','a3d.location':'Location','a3d.keyFunction':'Key function','a3d.clinicalNote':'Clinical/learning note',
    'a3d.controlsTitle':'Physiological controls','a3d.readoutsTitle':'Real-time readouts','a3d.readoutsSub':'Values update as you change physiological parameters.',
    'a3d.explainEmpty':'Select a structure to see a step-by-step physiological explanation.',
    'a3d.loading':'Loading 3D anatomy…','a3d.loadingHint':'Place real .glb models in ./models/ (see models/README.txt).',
    'a3d.tipLabel':'Tip:','a3d.tip':'Click any organ or bone to focus the camera, see its function, and run its physiology simulation. Use Explode layers to separate systems, or Isolate to study one structure.',
    'a3d.notFoundTitle':'Real 3D model not found — showing 3D human reference anatomy',
    'a3d.notFoundBody':'To display a scan-level human body, place a model file at','a3d.notFoundBody2':'or',
    'a3d.notFoundBody3':'Drop files in ./models/ (see models/README.txt). Optional organ models: ./models/organs/<structure-id>.glb.',
    'a3d.notFoundFooter':'A smooth, human-proportioned 3D reference body with anatomically placed organs is shown. Search, hover/click selection, layers, X-ray, explode, isolate, and physiology simulations remain fully interactive.',
    'a3d.structures':'structures','a3d.structure':'structure','a3d.hoverHint':'Hover a structure','a3d.selected':'Selected'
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
    'tests.count15': '15 კითხვა', 'tests.count20': '20 კითხვა', 'tests.count30': '30 კითხვა', 'tests.count40': '40 კითხვა (მაქსიმუმი)',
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
    'coach.chatTitle': 'ვებ-ძიების მწვრთნელი', 'coach.chatSub': 'იკითხე რამე — მწვრთნელი ეძებს ვებში და აჩვენებს ნამდვილ შედეგებს.', 'coach.ready': 'ონლაინ',
    'coach.chatPlaceholder': "იკითხე რამე... (მაგ.: 'რატომ არის ფილტვის ვენა ჟანგბადით მდიდარი?')",
    'coach.disclaimer': "მწვრთნელი ყოველ შეტყობინებაზე ეძებს ვებში და აჩვენებს წყაროიან შედეგებს. მნიშვნელოვანი ინფორმაცია გადაამოწმე; სამედიცინო საკითხებზე მიმართე სპეციალისტს.",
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
    'nav.anatomy3d': '3D ანატომია',
    'nav.pricing': 'გეგმები',
    'pricing.eyebrow': 'მარტივი და გამჭვირვალე ფასები',
    'pricing.title1': 'აირჩიე შენი', 'pricing.title2': 'გეგმა',
    'pricing.lead': 'დაიწყე უფასოდ და განაახლე ნებისმიერ დროს. ყოველი გეგმა 1-თვიანი გამოწერაა — გააუქმე როცა გინდა.',
    'pricing.currency': 'ლარი', 'pricing.period': 'თვეში · 1-თვიანი გამოწერა',
    'pricing.popular': 'ყველაზე პოპულარული', 'pricing.current': 'მიმდინარე გეგმა',
    'pricing.choose': 'გეგმის არჩევა', 'pricing.selected': 'მიმდინარე გეგმა',
    'pricing.free.name': 'უფასო', 'pricing.pro.name': 'პრო', 'pricing.ultra.name': 'ულტრა',
    'pricing.free.desc': 'ყველაფერი, რაც გჭირდება დასაწყებად და სასწავლად.',
    'pricing.pro.desc': 'მეტი ხელსაწყო, ღრმა პრაქტიკა და ვებ-ძიებაზე დაფუძნებული პასუხები.',
    'pricing.ultra.desc': 'სრული გამოცდილება ყველა მოდულის განბლოკვით.',
    'pricing.feat.sim': 'ყველა ორგანოს სიმულაცია', 'pricing.feat.anatomy': '3D ანატომიის ვიუერი',
    'pricing.feat.tests': 'სავარჯიშო ტესტები და ფორმულები', 'pricing.feat.progress': 'ლოკალური პროგრესის თვალყურება',
    'pricing.feat.allfree': 'ყველაფერი უფასო გეგმიდან', 'pricing.feat.webcoach': 'ვებ-ძიების AI მწვრთნელი',
    'pricing.feat.timed': 'შეუზღუდავი დროიანი ტესტები', 'pricing.feat.plans': 'დეტალური სასწავლო გეგმები',
    'pricing.feat.full3d': 'სრული 3D ანატომიის ბიბლიოთეკა', 'pricing.feat.allpro': 'ყველაფერი პრო გეგმიდან',
    'pricing.feat.priority': 'პრიორიტეტული ვებ-ძიება და ღრმა ახსნები',
    'pricing.feat.allsims': '60+ ორგანოს სიმულაციის განბლოკვა',
    'pricing.feat.export': 'პროგრესის ანგარიშების ექსპორტი', 'pricing.feat.early': 'ახალ მოდულებზე ადრეული წვდომა',
    'pricing.note': 'დემო გეგმები: არჩევა ინახება ამ ბრაუზერში. გადახდა არ ხდება.',
    'a3d.eyebrow': 'ადამიანის ანატომია 3D-ში',
    'a3d.title1': '3D ადამიანის ანატომია და',
    'a3d.title2': 'ორგანოს სიმულაცია',
    'a3d.lead': 'გამოიკვლიე მამაკაცის და ქალის ანატომია ინტერაქტიულ 3D მოდელში. დააჭირე სტრუქტურას ან მოძებნე, რომ ნახო დეტალები და გაუშვა ფიზიოლოგიური სიმულაცია.',
    'a3d.browserTitle': 'სტრუქტურები და სისტემები',
    'a3d.browserSub': 'მოძებნე ან გაფილტრე, შემდეგ დააჭირე ფოკუსირებისა და სიმულაციისთვის.',
    'admin.eyebrow': 'მართვა', 'admin.title1': 'ადმინის', 'admin.title2': 'პანელი',
    'admin.lead': 'მართე მომხმარებლები, ნახე პროგრესი და ადმინისტრირე დემო პლატფორმა. მონაცემები ინახება ამ ბრაუზერში ლოკალურად.',
    'admin.usersTitle': 'მომხმარებლები', 'admin.usersSub': 'ამ მოწყობილობაზე რეგისტრირებული ანგარიშები.',
    'admin.accountTitle': 'მიმდინარე ანგარიში', 'admin.accountSub': 'შენი ანგარიშის დეტალები.',
    'admin.thName': 'სახელი', 'admin.thEmail': 'ელ. ფოსტა', 'admin.thRole': 'როლი', 'admin.thTests': 'ტესტები', 'admin.thMastery': 'ოსტატობა', 'admin.thActions': 'მოქმედებები',
    'admin.noUsers': 'მომხმარებლები არ არის.', 'admin.delete': 'წაშლა', 'admin.reset': 'პროგრესის განულება', 'admin.you': 'შენ', 'admin.admin': 'ადმინი',
    'admin.confirmDelete': 'წავშალო ეს ანგარიში? ამის გაუქმება შეუძლებელია.', 'admin.confirmReset': 'განვულო ამ მომხმარებლის პროგრესი?',
    'a3d.viewerTitle':'ინტერაქტიული 3D მოდელი','a3d.viewerSub':'დაატრიალე, დააზუმე, გადაიტანე. სტრუქტურის დასანახად დააჭირე.',
    'a3d.jumpPlaceholder':'გადადით სტრუქტურაზე…',
    'a3d.prev':'წინა სტრუქტურა','a3d.next':'შემდეგი სტრუქტურა',
    'a3d.selectStructure':'აირჩიეთ სტრუქტურა','a3d.selectStructureSub':'დააჭირე ნებისმიერ სტრუქტურას 3D მოდელზე ან გამოიყენე ძიება, რათა ნახო ინფორმაცია და გაუშვა ფიზიოლოგიური სიმულაცია.',
    'a3d.controlsPlaceholder':'აირჩიეთ სტრუქტურა სიმულაციის სამართავების სანახავად.','a3d.noStructure':'სტრუქტურა არჩეული არ არის.',
    'a3d.explainPlaceholder':'აირჩიეთ სტრუქტურა ახსნის სანახავად.','a3d.hoverPlaceholder':'მიუახლოვდი კურსორი სტრუქტურას…',
    'a3d.tip':'რჩევა: დააჭირე სტრუქტურას ასარჩევად. ზუმისთვის გამოიყენე ბორბალი/პინჩი, ბრუნვისთვის — გადათრევა. გამოიყენე ','a3d.tip2':' არჩეული სისტემის გამოსაყოფად.',
    'a3d.sexMale':'მამრობითი','a3d.sexFemale':'მდედრობითი',
    'a3d.photo':'ფოტო','a3d.photoOn':'ფოტო ჩართულია','a3d.photoOff':'ფოტო გამორთულია','a3d.photoUnavailable':'ფოტო მიუწვდომელია',
    'a3d.resetView':'ხედის გადატვირთვა','a3d.isolate':'იზოლირება','a3d.showAll':'ყველას ჩვენება',
    'a3d.opacity':'რენტგენი / გამჭვირვალობა','a3d.explode':'ფენების დაშლა','a3d.autoRotate':'ავტო-ბრუნვა',
    'a3d.layers':'ფენები:','a3d.layerSkin':'კანი','a3d.layerBones':'ჩონჩხი','a3d.layerOrgans':'ორგანოები','a3d.layerVessels':'სისხლძარღვები/ნერვები','a3d.layerNote':'ანატომიური ფენების ჩართვა/გამორთვა',
    'a3d.maleModel':'მამაკაცის მოდელი','a3d.femaleModel':'ქალის მოდელი',
    'a3d.canvasHint':'გადაათრიე დასატრიალებლად · დაასკროლე დასაზუმებლად · მარჯვენა ღილაკით გადაიტანე · დააჭირე ასარჩევად',
    'a3d.selectedLabel':'არჩეული:','a3d.none':'არცერთი',
    'a3d.browserSub':'მოძებნე ან გაფილტრე, შემდეგ დააჭირე ფოკუსირებისა და სიმულაციისთვის.',
    'a3d.searchPlaceholder':'მოძებნე ორგანო ან სტრუქტურა (მაგ. გული, ალვეოლები, ბარძაყის ძვალი)...',
    'a3d.searchHint':'მოძებნე ორგანო, სისტემა ან სხეულის არე — ყოველი შედეგი აჩვენებს მდებარეობას და აფოკუსებს მოდელს.',
    'a3d.allSystems':'ყველა სისტემა',
    'a3d.sys.nervous':'ნერვული სისტემა და გრძნობის ორგანოები','a3d.sys.digestive':'საჭმლის მომნელებელი','a3d.sys.respiratory':'სასუნთქი','a3d.sys.cardiovascular':'გულ-სისხლძარღვთა','a3d.sys.immune':'იმუნური და ლიმფური','a3d.sys.endocrine':'ენდოკრინული','a3d.sys.urinary':'შარდ-სასქესო / გამომყოფი','a3d.sys.reproductive':'რეპროდუქციული','a3d.sys.integumentary':'კანი და ჩონჩხ-კუნთოვანი','a3d.sys.skeletal':'ჩონჩხი','a3d.sys.muscular':'კუნთოვანი','a3d.sys.circulatory':'სისხლძარღვთა და ლიმფური','a3d.sys.lymphatic':'ლიმფური','a3d.sys.sensory':'გრძნობის ორგანოები','a3d.sys.musculoskeletal':'ჩონჩხ-კუნთოვანი',
    'a3d.detailSystem':'სისტემა','a3d.detailSelect':'აირჩიე სტრუქტურა',
    'a3d.detailDesc':'დააჭირე სტრუქტურას 3D მოდელზე ან სიაში, რომ ნახო ანატომია, ფუნქცია და ცოცხალი ფიზიოლოგიური სიმულაცია.',
    'a3d.ready':'მზადაა','a3d.location':'მდებარეობა','a3d.keyFunction':'ძირითადი ფუნქცია','a3d.clinicalNote':'კლინიკური/სასწავლო შენიშვნა',
    'a3d.controlsTitle':'ფიზიოლოგიური კონტროლები','a3d.readoutsTitle':'რეალურ დროში მაჩვენებლები','a3d.readoutsSub':'მაჩვენებლები იცვლება პარამეტრების შეცვლისას.',
    'a3d.explainEmpty':'აირჩიე სტრუქტურა, რომ ნახო ეტაპობრივი ფიზიოლოგიური ახსნა.',
    'a3d.loading':'3D ანატომია იტვირთება…','a3d.loadingHint':'განათავსე რეალური .glb მოდელები ./models/ საქაღალდეში (ნახე models/README.txt).',
    'a3d.tipLabel':'რჩევა:','a3d.tip':'დააჭირე ორგანოს ან ძვალს კამერის ფოკუსირებისთვის, ფუნქციის სანახავად და ფიზიოლოგიური სიმულაციისთვის. გამოიყენე ფენების დაშლა ან იზოლირება.',
    'a3d.notFoundTitle':'რეალური 3D მოდელი ვერ მოიძებნა — ნაჩვენებია 3D ადამიანის საცნობარო მოდელი',
    'a3d.notFoundBody':'სკანირების დონის რეალური სხეულისთვის განათავსე ფაილი',
    'a3d.notFoundBody2':'ან',
    'a3d.notFoundBody3':'ფაილები ჩააგდე ./models/-ში (ნახე models/README.txt). სურვილისამებრ ორგანოს მოდელები: ./models/organs/<structure-id>.glb.',
    'a3d.notFoundFooter':'ნაჩვენებია გლუვი 3D საცნობარო სხეული შერჩეული ორგანოებით. ძებნა, მონიშვნა, ფენები, რენტგენი, დაშლა, იზოლირება და ფიზიოლოგიური სიმულაციები მუშაობს.',
    'a3d.structures':'სტრუქტურა','a3d.structure':'სტრუქტურა','a3d.hoverHint':'მიუახლოვე სტრუქტურას','a3d.selected':'არჩეულია'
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
  $all('[data-i18n-aria]').forEach(el => {
    const key = el.getAttribute('data-i18n-aria');
    const val = t(key);
    if (val) el.setAttribute('aria-label', val);
  });
  window.ChemBioLabI18n = { t, lang: () => (state.lang || 'en') };
  window.dispatchEvent(new CustomEvent('chembio:langchange', { detail: { lang } }));
  if (typeof renderPricing === 'function') renderPricing();
  // update lang toggle active state
  $all('.lang-opt[data-lang]').forEach(el => {
    el.classList.toggle('active', el.dataset.lang === lang);
  });
  // refresh coach suggestions for language
  if (typeof renderSuggestions === 'function' && $('chatSuggestions')) {
    try { renderSuggestions(); } catch(e) {}
  }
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
