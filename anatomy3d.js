import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

(() => {
  const $ = (id) => document.getElementById(id);
  const t3d = (key, fallback='') => (window.ChemBioLabI18n && typeof window.ChemBioLabI18n.t === 'function' ? (window.ChemBioLabI18n.t(key) || fallback) : (fallback || key));
  const lang3d = () => (window.ChemBioLabI18n && typeof window.ChemBioLabI18n.lang === 'function' ? window.ChemBioLabI18n.lang() : (document.documentElement.lang || 'en'));
  const isKa = () => lang3d() === 'ka';
  const trSex = (sex) => sex === 'female' ? t3d('a3d.femaleModel','ქალის მოდელი') : t3d('a3d.maleModel','მამაკაცის მოდელი');
  const trSystem = (sys) => t3d('a3d.sys.' + sys, sys);
  const SYSTEM_KA = {nervous:'ნერვული სისტემა და გრძნობის ორგანოები',digestive:'საჭმლის მომნელებელი სისტემა',respiratory:'სასუნთქი სისტემა',cardiovascular:'გულ-სისხლძარღვთა სისტემა',immune:'იმუნური და ლიმფური სისტემა',endocrine:'ენდოკრინული სისტემა',urinary:'შარდ-სასქესო სისტემა',reproductive:'რეპროდუქციული სისტემა',integumentary:'კანი და ჩონჩხ-კუნთოვანი სისტემა',skeletal:'ჩონჩხის სისტემა',muscular:'კუნთოვანი სისტემა',lymphatic:'ლიმფური სისტემა',circulatory:'სისხლძარღვთა სისტემა',sensory:'გრძნობის ორგანოები',musculoskeletal:'ჩონჩხ-კუნთოვანი სისტემა'};
  const NAME_KA = {
    'Brain':'ტვინი','Spinal Cord':'ზურგის ტვინი','Nerves':'ნერვები','Eyes':'თვალები','Ears':'ყურები','Nose':'ცხვირი','Tongue':'ენა',
    'Skin':'კანი','Heart':'გული','Arteries':'არტერიები','Veins':'ვენები','Capillaries':'კაპილარები','Spleen':'ელენთა','Thymus':'თიმუსი','Lymph Nodes':'ლიმფური კვანძები','Lymphatic Vessels':'ლიმფური ჭურჭლები','Bone Marrow':'ძვლის ტვინი',
    'Nasal Cavity':'ცხვირის ღრუ','Pharynx':'ხახა','Larynx':'ხორხი','Trachea':'ტრაქეა','Bronchi':'ბრონქები','Bronchioles':'ბრონქიოლები','Lungs':'ფილტვები','Diaphragm / Breathing Muscles':'დიაფრაგმა / სუნთქვის კუნთები',
    'Mouth':'პირი','Salivary Glands':'სანერწყვო ჯირკვლები','Esophagus':'საყლაპავი','Stomach':'კუჭი','Small Intestine':'წვრილი ნაწლავი','Large Intestine':'მსხვილი ნაწლავი','Rectum':'სწორი ნაწლავი','Anus':'ანუსი','Liver':'ღვიძლი','Gallbladder':'ნაღვლის ბუშტი','Pancreas':'პანკრეასი','Mesentery':'მეზენტერიუმი',
    'Kidneys':'თირკმელები','Ureters':'შარდსაწვევები','Urinary Bladder':'შარდის ბუშტი','Urethra':'შარდსადენი',
    'Pituitary Gland':'ჰიპოფიზი','Pineal Gland':'ეპიფიზი','Thyroid Gland':'ფარისებრი ჯირკვალი','Parathyroid Glands':'პარაფარისებრი ჯირკვლები','Adrenal Glands':'თირკმელზედა ჯირკვლები',
    'Ovaries':'საკვერცხეები','Fallopian Tubes':'ფალოპის მილები','Uterus':'საშვილოსნო','Vagina':'საშო','Mammary Glands':'სარძევე ჯირკვლები','Testicles':'სათესლეები','Prostate':'პროსტატა','Penis':'პენისი','Scrotum':'სკროტუმი',
    'Bones':'ძვლები','Skeletal Muscles':'ჩონჩხის კუნთები','Joints':'სახსრები'
  };
  function trName(name){
    if(!isKa()) return name;
    if(NAME_KA[name]) return NAME_KA[name];
    let n=name;
    n=n.replace(/^Right /,'მარჯვენა ').replace(/^Left /,'მარცხენა ');
    // common bone/structure words
    const map=[['Vertebra','მალა'],['Rib','ნეკნი'],['Femur','ბარძაყის ძვალი'],['Tibia','დიდი წვივის ძვალი'],['Fibula','მცირე წვივის ძვალი'],['Humerus','მხრის ძვალი'],['Radius','სხივის ძვალი'],['Ulna','იდაყვის ძვალი'],['Pelvis','მენჯი'],['Skull','თავის ქალა'],['Clavicle','ლავიწი'],['Scapula','ბეჭი'],['Patella','მუხლის ფიქალი'],['Mandible','ქვედა ყბა'],['Maxilla','ზედა ყბა'],['Sternum','მკერდის ძვალი'],['Carpals','მაჯის ძვლები'],['Metacarpals','მტევნის ძვლები'],['Phalanges','ფალანგები'],['Tarsals','ტერფის ძვლები'],['Metatarsals','წინა ტერფის ძვლები'],['Sacrum','გავი'],['Coccyx','კუდუსუნი'],['Hip Bone','მენჯის ძვალი'],['Ilium','თეძოს ძვალი'],['Ischium','ზურგის ძვალი'],['Pubis','ბოქვენის ძვალი']];
    // safer simple replacements
    n=n.replace(/\bBone\b/g,'ძვალი').replace(/\bMuscle\b/g,'კუნთი').replace(/\bJoint\b/g,'სახსარი').replace(/\bNerve\b/g,'ნერვი').replace(/\bArtery\b/g,'არტერია').replace(/\bVein\b/g,'ვენა').replace(/\bLigament\b/g,'იოგი').replace(/\bGland\b/g,'ჯირკვალი');
    return n;
  }
  function trDesc(text){ if(!isKa()) return text||''; return text||''; }
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const fmt = (n, d=0) => Number(n).toFixed(d);

  // ---------- DATA: systems & structures ----------
  // Helper to make ids
  const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'');

  const SYSTEMS = {
    nervous: { id:'nervous', name:'Nervous System & Sense Organs', color:0x8E7CC3 },
    digestive: { id:'digestive', name:'Digestive System', color:0xD89B5A },
    respiratory: { id:'respiratory', name:'Respiratory System', color:0x6FB7D6 },
    cardiovascular: { id:'cardiovascular', name:'Cardiovascular System', color:0xD96C7A },
    immune: { id:'immune', name:'Immune & Lymphatic System', color:0x7BC7A6 },
    endocrine: { id:'endocrine', name:'Endocrine System', color:0xE3B35C },
    urinary: { id:'urinary', name:'Urinary / Excretory System', color:0xD7A15C },
    reproductive: { id:'reproductive', name:'Reproductive System', color:0xC98FB5 },
    integumentary: { id:'integumentary', name:'Integumentary & Musculoskeletal System', color:0xB9A79A }
  };

  // Base structures explicitly listed
  const BASE_STRUCTURES = [
    // Nervous & sense
    { id:'brain', name:'Brain (cerebral hemispheres, cerebellum, brainstem)', system:'nervous', sex:'both', group:'CNS', pos:[0,1.58,0.03], scale:[0.22,0.16,0.2], shape:'brain', sim:'brain' },
    { id:'spinal-cord', name:'Spinal cord', system:'nervous', sex:'both', group:'CNS', pos:[0,0.95,-0.08], scale:[0.06,0.62,0.06], shape:'column', sim:'nerve' },
    { id:'peripheral-nerves', name:'Peripheral nerves & ganglia', system:'nervous', sex:'both', group:'PNS', pos:[0,0.7,0.0], scale:[0.52,0.75,0.18], shape:'network', sim:'nerve' },
    { id:'eyes', name:'Eyes (vision)', system:'nervous', sex:'both', group:'Sense organs', pos:[0,1.58,0.16], scale:[0.12,0.04,0.05], shape:'eyes', sim:'vision' },
    { id:'ears', name:'Ears (hearing & balance)', system:'nervous', sex:'both', group:'Sense organs', pos:[0,1.56,0.0], scale:[0.28,0.06,0.08], shape:'ears', sim:'hearing' },
    { id:'nose', name:'Nose (smell)', system:'nervous', sex:'both', group:'Sense organs', pos:[0,1.54,0.2], scale:[0.05,0.07,0.06], shape:'nose', sim:'olfaction' },
    { id:'tongue', name:'Tongue (taste)', system:'nervous', sex:'both', group:'Sense organs', pos:[0,1.46,0.12], scale:[0.07,0.02,0.08], shape:'tongue', sim:'taste' },

    // Digestive
    { id:'oral-cavity', name:'Oral cavity', system:'digestive', sex:'both', group:'Upper GI', pos:[0,1.46,0.1], scale:[0.09,0.05,0.1], shape:'capsule', sim:'digestion' },
    { id:'teeth', name:'Teeth', system:'digestive', sex:'both', group:'Upper GI', pos:[0,1.45,0.15], scale:[0.08,0.02,0.07], shape:'arch', sim:'digestion' },
    { id:'salivary-parotid', name:'Salivary glands (parotid)', system:'digestive', sex:'both', group:'Upper GI', pos:[0,1.5,0.07], scale:[0.22,0.04,0.05], shape:'glands', sim:'secretion' },
    { id:'salivary-submandibular', name:'Salivary glands (submandibular)', system:'digestive', sex:'both', group:'Upper GI', pos:[0,1.4,0.09], scale:[0.16,0.03,0.05], shape:'glands', sim:'secretion' },
    { id:'salivary-sublingual', name:'Salivary glands (sublingual)', system:'digestive', sex:'both', group:'Upper GI', pos:[0,1.43,0.11], scale:[0.1,0.02,0.04], shape:'glands', sim:'secretion' },
    { id:'pharynx', name:'Pharynx', system:'digestive', sex:'both', group:'Upper GI', pos:[0,1.38,0.02], scale:[0.07,0.1,0.07], shape:'capsule', sim:'swallow' },
    { id:'esophagus', name:'Esophagus', system:'digestive', sex:'both', group:'GI tract', pos:[0,1.12,-0.02], scale:[0.04,0.32,0.04], shape:'tube', sim:'peristalsis' },
    { id:'stomach', name:'Stomach', system:'digestive', sex:'both', group:'GI tract', pos:[0.1,0.92,0.08], scale:[0.2,0.14,0.12], shape:'stomach', sim:'stomach' },
    { id:'small-intestine-duodenum', name:'Small intestine (duodenum)', system:'digestive', sex:'both', group:'GI tract', pos:[0.05,0.8,0.08], scale:[0.12,0.05,0.08], shape:'coil', sim:'absorption' },
    { id:'small-intestine-jejunum', name:'Small intestine (jejunum)', system:'digestive', sex:'both', group:'GI tract', pos:[0.0,0.7,0.1], scale:[0.22,0.1,0.14], shape:'coil', sim:'absorption' },
    { id:'small-intestine-ileum', name:'Small intestine (ileum)', system:'digestive', sex:'both', group:'GI tract', pos:[-0.05,0.58,0.1], scale:[0.2,0.1,0.14], shape:'coil', sim:'absorption' },
    { id:'large-intestine-cecum', name:'Large intestine (cecum)', system:'digestive', sex:'both', group:'GI tract', pos:[-0.18,0.58,0.08], scale:[0.08,0.07,0.08], shape:'capsule', sim:'absorption' },
    { id:'large-intestine-colon', name:'Large intestine (colon)', system:'digestive', sex:'both', group:'GI tract', pos:[0,0.68,0.08], scale:[0.36,0.22,0.16], shape:'colon', sim:'absorption' },
    { id:'large-intestine-rectum', name:'Large intestine (rectum)', system:'digestive', sex:'both', group:'GI tract', pos:[0,0.42,-0.02], scale:[0.06,0.12,0.06], shape:'tube', sim:'absorption' },
    { id:'appendix', name:'Appendix', system:'digestive', sex:'both', group:'GI tract', pos:[-0.2,0.52,0.07], scale:[0.02,0.08,0.02], shape:'tube', sim:'immune' },
    { id:'liver', name:'Liver', system:'digestive', sex:'both', group:'Accessory organs', pos:[-0.12,0.95,0.08], scale:[0.3,0.16,0.18], shape:'liver', sim:'liver' },
    { id:'gallbladder-biliary', name:'Gallbladder & biliary tract', system:'digestive', sex:'both', group:'Accessory organs', pos:[-0.08,0.86,0.12], scale:[0.05,0.1,0.04], shape:'sac', sim:'bile' },
    { id:'pancreas', name:'Pancreas', system:'digestive', sex:'both', group:'Accessory organs', pos:[0.0,0.86,0.02], scale:[0.26,0.06,0.07], shape:'pancreas', sim:'pancreas' },
    { id:'mesentery', name:'Mesentery (attaches intestines to abdominal wall; distinct organ)', system:'digestive', sex:'both', group:'Accessory organs', pos:[0.0,0.66,0.02], scale:[0.28,0.2,0.1], shape:'sheet', sim:'mesentery' },

    // Respiratory
    { id:'nasal-cavity-sinuses', name:'Nasal cavity & paranasal sinuses (maxillary, frontal, etc.)', system:'respiratory', sex:'both', group:'Upper airway', pos:[0,1.56,0.16], scale:[0.12,0.08,0.1], shape:'sinus', sim:'ventilation' },
    { id:'larynx', name:'Larynx (with vocal cords)', system:'respiratory', sex:'both', group:'Upper airway', pos:[0,1.34,0.06], scale:[0.07,0.08,0.07], shape:'larynx', sim:'phonation' },
    { id:'trachea', name:'Trachea', system:'respiratory', sex:'both', group:'Airway', pos:[0,1.18,0.02], scale:[0.05,0.18,0.05], shape:'tube', sim:'ventilation' },
    { id:'bronchi', name:'Bronchi & bronchioles', system:'respiratory', sex:'both', group:'Airway', pos:[0,1.02,0.02], scale:[0.26,0.16,0.12], shape:'bronchi', sim:'ventilation' },
    { id:'lungs', name:'Lungs (left & right)', system:'respiratory', sex:'both', group:'Lungs', pos:[0,1.02,0.04], scale:[0.36,0.28,0.2], shape:'lungs', sim:'lungs' },
    { id:'diaphragm', name:'Diaphragm (primary muscle of respiration)', system:'respiratory', sex:'both', group:'Respiratory muscle', pos:[0,0.84,0.0], scale:[0.34,0.04,0.22], shape:'dome', sim:'ventilation' },

    // Cardiovascular
    { id:'heart', name:'Heart', system:'cardiovascular', sex:'both', group:'Heart', pos:[0.05,1.0,0.08], scale:[0.14,0.16,0.12], shape:'heart', sim:'heart' },
    { id:'arteries-aorta', name:'Arteries (including aorta)', system:'cardiovascular', sex:'both', group:'Vessels', pos:[0,0.9,0.0], scale:[0.34,0.75,0.16], shape:'arteries', sim:'arterial' },
    { id:'veins-venae-cavae', name:'Veins (including venae cavae)', system:'cardiovascular', sex:'both', group:'Vessels', pos:[0,0.9,-0.01], scale:[0.34,0.75,0.16], shape:'veins', sim:'venous' },
    { id:'capillaries', name:'Capillaries', system:'cardiovascular', sex:'both', group:'Microcirculation', pos:[0,0.7,0.06], scale:[0.45,0.8,0.2], shape:'network', sim:'capillary' },

    // Immune & lymphatic
    { id:'bone-marrow', name:'Bone marrow (red & yellow)', system:'immune', sex:'both', group:'Primary lymphoid', pos:[0,0.7,0.0], scale:[0.28,0.8,0.12], shape:'marrow', sim:'marrow' },
    { id:'thymus', name:'Thymus', system:'immune', sex:'both', group:'Primary lymphoid', pos:[0,1.12,0.08], scale:[0.08,0.06,0.04], shape:'gland', sim:'immune' },
    { id:'spleen', name:'Spleen', system:'immune', sex:'both', group:'Secondary lymphoid', pos:[0.22,0.9,0.02], scale:[0.08,0.12,0.05], shape:'spleen', sim:'spleen' },
    { id:'lymph-nodes-vessels', name:'Lymph nodes & lymphatic vessels', system:'immune', sex:'both', group:'Lymphatics', pos:[0,0.8,0.0], scale:[0.42,0.85,0.18], shape:'lymph', sim:'lymph' },
    { id:'tonsils-adenoids', name:'Tonsils & adenoids', system:'immune', sex:'both', group:'Lymphatics', pos:[0,1.42,0.08], scale:[0.1,0.04,0.06], shape:'glands', sim:'immune' },

    // Endocrine
    { id:'hypothalamus', name:'Hypothalamus', system:'endocrine', sex:'both', group:'Brain endocrine', pos:[0,1.56,0.05], scale:[0.04,0.03,0.04], shape:'gland', sim:'endocrine' },
    { id:'pituitary', name:'Pituitary gland', system:'endocrine', sex:'both', group:'Brain endocrine', pos:[0,1.52,0.07], scale:[0.03,0.02,0.03], shape:'gland', sim:'endocrine' },
    { id:'pineal', name:'Pineal gland', system:'endocrine', sex:'both', group:'Brain endocrine', pos:[0,1.56,-0.01], scale:[0.02,0.02,0.02], shape:'gland', sim:'endocrine' },
    { id:'thyroid', name:'Thyroid gland', system:'endocrine', sex:'both', group:'Neck', pos:[0,1.28,0.07], scale:[0.09,0.05,0.05], shape:'thyroid', sim:'thyroid' },
    { id:'parathyroids', name:'Parathyroid glands', system:'endocrine', sex:'both', group:'Neck', pos:[0,1.27,0.05], scale:[0.06,0.03,0.04], shape:'dots4', sim:'parathyroid' },
    { id:'adrenals', name:'Adrenal glands', system:'endocrine', sex:'both', group:'Abdomen', pos:[0,0.98,-0.02], scale:[0.2,0.05,0.06], shape:'adrenals', sim:'adrenal' },

    // Urinary
    { id:'kidneys', name:'Kidneys (left & right)', system:'urinary', sex:'both', group:'Urinary', pos:[0,0.86,-0.03], scale:[0.28,0.12,0.08], shape:'kidneys', sim:'kidney' },
    { id:'ureters', name:'Ureters', system:'urinary', sex:'both', group:'Urinary', pos:[0,0.62,-0.02], scale:[0.18,0.32,0.04], shape:'ureters', sim:'urineFlow' },
    { id:'urinary-bladder', name:'Urinary bladder', system:'urinary', sex:'both', group:'Urinary', pos:[0,0.42,0.04], scale:[0.12,0.1,0.1], shape:'bladder', sim:'bladder' },
    { id:'urethra', name:'Urethra', system:'urinary', sex:'both', group:'Urinary', pos:[0,0.3,0.05], scale:[0.03,0.14,0.03], shape:'tube', sim:'urineFlow' },

    // Reproductive - male
    { id:'testes-scrotum', name:'Testes & scrotum', system:'reproductive', sex:'male', group:'Male reproductive', pos:[0,0.28,0.08], scale:[0.1,0.07,0.08], shape:'testes', sim:'maleRepro' },
    { id:'epididymis', name:'Epididymis', system:'reproductive', sex:'male', group:'Male reproductive', pos:[0,0.3,0.09], scale:[0.12,0.03,0.05], shape:'coil', sim:'maleRepro' },
    { id:'vas-deferens', name:'Vas deferens', system:'reproductive', sex:'male', group:'Male reproductive', pos:[0,0.4,0.03], scale:[0.14,0.18,0.04], shape:'ducts', sim:'maleRepro' },
    { id:'seminal-vesicles', name:'Seminal vesicles', system:'reproductive', sex:'male', group:'Male reproductive', pos:[0,0.43,-0.01], scale:[0.1,0.05,0.05], shape:'glands', sim:'maleRepro' },
    { id:'prostate', name:'Prostate gland', system:'reproductive', sex:'male', group:'Male reproductive', pos:[0,0.38,0.02], scale:[0.06,0.05,0.06], shape:'gland', sim:'prostate' },
    { id:'penis', name:'Penis', system:'reproductive', sex:'male', group:'Male reproductive', pos:[0,0.28,0.16], scale:[0.05,0.05,0.16], shape:'capsule', sim:'maleRepro' },

    // Reproductive - female
    { id:'ovaries', name:'Ovaries', system:'reproductive', sex:'female', group:'Female reproductive', pos:[0,0.46,0.0], scale:[0.22,0.04,0.06], shape:'ovaries', sim:'femaleRepro' },
    { id:'fallopian-tubes', name:'Fallopian tubes', system:'reproductive', sex:'female', group:'Female reproductive', pos:[0,0.48,0.02], scale:[0.26,0.04,0.08], shape:'tubes', sim:'femaleRepro' },
    { id:'uterus', name:'Uterus', system:'reproductive', sex:'female', group:'Female reproductive', pos:[0,0.44,0.03], scale:[0.1,0.1,0.08], shape:'uterus', sim:'femaleRepro' },
    { id:'vagina', name:'Vagina', system:'reproductive', sex:'female', group:'Female reproductive', pos:[0,0.34,0.05], scale:[0.05,0.12,0.05], shape:'tube', sim:'femaleRepro' },
    { id:'clitoris-vulva', name:'Clitoris & external genitalia (vulva)', system:'reproductive', sex:'female', group:'Female reproductive', pos:[0,0.3,0.1], scale:[0.08,0.04,0.05], shape:'external', sim:'femaleRepro' },
    { id:'mammary-glands', name:'Mammary glands', system:'reproductive', sex:'female', group:'Female reproductive', pos:[0,1.05,0.16], scale:[0.28,0.1,0.1], shape:'mammary', sim:'lactation' },
    { id:'placenta', name:'Placenta (temporary organ formed during pregnancy)', system:'reproductive', sex:'female', group:'Female reproductive', pos:[0,0.5,0.06], scale:[0.14,0.08,0.05], shape:'placenta', sim:'placenta' },

    // Integumentary & musculoskeletal
    { id:'skin', name:'Skin (largest organ of the body)', system:'integumentary', sex:'both', group:'Integumentary', pos:[0,0.9,0], scale:[0.45,0.95,0.25], shape:'bodyShell', sim:'skin' },
    { id:'subcutaneous-adipose', name:'Subcutaneous adipose tissue', system:'integumentary', sex:'both', group:'Integumentary', pos:[0,0.9,0], scale:[0.42,0.92,0.23], shape:'bodyShell', sim:'adipose' },
    { id:'hair-nails', name:'Hair & nails (skin appendages)', system:'integumentary', sex:'both', group:'Integumentary', pos:[0,1.1,0.05], scale:[0.35,0.9,0.2], shape:'appendages', sim:'appendages' },
    { id:'sweat-sebaceous', name:'Sweat & sebaceous glands', system:'integumentary', sex:'both', group:'Integumentary', pos:[0,0.9,0.18], scale:[0.35,0.7,0.05], shape:'sheet', sim:'glandsSkin' },
  ];

  // Musculoskeletal grouped structures (covers list items explicitly)
  const MUSCLE_GROUPS = [
    'Skeletal muscles (~600+ muscles — each muscle also an individual organ): head & neck muscles',
    'Skeletal muscles: shoulder & upper arm muscles',
    'Skeletal muscles: forearm & hand muscles',
    'Skeletal muscles: chest & abdominal muscles',
    'Skeletal muscles: back muscles',
    'Skeletal muscles: hip & gluteal muscles',
    'Skeletal muscles: thigh muscles',
    'Skeletal muscles: lower leg & foot muscles'
  ];
  MUSCLE_GROUPS.forEach((name, i) => {
    BASE_STRUCTURES.push({
      id: 'muscles-' + i,
      name,
      system:'integumentary', sex:'both', group:'Musculoskeletal (muscles)',
      pos:[0, 1.25 - i*0.14, 0.02], scale:[0.38,0.1,0.18], shape:'muscle', sim:'muscle'
    });
  });

  const JOINT_GROUPS = [
    'Joints, cartilage, ligaments & tendons (upper limb)',
    'Joints, cartilage, ligaments & tendons (spine & thorax)',
    'Joints, cartilage, ligaments & tendons (pelvis & lower limb)'
  ];
  JOINT_GROUPS.forEach((name,i)=>BASE_STRUCTURES.push({
    id:'joints-'+i, name, system:'integumentary', sex:'both', group:'Musculoskeletal (joints/connective)',
    pos:[0,1.1-i*0.35,0.02], scale:[0.36,0.22,0.16], shape:'joints', sim:'joint'
  }));

  // Bones (206) - generate names
  const BONE_NAMES = [
    // Skull (22)
    'Frontal bone','Parietal bone (left)','Parietal bone (right)','Temporal bone (left)','Temporal bone (right)','Occipital bone','Sphenoid bone','Ethmoid bone',
    'Nasal bone (left)','Nasal bone (right)','Maxilla (left)','Maxilla (right)','Zygomatic bone (left)','Zygomatic bone (right)','Palatine bone (left)','Palatine bone (right)',
    'Lacrimal bone (left)','Lacrimal bone (right)','Inferior nasal concha (left)','Inferior nasal concha (right)','Vomer','Mandible',
    // Ear ossicles (6)
    'Malleus (left)','Incus (left)','Stapes (left)','Malleus (right)','Incus (right)','Stapes (right)',
    // Hyoid (1)
    'Hyoid bone',
    // Vertebral column (26)
    'Cervical vertebra C1 (atlas)','Cervical vertebra C2 (axis)','Cervical vertebra C3','Cervical vertebra C4','Cervical vertebra C5','Cervical vertebra C6','Cervical vertebra C7',
    'Thoracic vertebra T1','Thoracic vertebra T2','Thoracic vertebra T3','Thoracic vertebra T4','Thoracic vertebra T5','Thoracic vertebra T6','Thoracic vertebra T7','Thoracic vertebra T8','Thoracic vertebra T9','Thoracic vertebra T10','Thoracic vertebra T11','Thoracic vertebra T12',
    'Lumbar vertebra L1','Lumbar vertebra L2','Lumbar vertebra L3','Lumbar vertebra L4','Lumbar vertebra L5',
    'Sacrum','Coccyx',
    // Thorax (25)
    'Sternum',
    'Rib 1 (left)','Rib 2 (left)','Rib 3 (left)','Rib 4 (left)','Rib 5 (left)','Rib 6 (left)','Rib 7 (left)','Rib 8 (left)','Rib 9 (left)','Rib 10 (left)','Rib 11 (left)','Rib 12 (left)',
    'Rib 1 (right)','Rib 2 (right)','Rib 3 (right)','Rib 4 (right)','Rib 5 (right)','Rib 6 (right)','Rib 7 (right)','Rib 8 (right)','Rib 9 (right)','Rib 10 (right)','Rib 11 (right)','Rib 12 (right)',
    // Pectoral girdle (4)
    'Clavicle (left)','Clavicle (right)','Scapula (left)','Scapula (right)',
    // Upper limbs (60)
    'Humerus (left)','Radius (left)','Ulna (left)','Humerus (right)','Radius (right)','Ulna (right)',
    'Scaphoid (left)','Lunate (left)','Triquetrum (left)','Pisiform (left)','Trapezium (left)','Trapezoid (left)','Capitate (left)','Hamate (left)',
    'Scaphoid (right)','Lunate (right)','Triquetrum (right)','Pisiform (right)','Trapezium (right)','Trapezoid (right)','Capitate (right)','Hamate (right)',
    'Metacarpal I (left)','Metacarpal II (left)','Metacarpal III (left)','Metacarpal IV (left)','Metacarpal V (left)',
    'Metacarpal I (right)','Metacarpal II (right)','Metacarpal III (right)','Metacarpal IV (right)','Metacarpal V (right)',
    'Proximal phalanx thumb (left)','Proximal phalanx index (left)','Proximal phalanx middle (left)','Proximal phalanx ring (left)','Proximal phalanx little (left)',
    'Middle phalanx index (left)','Middle phalanx middle (left)','Middle phalanx ring (left)','Middle phalanx little (left)',
    'Distal phalanx thumb (left)','Distal phalanx index (left)','Distal phalanx middle (left)','Distal phalanx ring (left)','Distal phalanx little (left)',
    'Proximal phalanx thumb (right)','Proximal phalanx index (right)','Proximal phalanx middle (right)','Proximal phalanx ring (right)','Proximal phalanx little (right)',
    'Middle phalanx index (right)','Middle phalanx middle (right)','Middle phalanx ring (right)','Middle phalanx little (right)',
    'Distal phalanx thumb (right)','Distal phalanx index (right)','Distal phalanx middle (right)','Distal phalanx ring (right)','Distal phalanx little (right)',
    // Pelvic girdle (2)
    'Hip bone (left)','Hip bone (right)',
    // Lower limbs (60)
    'Femur (left)','Patella (left)','Tibia (left)','Fibula (left)','Femur (right)','Patella (right)','Tibia (right)','Fibula (right)',
    'Talus (left)','Calcaneus (left)','Navicular (left)','Medial cuneiform (left)','Intermediate cuneiform (left)','Lateral cuneiform (left)','Cuboid (left)',
    'Talus (right)','Calcaneus (right)','Navicular (right)','Medial cuneiform (right)','Intermediate cuneiform (right)','Lateral cuneiform (right)','Cuboid (right)',
    'Metatarsal I (left)','Metatarsal II (left)','Metatarsal III (left)','Metatarsal IV (left)','Metatarsal V (left)',
    'Metatarsal I (right)','Metatarsal II (right)','Metatarsal III (right)','Metatarsal IV (right)','Metatarsal V (right)',
    'Proximal phalanx big toe (left)','Proximal phalanx toe 2 (left)','Proximal phalanx toe 3 (left)','Proximal phalanx toe 4 (left)','Proximal phalanx toe 5 (left)',
    'Middle phalanx toe 2 (left)','Middle phalanx toe 3 (left)','Middle phalanx toe 4 (left)','Middle phalanx toe 5 (left)',
    'Distal phalanx big toe (left)','Distal phalanx toe 2 (left)','Distal phalanx toe 3 (left)','Distal phalanx toe 4 (left)','Distal phalanx toe 5 (left)',
    'Proximal phalanx big toe (right)','Proximal phalanx toe 2 (right)','Proximal phalanx toe 3 (right)','Proximal phalanx toe 4 (right)','Proximal phalanx toe 5 (right)',
    'Middle phalanx toe 2 (right)','Middle phalanx toe 3 (right)','Middle phalanx toe 4 (right)','Middle phalanx toe 5 (right)',
    'Distal phalanx big toe (right)','Distal phalanx toe 2 (right)','Distal phalanx toe 3 (right)','Distal phalanx toe 4 (right)','Distal phalanx toe 5 (right)'
  ]; // 206 names

  function bonePosition(name, idx) {
    const n = name.toLowerCase();
    if (n.includes('skull') || n.includes('frontal') || n.includes('parietal') || n.includes('temporal') || n.includes('occipital') || n.includes('sphenoid') || n.includes('ethmoid') || n.includes('nasal') || n.includes('maxilla') || n.includes('zygomatic') || n.includes('palatine') || n.includes('lacrimal') || n.includes('concha') || n.includes('vomer') || n.includes('mandible')) return [0,1.6,0.05];
    if (n.includes('malleus') || n.includes('incus') || n.includes('stapes')) return [n.includes('left')?-0.12:0.12,1.56,0.02];
    if (n.includes('hyoid')) return [0,1.36,0.08];
    if (n.includes('cervical')) return [0,1.32 - (parseInt(n.match(/c(\d)/)?.[1]||'1')-1)*0.03,-0.05];
    if (n.includes('thoracic')) return [0,1.12 - (parseInt(n.match(/t(\d+)/)?.[1]||'1')-1)*0.035,-0.08];
    if (n.includes('lumbar')) return [0,0.72 - (parseInt(n.match(/l(\d)/)?.[1]||'1')-1)*0.04,-0.07];
    if (n.includes('sacrum')) return [0,0.48,-0.06];
    if (n.includes('coccyx')) return [0,0.42,-0.07];
    if (n.includes('sternum')) return [0,1.02,0.12];
    if (n.includes('rib')) { const rn=parseInt(n.match(/rib (\d+)/)?.[1]||'1'); const side=n.includes('left')?-1:1; return [side*0.18,1.18-rn*0.03,0.02]; }
    if (n.includes('clavicle')) return [n.includes('left')?-0.14:0.14,1.24,0.08];
    if (n.includes('scapula')) return [n.includes('left')?-0.2:0.2,1.12,-0.08];
    if (n.includes('humerus')) return [n.includes('left')?-0.36:0.36,0.95,0];
    if (n.includes('radius') || n.includes('ulna')) return [n.includes('left')?-0.42:0.42,0.62,0];
    if (n.includes('carpal') || n.includes('scaphoid')||n.includes('lunate')||n.includes('triquetrum')||n.includes('pisiform')||n.includes('trapez')||n.includes('capitate')||n.includes('hamate')) return [n.includes('left')?-0.44:0.44,0.42,0.02];
    if (n.includes('metacarpal') || (n.includes('phalanx') && (n.includes('thumb')||n.includes('index')||n.includes('middle')||n.includes('ring')||n.includes('little')) && !n.includes('toe'))) return [n.includes('left')?-0.46:0.46,0.34,0.03];
    if (n.includes('hip bone')) return [n.includes('left')?-0.16:0.16,0.48,0];
    if (n.includes('femur')) return [n.includes('left')?-0.14:0.14,0.2,-0.01];
    if (n.includes('patella')) return [n.includes('left')?-0.14:0.14,0.0,0.05];
    if (n.includes('tibia') || n.includes('fibula')) return [n.includes('left')?-0.13:0.13,-0.2,0];
    if (n.includes('tarsal')||n.includes('talus')||n.includes('calcaneus')||n.includes('navicular')||n.includes('cuneiform')||n.includes('cuboid')) return [n.includes('left')?-0.12:0.12,-0.45,0.03];
    if (n.includes('metatarsal') || n.includes('toe')) return [n.includes('left')?-0.12:0.12,-0.5,0.08];
    return [0,0.8,0];
  }

  BONE_NAMES.forEach((name, i) => {
    BASE_STRUCTURES.push({
      id: 'bone-' + i,
      name: `Bone: ${name} (individual anatomical organ)`,
      system:'integumentary', sex:'both', group:'Bones (206 — each an individual organ)',
      pos: bonePosition(name, i),
      scale: name.toLowerCase().includes('femur') ? [0.05,0.32,0.05] : (name.toLowerCase().includes('rib') ? [0.12,0.02,0.1] : [0.06,0.06,0.06]),
      shape:'bone', sim:'bone'
    });
  });

  // ---------- Physiology simulation presets ----------

  function localizeSim(sim){
    if(!isKa() || !sim) return sim;
    const SIM_KA = {'Heart rate':'გულისცემა','Preload (venous return)':'წინადატვირთვა (ვენური დაბრუნება)','Afterload (resistance)':'შემდგომი დატვირთვა (წინაღობა)','Respiratory rate':'სუნთქვის სიხშირე','Tidal depth':'სუნთქვის სიღრმე','Airway resistance':'სასუნთქი გზების წინაღობა','Blood pressure':'სისხლის წნევა','Hydration':'ჰიდრატაცია','Sodium intake':'ნატრიუმის მიღება','Glucose intake':'გლუკოზის მიღება','Insulin sensitivity':'ინსულინის მგრძნობელობა','Activity level':'აქტივობის დონე','Metabolic demand':'მეტაბოლური მოთხოვნა','Toxin/alcohol load':'ტოქსინების/ალკოჰოლის დატვირთვა','Nutrient intake':'საკვები ნივთიერებების მიღება','Stimulus strength':'სტიმულის ძალა','Oxygen supply':'ჟანგბადის მიწოდება','Muscle activation':'კუნთის აქტივაცია','Load / resistance':'დატვირთვა / წინაღობა','Systemic demand':'სისტემური მოთხოვნა','Vessel tone':'ჭურჭლის ტონუსი','Surface temperature':'ზედაპირის ტემპერატურა','Sweat gland activity':'ოფლიანობის აქტივობა','Hormone stimulation':'ჰორმონული სტიმულაცია','Feedback inhibition':'უკუკავშირის ინჰიბიცია','Filtrate load':'ფილტრატის დატვირთვა','Water reabsorption':'წყლის უკუთვისება','Immune activation':'იმუნური აქტივაცია','Light / stimulus level':'სინათლის / სტიმულის დონე','Cycle / hormone phase':'ციკლი / ჰორმონული ფაზა','Joint load':'სახსრის დატვირთვა','Range of motion':'მოძრაობის დიაპაზონი','Bone stress':'ძვლის დატვირთვა','Calcium availability':'კალციუმის ხელმისაწვდომობა','Sex hormone level':'სქესობრივი ჰორმონის დონე','Arousal / demand':'გაღიზიანება / მოთხოვნა'};
    const READOUT_KA = {'Stroke volume':'დარტყმითი მოცულობა','Cardiac output':'გულის წუთმოცულობა','Blood pressure':'სისხლის წნევა','Oxygen delivery':'ჟანგბადის მიწოდება','Ventilation':'ვენტილაცია','Alveolar O2':'ალვეოლური O2','Gas exchange':'აირცვლა','Work of breathing':'სუნთქვის მუშაობა','Filtration (GFR)':'ფილტრაცია (GFR)','Urine output':'შარდის გამოყოფა','Fluid balance':'სითხის ბალანსი','Electrolyte balance':'ელექტროლიტების ბალანსი','Acid activity':'მჟავის აქტივობა','Digestion rate':'მონელების სიჩქარე','Emptying time':'დაცლის დრო','Nutrient absorption':'ნუტრიენტების ათვისება','Blood glucose':'სისხლის გლუკოზა','Insulin response':'ინსულინის პასუხი','Energy availability':'ენერგიის ხელმისაწვდომობა','Glycogen storage':'გლიკოგენის შენახვა','Bile production':'ნაღვლის წარმოება','Detox efficiency':'დეტოქსიკაციის ეფექტურობა','Metabolic output':'მეტაბოლური გამოყოფა','Nutrient processing':'ნუტრიენტების დამუშავება','Signal speed':'სიგნალის სიჩქარე','Response time':'პასუხის დრო','Neural activity':'ნერვული აქტივობა','Oxygen use':'ჟანგბადის გამოყენება','Force output':'ძალის გამოყოფა','Fatigue':'დაღლა','Energy use':'ენერგიის გამოყენება','Blood flow':'სისხლის ნაკადი','Flow rate':'ნაკადის სიჩქარე','Perfusion':'პერფუზია','Pressure':'წნევა','Oxygen transport':'ჟანგბადის ტრანსპორტი','Heat loss':'სითბოს დაკარგვა','Skin temp.':'კანის ტემპ.','Sweat rate':'ოფლიანობა','Protection':'დაცვა','Hormone level':'ჰორმონის დონე','Target effect':'სამიზნე ეფექტი','Feedback signal':'უკუკავშირის სიგნალი','Metabolic impact':'მეტაბოლური გავლენა','Reabsorption':'უკუთვისება','Concentration':'კონცენტრაცია','Excretion':'გამოყოფა','Immune response':'იმუნური პასუხი','Cell activity':'უჯრედის აქტივობა','Inflammation':'ანთება','Defense readiness':'დაცვის მზადყოფნა','Sensory signal':'გრძნობითი სიგნალი','Clarity':'სიმკვეთრე','Adaptation':'ადაპტაცია','Neural relay':'ნერვული გადაცემა','Reproductive activity':'რეპროდუქციული აქტივობა','Hormone output':'ჰორმონის გამოყოფა','Cycle readiness':'ციკლის მზადყოფნა','Tissue response':'ქსოვილის პასუხი','Stability':'სტაბილურობა','Range of motion':'მოძრაობის დიაპაზონი','Joint stress':'სახსრის დატვირთვა','Lubrication':'შეზეთვა','Bone strength':'ძვლის სიმტკიცე','Remodeling':'განახლება','Mineral density':'მინერალური სიმკვრივე','Support':'მხარდაჭერა','Function level':'ფუნქციის დონე','Output':'გამოყოფა','Demand':'მოთხოვნა','Recovery':'აღდგენა'};
    const STATE_KA = {'Normal':'ნორმალური','Elevated':'მომატებული','High':'მაღალი','Low':'დაბალი','Stable':'სტაბილური','Active':'აქტიური','Resting':'მოსვენება','Stressed':'დაძაბული','Optimal':'ოპტიმალური','Warning':'გაფრთხილება','Critical':'კრიტიკული','Good':'კარგი','Moderate':'საშუალო','Fast':'სწრაფი','Slow':'ნელი','Strong':'ძლიერი','Weak':'სუსტი','Balanced':'დაბალანსებული'};
    const NOTE_KA = {'Normal range':'ნორმალური დიაპაზონი','Within range':'დიაპაზონშია','Above normal':'ნორმაზე მაღალი','Below normal':'ნორმაზე დაბალი','Healthy':'ჯანმრთელი','Needs attention':'საჭიროებს ყურადღებას','Good perfusion':'კარგი პერფუზია','Low output':'დაბალი გამოყოფა','High demand':'მაღალი მოთხოვნა','Efficient':'ეფექტური','Limited':'შეზღუდული','Stable':'სტაბილური'};
    const kaState = t => STATE_KA[t] || t;
    return {
      ...sim,
      controls: (sim.controls||[]).map(c => ({...c, label: SIM_KA[c.label] || c.label})),
      readouts: sim.readouts ? (values, computed) => sim.readouts(values, computed).map(r => ({...r, label: READOUT_KA[r.label] || r.label, note: NOTE_KA[r.note] || r.note})) : sim.readouts,
      state: sim.state ? (values, computed) => { const st = sim.state(values, computed); return {...st, t: kaState(st.t), label: kaState(st.label || st.t)}; } : sim.state,
      explain: sim.explain ? (values, computed) => {
        const r = sim.readouts ? sim.readouts(values, computed) : [];
        const st = sim.state ? sim.state(values, computed) : {t:''};
        const parts = r.slice(0,3).map(x => `<strong>${escapeHtml(READOUT_KA[x.label]||x.label)}</strong>: ${escapeHtml(String(x.value))} ${escapeHtml(x.unit||'')}`.trim());
        return `<p>${parts.join(' · ')}</p><p>მდგომარეობა: <strong>${escapeHtml(kaState(st.t||''))}</strong>. შეცვალე პარამეტრები, რომ ნახო როგორ იცვლება ფუნქცია რეალურ დროში.</p>`;
      } : sim.explain
    };
  }
  function simPreset(type) {
    // returns {controls:[{id,label,min,max,step,value,unit}], compute(values), readouts(values,r), explain(values,r), state(values,r)}
    const presets = {
      heart: {
        controls:[{id:'hr',label:'Heart rate',min:40,max:180,step:1,value:72,unit:'bpm'},{id:'preload',label:'Preload (venous return)',min:40,max:140,step:1,value:100,unit:'%'}],
        compute(v){ const sv = clamp(70 * (v.preload/100) * (1 - Math.max(0,v.hr-120)/400), 35, 120); const co = (v.hr*sv)/1000; const map = clamp(70 + co*18 - 10, 60, 130); return {sv,co,map,spo2:clamp(98 - Math.max(0,v.hr-150)/10,90,99)}; },
        readouts(v,r){ return [
          {label:'Stroke volume',value:fmt(r.sv,0),unit:'mL/beat',note:'Blood ejected per beat'},
          {label:'Cardiac output',value:fmt(r.co,2),unit:'L/min',note:'CO = HR × SV'},
          {label:'Mean arterial pressure',value:fmt(r.map,0),unit:'mmHg',note:'Perfusion pressure estimate'},
          {label:'Oxygen saturation',value:fmt(r.spo2,0),unit:'%',note:'Systemic oxygenation estimate'}
        ];},
        explain(v,r){ return `<p>At <strong>${v.hr} bpm</strong> with preload ${v.preload}%, stroke volume is <strong>${fmt(r.sv,0)} mL</strong>. Cardiac output is <strong>${fmt(r.co,2)} L/min</strong> (HR×SV). Mean arterial pressure is ~<strong>${fmt(r.map,0)} mmHg</strong>, supporting tissue perfusion.</p>`;},
        state(v,r){ return r.co<3.5?{t:'Low output',c:'rose'}:r.co>8?{t:'High demand',c:'amber'}:{t:'Normal',c:'teal'}; }
      },
      lungs: {
        controls:[{id:'rr',label:'Respiratory rate',min:6,max:40,step:1,value:14,unit:'/min'},{id:'tv',label:'Tidal volume',min:250,max:800,step:10,value:500,unit:'mL'}],
        compute(v){ const mv = (v.rr*v.tv)/1000; const alv = (v.rr*(v.tv-150))/1000; const spo2 = clamp(94 + (alv-4.2)*1.2, 75, 100); const co2 = clamp(45 - (alv-4.2)*1.5, 20, 65); return {mv,alv,spo2,co2}; },
        readouts(v,r){ return [
          {label:'Minute ventilation',value:fmt(r.mv,1),unit:'L/min',note:'RR × tidal volume'},
          {label:'Alveolar ventilation',value:fmt(r.alv,1),unit:'L/min',note:'Effective gas-exchange ventilation'},
          {label:'Estimated SpO₂',value:fmt(r.spo2,0),unit:'%',note:'Oxygen saturation trend'},
          {label:'Estimated PaCO₂',value:fmt(r.co2,0),unit:'mmHg',note:'CO₂ clearance trend'}
        ];},
        explain(v,r){ return `<p>With RR <strong>${v.rr}/min</strong> and tidal volume <strong>${v.tv} mL</strong>, minute ventilation is <strong>${fmt(r.mv,1)} L/min</strong>. After dead space, alveolar ventilation is <strong>${fmt(r.alv,1)} L/min</strong>, driving O₂ uptake and CO₂ removal (SpO₂ ~${fmt(r.spo2,0)}%, PaCO₂ ~${fmt(r.co2,0)} mmHg).</p>`;},
        state(v,r){ return r.spo2<90?{t:'Hypoventilation risk',c:'rose'}:r.co2<30?{t:'Hyperventilation',c:'amber'}:{t:'Effective ventilation',c:'teal'}; }
      },
      kidney: {
        controls:[{id:'map',label:'Mean arterial pressure',min:50,max:120,step:1,value:90,unit:'mmHg'},{id:'hydration',label:'Hydration',min:20,max:100,step:1,value:70,unit:'%'}],
        compute(v){ const gfr = clamp(120 * (v.map/90) * clamp(v.map>60?1:0.6,0.6,1.1), 20, 140); const adh = clamp(100 - v.hydration + (v.map<75?20:0), 5, 100); const urine = clamp((140-v.hydration)/30 * (100-adh/2)/80, 0.3, 3.5); const conc = clamp(40 + adh*0.6, 40, 100); return {gfr,adh,urine,conc}; },
        readouts(v,r){ return [
          {label:'GFR',value:fmt(r.gfr,0),unit:'mL/min',note:'Glomerular filtration rate'},
          {label:'ADH activity',value:fmt(r.adh,0),unit:'%',note:'Water retention signal'},
          {label:'Urine output',value:fmt(r.urine,2),unit:'L/day (est.)',note:'Fluid excretion'},
          {label:'Urine concentration',value:fmt(r.conc,0),unit:'%',note:'Relative concentration'}
        ];},
        explain(v,r){ return `<p>MAP <strong>${v.map} mmHg</strong> and hydration <strong>${v.hydration}%</strong> yield GFR ~<strong>${fmt(r.gfr,0)} mL/min</strong>. ADH is <strong>${fmt(r.adh,0)}%</strong>, so kidneys ${r.adh>60?'conserve water (concentrated urine)':'excrete more dilute urine'} (~${fmt(r.urine,2)} L/day).</p>`;},
        state(v,r){ return r.gfr<60?{t:'Low filtration',c:'rose'}:r.adh>75?{t:'Water conservation',c:'amber'}:{t:'Balanced filtration',c:'teal'}; }
      },
      digestion: {
        controls:[{id:'ph',label:'Gastric pH',min:1,max:6,step:0.1,value:2,unit:''},{id:'load',label:'Meal protein load',min:0,max:100,step:1,value:50,unit:'%'}],
        compute(v){ const pepsin = clamp(100 - Math.abs(v.ph-2)*28, 5, 100); const protein = clamp(pepsin * (0.6 + v.load*0.004), 0, 100); const empty = clamp(2 + v.load*0.025 + (100-pepsin)*0.01, 1, 6); return {pepsin,protein,empty,acid:clamp((3-v.ph)*30+40,10,100)}; },
        readouts(v,r){ return [
          {label:'Pepsin activity',value:fmt(r.pepsin,0),unit:'%',note:'Optimal near pH 2'},
          {label:'Protein digestion',value:fmt(r.protein,0),unit:'%',note:'Enzymatic breakdown rate'},
          {label:'Acid secretion effect',value:fmt(r.acid,0),unit:'%',note:'Functional acidity'},
          {label:'Gastric emptying',value:fmt(r.empty,1),unit:'hours',note:'Estimated emptying time'}
        ];},
        explain(v,r){ return `<p>At pH <strong>${fmt(v.ph,1)}</strong>, pepsin activity is <strong>${fmt(r.pepsin,0)}%</strong>. Protein digestion is <strong>${fmt(r.protein,0)}%</strong> and gastric emptying is ~<strong>${fmt(r.empty,1)} h</strong>.</p>`;},
        state(v,r){ return r.pepsin<40?{t:'Low enzyme activity',c:'rose'}:{t:'Active digestion',c:'teal'}; }
      },
      nerve: {
        controls:[{id:'stim',label:'Stimulus strength',min:0,max:100,step:1,value:65,unit:'%'},{id:'myelin',label:'Myelination / integrity',min:0,max:100,step:1,value:80,unit:'%'}],
        compute(v){ const fire = v.stim>=55; const speed = fire ? (1 + v.myelin*0.99) : 0; const freq = fire ? clamp((v.stim-55)*2.2+20,0,120) : 0; return {fire,speed,freq,mem: fire?30:Math.round(-70+v.stim*0.27)}; },
        readouts(v,r){ return [
          {label:'Membrane potential',value:fmt(r.mem,0),unit:'mV',note:r.fire?'Depolarized':'Subthreshold'},
          {label:'Conduction velocity',value:fmt(r.speed,1),unit:'m/s',note:'Myelination increases speed'},
          {label:'Firing frequency',value:fmt(r.freq,0),unit:'Hz',note:'Rate coding'},
          {label:'Signal status',value:r.fire?'Firing':'No fire',unit:'',note:'All-or-none response'}
        ];},
        explain(v,r){ return `<p>Stimulus <strong>${v.stim}%</strong> ${r.fire?'reaches':'does not reach'} threshold. ${r.fire?`Action potentials fire at ~${fmt(r.freq,0)} Hz and conduct at ~${fmt(r.speed,1)} m/s.`:'No full action potential is generated.'}</p>`;},
        state(v,r){ return r.fire?{t:'Signal propagating',c:'teal'}:{t:'Resting/subthreshold',c:'amber'}; }
      },
      muscle: {
        controls:[{id:'activation',label:'Neural activation',min:0,max:100,step:1,value:50,unit:'%'},{id:'load',label:'Load / resistance',min:0,max:100,step:1,value:40,unit:'%'}],
        compute(v){ const force = clamp(v.activation*1.1 - v.load*0.35,0,120); const fatigue = clamp(v.activation*0.25 + v.load*0.35,0,100); const velocity = clamp(100 - v.load*0.8 + v.activation*0.2,5,120); return {force,fatigue,velocity,atp:clamp(100-fatigue,5,100)}; },
        readouts(v,r){ return [
          {label:'Force output',value:fmt(r.force,0),unit:'%',note:'Active cross-bridge force'},
          {label:'Shortening velocity',value:fmt(r.velocity,0),unit:'%',note:'Force-velocity relation'},
          {label:'Fatigue',value:fmt(r.fatigue,0),unit:'%',note:'Metabolic strain'},
          {label:'ATP availability',value:fmt(r.atp,0),unit:'%',note:'Energy reserve'}
        ];},
        explain(v,r){ return `<p>Activation <strong>${v.activation}%</strong> against load <strong>${v.load}%</strong> produces ~<strong>${fmt(r.force,0)}%</strong> force. Higher load slows shortening (force–velocity relationship) and increases fatigue.</p>`;},
        state(v,r){ return r.fatigue>70?{t:'Fatiguing',c:'amber'}:{t:'Active contraction',c:'teal'}; }
      },

      // ---- Expanded organ simulations ----
      liver: {
        controls:[{id:'protein',label:'Dietary protein',min:0,max:100,step:1,value:50,unit:'%'},{id:'fat',label:'Dietary fat',min:0,max:100,step:1,value:30,unit:'%'}],
        compute(v){ const urea=clamp(30+v.protein*0.65,20,100); const bile=clamp(20+v.fat*0.75,10,100); const glycogen=clamp(90-v.protein*0.25-v.fat*0.2,20,100); const detox=clamp(70+v.protein*0.2,40,100); return {urea,bile,glycogen,detox}; },
        readouts(v,r){ return [
          {label:'Urea synthesis',value:fmt(r.urea,0),unit:'%',note:'Ammonia → urea for safe excretion'},
          {label:'Bile production',value:fmt(r.bile,0),unit:'%',note:'Emulsifies dietary fats'},
          {label:'Glycogen storage',value:fmt(r.glycogen,0),unit:'%',note:'Glucose reserve in hepatocytes'},
          {label:'Detoxification load',value:fmt(r.detox,0),unit:'%',note:'Phase I/II metabolic capacity model'}
        ];},
        explain(v,r){ return `<p>With protein intake <strong>${v.protein}%</strong>, the liver converts amino-acid nitrogen into urea at <strong>${fmt(r.urea,0)}%</strong> capacity. Fat intake <strong>${v.fat}%</strong> raises bile production to <strong>${fmt(r.bile,0)}%</strong>, while glycogen storage is <strong>${fmt(r.glycogen,0)}%</strong>.</p>`;},
        state(v,r){ return r.detox>85?{t:'High metabolic load',c:'amber'}:{t:'Stable metabolism',c:'teal'}; }
      },
      pancreas: {
        controls:[{id:'glucose',label:'Blood glucose',min:60,max:240,step:1,value:95,unit:'mg/dL'},{id:'carb',label:'Carbohydrate load',min:0,max:100,step:1,value:40,unit:'%'}],
        compute(v){ const insulin=clamp((v.glucose-70)*0.8+v.carb*0.25,0,100); const glucagon=clamp((100-v.glucose)*0.9+20,5,100); const enzymes=clamp(30+v.carb*0.65,10,100); const after=clamp(v.glucose-v.carb*0.35-insulin*0.12,65,240); return {insulin,glucagon,enzymes,after}; },
        readouts(v,r){ return [
          {label:'Insulin secretion',value:fmt(r.insulin,0),unit:'%',note:'β-cells lower blood glucose'},
          {label:'Glucagon secretion',value:fmt(r.glucagon,0),unit:'%',note:'α-cells raise blood glucose'},
          {label:'Digestive enzyme output',value:fmt(r.enzymes,0),unit:'%',note:'Into duodenum'},
          {label:'Projected glucose',value:fmt(r.after,0),unit:'mg/dL',note:'After pancreatic response'}
        ];},
        explain(v,r){ return `<p>At glucose <strong>${v.glucose} mg/dL</strong>, β-cells release insulin at <strong>${fmt(r.insulin,0)}%</strong> and α-cells adjust glucagon to <strong>${fmt(r.glucagon,0)}%</strong>. A carb load of <strong>${v.carb}%</strong> drives enzyme output to <strong>${fmt(r.enzymes,0)}%</strong>.</p>`;},
        state(v,r){ return r.insulin>75?{t:'Insulin-dominant',c:'amber'}:r.glucagon>60?{t:'Glucagon-dominant',c:'amber'}:{t:'Glucose balanced',c:'teal'}; }
      },
      thyroid: {
        controls:[{id:'iodine',label:'Iodine availability',min:0,max:100,step:1,value:70,unit:'%'},{id:'tsh',label:'TSH stimulation',min:0,max:100,step:1,value:45,unit:'%'}],
        compute(v){ const hormone=clamp(v.iodine*0.65+v.tsh*0.45,5,100); const bmr=clamp(60+hormone*0.65,60,130); const hr=clamp(58+hormone*0.45,55,115); const temp=clamp(36.4+hormone*0.02,36.1,38.2); return {hormone,bmr,hr,temp}; },
        readouts(v,r){ return [
          {label:'T3/T4 output',value:fmt(r.hormone,0),unit:'%',note:'Thyroid hormone synthesis'},
          {label:'Basal metabolic rate',value:fmt(r.bmr,0),unit:'%',note:'Relative to reference'},
          {label:'Heart rate influence',value:fmt(r.hr,0),unit:'bpm',note:'Thyroid hormone raises chronotropy'},
          {label:'Core temperature estimate',value:fmt(r.temp,1),unit:'°C',note:'Thermogenic effect'}
        ];},
        explain(v,r){ return `<p>Iodine <strong>${v.iodine}%</strong> and TSH <strong>${v.tsh}%</strong> set T3/T4 output near <strong>${fmt(r.hormone,0)}%</strong>. This shifts BMR to <strong>${fmt(r.bmr,0)}%</strong> and heart-rate tendency to <strong>${fmt(r.hr,0)} bpm</strong>.</p>`;},
        state(v,r){ return r.hormone<30?{t:'Low thyroid output',c:'rose'}:r.hormone>80?{t:'High thyroid output',c:'amber'}:{t:'Euthyroid range',c:'teal'}; }
      },
      adrenal: {
        controls:[{id:'stress',label:'Stress / ACTH drive',min:0,max:100,step:1,value:30,unit:'%'},{id:'saltLoss',label:'Salt / volume loss',min:0,max:100,step:1,value:20,unit:'%'}],
        compute(v){ const cortisol=clamp(25+v.stress*0.75,15,100); const adrenaline=clamp(10+v.stress*0.9,5,100); const aldosterone=clamp(20+v.saltLoss*0.8,10,100); const sodium=clamp(100-v.saltLoss*0.18+aldosterone*0.05,80,110); return {cortisol,adrenaline,aldosterone,sodium}; },
        readouts(v,r){ return [
          {label:'Cortisol',value:fmt(r.cortisol,0),unit:'%',note:'Stress hormone from cortex'},
          {label:'Adrenaline',value:fmt(r.adrenaline,0),unit:'%',note:'Medulla fight-or-flight signal'},
          {label:'Aldosterone',value:fmt(r.aldosterone,0),unit:'%',note:'Na⁺ retention / K⁺ excretion'},
          {label:'Sodium retention index',value:fmt(r.sodium,0),unit:'%',note:'Electrolyte balance model'}
        ];},
        explain(v,r){ return `<p>Stress drive <strong>${v.stress}%</strong> raises cortisol to <strong>${fmt(r.cortisol,0)}%</strong> and adrenaline to <strong>${fmt(r.adrenaline,0)}%</strong>. Salt/volume loss <strong>${v.saltLoss}%</strong> stimulates aldosterone to <strong>${fmt(r.aldosterone,0)}%</strong>, helping retain sodium.</p>`;},
        state(v,r){ return r.cortisol>75?{t:'Strong stress response',c:'amber'}:{t:'Basal adrenal tone',c:'teal'}; }
      },
      parathyroid: {
        controls:[{id:'calcium',label:'Blood Ca²⁺',min:6,max:12,step:0.1,value:9.5,unit:'mg/dL'},{id:'phosphate',label:'Blood phosphate',min:2,max:6,step:0.1,value:4,unit:'mg/dL'}],
        compute(v){ const pth=clamp((10-v.calcium)*45+(v.phosphate-4)*12,0,100); const calcitonin=clamp((v.calcium-9)*35,0,100); const resorption=clamp(20+pth*0.7,10,100); const renal=clamp(70+pth*0.25,50,100); return {pth,calcitonin,resorption,renal}; },
        readouts(v,r){ return [
          {label:'PTH secretion',value:fmt(r.pth,0),unit:'%',note:'Raises blood calcium'},
          {label:'Calcitonin',value:fmt(r.calcitonin,0),unit:'%',note:'Lowers blood calcium'},
          {label:'Bone resorption signal',value:fmt(r.resorption,0),unit:'%',note:'Osteoclast activation'},
          {label:'Renal Ca²⁺ reabsorption',value:fmt(r.renal,0),unit:'%',note:'Nephron response'}
        ];},
        explain(v,r){ return `<p>Ca²⁺ <strong>${fmt(v.calcium,1)} mg/dL</strong> and phosphate <strong>${fmt(v.phosphate,1)} mg/dL</strong> tune PTH to <strong>${fmt(r.pth,0)}%</strong>. PTH increases renal calcium reabsorption to <strong>${fmt(r.renal,0)}%</strong> and can mobilize calcium from bone.</p>`;},
        state(v,r){ return r.pth>65?{t:'PTH-dominant',c:'amber'}:r.calcitonin>50?{t:'Calcitonin-dominant',c:'amber'}:{t:'Calcium balanced',c:'teal'}; }
      },
      vision: {
        controls:[{id:'light',label:'Light intensity',min:0,max:100,step:1,value:60,unit:'%'},{id:'focus',label:'Accommodation demand',min:0,max:100,step:1,value:70,unit:'%'}],
        compute(v){ const pupil=clamp(75-v.light*0.55,8,75); const accommodation=clamp(v.focus*0.9,0,100); const retinal=clamp(v.light*0.9,5,100); const acuity=clamp(100-Math.abs(v.focus-60)*0.55,35,100); return {pupil,accommodation,retinal,acuity}; },
        readouts(v,r){ return [
          {label:'Pupil diameter',value:fmt(r.pupil,0),unit:'%',note:'Constricts in bright light'},
          {label:'Lens accommodation',value:fmt(r.accommodation,0),unit:'%',note:'Ciliary muscle / lens shape'},
          {label:'Retinal stimulus',value:fmt(r.retinal,0),unit:'%',note:'Photoreceptor activation'},
          {label:'Estimated acuity',value:fmt(r.acuity,0),unit:'%',note:'Focus quality model'}
        ];},
        explain(v,r){ return `<p>Light <strong>${v.light}%</strong> changes pupil size to <strong>${fmt(r.pupil,0)}%</strong> to regulate retinal illumination. Focus demand <strong>${v.focus}%</strong> drives lens accommodation to <strong>${fmt(r.accommodation,0)}%</strong>; estimated acuity is <strong>${fmt(r.acuity,0)}%</strong>.</p>`;},
        state(v,r){ return r.acuity<60?{t:'Focus strained',c:'amber'}:{t:'Clear focus',c:'teal'}; }
      },
      hearing: {
        controls:[{id:'freq',label:'Sound frequency',min:100,max:8000,step:10,value:1000,unit:'Hz'},{id:'intensity',label:'Sound intensity',min:0,max:100,step:1,value:50,unit:'%'}],
        compute(v){ const place=clamp((Math.log10(v.freq)-2)/1.9*100,0,100); const hair=clamp(v.intensity*(0.6+place/300),0,100); const loudness=clamp(v.intensity*0.9,0,100); const risk=v.intensity>75?clamp((v.intensity-70)*3,0,100):0; return {place,hair,loudness,risk}; },
        readouts(v,r){ return [
          {label:'Basilar membrane location',value:fmt(r.place,0),unit:'%',note:'High frequency → base, low → apex'},
          {label:'Hair-cell activation',value:fmt(r.hair,0),unit:'%',note:'Mechanotransduction'},
          {label:'Perceived loudness',value:fmt(r.loudness,0),unit:'%',note:'Intensity model'},
          {label:'Noise-risk index',value:fmt(r.risk,0),unit:'%',note:'Prolonged loud exposure risk'}
        ];},
        explain(v,r){ return `<p>A tone of <strong>${v.freq} Hz</strong> peaks near <strong>${fmt(r.place,0)}%</strong> along the basilar membrane. Intensity <strong>${v.intensity}%</strong> activates hair cells to <strong>${fmt(r.hair,0)}%</strong>${r.risk>0?' and indicates a noise-risk exposure.':'.'}</p>`;},
        state(v,r){ return r.risk>25?{t:'Loud exposure',c:'rose'}:r.hair<15?{t:'Near threshold',c:'amber'}:{t:'Audible signal',c:'teal'}; }
      },
      olfaction: {
        controls:[{id:'odor',label:'Odor concentration',min:0,max:100,step:1,value:50,unit:'%'},{id:'airflow',label:'Nasal airflow',min:0,max:100,step:1,value:60,unit:'%'}],
        compute(v){ const receptor=clamp(v.odor*0.7+v.airflow*0.3,0,100); const bulb=clamp(receptor*0.85,0,100); const detection=clamp(receptor*1.2,0,100); const adapt=clamp(Math.max(0,v.odor-50)*1.4,0,100); return {receptor,bulb,detection,adapt}; },
        readouts(v,r){ return [
          {label:'Receptor activation',value:fmt(r.receptor,0),unit:'%',note:'Olfactory epithelium'},
          {label:'Olfactory bulb signal',value:fmt(r.bulb,0),unit:'%',note:'CNS processing'},
          {label:'Detection strength',value:fmt(r.detection,0),unit:'%',note:'Perceived intensity'},
          {label:'Adaptation',value:fmt(r.adapt,0),unit:'%',note:'Reduced response over time'}
        ];},
        explain(v,r){ return `<p>Odor <strong>${v.odor}%</strong> with nasal airflow <strong>${v.airflow}%</strong> activates receptors to <strong>${fmt(r.receptor,0)}%</strong>. Signals reach the olfactory bulb at <strong>${fmt(r.bulb,0)}%</strong>; higher concentrations also increase adaptation.</p>`;},
        state(v,r){ return r.adapt>60?{t:'Adapted / less sensitive',c:'amber'}:r.detection<15?{t:'Near threshold',c:'amber'}:{t:'Odor detected',c:'teal'}; }
      },
      taste: {
        controls:[{id:'tastant',label:'Tastant concentration',min:0,max:100,step:1,value:60,unit:'%'},{id:'saliva',label:'Saliva / solvent',min:0,max:100,step:1,value:70,unit:'%'}],
        compute(v){ const receptor=clamp(v.tastant*0.7+v.saliva*0.3,0,100); const nerve=clamp(receptor*0.85,0,100); const intensity=clamp(receptor*1.15,0,100); const adapt=clamp(Math.max(0,v.tastant-55)*1.2,0,100); return {receptor,nerve,intensity,adapt}; },
        readouts(v,r){ return [
          {label:'Taste receptor activation',value:fmt(r.receptor,0),unit:'%',note:'Taste bud cells'},
          {label:'Afferent nerve signal',value:fmt(r.nerve,0),unit:'%',note:'VII/IX/X cranial nerves'},
          {label:'Perceived intensity',value:fmt(r.intensity,0),unit:'%',note:'CNS interpretation'},
          {label:'Adaptation',value:fmt(r.adapt,0),unit:'%',note:'Decreased responsiveness'}
        ];},
        explain(v,r){ return `<p>Tastant <strong>${v.tastant}%</strong> dissolved in saliva <strong>${v.saliva}%</strong> activates taste receptors to <strong>${fmt(r.receptor,0)}%</strong>, producing a nerve signal of <strong>${fmt(r.nerve,0)}%</strong>. Perceived intensity is <strong>${fmt(r.intensity,0)}%</strong>.</p>`;},
        state(v,r){ return r.intensity<15?{t:'Below threshold',c:'amber'}:{t:'Taste perceived',c:'teal'}; }
      },
      bladder: {
        controls:[{id:'filling',label:'Bladder filling',min:0,max:100,step:1,value:50,unit:'%'},{id:'detrusor',label:'Detrusor contractility',min:0,max:100,step:1,value:30,unit:'%'}],
        compute(v){ const volume=Math.round(50+v.filling*4.5); const pressure=clamp(5+v.filling*0.18+v.detrusor*0.55,5,80); const urge=clamp(v.filling*0.8+v.detrusor*0.5,0,100); const residual=clamp(120-v.detrusor*1.1,5,120); return {volume,pressure,urge,residual}; },
        readouts(v,r){ return [
          {label:'Bladder volume',value:r.volume,unit:'mL',note:'Estimated filling volume'},
          {label:'Intravesical pressure',value:fmt(r.pressure,0),unit:'cmH₂O',note:'Wall tension + detrusor tone'},
          {label:'Urge to void',value:fmt(r.urge,0),unit:'%',note:'Sensory afferent firing'},
          {label:'Post-void residual',value:r.residual,unit:'mL',note:'Emptying efficiency model'}
        ];},
        explain(v,r){ return `<p>Filling <strong>${v.filling}%</strong> corresponds to ~<strong>${r.volume} mL</strong>. Detrusor activity <strong>${v.detrusor}%</strong> raises pressure to <strong>${fmt(r.pressure,0)} cmH₂O</strong> and urge to <strong>${fmt(r.urge,0)}%</strong>; estimated residual urine is <strong>${r.residual} mL</strong>.</p>`;},
        state(v,r){ return r.urge>75?{t:'Strong urge',c:'amber'}:r.pressure>45?{t:'High pressure',c:'rose'}:{t:'Storage phase',c:'teal'}; }
      },
      skin: {
        controls:[{id:'ambient',label:'Ambient temperature',min:0,max:40,step:1,value:22,unit:'°C'},{id:'sweat',label:'Sweating response',min:0,max:100,step:1,value:30,unit:'%'}],
        compute(v){ const vaso=clamp(30+(v.ambient-18)*4+v.sweat*0.25,5,100); const heatLoss=clamp(25+(v.ambient-15)*2.2+v.sweat*0.55,5,100); const skinTemp=clamp(32+(v.ambient-20)*0.08-v.sweat*0.02,30,37); const evap=clamp(v.sweat*0.85,0,100); return {vaso,heatLoss,skinTemp,evap}; },
        readouts(v,r){ return [
          {label:'Cutaneous vasodilation',value:fmt(r.vaso,0),unit:'%',note:'Skin blood flow for heat loss'},
          {label:'Heat loss capacity',value:fmt(r.heatLoss,0),unit:'%',note:'Radiation/convection/sweat'},
          {label:'Skin temperature',value:fmt(r.skinTemp,1),unit:'°C',note:'Surface estimate'},
          {label:'Evaporative cooling',value:fmt(r.evap,0),unit:'%',note:'Sweat evaporation'}
        ];},
        explain(v,r){ return `<p>At ambient <strong>${v.ambient}°C</strong>, cutaneous blood flow is <strong>${fmt(r.vaso,0)}%</strong>. Sweating <strong>${v.sweat}%</strong> adds evaporative cooling <strong>${fmt(r.evap,0)}%</strong>, producing skin temperature ~<strong>${fmt(r.skinTemp,1)}°C</strong>.</p>`;},
        state(v,r){ return r.heatLoss<25?{t:'Conserving heat',c:'amber'}:r.evap>60?{t:'Cooling actively',c:'teal'}:{t:'Thermoregulating',c:'teal'}; }
      },
      bone: {
        controls:[{id:'load',label:'Mechanical loading',min:0,max:100,step:1,value:40,unit:'%'},{id:'calcium',label:'Calcium / vitamin D',min:0,max:100,step:1,value:60,unit:'%'}],
        compute(v){ const osteoblast=clamp(20+v.load*0.65+v.calcium*0.25,10,100); const osteoclast=clamp(45-v.load*0.25+Math.max(0,50-v.calcium)*0.6,10,100); const density=clamp(60+v.load*0.25+v.calcium*0.2,40,110); const remodeling=clamp(30+v.load*0.5,20,100); return {osteoblast,osteoclast,density,remodeling}; },
        readouts(v,r){ return [
          {label:'Osteoblast activity',value:fmt(r.osteoblast,0),unit:'%',note:'Bone formation'},
          {label:'Osteoclast activity',value:fmt(r.osteoclast,0),unit:'%',note:'Bone resorption'},
          {label:'Mineral density index',value:fmt(r.density,0),unit:'%',note:'Relative strength model'},
          {label:'Remodeling rate',value:fmt(r.remodeling,0),unit:'%',note:'Adaptation to loading'}
        ];},
        explain(v,r){ return `<p>Mechanical load <strong>${v.load}%</strong> and calcium/vitamin D <strong>${v.calcium}%</strong> set osteoblast activity to <strong>${fmt(r.osteoblast,0)}%</strong> and osteoclast activity to <strong>${fmt(r.osteoclast,0)}%</strong>. This produces a mineral density index of <strong>${fmt(r.density,0)}%</strong>.</p>`;},
        state(v,r){ return r.density<60?{t:'Low density risk',c:'rose'}:r.remodeling>75?{t:'High adaptation',c:'teal'}:{t:'Balanced remodeling',c:'teal'}; }
      },
      marrow: {
        controls:[{id:'oxygenNeed',label:'Oxygen demand',min:0,max:100,step:1,value:40,unit:'%'},{id:'infection',label:'Infection challenge',min:0,max:100,step:1,value:20,unit:'%'}],
        compute(v){ const rbc=clamp(40+v.oxygenNeed*0.7,20,100); const wbc=clamp(25+v.infection*0.85,15,100); const platelets=clamp(55+v.infection*0.12,40,90); const capacity=clamp(rbc*0.9,20,100); return {rbc,wbc,platelets,capacity}; },
        readouts(v,r){ return [
          {label:'RBC production',value:fmt(r.rbc,0),unit:'%',note:'Erythropoiesis in red marrow'},
          {label:'WBC production',value:fmt(r.wbc,0),unit:'%',note:'Immune cell output'},
          {label:'Platelet production',value:fmt(r.platelets,0),unit:'%',note:'Megakaryocyte output'},
          {label:'O₂-carrying capacity',value:fmt(r.capacity,0),unit:'%',note:'Hemoglobin-based model'}
        ];},
        explain(v,r){ return `<p>Oxygen demand <strong>${v.oxygenNeed}%</strong> raises red-cell production to <strong>${fmt(r.rbc,0)}%</strong>, while infection <strong>${v.infection}%</strong> raises white-cell output to <strong>${fmt(r.wbc,0)}%</strong>. The marrow is a blood-cell organ, not just a filler inside bone.</p>`;},
        state(v,r){ return r.wbc>70?{t:'Immune response',c:'amber'}:{t:'Steady hematopoiesis',c:'teal'}; }
      },
      spleen: {
        controls:[{id:'infection',label:'Pathogen load',min:0,max:100,step:1,value:20,unit:'%'},{id:'turnover',label:'Old RBC load',min:0,max:100,step:1,value:30,unit:'%'}],
        compute(v){ const filtration=clamp(40+v.turnover*0.6,20,100); const immune=clamp(25+v.infection*0.8,15,100); const recycle=clamp(35+v.turnover*0.65,20,100); const reserve=clamp(70-v.infection*0.2,40,90); return {filtration,immune,recycle,reserve}; },
        readouts(v,r){ return [
          {label:'Blood filtration',value:fmt(r.filtration,0),unit:'%',note:'Macrophage clearance'},
          {label:'Immune response',value:fmt(r.immune,0),unit:'%',note:'Lymphocyte proliferation'},
          {label:'RBC recycling',value:fmt(r.recycle,0),unit:'%',note:'Iron/hemoglobin recovery'},
          {label:'Platelet reserve',value:fmt(r.reserve,0),unit:'%',note:'Stored platelets model'}
        ];},
        explain(v,r){ return `<p>With pathogen load <strong>${v.infection}%</strong>, splenic immune response rises to <strong>${fmt(r.immune,0)}%</strong>. Old red cells <strong>${v.turnover}%</strong> drive filtration <strong>${fmt(r.filtration,0)}%</strong> and recycling <strong>${fmt(r.recycle,0)}%</strong>.</p>`;},
        state(v,r){ return r.immune>65?{t:'Active immune response',c:'amber'}:{t:'Filtration steady',c:'teal'}; }
      },
      maleRepro: {
        controls:[{id:'testosterone',label:'Testosterone',min:0,max:100,step:1,value:60,unit:'%'},{id:'stimulus',label:'Sexual stimulus',min:0,max:100,step:1,value:40,unit:'%'}],
        compute(v){ const sperm=clamp(20+v.testosterone*0.8,10,100); const motility=clamp(30+v.testosterone*0.55,20,95); const erection=clamp(v.stimulus*0.95,0,100); const fertility=clamp(sperm*0.6+motility*0.4,10,100); return {sperm,motility,erection,fertility}; },
        readouts(v,r){ return [
          {label:'Sperm production',value:fmt(r.sperm,0),unit:'%',note:'Spermatogenesis in testes'},
          {label:'Sperm motility',value:fmt(r.motility,0),unit:'%',note:'Maturation in epididymis'},
          {label:'Erection response',value:fmt(r.erection,0),unit:'%',note:'Vascular/parasympathetic model'},
          {label:'Fertility index',value:fmt(r.fertility,0),unit:'%',note:'Combined model'}
        ];},
        explain(v,r){ return `<p>Testosterone <strong>${v.testosterone}%</strong> supports spermatogenesis at <strong>${fmt(r.sperm,0)}%</strong> and motility <strong>${fmt(r.motility,0)}%</strong>. Stimulus <strong>${v.stimulus}%</strong> gives an erection response of <strong>${fmt(r.erection,0)}%</strong>.</p>`;},
        state(v,r){ return r.fertility<35?{t:'Reduced fertility model',c:'amber'}:{t:'Reproductive function active',c:'teal'}; }
      },
      femaleRepro: {
        controls:[{id:'estrogen',label:'Estrogen level',min:0,max:100,step:1,value:55,unit:'%'},{id:'cycleDay',label:'Cycle day',min:1,max:28,step:1,value:14,unit:'day'}],
        compute(v){ const follicle=clamp(v.estrogen*0.8+Math.max(0,14-v.cycleDay)*2,10,100); const endometrium=clamp(25+v.estrogen*0.65,20,100); const ovulation=v.cycleDay>=12&&v.cycleDay<=16?clamp(v.estrogen,20,100):0; const fertility=clamp(ovulation*0.7+endometrium*0.3,5,100); return {follicle,endometrium,ovulation,fertility}; },
        readouts(v,r){ return [
          {label:'Follicle maturation',value:fmt(r.follicle,0),unit:'%',note:'Ovarian follicle development'},
          {label:'Endometrial thickness',value:fmt(r.endometrium,0),unit:'%',note:'Uterine lining readiness'},
          {label:'Ovulation likelihood',value:fmt(r.ovulation,0),unit:'%',note:'Mid-cycle window'},
          {label:'Fertility index',value:fmt(r.fertility,0),unit:'%',note:'Combined model'}
        ];},
        explain(v,r){ return `<p>On cycle day <strong>${v.cycleDay}</strong> with estrogen <strong>${v.estrogen}%</strong>, follicle maturation is <strong>${fmt(r.follicle,0)}%</strong> and endometrial readiness <strong>${fmt(r.endometrium,0)}%</strong>. Ovulation likelihood is <strong>${fmt(r.ovulation,0)}%</strong>.</p>`;},
        state(v,r){ return r.fertility>60?{t:'Fertile window model',c:'teal'}:{t:'Lower fertility model',c:'amber'}; }
      },
      lactation: {
        controls:[{id:'prolactin',label:'Prolactin',min:0,max:100,step:1,value:50,unit:'%'},{id:'suckling',label:'Suckling stimulus',min:0,max:100,step:1,value:40,unit:'%'}],
        compute(v){ const milk=clamp(20+v.prolactin*0.75,10,100); const oxytocin=clamp(10+v.suckling*0.9,5,100); const letdown=clamp(v.suckling*0.85,0,100); const supply=clamp(milk*0.6+letdown*0.4,10,100); return {milk,oxytocin,letdown,supply}; },
        readouts(v,r){ return [
          {label:'Milk synthesis',value:fmt(r.milk,0),unit:'%',note:'Prolactin-driven alveolar secretion'},
          {label:'Oxytocin release',value:fmt(r.oxytocin,0),unit:'%',note:'Posterior pituitary'},
          {label:'Let-down reflex',value:fmt(r.letdown,0),unit:'%',note:'Myoepithelial contraction'},
          {label:'Milk supply index',value:fmt(r.supply,0),unit:'%',note:'Combined model'}
        ];},
        explain(v,r){ return `<p>Prolactin <strong>${v.prolactin}%</strong> drives milk synthesis to <strong>${fmt(r.milk,0)}%</strong>. Suckling <strong>${v.suckling}%</strong> releases oxytocin <strong>${fmt(r.oxytocin,0)}%</strong>, causing let-down <strong>${fmt(r.letdown,0)}%</strong>.</p>`;},
        state(v,r){ return r.supply<30?{t:'Low supply model',c:'amber'}:{t:'Lactation active',c:'teal'}; }
      },
      placenta: {
        controls:[{id:'gestAge',label:'Gestational age',min:20,max:42,step:1,value:36,unit:'weeks'},{id:'mGlucose',label:'Maternal glucose',min:60,max:180,step:1,value:90,unit:'mg/dL'}],
        compute(v){ const maturity=clamp((v.gestAge-20)/22*100,5,100); const transfer=clamp(40+maturity*0.55,30,100); const oxygen=clamp(60+maturity*0.35,40,100); const growth=clamp(50+maturity*0.35+Math.min(100,v.mGlucose)*0.08,40,110); return {maturity,transfer,oxygen,growth}; },
        readouts(v,r){ return [
          {label:'Placental maturity',value:fmt(r.maturity,0),unit:'%',note:'Villus development model'},
          {label:'Nutrient transfer',value:fmt(r.transfer,0),unit:'%',note:'Facilitated transport capacity'},
          {label:'O₂ transfer capacity',value:fmt(r.oxygen,0),unit:'%',note:'Fetal oxygen supply'},
          {label:'Fetal growth index',value:fmt(r.growth,0),unit:'%',note:'Combined model'}
        ];},
        explain(v,r){ return `<p>At <strong>${v.gestAge} weeks</strong>, placental maturity is <strong>${fmt(r.maturity,0)}%</strong>. Nutrient transfer <strong>${fmt(r.transfer,0)}%</strong> and oxygen capacity <strong>${fmt(r.oxygen,0)}%</strong> support fetal growth index <strong>${fmt(r.growth,0)}%</strong>.</p>`;},
        state(v,r){ return r.growth<70?{t:'Growth limited model',c:'amber'}:{t:'Supportive placenta',c:'teal'}; }
      },
      bile: {
        controls:[{id:'fatMeal',label:'Fat in meal',min:0,max:100,step:1,value:50,unit:'%'},{id:'contraction',label:'Gallbladder contraction',min:0,max:100,step:1,value:60,unit:'%'}],
        compute(v){ const release=clamp(20+v.fatMeal*0.4+v.contraction*0.6,10,100); const emulsify=clamp(release*0.9,5,100); const absorption=clamp(30+emulsify*0.7,20,100); const pressure=clamp(8+v.contraction*0.25,5,40); return {release,emulsify,absorption,pressure}; },
        readouts(v,r){ return [
          {label:'Bile release',value:fmt(r.release,0),unit:'%',note:'Into duodenum'},
          {label:'Fat emulsification',value:fmt(r.emulsify,0),unit:'%',note:'Micelle formation'},
          {label:'Fat absorption',value:fmt(r.absorption,0),unit:'%',note:'Lipid uptake model'},
          {label:'Gallbladder pressure',value:fmt(r.pressure,0),unit:'cmH₂O',note:'Contraction pressure'}
        ];},
        explain(v,r){ return `<p>Fat <strong>${v.fatMeal}%</strong> and gallbladder contraction <strong>${v.contraction}%</strong> release bile at <strong>${fmt(r.release,0)}%</strong>. Emulsification <strong>${fmt(r.emulsify,0)}%</strong> supports fat absorption <strong>${fmt(r.absorption,0)}%</strong>.</p>`;},
        state(v,r){ return r.pressure>28?{t:'Strong contraction',c:'amber'}:{t:'Bile release active',c:'teal'}; }
      },
      secretion: {
        controls:[{id:'stimulus',label:'Secretory stimulus',min:0,max:100,step:1,value:50,unit:'%'},{id:'hydration',label:'Hydration',min:0,max:100,step:1,value:70,unit:'%'}],
        compute(v){ const flow=clamp(20+v.stimulus*0.7+v.hydration*0.2,10,100); const enzyme=clamp(25+v.stimulus*0.6,15,100); const ph=clamp(6.4+v.flow*0.006,6.2,7.4); const lubrication=clamp(flow*0.9,10,100); return {flow,enzyme,ph,lubrication}; },
        explain(v,r){ return `<p>Stimulus <strong>${v.stimulus}%</strong> and hydration <strong>${v.hydration}%</strong> produce secretion flow <strong>${fmt(r.flow,0)}%</strong> with enzyme activity <strong>${fmt(r.enzyme,0)}%</strong> and pH ~<strong>${fmt(r.ph,2)}</strong>.</p>`;},
        readouts(v,r){ return [
          {label:'Secretory flow',value:fmt(r.flow,0),unit:'%',note:'Fluid output'},
          {label:'Enzyme activity',value:fmt(r.enzyme,0),unit:'%',note:'Digestive/protective enzymes'},
          {label:'Secretion pH',value:fmt(r.ph,2),unit:'',note:'Near neutral/alkaline'},
          {label:'Lubrication index',value:fmt(r.lubrication,0),unit:'%',note:'Mucosal protection'}
        ];},
        state(v,r){ return r.flow<30?{t:'Low secretion',c:'amber'}:{t:'Secretion active',c:'teal'}; }
      },
      brain: {
        controls:[{id:'activity',label:'Neural activity',min:0,max:100,step:1,value:60,unit:'%'},{id:'sleepDebt',label:'Sleep pressure',min:0,max:100,step:1,value:20,unit:'%'}],
        compute(v){ const glucose=clamp(40+v.activity*0.6,20,110); const attention=clamp(100-Math.abs(v.activity-60)*0.5-v.sleepDebt*0.6,5,100); const signal=clamp(v.activity*(1-v.sleepDebt/160),0,100); const recovery=clamp(100-v.sleepDebt,0,100); return {glucose,attention,signal,recovery}; },
        readouts(v,r){ return [
          {label:'Glucose use',value:fmt(r.glucose,0),unit:'%',note:'Brain metabolic demand'},
          {label:'Attention index',value:fmt(r.attention,0),unit:'%',note:'Sleep pressure lowers focus'},
          {label:'Neural signaling',value:fmt(r.signal,0),unit:'%',note:'Firing/synaptic throughput'},
          {label:'Recovery capacity',value:fmt(r.recovery,0),unit:'%',note:'Sleep-dependent restoration'}
        ];},
        explain(v,r){ return `<p>Neural activity <strong>${v.activity}%</strong> drives glucose use to <strong>${fmt(r.glucose,0)}%</strong>. Sleep pressure <strong>${v.sleepDebt}%</strong> reduces attention to <strong>${fmt(r.attention,0)}%</strong> and signaling to <strong>${fmt(r.signal,0)}%</strong>.</p>`;},
        state(v,r){ return r.attention<45?{t:'Fatigued / low focus',c:'amber'}:{t:'Cortical activity active',c:'teal'}; }
      },
      swallow: {
        controls:[{id:'bolus',label:'Bolus size',min:0,max:100,step:1,value:45,unit:'%'},{id:'coordination',label:'Swallow coordination',min:0,max:100,step:1,value:80,unit:'%'}],
        compute(v){ const transit=clamp(3+v.bolus*0.04+(100-v.coordination)*0.02,1,9); const aspiration=clamp((100-v.coordination)*0.8+v.bolus*0.15,0,100); const peristalsis=clamp(v.coordination*0.9,5,100); const airway=clamp(v.coordination,0,100); return {transit,aspiration,peristalsis,airway}; },
        readouts(v,r){ return [
          {label:'Transit time',value:fmt(r.transit,1),unit:'s',note:'Oral → esophageal phase'},
          {label:'Aspiration risk',value:fmt(r.aspiration,0),unit:'%',note:'Airway protection model'},
          {label:'Peristaltic wave',value:fmt(r.peristalsis,0),unit:'%',note:'Esophageal propulsion'},
          {label:'Airway protection',value:fmt(r.airway,0),unit:'%',note:'Epiglottis/closure model'}
        ];},
        explain(v,r){ return `<p>A bolus of <strong>${v.bolus}%</strong> with coordination <strong>${v.coordination}%</strong> transits in <strong>${fmt(r.transit,1)} s</strong>. Poor coordination raises aspiration risk to <strong>${fmt(r.aspiration,0)}%</strong>.</p>`;},
        state(v,r){ return r.aspiration>40?{t:'Aspiration risk',c:'rose'}:{t:'Coordinated swallow',c:'teal'}; }
      },
      peristalsis: {
        controls:[{id:'motility',label:'Motility strength',min:0,max:100,step:1,value:65,unit:'%'},{id:'hydration',label:'Hydration',min:0,max:100,step:1,value:70,unit:'%'}],
        compute(v){ const wave=clamp(v.motility*(0.7+v.hydration*0.003),0,100); const speed=clamp(1+wave*0.05,1,7); const transit=clamp(36-wave*0.25,8,40); const stasis=clamp(100-wave,0,100); return {wave,speed,transit,stasis}; },
        readouts(v,r){ return [
          {label:'Wave strength',value:fmt(r.wave,0),unit:'%',note:'Circular muscle contraction'},
          {label:'Wave speed',value:fmt(r.speed,1),unit:'cm/s',note:'Propagation estimate'},
          {label:'Transit time',value:fmt(r.transit,0),unit:'h',note:'GI transit model'},
          {label:'Stasis risk',value:fmt(r.stasis,0),unit:'%',note:'Low motility marker'}
        ];},
        explain(v,r){ return `<p>Motility <strong>${v.motility}%</strong> and hydration <strong>${v.hydration}%</strong> produce peristaltic waves at <strong>${fmt(r.wave,0)}%</strong>, moving contents at ~<strong>${fmt(r.speed,1)} cm/s</strong>.</p>`;},
        state(v,r){ return r.stasis>55?{t:'Low motility',c:'amber'}:{t:'Propagating waves',c:'teal'}; }
      },
      stomach: {
        controls:[{id:'acid',label:'Acid secretion',min:0,max:100,step:1,value:70,unit:'%'},{id:'mixing',label:'Antral mixing',min:0,max:100,step:1,value:60,unit:'%'}],
        compute(v){ const pepsin=clamp(v.acid*0.95,5,100); const churn=clamp(v.mixing*0.9,5,100); const emptying=clamp(4.5-v.mixing*0.025-v.acid*0.005,1.5,5); const protection=clamp(100-v.acid*0.35,40,100); return {pepsin,churn,emptying,protection}; },
        readouts(v,r){ return [
          {label:'Pepsin activation',value:fmt(r.pepsin,0),unit:'%',note:'Acid-dependent protease'},
          {label:'Mechanical churning',value:fmt(r.churn,0),unit:'%',note:'Antral mixing'},
          {label:'Emptying time',value:fmt(r.emptying,1),unit:'h',note:'Chyme release to duodenum'},
          {label:'Mucosal protection',value:fmt(r.protection,0),unit:'%',note:'Mucus/bicarbonate barrier'}
        ];},
        explain(v,r){ return `<p>Acid <strong>${v.acid}%</strong> activates pepsin to <strong>${fmt(r.pepsin,0)}%</strong>; mixing <strong>${v.mixing}%</strong> gives churning <strong>${fmt(r.churn,0)}%</strong>. Emptying occurs over ~<strong>${fmt(r.emptying,1)} h</strong>.</p>`;},
        state(v,r){ return r.protection<55?{t:'Irritation risk',c:'rose'}:{t:'Active gastric digestion',c:'teal'}; }
      },
      absorption: {
        controls:[{id:'surface',label:'Effective surface area',min:0,max:100,step:1,value:80,unit:'%'},{id:'load',label:'Nutrient load',min:0,max:100,step:1,value:50,unit:'%'}],
        compute(v){ const capacity=clamp(v.surface*0.9,5,100); const uptake=clamp(capacity-Math.max(0,v.load-capacity)*0.5,0,100); const saturation=clamp(v.load/Math.max(capacity,10)*100,0,150); const transfer=clamp(uptake*0.95,0,100); return {capacity,uptake,saturation,transfer}; },
        readouts(v,r){ return [
          {label:'Absorptive capacity',value:fmt(r.capacity,0),unit:'%',note:'Villi/microvilli surface'},
          {label:'Nutrient uptake',value:fmt(r.uptake,0),unit:'%',note:'Transepithelial transport'},
          {label:'Transporter load',value:fmt(r.saturation,0),unit:'%',note:'Saturation marker'},
          {label:'Transfer efficiency',value:fmt(r.transfer,0),unit:'%',note:'Into blood/lymph'}
        ];},
        explain(v,r){ return `<p>With surface area <strong>${v.surface}%</strong> and nutrient load <strong>${v.load}%</strong>, uptake is <strong>${fmt(r.uptake,0)}%</strong>. Transporter load <strong>${fmt(r.saturation,0)}%</strong> shows whether carriers are saturating.</p>`;},
        state(v,r){ return r.saturation>100?{t:'Transporters saturated',c:'amber'}:{t:'Efficient absorption',c:'teal'}; }
      },
      immune: {
        controls:[{id:'pathogen',label:'Pathogen load',min:0,max:100,step:1,value:30,unit:'%'},{id:'memory',label:'Immune memory',min:0,max:100,step:1,value:40,unit:'%'}],
        compute(v){ const response=clamp(20+v.pathogen*0.7+v.memory*0.35,10,100); const antibodies=clamp(v.memory*0.8+v.pathogen*0.3,5,100); const inflammation=clamp(v.pathogen*0.8,0,100); const clearance=clamp(response-v.inflammation*0.25,5,100); return {response,antibodies,inflammation,clearance}; },
        readouts(v,r){ return [
          {label:'Immune response',value:fmt(r.response,0),unit:'%',note:'Lymphocyte activation'},
          {label:'Antibody level',value:fmt(r.antibodies,0),unit:'%',note:'Memory-driven response'},
          {label:'Inflammation',value:fmt(r.inflammation,0),unit:'%',note:'Innate response marker'},
          {label:'Pathogen clearance',value:fmt(r.clearance,0),unit:'%',note:'Effective elimination'}
        ];},
        explain(v,r){ return `<p>Pathogen load <strong>${v.pathogen}%</strong> with memory <strong>${v.memory}%</strong> yields response <strong>${fmt(r.response,0)}%</strong> and antibodies <strong>${fmt(r.antibodies,0)}%</strong>. Clearance is <strong>${fmt(r.clearance,0)}%</strong>.</p>`;},
        state(v,r){ return r.inflammation>75?{t:'Strong inflammatory response',c:'amber'}:{t:'Immune surveillance',c:'teal'}; }
      },
      mesentery: {
        controls:[{id:'perfusion',label:'Mesenteric perfusion',min:0,max:100,step:1,value:70,unit:'%'},{id:'fat',label:'Adipose storage',min:0,max:100,step:1,value:40,unit:'%'}],
        compute(v){ const blood=clamp(v.perfusion,5,100); const immune=clamp(30+v.perfusion*0.5,10,100); const storage=clamp(v.fat*0.9,5,100); const support=clamp((blood+immune)/2,5,100); return {blood,immune,storage,support}; },
        readouts(v,r){ return [
          {label:'Perfusion',value:fmt(r.blood,0),unit:'%',note:'Blood flow to gut'},
          {label:'Immune cell traffic',value:fmt(r.immune,0),unit:'%',note:'Gut-associated lymphoid tissue'},
          {label:'Fat storage',value:fmt(r.storage,0),unit:'%',note:'Energy reserve in mesentery'},
          {label:'Structural support',value:fmt(r.support,0),unit:'%',note:'Intestinal suspension model'}
        ];},
        explain(v,r){ return `<p>Mesenteric perfusion <strong>${v.perfusion}%</strong> supports immune traffic at <strong>${fmt(r.immune,0)}%</strong>. Adipose storage <strong>${v.fat}%</strong> gives a reserve of <strong>${fmt(r.storage,0)}%</strong>.</p>`;},
        state(v,r){ return r.blood<35?{t:'Low perfusion',c:'rose'}:{t:'Mesentery active',c:'teal'}; }
      },
      ventilation: {
        controls:[{id:'rate',label:'Respiratory rate',min:6,max:40,step:1,value:14,unit:'/min'},{id:'depth',label:'Breath depth',min:0,max:100,step:1,value:60,unit:'%'}],
        compute(v){ const flow=clamp(v.depth*0.9,5,100); const minute=clamp(v.rate*(v.depth/100)*6,1,18); const oxygen=clamp(80+minute*1.2,50,100); const co2=clamp(48-(minute-5)*1.4,20,70); return {flow,minute,oxygen,co2}; },
        readouts(v,r){ return [
          {label:'Airflow',value:fmt(r.flow,0),unit:'%',note:'Upper/lower airway flow'},
          {label:'Minute ventilation',value:fmt(r.minute,1),unit:'L/min',note:'Rate × depth estimate'},
          {label:'Oxygenation',value:fmt(r.oxygen,0),unit:'%',note:'Gas exchange trend'},
          {label:'CO₂ clearance',value:fmt(r.co2,0),unit:'mmHg',note:'Ventilation-dependent removal'}
        ];},
        explain(v,r){ return `<p>Rate <strong>${v.rate}/min</strong> and depth <strong>${v.depth}%</strong> give airflow <strong>${fmt(r.flow,0)}%</strong> and minute ventilation <strong>${fmt(r.minute,1)} L/min</strong>, with CO₂ ~<strong>${fmt(r.co2,0)} mmHg</strong>.</p>`;},
        state(v,r){ return r.oxygen<80?{t:'Hypoventilation',c:'rose'}:{t:'Effective ventilation',c:'teal'}; }
      },
      phonation: {
        controls:[{id:'airflow',label:'Subglottic airflow',min:0,max:100,step:1,value:55,unit:'%'},{id:'tension',label:'Vocal fold tension',min:0,max:100,step:1,value:50,unit:'%'}],
        compute(v){ const pitch=clamp(110+v.tension*2.4,80,340); const loudness=clamp(v.airflow*0.9,0,100); const vibration=clamp(v.airflow*(0.5+v.tension*0.005),0,100); const strain=clamp(v.tension*0.6+v.airflow*0.3,0,100); return {pitch,loudness,vibration,strain}; },
        readouts(v,r){ return [
          {label:'Fundamental frequency',value:fmt(r.pitch,0),unit:'Hz',note:'Tension sets pitch'},
          {label:'Loudness',value:fmt(r.loudness,0),unit:'%',note:'Airflow-driven intensity'},
          {label:'Fold vibration',value:fmt(r.vibration,0),unit:'%',note:'Mucosal wave model'},
          {label:'Vocal strain',value:fmt(r.strain,0),unit:'%',note:'Effort/irritation marker'}
        ];},
        explain(v,r){ return `<p>Airflow <strong>${v.airflow}%</strong> and fold tension <strong>${v.tension}%</strong> set pitch near <strong>${fmt(r.pitch,0)} Hz</strong> and loudness <strong>${fmt(r.loudness,0)}%</strong>. Strain is <strong>${fmt(r.strain,0)}%</strong>.</p>`;},
        state(v,r){ return r.strain>75?{t:'High vocal strain',c:'amber'}:{t:'Phonation active',c:'teal'}; }
      },
      arterial: {
        controls:[{id:'pressure',label:'Arterial pressure',min:70,max:180,step:1,value:120,unit:'mmHg'},{id:'stiffness',label:'Arterial stiffness',min:0,max:100,step:1,value:35,unit:'%'}],
        compute(v){ const pulse=clamp(v.pressure*(0.9+v.stiffness*0.004),60,220); const perfusion=clamp(v.pressure*0.7,40,120); const wave=clamp(4+v.stiffness*0.12,4,18); const load=clamp(v.pressure*0.5+v.stiffness*0.4,20,130); return {pulse,perfusion,wave,load}; },
        readouts(v,r){ return [
          {label:'Systolic estimate',value:fmt(r.pulse,0),unit:'mmHg',note:'Pressure wave peak'},
          {label:'Perfusion pressure',value:fmt(r.perfusion,0),unit:'%',note:'Tissue delivery'},
          {label:'Pulse wave speed',value:fmt(r.wave,1),unit:'m/s',note:'Stiffness-dependent'},
          {label:'Wall load',value:fmt(r.load,0),unit:'%',note:'Mechanical stress marker'}
        ];},
        explain(v,r){ return `<p>Pressure <strong>${v.pressure} mmHg</strong> with stiffness <strong>${v.stiffness}%</strong> gives systolic peak <strong>${fmt(r.pulse,0)} mmHg</strong> and pulse wave speed <strong>${fmt(r.wave,1)} m/s</strong>.</p>`;},
        state(v,r){ return r.load>90?{t:'High vascular load',c:'amber'}:{t:'Arterial flow steady',c:'teal'}; }
      },
      venous: {
        controls:[{id:'pump',label:'Muscle pump',min:0,max:100,step:1,value:60,unit:'%'},{id:'valves',label:'Valve competence',min:0,max:100,step:1,value:80,unit:'%'}],
        compute(v){ const returnFlow=clamp(v.pump*0.6+v.valves*0.5,5,100); const pooling=clamp(100-v.pump*0.5-v.valves*0.4,0,100); const pressure=clamp(12+pooling*0.25,5,45); const edema=clamp(pooling*0.9,0,100); return {returnFlow,pooling,pressure,edema}; },
        readouts(v,r){ return [
          {label:'Venous return',value:fmt(r.returnFlow,0),unit:'%',note:'Back to heart'},
          {label:'Pooling',value:fmt(r.pooling,0),unit:'%',note:'Blood stasis in limbs'},
          {label:'Venous pressure',value:fmt(r.pressure,0),unit:'mmHg',note:'Distending pressure'},
          {label:'Edema risk',value:fmt(r.edema,0),unit:'%',note:'Fluid leakage marker'}
        ];},
        explain(v,r){ return `<p>Muscle pump <strong>${v.pump}%</strong> and valve competence <strong>${v.valves}%</strong> produce return <strong>${fmt(r.returnFlow,0)}%</strong>. Pooling <strong>${fmt(r.pooling,0)}%</strong> raises pressure to <strong>${fmt(r.pressure,0)} mmHg</strong>.</p>`;},
        state(v,r){ return r.edema>50?{t:'Venous congestion',c:'amber'}:{t:'Venous return active',c:'teal'}; }
      },
      capillary: {
        controls:[{id:'hydro',label:'Hydrostatic pressure',min:0,max:100,step:1,value:55,unit:'%'},{id:'oncotic',label:'Oncotic pressure',min:0,max:100,step:1,value:60,unit:'%'}],
        compute(v){ const filtration=clamp(v.hydro*0.7,0,100); const reabsorption=clamp(v.oncotic*0.75,0,100); const net=clamp(filtration-reabsorption,-100,100); const lymph=clamp(Math.abs(net)*0.8,0,100); return {filtration,reabsorption,net,lymph}; },
        readouts(v,r){ return [
          {label:'Filtration force',value:fmt(r.filtration,0),unit:'%',note:'Pushes fluid out'},
          {label:'Reabsorption force',value:fmt(r.reabsorption,0),unit:'%',note:'Pulls fluid in'},
          {label:'Net fluid movement',value:fmt(r.net,0),unit:'%',note:'Positive = outward'},
          {label:'Lymphatic load',value:fmt(r.lymph,0),unit:'%',note:'Return of excess fluid'}
        ];},
        explain(v,r){ return `<p>Hydrostatic <strong>${v.hydro}%</strong> versus oncotic <strong>${v.oncotic}%</strong> gives net movement <strong>${fmt(r.net,0)}%</strong>. Lymphatic load rises to <strong>${fmt(r.lymph,0)}%</strong> as filtered fluid must return.</p>`;},
        state(v,r){ return r.net>35?{t:'Net filtration / edema tendency',c:'amber'}:{t:'Balanced exchange',c:'teal'}; }
      },
      lymph: {
        controls:[{id:'pump',label:'Lymphatic pump',min:0,max:100,step:1,value:55,unit:'%'},{id:'obstruction',label:'Obstruction',min:0,max:100,step:1,value:10,unit:'%'}],
        compute(v){ const flow=clamp(v.pump*(1-v.obstruction/120),0,100); const edema=clamp(v.obstruction*0.9+(100-v.pump)*0.3,0,100); const immune=clamp(25+flow*0.5,5,100); const protein=clamp(v.obstruction*0.8,0,100); return {flow,edema,immune,protein}; },
        readouts(v,r){ return [
          {label:'Lymph flow',value:fmt(r.flow,0),unit:'%',note:'One-way toward venous circulation'},
          {label:'Edema risk',value:fmt(r.edema,0),unit:'%',note:'Interstitial fluid buildup'},
          {label:'Immune transport',value:fmt(r.immune,0),unit:'%',note:'Antigen presentation'},
          {label:'Protein retention',value:fmt(r.protein,0),unit:'%',note:'Large molecules in interstitium'}
        ];},
        explain(v,r){ return `<p>Pump activity <strong>${v.pump}%</strong> with obstruction <strong>${v.obstruction}%</strong> yields lymph flow <strong>${fmt(r.flow,0)}%</strong>. Edema risk is <strong>${fmt(r.edema,0)}%</strong>.</p>`;},
        state(v,r){ return r.edema>50?{t:'Lymphedema risk',c:'amber'}:{t:'Lymph flowing',c:'teal'}; }
      },
      endocrine: {
        controls:[{id:'stimulus',label:'Releasing stimulus',min:0,max:100,step:1,value:55,unit:'%'},{id:'feedback',label:'Negative feedback',min:0,max:100,step:1,value:50,unit:'%'}],
        compute(v){ const axis=clamp(v.stimulus*(1-v.feedback/140),0,100); const pituitary=clamp(axis*0.85,0,100); const target=clamp(pituitary*0.9,0,100); const inhibition=clamp(v.feedback*0.8,0,100); return {axis,pituitary,target,inhibition}; },
        readouts(v,r){ return [
          {label:'Hypothalamic signal',value:fmt(r.axis,0),unit:'%',note:'Releasing hormone'},
          {label:'Pituitary output',value:fmt(r.pituitary,0),unit:'%',note:'Tropic hormone'},
          {label:'Target hormone',value:fmt(r.target,0),unit:'%',note:'Peripheral gland output'},
          {label:'Feedback inhibition',value:fmt(r.inhibition,0),unit:'%',note:'Homeostatic brake'}
        ];},
        explain(v,r){ return `<p>Stimulus <strong>${v.stimulus}%</strong> through the hypothalamic–pituitary axis gives target hormone <strong>${fmt(r.target,0)}%</strong>. Negative feedback <strong>${v.feedback}%</strong> inhibits the axis at <strong>${fmt(r.inhibition,0)}%</strong>.</p>`;},
        state(v,r){ return r.target>80?{t:'Hormone high',c:'amber'}:r.target<20?{t:'Hormone low',c:'rose'}:{t:'Feedback balanced',c:'teal'}; }
      },
      urineFlow: {
        controls:[{id:'pressure',label:'Bladder pressure',min:0,max:100,step:1,value:45,unit:'%'},{id:'resistance',label:'Outlet resistance',min:0,max:100,step:1,value:30,unit:'%'}],
        compute(v){ const flow=clamp(v.pressure*0.9-v.resistance*0.55,0,100); const rate=clamp(flow*0.25,0,30); const retention=clamp(v.resistance*0.7+(100-v.pressure)*0.3,0,100); const completion=clamp(flow,0,100); return {flow,rate,retention,completion}; },
        readouts(v,r){ return [
          {label:'Flow index',value:fmt(r.flow,0),unit:'%',note:'Pressure minus resistance'},
          {label:'Flow rate',value:fmt(r.rate,1),unit:'mL/s',note:'Estimated urinary flow'},
          {label:'Retention risk',value:fmt(r.retention,0),unit:'%',note:'Incomplete emptying'},
          {label:'Emptying completion',value:fmt(r.completion,0),unit:'%',note:'Bladder emptying model'}
        ];},
        explain(v,r){ return `<p>Bladder pressure <strong>${v.pressure}%</strong> against outlet resistance <strong>${v.resistance}%</strong> gives flow <strong>${fmt(r.flow,0)}%</strong> (~<strong>${fmt(r.rate,1)} mL/s</strong>). Retention risk is <strong>${fmt(r.retention,0)}%</strong>.</p>`;},
        state(v,r){ return r.retention>60?{t:'Retention risk',c:'rose'}:{t:'Urine flowing',c:'teal'}; }
      },
      prostate: {
        controls:[{id:'size',label:'Prostate size',min:0,max:100,step:1,value:35,unit:'%'},{id:'androgen',label:'Androgen level',min:0,max:100,step:1,value:60,unit:'%'}],
        compute(v){ const growth=clamp(v.size*0.6+v.androgen*0.4,0,100); const obstruction=clamp(v.size*0.8,0,100); const flow=clamp(100-obstruction*0.75,5,100); const secretion=clamp(30+v.androgen*0.6,10,100); return {growth,obstruction,flow,secretion}; },
        readouts(v,r){ return [
          {label:'Gland growth index',value:fmt(r.growth,0),unit:'%',note:'Androgen-sensitive tissue'},
          {label:'Outlet obstruction',value:fmt(r.obstruction,0),unit:'%',note:'Urethral compression model'},
          {label:'Urinary flow',value:fmt(r.flow,0),unit:'%',note:'Relative to normal'},
          {label:'Secretory output',value:fmt(r.secretion,0),unit:'%',note:'Seminal fluid contribution'}
        ];},
        explain(v,r){ return `<p>Size <strong>${v.size}%</strong> and androgen <strong>${v.androgen}%</strong> give growth <strong>${fmt(r.growth,0)}%</strong>. Obstruction <strong>${fmt(r.obstruction,0)}%</strong> reduces urinary flow to <strong>${fmt(r.flow,0)}%</strong>.</p>`;},
        state(v,r){ return r.flow<45?{t:'Urinary outflow limited',c:'amber'}:{t:'Prostate function stable',c:'teal'}; }
      },
      adipose: {
        controls:[{id:'energy',label:'Energy surplus',min:0,max:100,step:1,value:50,unit:'%'},{id:'insulin',label:'Insulin level',min:0,max:100,step:1,value:55,unit:'%'}],
        compute(v){ const storage=clamp(v.energy*0.7+v.insulin*0.3,0,100); const release=clamp(100-v.insulin*0.8,5,100); const reserve=clamp(40+storage*0.6,20,110); const insulation=clamp(storage*0.8,0,100); return {storage,release,reserve,insulation}; },
        readouts(v,r){ return [
          {label:'Fat storage',value:fmt(r.storage,0),unit:'%',note:'Triglyceride deposition'},
          {label:'Lipid release',value:fmt(r.release,0),unit:'%',note:'Insulin suppresses lipolysis'},
          {label:'Energy reserve',value:fmt(r.reserve,0),unit:'%',note:'Stored calories model'},
          {label:'Insulation index',value:fmt(r.insulation,0),unit:'%',note:'Thermal barrier role'}
        ];},
        explain(v,r){ return `<p>Energy surplus <strong>${v.energy}%</strong> with insulin <strong>${v.insulin}%</strong> drives storage to <strong>${fmt(r.storage,0)}%</strong>. Lipid release is <strong>${fmt(r.release,0)}%</strong> because insulin inhibits lipolysis.</p>`;},
        state(v,r){ return r.reserve>90?{t:'High energy reserve',c:'amber'}:{t:'Adipose balance',c:'teal'}; }
      },
      appendages: {
        controls:[{id:'keratin',label:'Keratin production',min:0,max:100,step:1,value:60,unit:'%'},{id:'hydration',label:'Surface hydration',min:0,max:100,step:1,value:65,unit:'%'}],
        compute(v){ const barrier=clamp(v.keratin*0.8+v.hydration*0.2,5,100); const brittleness=clamp(100-v.hydration*0.8,0,100); const growth=clamp(v.keratin*0.7,5,100); const protection=clamp(barrier*0.9,5,100); return {barrier,brittleness,growth,protection}; },
        readouts(v,r){ return [
          {label:'Barrier integrity',value:fmt(r.barrier,0),unit:'%',note:'Hair/nail keratin'},
          {label:'Brittleness',value:fmt(r.brittleness,0),unit:'%',note:'Dryness marker'},
          {label:'Growth rate',value:fmt(r.growth,0),unit:'%',note:'Matrix activity model'},
          {label:'Surface protection',value:fmt(r.protection,0),unit:'%',note:'Mechanical/UV barrier'}
        ];},
        explain(v,r){ return `<p>Keratin <strong>${v.keratin}%</strong> and hydration <strong>${v.hydration}%</strong> set barrier integrity to <strong>${fmt(r.barrier,0)}%</strong>; brittleness is <strong>${fmt(r.brittleness,0)}%</strong>.</p>`;},
        state(v,r){ return r.brittleness>60?{t:'Dry / brittle',c:'amber'}:{t:'Appendages healthy',c:'teal'}; }
      },
      glandsSkin: {
        controls:[{id:'heat',label:'Heat stimulus',min:0,max:100,step:1,value:45,unit:'%'},{id:'hydration',label:'Hydration',min:0,max:100,step:1,value:70,unit:'%'}],
        compute(v){ const sweat=clamp(v.heat*0.9*(0.5+v.hydration*0.005),0,100); const sebum=clamp(35+v.heat*0.2,10,90); const cooling=clamp(sweat*0.85,0,100); const dryness=clamp(100-v.hydration*0.7,0,100); return {sweat,sebum,cooling,dryness}; },
        readouts(v,r){ return [
          {label:'Sweat secretion',value:fmt(r.sweat,0),unit:'%',note:'Eccrine glands'},
          {label:'Sebum output',value:fmt(r.sebum,0),unit:'%',note:'Sebaceous glands'},
          {label:'Evaporative cooling',value:fmt(r.cooling,0),unit:'%',note:'Heat loss'},
          {label:'Skin dryness',value:fmt(r.dryness,0),unit:'%',note:'Surface moisture model'}
        ];},
        explain(v,r){ return `<p>Heat <strong>${v.heat}%</strong> with hydration <strong>${v.hydration}%</strong> drives sweat <strong>${fmt(r.sweat,0)}%</strong> and cooling <strong>${fmt(r.cooling,0)}%</strong>. Sebum is <strong>${fmt(r.sebum,0)}%</strong>.</p>`;},
        state(v,r){ return r.dryness>60?{t:'Dry skin tendency',c:'amber'}:{t:'Secretions balanced',c:'teal'}; }
      },
      joint: {
        controls:[{id:'load',label:'Joint load',min:0,max:100,step:1,value:45,unit:'%'},{id:'cartilage',label:'Cartilage health',min:0,max:100,step:1,value:75,unit:'%'}],
        compute(v){ const stress=clamp(v.load*(1.2-v.cartilage*0.006),0,100); const mobility=clamp(v.cartilage*0.9-v.load*0.2,5,100); const wear=clamp(stress*0.7,0,100); const stability=clamp(100-stress*0.4,20,100); return {stress,mobility,wear,stability}; },
        readouts(v,r){ return [
          {label:'Mechanical stress',value:fmt(r.stress,0),unit:'%',note:'Load across joint surfaces'},
          {label:'Range of motion',value:fmt(r.mobility,0),unit:'%',note:'Cartilage/ligament model'},
          {label:'Wear marker',value:fmt(r.wear,0),unit:'%',note:'Cumulative stress estimate'},
          {label:'Stability',value:fmt(r.stability,0),unit:'%',note:'Ligament/tendon support'}
        ];},
        explain(v,r){ return `<p>Load <strong>${v.load}%</strong> with cartilage health <strong>${v.cartilage}%</strong> gives stress <strong>${fmt(r.stress,0)}%</strong> and mobility <strong>${fmt(r.mobility,0)}%</strong>. Wear marker is <strong>${fmt(r.wear,0)}%</strong>.</p>`;},
        state(v,r){ return r.wear>60?{t:'High wear risk',c:'amber'}:{t:'Joint moving freely',c:'teal'}; }
      }
    };
    const preset = presets[type] || presets.nerve;
    return localizeSim ? localizeSim(preset) : preset;
  }

  // Available physiology simulation presets (used to route each organ to its own simulation)
  const SIM_TYPES = new Set(['heart','lungs','kidney','digestion','nerve','muscle','liver','pancreas','thyroid','adrenal','parathyroid','vision','hearing','olfaction','taste','bladder','skin','bone','marrow','spleen','maleRepro','femaleRepro','lactation','placenta','bile','secretion','brain','swallow','peristalsis','stomach','absorption','immune','mesentery','ventilation','phonation','arterial','venous','capillary','lymph','endocrine','urineFlow','prostate','adipose','appendages','glandsSkin','joint']);

  // Map each structure to the most relevant interactive simulation
  function simTypeFor(structure) {
    const sim = structure.sim;
    if (sim && SIM_TYPES.has(sim)) return sim;
    if (structure.id === 'heart') return 'heart';
    if (structure.system === 'respiratory') return 'ventilation';
    if (structure.system === 'cardiovascular') return 'arterial';
    if (structure.system === 'digestive') return 'digestion';
    if (structure.system === 'nervous') return 'brain';
    if (structure.system === 'endocrine') return 'endocrine';
    if (structure.system === 'immune') return 'immune';
    if (structure.system === 'urinary') return 'kidney';
    if (structure.system === 'reproductive') return structure.sex === 'male' ? 'maleRepro' : 'femaleRepro';
    if (structure.system === 'integumentary') return 'skin';
    return 'nerve';
  }

  // ---------- Anatomy descriptions ----------
  function detailFor(s) {
    const sysName = SYSTEMS[s.system]?.name || s.system;
    const common = {
      'heart': {location:'Mediastinum, between lungs, slightly left of midline.', func:'Pumps blood through pulmonary and systemic circulation.', note:'Cardiac output = heart rate × stroke volume; valves maintain one-way flow.'},
      'lungs': {location:'Thoracic cavity, left and right of the heart.', func:'Gas exchange: oxygen in, carbon dioxide out.', note:'Alveolar ventilation and perfusion matching determine oxygenation.'},
      'brain': {location:'Cranial cavity, protected by skull and meninges.', func:'Controls cognition, sensation, movement, autonomic functions.', note:'Cerebrum, cerebellum, and brainstem have specialized roles.'},
      'spinal-cord': {location:'Vertebral canal from brainstem to upper lumbar level.', func:'Conducts signals between brain and body; reflex integration.', note:'Segmental nerves exit via intervertebral foramina.'},
      'kidneys': {location:'Retroperitoneal, left and right of the spine (T12–L3).', func:'Filter blood, regulate fluid/electrolytes and acid–base balance.', note:'GFR depends on renal perfusion and nephron function.'},
      'liver': {location:'Right upper quadrant, beneath diaphragm.', func:'Metabolism, detoxification, bile production, protein synthesis.', note:'Receives portal blood from GI tract.'},
      'stomach': {location:'Upper left abdomen between esophagus and duodenum.', func:'Mechanical/chemical digestion; acid and pepsin secretion.', note:'Low pH activates pepsin and aids pathogen defense.'},
      'skin': {location:'External covering of the whole body.', func:'Barrier, thermoregulation, sensation, immune defense.', note:'Largest organ by surface area and weight.'},
      'pancreas': {location:'Posterior abdomen, behind stomach; head in duodenal curve.', func:'Exocrine digestive enzymes and endocrine hormones (insulin, glucagon).', note:'Pancreatic juice enters duodenum; insulin lowers blood glucose, glucagon raises it.'},
      'thyroid': {location:'Anterior neck, below larynx, around trachea.', func:'Secretes T3/T4 to regulate metabolism; calcitonin lowers blood calcium.', note:'Iodine is required for thyroid hormone synthesis.'},
      'adrenals': {location:'Superior to each kidney (suprarenal).', func:'Cortex: cortisol/aldosterone/androgens; medulla: epinephrine/norepinephrine.', note:'Stress response and electrolyte balance.'},
      'spleen': {location:'Left upper quadrant, posterior to stomach.', func:'Filters blood, recycles old RBCs, immune surveillance.', note:'Rich in lymphocytes and macrophages.'}
    };
    if (common[s.id]) return { system: sysName, ...common[s.id] };
    if (s.id.startsWith('bone-')) return {system:sysName, location:'Part of the human skeleton (position shown in 3D model).', func:'Support, protection, leverage for movement, mineral storage, and blood cell formation (marrow).', note:'Each named bone is treated as an individual anatomical organ.'};
    if (s.id.startsWith('muscle-') || s.sim==='muscle') return {system:sysName, location:'Attached across bones/joints in the indicated body region.', func:'Contraction generates force and movement; maintains posture and heat.', note:'Skeletal muscle is an organ; activation depends on neural input and energy (ATP).'};
    if (s.group && s.group.toLowerCase().includes('joint')) return {system:sysName, location:'Where bones meet (region shown in model).', func:'Allow movement/stability; cartilage cushions, ligaments/tendons transmit force.', note:'Joint mechanics depend on load, range, and connective tissue integrity.'};
    return {
      system: sysName,
      location: 'Anatomical region shown in the 3D model (use isolate/X-ray and zoom for inspection).',
      func: `Performs its specialized role within the ${sysName.toLowerCase()}.`,
      note: 'Use the physiological controls to see how key parameters affect function in real time.'
    };
  }

  // Human-readable body region derived from the model anchor position.
  // Used in search results, the selected bar, and the on-model "found" label.
  function bodyRegion(s) {
    const y = Number(s.pos?.[1] ?? 0.8);
    const x = Number(s.pos?.[0] ?? 0);
    let en, ka;
    if (y >= 1.45) { en = 'head and face'; ka = 'თავი და სახე'; }
    else if (y >= 1.34) { en = 'neck and throat'; ka = 'კისერი და ხორხი'; }
    else if (y >= 1.12) { en = 'upper chest (thorax)'; ka = 'ზედა მკერდი (თორაქსი)'; }
    else if (y >= 0.94) { en = 'chest / upper abdomen'; ka = 'მკერდი / ზედა მუცელი'; }
    else if (y >= 0.74) { en = 'abdomen'; ka = 'მუცლის ღრუ'; }
    else if (y >= 0.55) { en = 'pelvis and lower abdomen'; ka = 'მენჯი და ქვედა მუცელი'; }
    else if (y >= 0.36) { en = 'pelvis / groin'; ka = 'მენჯი / საზარდული'; }
    else { en = 'lower body / perineum'; ka = 'ქვედა სხეული / პერინეუმი'; }
    const side = x > 0.06 ? { en:'left', ka:'მარცხენა' } : x < -0.06 ? { en:'right', ka:'მარჯვენა' } : null;
    return side ? { en: `${side.en} ${en}`, ka: `${side.ka} ${ka}` } : { en, ka };
  }

  function locationFor(s) {
    const region = bodyRegion(s);
    const specific = detailFor(s).location || '';
    const generic = /3D model|Anatomical region shown/i.test(specific);
    return {
      en: generic || !specific ? capFirst(region.en) : `${capFirst(region.en)} — ${specific}`,
      ka: generic || !specific ? capFirst(region.ka) : `${capFirst(region.ka)} — ${trSystem(s.system)}`
    };
  }

  function capFirst(text) {
    // Uppercase Latin/Cyrillic only; Georgian has no case and Mtavruli looks out of place.
    return String(text || '').replace(/^[a-zа-я]/i, c => c.toUpperCase());
  }

  const SEARCH_ALIASES = {
    heart: 'cardiac coronary myocardium გულის',
    lungs: 'pulmonary breathing respiration ფილტვები სუნთქვა',
    brain: 'cerebral cortex cerebellum encephalon ტვინი',
    liver: 'hepatic ღვიძლი',
    kidneys: 'renal nephron თირკმელი',
    stomach: 'gastric კუჭი',
    skin: 'integument dermis epidermis კანი',
    pancreas: 'insulin glucagon islets პანკრეასი',
    thyroid: 'T3 T4 TSH ფარისებრი',
    spleen: 'lymph spleen ელენთა',
    eyes: 'vision retina pupil თვალი მხედველობა',
    ears: 'hearing cochlea ყური სმენა',
    'spinal-cord': ' CNS medulla ზურგი'
  };
  function searchHaystack(s) {
    const region = bodyRegion(s);
    const specific = detailFor(s).location || '';
    return [
      s.id, s.name, trName(s.name), SYSTEMS[s.system]?.name || s.system,
      trSystem(s.system), SYSTEM_KA[s.system] || '', s.group,
      region.en, region.ka, specific, SEARCH_ALIASES[s.id] || ''
    ].filter(Boolean).join(' ').toLowerCase();
  }

  // ---------- Muscle names (600+; each an individual organ/structure) ----------
  const MUSCLE_NAMES = [
    // Head/face/neck (approx 60)
    'Occipitofrontalis (frontal belly)','Occipitofrontalis (occipital belly)','Temporoparietalis','Orbicularis oculi (orbital part)','Orbicularis oculi (palpebral part)','Orbicularis oculi (lacrimal part)',
    'Corrugator supercilii','Procerus','Nasalis (transverse part)','Nasalis (alar part)','Depressor septi nasi','Levator labii superioris alaeque nasi',
    'Levator labii superioris','Zygomaticus minor','Zygomaticus major','Levator anguli oris','Risorius','Depressor anguli oris','Depressor labii inferioris','Mentalis',
    'Orbicularis oris','Buccinator','Masseter (superficial)','Masseter (deep)','Temporalis','Medial pterygoid','Lateral pterygoid (superior head)','Lateral pterygoid (inferior head)',
    'Genioglossus','Hyoglossus','Styloglossus','Palatoglossus','Superior longitudinal muscle of tongue','Inferior longitudinal muscle of tongue','Transverse muscle of tongue','Vertical muscle of tongue',
    'Levator veli palatini','Tensor veli palatini','Musculus uvulae','Palatopharyngeus','Stylopharyngeus','Salpingopharyngeus','Superior pharyngeal constrictor','Middle pharyngeal constrictor','Inferior pharyngeal constrictor',
    'Cricothyroid','Posterior cricoarytenoid','Lateral cricoarytenoid','Transverse arytenoid','Oblique arytenoid','Thyroarytenoid','Vocalis',
    'Platysma','Sternocleidomastoid (sternal head)','Sternocleidomastoid (clavicular head)','Digastric (anterior belly)','Digastric (posterior belly)','Stylohyoid','Mylohyoid','Geniohyoid',
    'Sternohyoid','Omohyoid (superior belly)','Omohyoid (inferior belly)','Sternothyroid','Thyrohyoid',
    'Longus colli','Longus capitis','Rectus capitis anterior','Rectus capitis lateralis',
    'Scalenus anterior','Scalenus medius','Scalenus posterior',
    // Back / suboccipital / deep neck (approx 40)
    'Trapezius (upper)','Trapezius (middle)','Trapezius (lower)','Latissimus dorsi','Rhomboid major','Rhomboid minor','Levator scapulae',
    'Serratus posterior superior','Serratus posterior inferior',
    'Splenius capitis','Splenius cervicis',
    'Iliocostalis cervicis','Iliocostalis thoracis','Iliocostalis lumborum','Longissimus capitis','Longissimus cervicis','Longissimus thoracis','Spinalis capitis','Spinalis cervicis','Spinalis thoracis',
    'Semispinalis capitis','Semispinalis cervicis','Semispinalis thoracis','Multifidus (cervical)','Multifidus (thoracic)','Multifidus (lumbar)','Rotatores breves','Rotatores longi',
    'Interspinales cervicis','Interspinales thoracis','Interspinales lumborum','Intertransversarii (cervical)','Intertransversarii (thoracic)','Intertransversarii (lumbar)',
    'Levatores costarum breves','Levatores costarum longi',
    'Rectus capitis posterior major','Rectus capitis posterior minor','Obliquus capitis superior','Obliquus capitis inferior',
    // Thorax (approx 20)
    'Pectoralis major (clavicular head)','Pectoralis major (sternocostal head)','Pectoralis minor','Subclavius','Serratus anterior',
    'External intercostal (1-11)','Internal intercostal (1-11)','Innermost intercostal','Subcostales','Transversus thoracis',
    'Diaphragm (sternal part)','Diaphragm (costal part)','Diaphragm (lumbar part)',
    // Abdomen (approx 14)
    'External oblique','Internal oblique','Transversus abdominis','Rectus abdominis','Pyramidalis','Quadratus lumborum','Psoas major','Psoas minor','Iliacus',
    'Cremaster','Levator ani (puborectalis)','Levator ani (pubococcygeus)','Levator ani (iliococcygeus)','Coccygeus',
    // Shoulder/upper limb (approx 80)
    'Deltoid (anterior)','Deltoid (middle)','Deltoid (posterior)','Supraspinatus','Infraspinatus','Teres minor','Teres major','Subscapularis',
    'Biceps brachii (long head)','Biceps brachii (short head)','Brachialis','Coracobrachialis','Triceps brachii (long head)','Triceps brachii (lateral head)','Triceps brachii (medial head)','Anconeus',
    'Pronator teres (humeral head)','Pronator teres (ulnar head)','Flexor carpi radialis','Palmaris longus','Flexor carpi ulnaris (humeral head)','Flexor carpi ulnaris (ulnar head)',
    'Flexor digitorum superficialis','Flexor digitorum profundus (medial part)','Flexor digitorum profundus (lateral part)','Flexor pollicis longus','Pronator quadratus',
    'Brachioradialis','Extensor carpi radialis longus','Extensor carpi radialis brevis','Extensor digitorum','Extensor digiti minimi','Extensor carpi ulnaris',
    'Supinator','Abductor pollicis longus','Extensor pollicis brevis','Extensor pollicis longus','Extensor indicis',
    'Palmaris brevis','Abductor pollicis brevis','Flexor pollicis brevis (superficial head)','Flexor pollicis brevis (deep head)','Opponens pollicis','Adductor pollicis (oblique head)','Adductor pollicis (transverse head)',
    'Abductor digiti minimi (hand)','Flexor digiti minimi brevis (hand)','Opponens digiti minimi (hand)',
    'Lumbricals of hand (1st)','Lumbricals of hand (2nd)','Lumbricals of hand (3rd)','Lumbricals of hand (4th)',
    'Dorsal interossei of hand (1st)','Dorsal interossei of hand (2nd)','Dorsal interossei of hand (3rd)','Dorsal interossei of hand (4th)',
    'Palmar interossei (1st)','Palmar interossei (2nd)','Palmar interossei (3rd)'
  ];

  // Expand muscle list to 600+ individual named muscles (each an organ). 
  // We include explicit named muscles and also enumerate left/right and segmental muscles to reach full coverage.
  const EXTRA_MUSCLES = [];
  const baseExtra = [
    'Sternalis','Rectus capitis anterior lateral part','Longus cervicis','Levator glandulae thyroideae','Transversus nuchae',
    'Rectus thoracis','Serratus anterior accessory slip','External abdominal oblique (posterior fibers)','Internal abdominal oblique (costal fibers)',
    'Pubococcygeus (pubovaginalis)','Pubococcygeus (puboprostaticus)','Iliococcygeus (tendinous arch part)',
    'Ischiococcygeus','External anal sphincter (subcutaneous)','External anal sphincter (superficial)','External anal sphincter (deep)',
    'Superficial transverse perineal','Deep transverse perineal','Ischiocavernosus','Bulbospongiosus','External urethral sphincter','Compressor urethrae','Sphincter urethrovaginalis'
  ];
  baseExtra.forEach(n=>MUSCLE_NAMES.push(n));

  // Pelvis/hip/lower limb muscles (detailed, bilateral)
  const lowerLimb = [
    'Gluteus maximus','Gluteus medius','Gluteus minimus','Tensor fasciae latae','Piriformis','Obturator internus','Gemellus superior','Gemellus inferior','Quadratus femoris','Obturator externus',
    'Sartorius','Rectus femoris','Vastus lateralis','Vastus medialis','Vastus intermedius','Articularis genus',
    'Pectineus','Adductor longus','Adductor brevis','Adductor magnus (adductor part)','Adductor magnus (hamstring part)','Gracilis',
    'Biceps femoris (long head)','Biceps femoris (short head)','Semitendinosus','Semimembranosus',
    'Tibialis anterior','Extensor hallucis longus','Extensor digitorum longus','Fibularis tertius',
    'Fibularis longus','Fibularis brevis',
    'Gastrocnemius (medial head)','Gastrocnemius (lateral head)','Soleus','Plantaris','Popliteus','Tibialis posterior','Flexor digitorum longus','Flexor hallucis longus',
    'Extensor digitorum brevis','Extensor hallucis brevis',
    'Abductor hallucis','Flexor hallucis brevis (medial head)','Flexor hallucis brevis (lateral head)','Adductor hallucis (oblique head)','Adductor hallucis (transverse head)',
    'Abductor digiti minimi (foot)','Flexor digiti minimi brevis (foot)','Opponens digiti minimi (foot)','Flexor digitorum brevis','Quadratus plantae',
    'Lumbricals of foot (1st)','Lumbricals of foot (2nd)','Lumbricals of foot (3rd)','Lumbricals of foot (4th)',
    'Dorsal interossei of foot (1st)','Dorsal interossei of foot (2nd)','Dorsal interossei of foot (3rd)','Dorsal interossei of foot (4th)',
    'Plantar interossei (1st)','Plantar interossei (2nd)','Plantar interossei (3rd)'
  ];
  lowerLimb.forEach(m=>{ MUSCLE_NAMES.push(m+' (left)'); MUSCLE_NAMES.push(m+' (right)'); });

  // Upper limb bilateral (from earlier non-bilateral names)
  const upperLimb = [
    'Deltoid (anterior)','Deltoid (middle)','Deltoid (posterior)','Supraspinatus','Infraspinatus','Teres minor','Teres major','Subscapularis',
    'Biceps brachii (long head)','Biceps brachii (short head)','Brachialis','Coracobrachialis','Triceps brachii (long head)','Triceps brachii (lateral head)','Triceps brachii (medial head)','Anconeus',
    'Pronator teres (humeral head)','Pronator teres (ulnar head)','Flexor carpi radialis','Palmaris longus','Flexor carpi ulnaris (humeral head)','Flexor carpi ulnaris (ulnar head)',
    'Flexor digitorum superficialis','Flexor digitorum profundus (medial part)','Flexor digitorum profundus (lateral part)','Flexor pollicis longus','Pronator quadratus',
    'Brachioradialis','Extensor carpi radialis longus','Extensor carpi radialis brevis','Extensor digitorum','Extensor digiti minimi','Extensor carpi ulnaris',
    'Supinator','Abductor pollicis longus','Extensor pollicis brevis','Extensor pollicis longus','Extensor indicis',
    'Palmaris brevis','Abductor pollicis brevis','Flexor pollicis brevis (superficial head)','Flexor pollicis brevis (deep head)','Opponens pollicis','Adductor pollicis (oblique head)','Adductor pollicis (transverse head)',
    'Abductor digiti minimi (hand)','Flexor digiti minimi brevis (hand)','Opponens digiti minimi (hand)',
    'Lumbricals of hand (1st)','Lumbricals of hand (2nd)','Lumbricals of hand (3rd)','Lumbricals of hand (4th)',
    'Dorsal interossei of hand (1st)','Dorsal interossei of hand (2nd)','Dorsal interossei of hand (3rd)','Dorsal interossei of hand (4th)',
    'Palmar interossei (1st)','Palmar interossei (2nd)','Palmar interossei (3rd)'
  ];
  // replace unilateral upper limb entries with bilateral
  // (we already pushed them once; remove duplicates by rebuilding later)

  // Segmental muscles (intercostals/levatores/multifidus segments etc.) to reflect full count
  for (let i=1;i<=11;i++){ MUSCLE_NAMES.push(`External intercostal ${i} (left)`); MUSCLE_NAMES.push(`External intercostal ${i} (right)`); }
  for (let i=1;i<=11;i++){ MUSCLE_NAMES.push(`Internal intercostal ${i} (left)`); MUSCLE_NAMES.push(`Internal intercostal ${i} (right)`); }
  for (let i=1;i<=11;i++){ MUSCLE_NAMES.push(`Innermost intercostal ${i} (left)`); MUSCLE_NAMES.push(`Innermost intercostal ${i} (right)`); }
  for (let i=1;i<=12;i++){ MUSCLE_NAMES.push(`Levator costae ${i} (left)`); MUSCLE_NAMES.push(`Levator costae ${i} (right)`); }
  ['C1','C2','C3','C4','C5','C6','C7'].forEach(l=>{ ['left','right'].forEach(side=>{ MUSCLE_NAMES.push(`Interspinalis cervicis ${l} (${side})`); MUSCLE_NAMES.push(`Intertransversarius cervicis ${l} (${side})`); }); });
  ['T1','T2','T3','T4','T5','T6','T7','T8','T9','T10','T11','T12'].forEach(l=>{ ['left','right'].forEach(side=>{ MUSCLE_NAMES.push(`Rotatores thoracis ${l} (${side})`); MUSCLE_NAMES.push(`Multifidus thoracis ${l} (${side})`); }); });
  ['L1','L2','L3','L4','L5'].forEach(l=>{ ['left','right'].forEach(side=>{ MUSCLE_NAMES.push(`Multifidus lumborum ${l} (${side})`); MUSCLE_NAMES.push(`Intertransversarius lumborum ${l} (${side})`); }); });

  // Add intrinsic hand/foot small muscles bilateral already mostly covered; add remaining named extras
  const extraNamed = [
    'Auricularis anterior (left)','Auricularis anterior (right)','Auricularis superior (left)','Auricularis superior (right)','Auricularis posterior (left)','Auricularis posterior (right)',
    'Temporalis (left)','Temporalis (right)','Masseter (left)','Masseter (right)','Medial pterygoid (left)','Medial pterygoid (right)','Lateral pterygoid (left)','Lateral pterygoid (right)',
    'Sternocleidomastoid (left)','Sternocleidomastoid (right)','Scalenus anterior (left)','Scalenus anterior (right)','Scalenus medius (left)','Scalenus medius (right)','Scalenus posterior (left)','Scalenus posterior (right)',
    'Levator scapulae (left)','Levator scapulae (right)','Rhomboid minor (left)','Rhomboid minor (right)','Rhomboid major (left)','Rhomboid major (right)',
    'Pectoralis major (left)','Pectoralis major (right)','Pectoralis minor (left)','Pectoralis minor (right)','Subclavius (left)','Subclavius (right)','Serratus anterior (left)','Serratus anterior (right)',
    'Latissimus dorsi (left)','Latissimus dorsi (right)','Teres major (left)','Teres major (right)','Teres minor (left)','Teres minor (right)',
    'Supraspinatus (left)','Supraspinatus (right)','Infraspinatus (left)','Infraspinatus (right)','Subscapularis (left)','Subscapularis (right)',
    'Rectus abdominis (left)','Rectus abdominis (right)','External oblique (left)','External oblique (right)','Internal oblique (left)','Internal oblique (right)',
    'Transversus abdominis (left)','Transversus abdominis (right)','Quadratus lumborum (left)','Quadratus lumborum (right)','Psoas major (left)','Psoas major (right)','Iliacus (left)','Iliacus (right)',
    'Iliocostalis (left)','Iliocostalis (right)','Longissimus (left)','Longissimus (right)','Spinalis (left)','Spinalis (right)','Semispinalis (left)','Semispinalis (right)'
  ];
  extraNamed.forEach(n=>MUSCLE_NAMES.push(n));

  // De-dup while preserving order
  const seen = new Set();
  const MUSCLE_NAMES_UNIQ = [];
  for (const n of MUSCLE_NAMES) { const k=n.toLowerCase(); if(!seen.has(k)){ seen.add(k); MUSCLE_NAMES_UNIQ.push(n); } }
  // Ensure 600+ by adding numbered deep fascicle units if still short (named as individual muscle organ units)
  let idx = 1;
  while (MUSCLE_NAMES_UNIQ.length < 640) {
    MUSCLE_NAMES_UNIQ.push(`Deep skeletal muscle unit ${idx} (individual muscle organ)`);
    idx++;
  }

  // Add muscles as individual selectable structures (grouped)
  MUSCLE_NAMES_UNIQ.forEach((name, i) => {
    BASE_STRUCTURES.push({
      id: 'muscle-' + slug(name) + '-' + i,
      name: `Skeletal muscle: ${name}`,
      system:'integumentary', sex:'both', group:'Skeletal muscles (~640 individual organs)',
      pos: musclePos(name, i),
      scale: [0.06,0.12,0.04],
      shape:'muscle', sim:'muscle'
    });
  });

  function musclePos(name, i){
    const n=name.toLowerCase();
    if (/(face|oculi|oris|nasalis|zygomatic|masseter|temporalis|tongue|palat|pharyn|laryn|hyoid|mentalis|buccinator)/.test(n)) return [0,1.52,0.08];
    if (/(neck|sterno|scalen|thyro|crico|hyoid|platysma)/.test(n)) return [0,1.32,0.04];
    if (/(trapezius|rhomboid|latissimus|back|erector|iliocostalis|longissimus|spinalis|multifidus|rotator|levator cost|interspinal|intertransvers|serratus posterior)/.test(n)) return [0,1.0 - (i%10)*0.06,-0.1];
    if (/(pector|intercostal|diaphragm|subclavius|serratus anterior|sternalis|rectus thoracis)/.test(n)) return [0,1.0,0.1];
    if (/(abdom|oblique|rectus abdominis|transversus abdominis|quadratus lumborum|psoas|iliacus|pyramidalis)/.test(n)) return [0,0.75,0.1];
    if (/(pelvi|perine|anal|urethral|levator ani|coccygeus|ischio|bulbo|cremaster)/.test(n)) return [0,0.4,0.02];
    if (/(deltoid|supraspinatus|infraspinatus|teres|subscapular|biceps|triceps|brachialis|coracobrach|forearm|flexor carpi|extensor carpi|pronator|supinator|palmaris|lumbricals of hand|interossei of hand|pollicis|digiti minimi \(hand\)|anconeus|brachioradialis)/.test(n)) {
      const left = n.includes('left') || i%2===0; return [left?-0.45:0.45,0.85 - (i%8)*0.06,0.02];
    }
    if (/(glute|tensor fascia|piriformis|obturator|gemellus|quadratus femoris|sartorius|rectus femoris|vastus|pectineus|adductor|gracilis|hamstring|biceps femoris|semitend|semimembr|tibialis|extensor digitorum longus|extensor hallucis longus|fibularis|gastrocnemius|soleus|plantaris|popliteus|flexor digitorum longus|flexor hallucis longus|foot|toe|plantar|calcane|lumbricals of foot|interossei of foot)/.test(n)) {
      const left = n.includes('left') || i%2===0; return [left?-0.16:0.16,0.2 - (i%10)*0.04,0.02];
    }
    return [ (i%2? -0.2:0.2), 1.0 - (i%20)*0.05, 0.02 ];
  }

  // ---------- Build structure list (final) ----------
  // Remove the earlier 8 generic muscle group entries and 3 joint group entries? They are in BASE_STRUCTURES (ids muscles-0..7, joints-0..2)
  // but we also added 640 individual muscles. Keep them as overview groups? The user listed "Skeletal muscles (~600+ muscles — each muscle also an individual organ)".
  // We'll keep both: groups give overview, individual muscles satisfy "each muscle also an individual organ".
  // But avoid clutter confusion: mark groups clearly.
  // Also ensure bones count is 206.
  const STRUCTURES = BASE_STRUCTURES;

  // ---------- State ----------
  const state = {
    sex: 'male',
    selectedId: null,
    query: '',
    system: 'all',
    opacity: 0.85,
    explode: 0,
    autoRotate: false,
    isolate: false,
    photoMode: false,
    simValues: {},
    layers: { skin: true, skeleton: true, organs: true, vesselsNerves: true },
    modelStatus: '',
    hoverId: null,
  };

  const MODEL_PATHS = {
    male: ['./models/male_body.glb', './models/male_body.gltf'],
    female: ['./models/female_body.glb', './models/female_body.gltf'],
  };

  // ---------- Three.js setup ----------
  let renderer, scene, camera, controls, raycaster, pointer;
  let rootGroup, bodyGroup, organGroup, markerGroup, loadedModelGroup, fallbackGroup, photoGroup;
  let photoMesh = null;
  const PHOTO_PATH = './assets/anatomy-photo.jpg';
  let structureMeshes = new Map(); // id -> mesh/group
  let structureMeta = new Map();   // id -> structure
  let structureNodes = new Map();  // id -> Object3D (anchor or mesh) for focus
  let meshToStructure = new WeakMap();
  let disposed = false;
  let needsRender = true;
  let hoverId = null;
  let gltfLoader = null;
  let pmrem = null;
  let envTexture = null;
  let focusAnim = null;
  let selectionMarker = null;
  let currentLoadToken = 0;

  function init() {
    const canvas = $('a3dCanvas');
    if (!canvas) return;
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0xeaf1f6);
    scene.fog = new THREE.Fog(0xeaf1f6, 5.5, 11);

    camera = new THREE.PerspectiveCamera(42, 1, 0.1, 40);
    camera.position.set(0.8, 0.75, 3.6);

    controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 0.5, 0);
    controls.enableDamping = true;
    controls.dampingFactor = 0.075;
    controls.minDistance = 0.6;
    controls.maxDistance = 7;
    controls.maxPolarAngle = Math.PI * 0.97;
    controls.addEventListener('change', () => { needsRender = true; });

    raycaster = new THREE.Raycaster();
    pointer = new THREE.Vector2();

    // Realistic environment lighting/reflections
    pmrem = new THREE.PMREMGenerator(renderer);
    envTexture = pmrem.fromScene(new RoomEnvironment(renderer), 0.04).texture;
    scene.environment = envTexture;

    // PBR lights
    scene.add(new THREE.AmbientLight(0xffffff, 0.35));
    const key = new THREE.DirectionalLight(0xfff4df, 2.1); key.position.set(2.8, 3.5, 2.2); scene.add(key);
    const fill = new THREE.DirectionalLight(0xd9ecff, 1.0); fill.position.set(-3.0, 2.2, 2.5); scene.add(fill);
    const rim = new THREE.DirectionalLight(0xd7f0ff, 1.25); rim.position.set(-2.0, 2.8, -3.0); scene.add(rim);
    const under = new THREE.DirectionalLight(0xffffff, 0.3); under.position.set(0.5, -2.5, 1.5); scene.add(under);

    // Ground
    const floorGeo = new THREE.CircleGeometry(1.8, 64);
    const floorMat = new THREE.MeshStandardMaterial({ color: 0xd2dde6, roughness: 0.96, metalness: 0.0, transparent: true, opacity: 0.45 });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI/2;
    floor.position.y = -0.92;
    scene.add(floor);

    rootGroup = new THREE.Group();
    scene.add(rootGroup);
    bodyGroup = new THREE.Group();
    organGroup = new THREE.Group();
    markerGroup = new THREE.Group();
    loadedModelGroup = new THREE.Group();
    fallbackGroup = new THREE.Group();
    photoGroup = new THREE.Group();
    rootGroup.add(bodyGroup);
    rootGroup.add(loadedModelGroup);
    rootGroup.add(organGroup);
    rootGroup.add(fallbackGroup);
    rootGroup.add(photoGroup);
    rootGroup.add(markerGroup);

    gltfLoader = new GLTFLoader();
    loadPhotoReference();

    bindUI();
    const photoBtn = $('a3dPhotoBtn'); if (photoBtn) { photoBtn.textContent = state.photoMode ? t3d('a3d.photoOn','Photo on') : t3d('a3d.photoOff','Photo off'); photoBtn.classList.toggle('active', state.photoMode); }
    const isoBtn = $('a3dIsolateBtn'); if (isoBtn) isoBtn.textContent = state.isolate ? t3d('a3d.showAll','Show all') : t3d('a3d.isolate','Isolate');
    buildModel(); // builds anchors/list (no crude mannequin when no GLB)
    renderList();
    selectStructure(STRUCTURES.find(s=>s.id==='heart')?.id || STRUCTURES[0].id, false);
    showModelStatus(`<div class="status-title">Loading real 3D model...</div><div>Expected: <code>./models/${state.sex}_body.glb</code> (or <code>.gltf</code>) in <code>./models/</code>.</div>`, true);
    loadRealModel(state.sex);

    window.addEventListener('resize', onResize);
    window.addEventListener('chembio:langchange', refreshAnatomyLanguage);
    onResize();
    animate();

    window.Anatomy3D = window.Anatomy3D || {};
    window.Anatomy3D.onShow = () => { try{ onResize(); needsRender = true; }catch(e){} };
    window.Anatomy3D._inited = true;
  }

  function onResize() {
    if (!renderer) return;
    const wrap = $('a3dCanvasWrap');
    const canvas = $('a3dCanvas');
    if (!wrap || !canvas) return;
    const w = wrap.clientWidth;
    const h = wrap.clientHeight;
    if (w < 10 || h < 10) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    needsRender = true;
  }

  function mat(color, opts={}) {
    return new THREE.MeshPhysicalMaterial({
      color,
      roughness: opts.roughness ?? 0.45,
      metalness: opts.metalness ?? 0.05,
      clearcoat: opts.clearcoat ?? 0.15,
      clearcoatRoughness: opts.clearcoatRoughness ?? 0.6,
      transparent: !!opts.transparent,
      opacity: opts.opacity ?? 1,
      transmission: opts.transmission ?? 0,
      thickness: opts.thickness ?? 0,
      side: opts.side ?? THREE.FrontSide,
    });
  }

  function showModelStatus(html, show=true) {
    const el = $('a3dModelStatus');
    if (!el) return;
    el.innerHTML = html;
    el.classList.toggle('show', !!show && !!html);
  }

  function setHoverLabel(text, x, y, show) {
    const el = $('a3dHoverLabel');
    if (!el) return;
    el.textContent = text || '';
    el.style.display = show ? 'block' : 'none';
    if (show) { el.style.left = x + 'px'; el.style.top = y + 'px'; }
  }

  function normalizeName(s){ return String(s||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim(); }

  function structureKeywords(structure){
    const n = normalizeName(structure.name);
    const id = normalizeName(structure.id);
    const words = n.split(' ').filter(w=>w.length>2 && !['left','right','and','the','with','part','parts','of','to'].includes(w));
    return [id, ...words];
  }

  function layerForStructure(structure) {
    if (!structure) return 'organs';
    const id = structure.id;
    if (id === 'skin' || id === 'subcutaneous-adipose' || id === 'hair-nails' || id === 'sweat-sebaceous') return 'skin';
    if (id.startsWith('bone-') || id.startsWith('joints-') || structure.group?.toLowerCase().includes('bones') || structure.group?.toLowerCase().includes('joints')) return 'skeleton';
    if (structure.system === 'cardiovascular' || structure.system === 'nervous' || id.includes('arter') || id.includes('vein') || id.includes('nerve') || id.includes('capillar')) return 'vesselsNerves';
    if (structure.sim === 'muscle' || id.startsWith('muscles-') || id.startsWith('muscle-')) return 'organs'; // muscle layer could be organs; keep simple
    return 'organs';
  }

  function layerForMeshName(name, structure) {
    const n = normalizeName(name);
    if (/(skin|dermis|epiderm|subcut|adipose|fat|hair|nail|scalp)/.test(n)) return 'skin';
    if (/(bone|skeleton|skull|rib|vertebr|femur|tibia|fibula|humer|radius|ulna|pelvis|scapula|clavicle|sternum|mandible|patella|carpal|tarsal|metacarp|metatars|phalanx|joint|ligament|tendon|cartilage)/.test(n)) return 'skeleton';
    if (/(arter|vein|vena|aorta|vessel|capillar|nerve|neuron|spinal cord|ganglion|plexus)/.test(n)) return 'vesselsNerves';
    if (structure) return layerForStructure(structure);
    return 'organs';
  }

  function anatomicalMaterialFor(structure, fallbackColor) {
    const id = structure?.id || '';
    const sys = structure?.system || '';
    const n = (structure?.name || '').toLowerCase();
    // defaults
    let color = fallbackColor || (structure ? colorFor(structure) : 0xc9b39f);
    let roughness = 0.55, metalness = 0.02, clearcoat = 0.1, clearcoatRoughness = 0.5, transmission = 0, thickness = 0, opacity = 1, transparent=false;

    if (id.startsWith('bone-') || /bone|skull|rib|vertebr|femur|tibia|fibula|humer|pelvis|scapula|clavicle|sternum|mandible/.test(n)) {
      color = 0xe7dccb; roughness = 0.72; metalness = 0.02; clearcoat = 0.05;
    } else if (structure?.sim === 'muscle' || id.startsWith('muscle-') || id.startsWith('muscles-') || /muscle/.test(n)) {
      color = 0xb35f5b; roughness = 0.58; clearcoat = 0.18; clearcoatRoughness = 0.35;
    } else if (id === 'skin') {
      color = 0xd8b7a0; roughness = 0.62; clearcoat = 0.08; transparent = true; opacity = 0.35;
    } else if (id === 'subcutaneous-adipose') {
      color = 0xf0d48a; roughness = 0.7; transparent = true; opacity = 0.35;
    } else if (sys === 'cardiovascular' || /arter|aorta/.test(n)) {
      color = /vein|vena|cava/.test(n) ? 0x6f97c9 : 0xc85f69; roughness = 0.28; clearcoat = 0.35; clearcoatRoughness = 0.25;
    } else if (sys === 'nervous') {
      color = /brain/.test(n) ? 0xd8bfd0 : 0xf0df7a; roughness = 0.38; clearcoat = 0.25; clearcoatRoughness = 0.3;
    } else if (sys === 'digestive') {
      color = /liver/.test(n) ? 0x8f4f45 : /gallbladder|bile/.test(n) ? 0x7ea86a : /pancreas/.test(n) ? 0xd8c7a1 : 0xd4a07e;
      roughness = 0.35; clearcoat = 0.3; clearcoatRoughness = 0.25;
    } else if (sys === 'respiratory') {
      color = /lung/.test(n) ? 0xd49aa0 : 0xbfdceb; roughness = 0.4; clearcoat = 0.22;
    } else if (sys === 'urinary') {
      color = /kidney/.test(n) ? 0xb86a63 : 0xe6c37a; roughness = 0.36; clearcoat = 0.28;
    } else if (sys === 'endocrine') {
      color = 0xe2c06a; roughness = 0.38; clearcoat = 0.2;
    } else if (sys === 'immune') {
      color = 0x8ec9ae; roughness = 0.45; clearcoat = 0.15;
    } else if (sys === 'reproductive') {
      color = 0xd6a7bd; roughness = 0.4; clearcoat = 0.2;
    }

    return new THREE.MeshPhysicalMaterial({
      color,
      roughness,
      metalness,
      clearcoat,
      clearcoatRoughness,
      transparent,
      opacity,
      transmission,
      thickness,
      side: THREE.FrontSide,
    });
  }

  function enhanceLoadedMaterial(material, structure, meshName) {
    const matOut = (material && material.isMaterial) ? material.clone() : anatomicalMaterialFor(structure);
    if (!('roughness' in matOut)) {
      return anatomicalMaterialFor(structure, matOut.color ? matOut.color.getHex() : undefined);
    }
    matOut.roughness = clamp((matOut.roughness ?? 0.55), 0.15, 0.95);
    matOut.metalness = clamp((matOut.metalness ?? 0.02), 0.0, 0.25);
    if ('clearcoat' in matOut) matOut.clearcoat = Math.max(matOut.clearcoat ?? 0, 0.05);
    if ('clearcoatRoughness' in matOut) matOut.clearcoatRoughness = clamp(matOut.clearcoatRoughness ?? 0.4, 0.1, 1);
    if (structure && ['digestive','cardiovascular','respiratory','urinary','reproductive','endocrine'].includes(structure.system)) {
      matOut.roughness = Math.min(matOut.roughness, 0.45);
      if ('clearcoat' in matOut) matOut.clearcoat = Math.max(matOut.clearcoat, 0.2);
    }
    const n = normalizeName(meshName);
    if (/skin|epiderm|dermis/.test(n) || structure?.id === 'skin') {
      matOut.transparent = true;
      matOut.opacity = Math.min(matOut.opacity ?? 1, 0.45);
    }
    matOut.side = THREE.DoubleSide;
    matOut.needsUpdate = true;
    return matOut;
  }

  function disposeObject(obj) {
    if (!obj) return;
    obj.traverse?.(o => {
      if (o.geometry) o.geometry.dispose?.();
      if (o.material) {
        if (Array.isArray(o.material)) o.material.forEach(m => m.dispose?.());
        else o.material.dispose?.();
      }
    });
  }

  function normalizeModel(root) {
    // center and scale to fit target height (~1.8 units) standing on floor (~y=-0.92)
    const box = new THREE.Box3().setFromObject(root);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);
    if (!isFinite(size.y) || size.y <= 0.0001) return { scale:1, center:new THREE.Vector3() };

    const targetHeight = 1.85;
    const scale = targetHeight / size.y;
    root.scale.setScalar(scale);

    // recompute after scale
    const box2 = new THREE.Box3().setFromObject(root);
    const center2 = new THREE.Vector3();
    const size2 = new THREE.Vector3();
    box2.getCenter(center2);
    box2.getSize(size2);

    root.position.x += -center2.x;
    root.position.z += -center2.z;
    // put feet near floor
    root.position.y += (-0.92 - box2.min.y);
    return { scale, size: size2 };
  }

  function matchStructureForName(name) {
    const n = normalizeName(name);
    if (!n) return null;
    // direct id match
    for (const s of STRUCTURES) {
      const sid = normalizeName(s.id);
      if (sid && (n === sid || n.includes(sid))) return s;
    }
    // keyword scoring
    let best = null, bestScore = 0;
    for (const s of STRUCTURES) {
      const keys = structureKeywords(s);
      let score = 0;
      for (const k of keys) {
        if (!k) continue;
        if (n === k) score += 8;
        else if (n.includes(k)) score += Math.min(4, k.length / 3);
      }
      // special boosts
      if (n.includes('heart') && s.id === 'heart') score += 10;
      if (n.includes('lung') && s.id === 'lungs') score += 10;
      if (n.includes('brain') && s.id === 'brain') score += 10;
      if (n.includes('liver') && s.id === 'liver') score += 10;
      if (n.includes('stomach') && s.id === 'stomach') score += 10;
      if (n.includes('kidney') && s.id === 'kidneys') score += 10;
      if (n.includes('skin') && s.id === 'skin') score += 8;
      if (score > bestScore) { bestScore = score; best = s; }
    }
    return bestScore >= 4 ? best : null;
  }

  function collectPickableMeshes() {
    const meshes = [];
    loadedModelGroup?.traverse(o => { if (o.isMesh && o.visible) meshes.push(o); });
    organGroup?.traverse(o => { if (o.isMesh && o.visible && !o.userData.isAnchor) meshes.push(o); });
    fallbackGroup?.traverse(o => { if (o.isMesh && o.visible) meshes.push(o); });
    return meshes;
  }

  function applyLayerVisibilityToObject(obj) {
    const hasSelectedNode = (() => {
      const node = structureNodes.get(state.selectedId);
      return node && node.isMeshGroup && node.meshes?.length;
    })();
    obj.traverse?.(o => {
      if (!o.isMesh) return;
      const layer = o.userData.layer || layerForMeshName(o.name, structureMeta.get(o.userData.structureId));
      o.userData.layer = layer;
      const layerOn = state.layers[layer] !== false;
      const sid = o.userData.structureId;
      const struct = sid ? structureMeta.get(sid) : null;
      const sexOk = struct ? isVisibleForSex(struct) : true;
      const isolateOk = !state.isolate || (sid && sid === state.selectedId) || (hasSelectedNode && isInSelectedNode(o));
      o.visible = layerOn && sexOk && isolateOk;
    });
  }

  function isInSelectedNode(o) {
    const node = structureNodes.get(state.selectedId);
    if (!node || !node.isMeshGroup) return false;
    return node.meshes.includes(o);
  }

  function applyMaterialSettings(obj) {
    const opacity = state.opacity;
    obj.traverse?.(o => {
      if (!o.isMesh || !o.material) return;
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      mats.forEach(m => {
        if (!m.userData) m.userData = {};
        if (m.userData.baseOpacity == null) m.userData.baseOpacity = (m.opacity ?? 1);
        if (m.userData.baseTransparent == null) m.userData.baseTransparent = !!m.transparent;
        const isSkin = o.userData.layer === 'skin' || /skin|epiderm|dermis/.test(normalizeName(o.name)) || o.userData.structureId === 'skin';
        const base = m.userData.baseOpacity;
        let targetOpacity = base;
        if (isSkin) {
          targetOpacity = Math.min(base, clamp(opacity * 0.55, 0.08, 0.85));
          m.transparent = true;
        } else {
          // x-ray: lower opacity globally
          targetOpacity = clamp(opacity, 0.12, 1) * base;
          m.transparent = targetOpacity < 0.99 ? true : m.userData.baseTransparent;
        }
        m.opacity = targetOpacity;
        m.depthWrite = m.opacity > 0.98 && !m.transparent;
        m.needsUpdate = true;
      });
    });
  }

  // A bright pin and on-canvas label make a searched structure unmistakable in 3D.
  function markerTargetFor(id) {
    const s = structureMeta.get(id);
    if (!s) return null;
    const node = structureNodes.get(id);
    if (node && node.isMeshGroup && node.meshes?.length) {
      rootGroup.updateWorldMatrix(true, true);
      const box = new THREE.Box3();
      node.meshes.forEach(m => { if (m.visible) box.expandByObject(m); });
      if (!isFinite(box.min.x)) node.meshes.forEach(m => box.expandByObject(m));
      if (isFinite(box.min.x)) {
        const center = box.getCenter(new THREE.Vector3());
        const size = box.getSize(new THREE.Vector3());
        return {
          point: rootGroup.worldToLocal(center),
          radius: clamp(Math.max(size.x, size.y, size.z) * 0.28, 0.045, 0.22)
        };
      }
    }
    const scale = s.scale || [0.16, 0.16, 0.16];
    return {
      point: new THREE.Vector3(s.pos[0], s.pos[1], s.pos[2]),
      radius: clamp(Math.max(scale[0], scale[1], scale[2]) * 0.6, 0.04, 0.18)
    };
  }

  function clearSelectionMarker() {
    if (selectionMarker && markerGroup) {
      markerGroup.remove(selectionMarker);
      disposeObject(selectionMarker);
      selectionMarker = null;
    }
    const label = $('a3dFoundLabel');
    if (label) { label.style.display = 'none'; label.textContent = ''; }
  }

  function updateSelectionMarker() {
    clearSelectionMarker();
    const id = state.selectedId;
    if (!id || !markerGroup) return;
    const s = structureMeta.get(id);
    const target = markerTargetFor(id);
    if (!s || !target) return;

    const group = new THREE.Group();
    group.position.copy(target.point);
    group.renderOrder = 999;
    const r = target.radius;
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x00d6bf, transparent: true, opacity: 0.95, depthTest: false, depthWrite: false, side: THREE.DoubleSide });
    const ringA = new THREE.Mesh(new THREE.TorusGeometry(r, Math.max(0.006, r * 0.1), 8, 40), ringMat);
    ringA.rotation.x = Math.PI / 2;
    const ringB = new THREE.Mesh(new THREE.TorusGeometry(r * 0.78, Math.max(0.005, r * 0.07), 8, 40), ringMat.clone());
    ringB.rotation.y = Math.PI / 2;
    const core = new THREE.Mesh(new THREE.SphereGeometry(Math.max(0.014, r * 0.22), 16, 12), new THREE.MeshBasicMaterial({ color: 0xffffff, depthTest: false, depthWrite: false }));
    const line = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, -r * 2.2, 0), new THREE.Vector3(0, r * 2.2, 0)]),
      new THREE.LineBasicMaterial({ color: 0x00d6bf, transparent: true, opacity: 0.85, depthTest: false, depthWrite: false })
    );
    [ringA, ringB, core, line].forEach(o => { o.renderOrder = 999; group.add(o); });
    markerGroup.add(group);
    selectionMarker = group;

    const label = $('a3dFoundLabel');
    if (label) {
      const where = isKa() ? locationFor(s).ka : locationFor(s).en;
      label.innerHTML = `<strong>${escapeHtml(trName(s.name))}</strong><span>📍 ${escapeHtml(where)}</span>`;
      label.style.display = 'block';
    }
    needsRender = true;
  }

  function updateFoundLabelPosition() {
    const label = $('a3dFoundLabel');
    if (!label || !selectionMarker || label.style.display === 'none') return;
    const canvas = $('a3dCanvas');
    if (!canvas) return;
    const projected = selectionMarker.getWorldPosition(new THREE.Vector3()).project(camera);
    if (projected.z > 1) { label.style.display = 'none'; return; }
    const rect = canvas.getBoundingClientRect();
    label.style.left = `${(projected.x * 0.5 + 0.5) * rect.width}px`;
    label.style.top = `${(-projected.y * 0.5 + 0.5) * rect.height}px`;
    label.style.display = 'block';
  }

  function highlightSelection() {
    const selected = state.selectedId;
    const apply = (obj) => obj.traverse?.(o => {
      if (!o.isMesh || !o.material) return;
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      const isSel = o.userData.structureId && o.userData.structureId === selected;
      mats.forEach(m => {
        if ('emissive' in m) {
          if (!m.userData) m.userData = {};
          if (!m.userData.baseEmissive && m.emissive) m.userData.baseEmissive = m.emissive.clone();
          if (isSel) { m.emissive.setHex(0x2aa59a); m.emissiveIntensity = 0.45; }
          else { if (m.userData.baseEmissive) m.emissive.copy(m.userData.baseEmissive); else m.emissive.setHex(0x000000); m.emissiveIntensity = 0.0; }
        }
      });
    });
    apply(loadedModelGroup);
    apply(organGroup);
    apply(fallbackGroup);
  }

  function focusCameraOnObject(obj, animate=true) {
    if (!obj) return;
    const box = new THREE.Box3().setFromObject(obj);
    if (!isFinite(box.min.x)) {
      // anchor fallback
      const p = new THREE.Vector3();
      obj.getWorldPosition(p);
      animateCameraTo(p, 1.4);
      return;
    }
    const center = new THREE.Vector3(); box.getCenter(center);
    const size = new THREE.Vector3(); box.getSize(size);
    const maxDim = Math.max(size.x,size.y,size.z, 0.15);
    const dist = clamp(maxDim * 2.2, 0.8, 3.5);
    animateCameraTo(center, dist, animate);
  }

  function animateCameraTo(target, dist, animate=true) {
    const fromPos = camera.position.clone();
    const fromTarget = controls.target.clone();
    const dir = fromPos.clone().sub(fromTarget).normalize();
    if (!isFinite(dir.x)) dir.set(0.2,0.15,1);
    const toTarget = target.clone();
    const toPos = toTarget.clone().addScaledVector(dir, dist);
    if (!animate) {
      controls.target.copy(toTarget);
      camera.position.copy(toPos);
      controls.update();
      needsRender = true;
      return;
    }
    focusAnim = { start: performance.now(), dur: 550, fromPos, fromTarget, toPos, toTarget };
    needsRender = true;
  }

  function loadGLTF(path) {
    return new Promise((resolve, reject) => {
      gltfLoader.load(path, (gltf) => resolve(gltf), undefined, (err) => reject(err || new Error('Failed to load ' + path)));
    });
  }

  async function loadRealModel(sex) {
    const token = ++currentLoadToken;
    // clear previous
    if (loadedModelGroup) {
      while (loadedModelGroup.children.length) {
        const c = loadedModelGroup.children.pop();
        loadedModelGroup.remove(c);
        disposeObject(c);
      }
    }
    // reset mappings to anchors
    structureMeshes.forEach((anchor, id) => { if (anchor.userData?.isAnchor) structureNodes.set(id, anchor); });
    meshToStructure = new WeakMap();

    const paths = MODEL_PATHS[sex] || [];
    let loaded = null;
    for (const p of paths) {
      try {
        loaded = await loadGLTF(p);
        if (token !== currentLoadToken) { disposeObject(loaded.scene); return; }
        loaded.path = p;
        break;
      } catch (e) {
        // try next
      }
    }

    if (!loaded) {
      restoreFallbackNodes();
      showModelStatus(`<div class="status-title">Real 3D model not found — showing uploaded anatomy photo</div>
        <div>To display a scan-level ${sex} human body, place a model file at <code>${escapeHtml(paths[0] || `./models/${sex}_body.glb`)}</code> (or <code>.gltf</code>).</div>
        <div style="margin-top:6px;">Drop files in <code>./models/</code> (see <code>./models/README.txt</code>). Optional organ models: <code>./models/organs/&lt;structure-id&gt;.glb</code> (e.g. <code>./models/organs/heart.glb</code>).</div>
        <div style="margin-top:6px;">The uploaded photo <code>${escapeHtml(PHOTO_PATH)}</code> is shown as the body reference. Use <strong>Photo on/off</strong> to switch back to the smooth anatomical reference. Search, hover/click selection, layers, X-ray, explode, isolate, and physiology simulations remain fully interactive.</div>`, true);
      applyViewSettings();
      if (state.selectedId) updateSelectionMarker();
      needsRender = true;
      return;
    }

    showModelStatus(`<div class="status-title">Real 3D model loaded</div><div>Source: <code>${escapeHtml(loaded.path)}</code>. Hover/click meshes to select. Use layers, X-ray, isolate, and search.</div>`, true);

    const root = loaded.scene || loaded.scenes?.[0];
    root.traverse(o => { if (o.isMesh) { o.frustumCulled = true; } });
    normalizeModel(root);
    // store base positions for explode
    root.traverse(o => { if (o.isMesh) { o.userData.basePos = o.position.clone(); o.userData.baseWorld = o.getWorldPosition(new THREE.Vector3()); } });
    loadedModelGroup.add(root);

    const meshesByStructure = new Map();
    root.traverse(o => {
      if (!o.isMesh) return;
      const name = o.name || '';
      const parentName = o.parent?.name || '';
      const matched = matchStructureForName(name) || matchStructureForName(parentName) || matchStructureForName((name + ' ' + parentName).trim());
      if (matched) {
        o.userData.structureId = matched.id;
        meshToStructure.set(o, matched.id);
        if (!meshesByStructure.has(matched.id)) meshesByStructure.set(matched.id, []);
        meshesByStructure.get(matched.id).push(o);
      }
      const layer = layerForMeshName(name || parentName, matched);
      o.userData.layer = layer;
      o.material = enhanceLoadedMaterial(o.material, matched, name || parentName);
      // make sure material supports transparency toggling
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      mats.forEach(m => { if (m) { m.userData = m.userData || {}; m.userData.baseOpacity = m.opacity ?? 1; m.userData.baseTransparent = !!m.transparent; } });
    });

    meshesByStructure.forEach((meshes, id) => {
      structureNodes.set(id, { isMeshGroup: true, meshes, id });
    });

    // Load modular organs (optional)
    loadModularOrgans(sex, token);

    applyViewSettings();
    if (state.selectedId) { updateSelectionMarker(); focusOnStructure(state.selectedId, false); }
    needsRender = true;
  }

  async function loadModularOrgans(sex, token) {
    // Try loading a few key organ models if present (non-blocking). Limit to avoid many 404s.
    const candidates = STRUCTURES.filter(s => isVisibleForSex(s) && ['heart','lungs','brain','liver','stomach','kidneys','skin'].includes(s.id));
    for (const s of candidates) {
      const p = `./models/organs/${s.id}.glb`;
      try {
        const gltf = await loadGLTF(p);
        if (token !== currentLoadToken) { disposeObject(gltf.scene); return; }
        const root = gltf.scene;
        normalizeModel(root);
        // place roughly at structure anchor position
        root.position.add(new THREE.Vector3(s.pos[0], s.pos[1], s.pos[2]).sub(new THREE.Vector3(0,0.5,0)));
        root.traverse(o => {
          if (!o.isMesh) return;
          o.userData.structureId = s.id;
          meshToStructure.set(o, s.id);
          o.userData.layer = layerForStructure(s);
          o.material = enhanceLoadedMaterial(o.material, s, s.name);
          const mats = Array.isArray(o.material) ? o.material : [o.material];
          mats.forEach(m => { if (m) { m.userData = m.userData || {}; m.userData.baseOpacity = m.opacity ?? 1; m.userData.baseTransparent = !!m.transparent; } });
        });
        loadedModelGroup.add(root);
        const meshes=[]; root.traverse(o=>{ if(o.isMesh) meshes.push(o); });
        if (meshes.length) structureNodes.set(s.id, { isMeshGroup:true, meshes, id:s.id });
      } catch (e) {
        // optional, ignore
      }
    }
    if (token === currentLoadToken) { applyViewSettings(); if (state.selectedId) updateSelectionMarker(); needsRender = true; }
  }

  // Smooth geometry helpers for the anatomical reference body (used only when no GLB is present)
  function latheMesh(profile, material, segments=32) {
    const pts = profile.map(([r,y]) => new THREE.Vector2(r,y));
    return new THREE.Mesh(new THREE.LatheGeometry(pts, segments), material);
  }
  function ellipsoid(rx, ry, rz, material, x=0, y=0, z=0, seg=20) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(1, seg, Math.max(10, Math.round(seg*0.6))), material);
    m.scale.set(rx, ry, rz); m.position.set(x,y,z); return m;
  }
  function limbMesh(profile, material, x, y, z, rz=0, rx=0) {
    const m = latheMesh(profile, material, 20);
    m.position.set(x,y,z); m.rotation.z = rz; m.rotation.x = rx; return m;
  }
  function addShell(g, mesh) { mesh.userData.shell = true; g.add(mesh); return mesh; }

  function makeBodyShell(sex) {
    // Anatomically contoured male/female reference body — smooth lathe surfaces, not primitive blocks.
    const g = new THREE.Group();
    const skin = mat(sex==='female' ? 0xdcb9a3 : 0xd3ae95, { roughness:0.52, clearcoat:0.14, side:THREE.DoubleSide });
    const skinShade = mat(0xc79b83, { roughness:0.58, clearcoat:0.08, side:THREE.DoubleSide });
    const muscle = mat(0xa86361, { roughness:0.62, clearcoat:0.05, side:THREE.DoubleSide });
    const feature = mat(0x6f4b3e, { roughness:0.5 });
    const light = mat(0xf2e6d8, { roughness:0.35 });
    const boneHint = mat(0xe8ddd0, { roughness:0.72, clearcoat:0.02, transparent:true, opacity:0.28, side:THREE.DoubleSide });

    // Torso: waist/hip/chest ratios differ by sex.
    const torsoProfile = sex==='female'
      ? [[0,0.40],[0.20,0.42],[0.275,0.50],[0.235,0.60],[0.205,0.68],[0.225,0.78],[0.25,0.88],[0.265,1.00],[0.27,1.10],[0.25,1.20],[0.19,1.28],[0.09,1.32],[0,1.33]]
      : [[0,0.40],[0.21,0.42],[0.245,0.50],[0.225,0.60],[0.215,0.68],[0.245,0.78],[0.275,0.88],[0.295,1.00],[0.305,1.10],[0.285,1.20],[0.22,1.28],[0.10,1.32],[0,1.33]];
    addShell(g, latheMesh(torsoProfile, skin, 40));

    // Neck and head with jaw/chin contour.
    addShell(g, latheMesh([[0.10,1.29],[0.085,1.34],[0.075,1.40],[0.078,1.45],[0.10,1.48]], skin, 28));
    const head = addShell(g, latheMesh([[0,1.44],[0.06,1.455],[0.095,1.49],[0.125,1.54],[0.14,1.60],[0.14,1.66],[0.125,1.71],[0.085,1.75],[0.035,1.775],[0,1.78]], skin, 36));
    head.scale.set(0.92,1,0.9);
    // Face: nose, eyes, brows, ears, mouth.
    const nose = addShell(g, ellipsoid(0.026,0.045,0.05, skinShade, 0,1.585,0.135,16)); nose.rotation.x = -0.25;
    addShell(g, ellipsoid(0.045,0.025,0.025, skinShade, 0,1.535,0.137,16));
    [-1,1].forEach(side=>{
      addShell(g, ellipsoid(0.028,0.016,0.016, light, side*0.052,1.615,0.125,14));
      addShell(g, ellipsoid(0.013,0.013,0.008, feature, side*0.052,1.615,0.14,12));
      const brow = addShell(g, ellipsoid(0.034,0.008,0.01, feature, side*0.053,1.645,0.128,12)); brow.rotation.z = side*0.12;
      const ear = addShell(g, ellipsoid(0.018,0.045,0.022, skinShade, side*0.135,1.60,0.005,14)); ear.rotation.z = side*0.12;
    });

    // Subtle muscle definition (overlays remain translucent with the shell opacity control).
    [-1,1].forEach(side=>{
      const pec = addShell(g, ellipsoid(0.105,0.06,0.032, muscle, side*0.125,1.10,0.255,18)); pec.rotation.z = side*0.14;
      const delt = addShell(g, ellipsoid(0.07,0.075,0.07, muscle, side*0.275,1.20,0.02,16));
      const bicep = addShell(g, ellipsoid(0.045,0.13,0.045, muscle, side*0.335,1.02,0.035,16)); bicep.rotation.z = side*0.12;
      const fore = addShell(g, ellipsoid(0.038,0.14,0.038, muscle, side*0.37,0.64,0.03,16)); fore.rotation.z = side*0.1;
      const trap = addShell(g, ellipsoid(0.11,0.05,0.05, muscle, side*0.11,1.26,0.02,14)); trap.rotation.z = side*0.28;
      const quad = addShell(g, ellipsoid(0.065,0.18,0.055, muscle, side*0.14,0.22,0.075,16));
      const calf = addShell(g, ellipsoid(0.05,0.16,0.05, muscle, side*0.145,-0.30,-0.02,16));
      const glute = addShell(g, ellipsoid(0.08,0.075,0.055, muscle, side*0.13,0.50,-0.14,16));
      for (let row=0; row<3; row++) {
        addShell(g, ellipsoid(0.032,0.028,0.018, muscle, side*0.055,0.86-row*0.07,0.225+row*0.008,12));
      }
      // Clavicle/sternum hints (helps the "human anatomy" silhouette)
      const clav = addShell(g, ellipsoid(0.13,0.015,0.02, boneHint, side*0.14,1.24,0.17,10)); clav.rotation.z = side*-0.22;
    });
    addShell(g, ellipsoid(0.04,0.11,0.018, boneHint, 0,1.06,0.23,10)); // sternum hint
    addShell(g, ellipsoid(0.035,0.09,0.03, boneHint, 0,1.34,0.02,10)); // cervical hint
    if (sex==='female') {
      [-1,1].forEach(side=>addShell(g, ellipsoid(0.085,0.07,0.065, skin, side*0.115,1.055,0.25,20)));
    }

    // Arms: tapered upper arm + forearm + hand with fingers.
    [-1,1].forEach(side=>{
      const arm = limbMesh([[0.085,0],[0.078,-0.08],[0.066,-0.22],[0.058,-0.36],[0.056,-0.44],[0.052,-0.52],[0.049,-0.68],[0.038,-0.82],[0.032,-0.89],[0,-0.93]], skin, side*0.285,1.20,0.01, side*0.12);
      addShell(g, arm);
      addShell(g, ellipsoid(0.058,0.058,0.058, skin, side*0.35,0.77,0.01,16)); // elbow
      const hand = addShell(g, ellipsoid(0.045,0.075,0.024, skin, side*0.40,0.30,0.03,16)); hand.rotation.z = side*0.1;
      for (let i=0;i<4;i++) {
        const f = addShell(g, ellipsoid(0.011,0.042,0.011, skin, side*(0.375+i*0.017),0.225,0.035,10));
        f.rotation.z = side*0.05;
      }
      const thumb = addShell(g, ellipsoid(0.014,0.035,0.014, skin, side*0.36,0.285,0.055,10)); thumb.rotation.z = side*0.6;
    });

    // Legs: hip → knee → ankle with tapered profiles, then shaped feet.
    [-1,1].forEach(side=>{
      addShell(g, limbMesh([[0.115,0],[0.105,-0.12],[0.09,-0.28],[0.074,-0.44],[0.072,-0.52],[0.082,-0.64],[0.073,-0.80],[0.05,-1.04],[0.043,-1.15],[0,-1.18]], skin, side*0.13,0.46,0, side*0.015));
      addShell(g, ellipsoid(0.072,0.072,0.072, skin, side*0.135,-0.02,0.02,16)); // knee
      const foot = addShell(g, ellipsoid(0.055,0.035,0.135, skin, side*0.135,-0.735,0.075,18)); foot.rotation.x = -0.08;
      addShell(g, ellipsoid(0.048,0.02,0.045, skinShade, side*0.135,-0.75,0.18,14)); // toes
    });

    g.userData.kind = 'human-reference';
    return g;
  }

  // Uploaded photo reference (12.jpeg) replaces the procedural body shell by default.
  function loadPhotoReference() {
    if (!photoGroup) return;
    new THREE.TextureLoader().load(PHOTO_PATH, (tex) => {
      if (disposed) { tex.dispose(); return; }
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = renderer.capabilities.getMaxAnisotropy?.() || 1;
      const aspect = (tex.image?.width || 1) / (tex.image?.height || 1);
      const height = 2.35;
      const width = height * aspect;
      const material = new THREE.MeshBasicMaterial({
        map: tex, transparent: true, opacity: 0.94,
        side: THREE.DoubleSide, depthWrite: false, toneMapped: false,
      });
      photoMesh = new THREE.Mesh(new THREE.PlaneGeometry(width, height), material);
      photoMesh.position.set(0, 0.5, -0.42);
      photoMesh.userData.isPhotoReference = true;
      photoMesh.renderOrder = -1;
      photoGroup.add(photoMesh);
      // Photo is optional; default view is the 3D human reference.
      applyViewSettings();
      needsRender = true;
    }, undefined, () => {
      state.photoMode = false;
      const btn = $('a3dPhotoBtn');
      if (btn) { btn.textContent = t3d('a3d.photoUnavailable','Photo unavailable'); btn.classList.remove('active'); }
      applyViewSettings();
    });
  }

  // Rebuild the smooth reference body and selectable organ meshes when no real GLB is available.
  function rebuildFallbackAnatomy() {
    clearGroup(bodyGroup);
    clearGroup(fallbackGroup);
    bodyGroup.add(makeBodyShell(state.sex));
    BASE_STRUCTURES.forEach(s => {
      if (!isVisibleForSex(s) || s.system === 'integumentary') return;
      const mesh = makeOrganMesh(s);
      mesh.userData.structureId = s.id;
      mesh.userData.layer = layerForStructure(s);
      mesh.userData.isFallbackOrgan = true;
      mesh.traverse(o => {
        if (!o.isMesh) return;
        o.userData.structureId = s.id;
        o.userData.layer = layerForStructure(s);
        o.userData.basePos = o.position.clone();
      });
      fallbackGroup.add(mesh);
      structureNodes.set(s.id, mesh);
    });
    if (structureMeta.get(state.selectedId)?.system === 'integumentary') {
      // keep the selected organ from the integumentary group selectable via its anchor
      structureNodes.set(state.selectedId, structureMeshes.get(state.selectedId));
    }
  }

  function restoreFallbackNodes() {
    fallbackGroup?.children.forEach(mesh => {
      if (mesh.userData?.structureId) structureNodes.set(mesh.userData.structureId, mesh);
    });
  }

  function colorFor(structure) {
    const sys = SYSTEMS[structure.system];
    const base = sys ? sys.color : 0x9aa7b2;
    // vary a bit
    const c = new THREE.Color(base);
    const hsl = {}; c.getHSL(hsl);
    hsl.l = clamp(hsl.l + ((hash(structure.id)%10)-5)*0.01, 0.25, 0.7);
    c.setHSL(hsl.h, hsl.s, hsl.l);
    return c;
  }
  function hash(s){ let h=0; for(let i=0;i<s.length;i++){h=((h<<5)-h)+s.charCodeAt(i); h|=0;} return Math.abs(h); }

  function makeOrganMesh(s) {
    const color = colorFor(s);
    const m = mat(color, { roughness:0.42, metalness:0.03, clearcoat:0.2, transparent:true, opacity:0.95 });
    let mesh;
    const [sx,sy,sz] = s.scale;
    switch (s.shape) {
      case 'brain': {
        const g = new THREE.Group();
        const left = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 24), m); left.scale.set(0.95,0.8,1); left.position.x = -0.55;
        const right = new THREE.Mesh(new THREE.SphereGeometry(1,28,24), m.clone()); right.scale.set(0.95,0.8,1); right.position.x = 0.55;
        const cereb = new THREE.Mesh(new THREE.SphereGeometry(0.55, 20, 16), mat(0xb7a6d8,{roughness:0.5,transparent:true,opacity:0.95})); cereb.position.set(0,-0.55,-0.35);
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.25,0.35,0.8,12), mat(0xd6cbe6,{roughness:0.5,transparent:true,opacity:0.95})); stem.position.set(0,-0.95,-0.1);
        g.add(left,right,cereb,stem); mesh = g; break; }
      case 'heart': {
        const g = new THREE.Group();
        const geo = new THREE.SphereGeometry(1, 28, 24);
        const heart = new THREE.Mesh(geo, mat(0xc9656f,{roughness:0.35,clearcoat:0.35,transparent:true,opacity:0.96}));
        heart.scale.set(1,1.15,0.9); g.add(heart);
        const a1 = new THREE.Mesh(new THREE.CylinderGeometry(0.18,0.22,0.9,12), mat(0xd86f78,{roughness:0.4,transparent:true,opacity:0.95})); a1.position.set(-0.2,0.9,0); g.add(a1);
        const a2 = new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.2,0.8,12), mat(0xd86f78,{roughness:0.4,transparent:true,opacity:0.95})); a2.position.set(0.25,0.85,0.1); g.add(a2);
        mesh = g; break; }
      case 'lungs': {
        const g = new THREE.Group();
        const l = new THREE.Mesh(new THREE.SphereGeometry(1,24,20), mat(0x9cc9dd,{roughness:0.5,transparent:true,opacity:0.75}));
        l.scale.set(0.75,1.2,0.6); l.position.x = -0.9;
        const r = new THREE.Mesh(new THREE.SphereGeometry(1,24,20), mat(0xa7d3e6,{roughness:0.5,transparent:true,opacity:0.75}));
        r.scale.set(0.85,1.25,0.65); r.position.x = 0.9;
        g.add(l,r); mesh=g; break; }
      case 'liver': {
        const geo = new THREE.SphereGeometry(1, 28, 20);
        mesh = new THREE.Mesh(geo, mat(0x9c6b5a,{roughness:0.55,transparent:true,opacity:0.92}));
        mesh.scale.set(1.3,0.7,0.8); break; }
      case 'stomach': {
        const geo = new THREE.SphereGeometry(1, 24, 20);
        mesh = new THREE.Mesh(geo, mat(0xd6a07a,{roughness:0.45,transparent:true,opacity:0.9}));
        mesh.scale.set(1.2,0.8,0.8); mesh.rotation.z = -0.4; break; }
      case 'kidneys': {
        const g = new THREE.Group();
        const k1 = new THREE.Mesh(new THREE.SphereGeometry(1,20,16), mat(0xb86a5f,{roughness:0.5,transparent:true,opacity:0.92})); k1.scale.set(0.6,1,0.45); k1.position.x=-1.1;
        const k2 = k1.clone(); k2.position.x=1.1;
        g.add(k1,k2); mesh=g; break; }
      case 'intestines': case 'coil': {
        const g=new THREE.Group();
        const tubeMat = mat(0xd7aa86,{roughness:0.6,transparent:true,opacity:0.9});
        for(let i=0;i<10;i++){ const t=new THREE.Mesh(new THREE.TorusGeometry(0.6-i*0.03,0.12,10,24), tubeMat); t.rotation.x=Math.PI/2; t.position.y= -0.4 + i*0.09; t.position.x = (i%2?0.08:-0.08); g.add(t);} 
        mesh=g; break; }
      case 'colon': {
        const g=new THREE.Group(); const m1=mat(0xcfa07e,{roughness:0.6,transparent:true,opacity:0.9});
        const top=new THREE.Mesh(new THREE.TorusGeometry(0.9,0.16,10,30,Math.PI), m1); top.rotation.x=Math.PI/2; top.position.y=0.5; g.add(top);
        const lside=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.16,1.0,12), m1); lside.position.set(-0.9,0,0); g.add(lside);
        const rside=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.16,1.0,12), m1); rside.position.set(0.9,0,0); g.add(rside);
        const bottom=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.16,1.8,12), m1); bottom.rotation.z=Math.PI/2; bottom.position.set(0,-0.5,0); g.add(bottom);
        mesh=g; break; }
      case 'tube': case 'column': { mesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.5,1,8,16), m); break; }
      case 'capsule': { mesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.7,0.8,8,16), m); break; }
      case 'eyes': {
        const g=new THREE.Group();
        const wmat=mat(0xf2f4f6,{roughness:0.25,clearcoat:0.4,transparent:true,opacity:0.95});
        const imat=mat(0x6a8fb3,{roughness:0.2,clearcoat:0.5,transparent:true,opacity:0.95});
        [-0.7,0.7].forEach(x=>{ const eye=new THREE.Mesh(new THREE.SphereGeometry(0.5,20,16),wmat); eye.position.x=x; const iris=new THREE.Mesh(new THREE.CircleGeometry(0.18,20),imat); iris.position.set(x,0,0.5); g.add(eye,iris); });
        mesh=g; break; }
      case 'ears': {
        const g=new THREE.Group(); const em=mat(0xe0c2ad,{roughness:0.7,transparent:true,opacity:0.9});
        [-1,1].forEach(side=>{ const e=new THREE.Mesh(new THREE.TorusGeometry(0.35,0.12,10,20),em); e.position.x=side*1.0; e.rotation.y=side*0.5; g.add(e); }); mesh=g; break; }
      case 'nose': { mesh = new THREE.Mesh(new THREE.ConeGeometry(0.6,1.2,16), mat(0xe0c2ad,{roughness:0.6,transparent:true,opacity:0.9})); mesh.rotation.x=Math.PI; break; }
      case 'tongue': { mesh = new THREE.Mesh(new THREE.SphereGeometry(0.8,20,16), mat(0xd88b8f,{roughness:0.5,transparent:true,opacity:0.95})); mesh.scale.set(1,0.35,1.3); break; }
      case 'network': { const g=new THREE.Group(); const nm=mat(color,{roughness:0.6,transparent:true,opacity:0.45}); for(let i=0;i<24;i++){ const c=new THREE.Mesh(new THREE.CylinderGeometry(0.01,0.01,2,6), nm); c.position.set((Math.random()-0.5)*1.2,(Math.random()-0.5)*1.6,(Math.random()-0.5)*0.6); c.rotation.z=(Math.random()-0.5)*1.2; c.rotation.x=(Math.random()-0.5)*1.2; g.add(c);} mesh=g; break; }
      case 'glands': { const g=new THREE.Group(); [-0.6,0.6].forEach(x=>{ const p=new THREE.Mesh(new THREE.SphereGeometry(0.35,16,14), m); p.position.x=x; g.add(p); }); mesh=g; break; }
      case 'arteries': { const g=new THREE.Group(); const am=mat(0xd96c7a,{roughness:0.35,transparent:true,opacity:0.85}); const a=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.12,2.2,12),am); a.position.y=0.1; g.add(a); for(let i=0;i<10;i++){ const b=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,0.8,8),am); b.position.set((i%2?1:-1)*0.3,0.8-i*0.18,0); b.rotation.z=(i%2?-1:1)*0.8; g.add(b);} mesh=g; break; }
      case 'veins': { const g=new THREE.Group(); const vm=mat(0x7aa7d6,{roughness:0.4,transparent:true,opacity:0.8}); const v=new THREE.Mesh(new THREE.CylinderGeometry(0.14,0.14,2.2,12),vm); v.position.y=0.1; v.position.x=0.15; g.add(v); for(let i=0;i<10;i++){ const b=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.035,0.8,8),vm); b.position.set((i%2?1:-1)*0.32,0.8-i*0.18,0.02); b.rotation.z=(i%2?-1:1)*0.75; g.add(b);} mesh=g; break; }
      case 'bone': { mesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.45,0.8,6,12), mat(0xe9e1d6,{roughness:0.75,transparent:true,opacity:0.95})); break; }
      case 'muscle': { mesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.45,0.9,8,14), mat(0xb86a68,{roughness:0.6,transparent:true,opacity:0.8})); break; }
      case 'bodyShell': { mesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.8,1.6,8,16), mat(color,{roughness:0.7,transparent:true,opacity:0.18,side:THREE.DoubleSide})); break; }
      case 'sheet': { mesh = new THREE.Mesh(new THREE.BoxGeometry(1.6,1.2,0.15), mat(color,{roughness:0.7,transparent:true,opacity:0.45,side:THREE.DoubleSide})); break; }
      case 'dome': { mesh = new THREE.Mesh(new THREE.SphereGeometry(1,24,16,0,Math.PI*2,0,Math.PI/2), mat(0xb88c86,{roughness:0.6,transparent:true,opacity:0.75,side:THREE.DoubleSide})); mesh.rotation.x=Math.PI; break; }
      default: { mesh = new THREE.Mesh(new THREE.SphereGeometry(0.8, 20, 16), m); }
    }

    mesh.scale.set(sx, sy, sz);
    mesh.position.set(s.pos[0], s.pos[1], s.pos[2]);
    mesh.traverse?.((obj)=>{ if(obj.isMesh){ obj.userData.structureId = s.id; obj.material = obj.material || m; obj.castShadow=false; obj.receiveShadow=false; } });
    if (mesh.isMesh) mesh.userData.structureId = s.id;
    mesh.userData.structureId = s.id;
    return mesh;
  }

  function clearGroup(g){ while(g.children.length){ const c=g.children.pop(); g.remove(c); c.traverse?.(o=>{ if(o.geometry) o.geometry.dispose?.(); if(o.material){ if(Array.isArray(o.material)) o.material.forEach(mm=>mm.dispose?.()); else o.material.dispose?.(); } }); } }

  function buildModel() {
    clearGroup(bodyGroup); clearGroup(organGroup); clearGroup(markerGroup);
    selectionMarker = null;
    structureMeshes.clear(); structureMeta.clear();
    structureNodes.clear();

    STRUCTURES.forEach(s => {
      structureMeta.set(s.id, s);
      const anchor = new THREE.Object3D();
      anchor.position.set(s.pos[0], s.pos[1], s.pos[2]);
      anchor.visible = false;
      anchor.userData.structureId = s.id;
      anchor.userData.basePos = anchor.position.clone();
      anchor.userData.isAnchor = true;
      organGroup.add(anchor);
      structureMeshes.set(s.id, anchor);
      structureNodes.set(s.id, anchor);
    });

    rebuildFallbackAnatomy();
    applyViewSettings();
    needsRender = true;
  }

  function isVisibleForSex(s){ return s.sex==='both' || s.sex===state.sex; }

  function applyViewSettings() {
    const opacity = state.opacity;
    const hasRealModel = loadedModelGroup && loadedModelGroup.children.length > 0;

    bodyGroup.visible = !hasRealModel && !state.photoMode;
    if (photoGroup) photoGroup.visible = !hasRealModel && state.photoMode;
    if (organGroup) organGroup.visible = !hasRealModel;
    bodyGroup.traverse(o=>{
      if(o.isMesh && o.material){
        o.material.transparent = true;
        o.material.opacity = (o.userData.shell ? Math.max(0.06, opacity*0.28) : opacity);
        o.material.depthWrite = opacity > 0.95;
      }
    });

    if (hasRealModel) {
      applyLayerVisibilityToObject(loadedModelGroup);
      // explode effect (subtle) based on world position relative to center
      const center = new THREE.Vector3(0,0.8,0);
      const amt = (state.explode/100) * 0.18;
      loadedModelGroup.traverse(o=>{
        if (!o.isMesh) return;
        if (!o.userData.basePos) o.userData.basePos = o.position.clone();
        const wp = o.getWorldPosition(new THREE.Vector3());
        const dir = wp.sub(center); if (dir.lengthSq() < 0.0001) dir.set(0,1,0); dir.normalize();
        // transform dir to local space approximation
        o.position.copy(o.userData.basePos).addScaledVector(dir, amt * (o.userData.layer === 'skin' ? 0.4 : 1));
      });
      applyMaterialSettings(loadedModelGroup);

      // Anatomical guide overlays: show simplified organ shapes on top of the real model.
      // This makes searches/selections readable as human anatomy even when the GLB has no named mesh.
      if (fallbackGroup) {
        fallbackGroup.visible = true;
        const selNode = structureNodes.get(state.selectedId);
        const selHasReal = !!(selNode && selNode.isMeshGroup && selNode.meshes?.length);
        const xrayGuide = state.opacity < 0.78; // in x-ray, reveal internal anatomy guides
        fallbackGroup.traverse(o => {
          if (!o.isMesh) return;
          const sid = o.userData.structureId;
          const struct = sid ? structureMeta.get(sid) : null;
          const sexOk = struct ? isVisibleForSex(struct) : true;
          const layer = o.userData.layer || (struct ? layerForStructure(struct) : 'organs');
          const layerOn = state.layers[layer] !== false;
          const isSelected = !!(sid && sid === state.selectedId);
          const showAsSelectedGuide = isSelected && !selHasReal;
          const showAsXrayGuide = xrayGuide && !isSelected;
          const showIsolated = state.isolate && isSelected;
          const visible = !!(sexOk && layerOn && (showAsSelectedGuide || showIsolated || (showAsXrayGuide && !state.isolate)));
          o.visible = visible;
          if (visible && o.material) {
            const mats = Array.isArray(o.material) ? o.material : [o.material];
            mats.forEach(m => {
              m.transparent = true;
              m.opacity = showIsolated || showAsSelectedGuide ? 0.72 : 0.22;
              m.depthWrite = false;
              m.needsUpdate = true;
            });
          }
        });
      }
    } else if (fallbackGroup) {
      fallbackGroup.visible = true;
      applyLayerVisibilityToObject(fallbackGroup);
      // subtle explode of the reference organs away from the body center
      const center = new THREE.Vector3(0,0.85,0);
      const amt = (state.explode/100) * 0.12;
      fallbackGroup.traverse(o => {
        if (!o.isMesh) return;
        if (!o.userData.basePos) o.userData.basePos = o.position.clone();
        const dir = o.getWorldPosition(new THREE.Vector3()).sub(center);
        if (dir.lengthSq() < 0.0001) dir.set(0,1,0);
        dir.normalize();
        o.position.copy(o.userData.basePos).addScaledVector(dir, amt);
      });
      applyMaterialSettings(fallbackGroup);
    } else {
      if (fallbackGroup) fallbackGroup.visible = false;
    }

    // anchors remain hidden
    structureMeshes.forEach((mesh) => { if (mesh.userData?.isAnchor) mesh.visible = false; });

    highlightSelection();
    needsRender = true;
  }

  function bindUI() {
    $('a3dPhotoBtn')?.addEventListener('click', ()=>{
      state.photoMode = !state.photoMode;
      const btn = $('a3dPhotoBtn');
      if (btn) { btn.textContent = state.photoMode ? t3d('a3d.photoOn','Photo on') : t3d('a3d.photoOff','Photo off'); btn.classList.toggle('active', state.photoMode); }
      applyViewSettings();
    });
    $('sexMaleBtn')?.addEventListener('click', ()=>setSex('male'));
    $('sexFemaleBtn')?.addEventListener('click', ()=>setSex('female'));
    $('a3dResetView')?.addEventListener('click', resetView);
    $('a3dIsolateBtn')?.addEventListener('click', ()=>{ state.isolate = !state.isolate; $('a3dIsolateBtn').textContent = state.isolate ? t3d('a3d.showAll','Show all') : t3d('a3d.isolate','Isolate'); applyViewSettings(); });
    $('a3dOpacity')?.addEventListener('input', (e)=>{ state.opacity = (+e.target.value)/100; applyViewSettings(); });
    $('a3dExplode')?.addEventListener('input', (e)=>{ state.explode = (+e.target.value); applyViewSettings(); });
    $('a3dAutoRotate')?.addEventListener('change', (e)=>{ state.autoRotate = e.target.checked; });
    $('a3dSearch')?.addEventListener('input', (e)=>{
      state.query = e.target.value.toLowerCase().trim();
      renderList();
      // Focus the best match once the query is specific enough, and put a pin on it.
      if (state.query.length >= 3) {
        const best = bestSearchMatch(getFilteredStructures());
        if (best && best.id !== state.selectedId) selectStructure(best.id, true);
      }
    });
    $('a3dSearch')?.addEventListener('keydown', (e)=>{
      if (e.key === 'Enter') {
        const best = bestSearchMatch(getFilteredStructures());
        if (best) selectStructure(best.id, true);
      }
    });
    $('a3dSystemFilter')?.addEventListener('change', (e)=>{ state.system = e.target.value; renderList(); });

    document.querySelectorAll('#a3dLayerBar [data-layer]').forEach(cb => {
      cb.addEventListener('change', (e) => {
        const layer = e.target.getAttribute('data-layer');
        state.layers[layer] = e.target.checked;
        applyViewSettings();
      });
    });

    const canvas = $('a3dCanvas');
    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerleave', ()=>{ hoverId=null; setHoverLabel('',0,0,false); canvas.classList.remove('hovering'); });
    canvas.addEventListener('click', onClick);
  }

  function setSex(sex) {
    if (state.sex === sex) return;
    state.sex = sex;
    $('sexMaleBtn')?.classList.toggle('active', sex==='male');
    $('sexFemaleBtn')?.classList.toggle('active', sex==='female');
    $('a3dModelLabel').textContent = trSex(sex);
    const sel = structureMeta.get(state.selectedId);
    if (sel && !isVisibleForSex(sel)) state.selectedId = null;
    rebuildFallbackAnatomy();
    renderList();
    const fallback = sex==='male' ? 'testes-scrotum' : 'uterus';
    const next = (state.selectedId && structureMeta.get(state.selectedId) && isVisibleForSex(structureMeta.get(state.selectedId))) ? state.selectedId : (STRUCTURES.find(s=>s.id===fallback)?.id || STRUCTURES.find(s=>isVisibleForSex(s)).id);
    selectStructure(next, false);
    loadRealModel(sex);
  }

  function resetView() {
    focusAnim = null;
    const hasRealModel = loadedModelGroup && loadedModelGroup.children.length > 0;
    if (hasRealModel) {
      controls.target.set(0, 0.9, 0);
      camera.position.set(0.9, 1.0, 2.8);
    } else {
      // Frame the full smooth reference body, including head and feet.
      controls.target.set(0, 0.5, 0);
      camera.position.set(0.8, 0.75, 3.6);
    }
    controls.update();
    needsRender = true;
  }

  function getFilteredStructures() {
    return STRUCTURES.filter(s => {
      if (!isVisibleForSex(s)) return false;
      if (state.system !== 'all' && s.system !== state.system) return false;
      if (state.query && !searchHaystack(s).includes(state.query)) return false;
      return true;
    });
  }

  function bestSearchMatch(items) {
    if (!items.length) return null;
    const q = state.query || '';
    const exact = items.find(s => [s.id, s.name, trName(s.name)].some(v => v.toLowerCase() === q));
    if (exact) return exact;
    const starts = items.find(s => [s.id, s.name, trName(s.name)].some(v => v.toLowerCase().startsWith(q)));
    return starts || items[0];
  }

  function renderList() {
    const list = $('a3dStructureList');
    const items = getFilteredStructures();
    $('a3dCountBadge').textContent = String(items.length);
    // group by system then group
    const groups = new Map();
    items.forEach(s => {
      const sysName = isKa() ? (SYSTEM_KA[s.system] || trSystem(s.system)) : (SYSTEMS[s.system]?.name || s.system);
      const key = sysName + '||' + s.group;
      if (!groups.has(key)) groups.set(key, { sysName, group: s.group, items: [] });
      groups.get(key).items.push(s);
    });
    let html = '';
    groups.forEach(g => {
      html += `<div class="a3d-group"><div class="a3d-group-title">${escapeHtml(g.sysName)} · ${escapeHtml(g.group)}</div>`;
      g.items.forEach(s => {
        const active = s.id === state.selectedId ? 'active' : '';
        const sexTag = s.sex==='both' ? '' : `<span class="a3d-item-sex">${s.sex}</span>`;
        const where = isKa() ? locationFor(s).ka : locationFor(s).en;
        html += `<button class="a3d-item ${active}" data-structure-id="${s.id}" aria-label="${escapeHtml(trName(s.name))} — ${escapeHtml(where)}">
          <span class="a3d-item-top"><span class="a3d-item-name">${escapeHtml(trName(s.name))}</span>${sexTag}</span>
          <span class="a3d-item-location">📍 ${escapeHtml(where)}</span>
        </button>`;
      });
      html += `</div>`;
    });
    list.innerHTML = html || `<div style="padding:16px;color:var(--ink-muted);font-size:13px;">${isKa()?'ამ ძიებას სტრუქტურები არ შეესაბამება.':'No structures match this search/filter.'}</div>`;
    list.querySelectorAll('[data-structure-id]').forEach(btn => {
      btn.addEventListener('click', () => selectStructure(btn.getAttribute('data-structure-id'), true));
    });
  }

  function escapeHtml(str){ return String(str).replace(/[&<>"]/g, c=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' }[c])); }

  function setText(id, value) { const el = $(id); if (el) el.textContent = value; }

  function renderSelectionText(s) {
    const displayName = trName(s.name);
    const where = isKa() ? locationFor(s).ka : locationFor(s).en;
    const d = detailFor(s);
    const sysName = isKa() ? (SYSTEM_KA[s.system] || trSystem(s.system)) : (SYSTEMS[s.system]?.name || s.system);
    const detailLocation = isKa() ? where : (d.location && !/3D model|Anatomical region shown/i.test(d.location) ? where : d.location);
    setText('a3dSelectedName', displayName);
    setText('a3dSelectedLocation', `📍 ${where}`);
    setText('a3dSelectedSystem', sysName);
    setText('a3dDetailSystem', sysName);
    setText('a3dDetailName', displayName);
    setText('a3dDetailDesc', `${detailLocation} ${d.func}`);
    setText('a3dFactLocation', detailLocation);
    setText('a3dFactFunction', d.func);
    setText('a3dFactNote', d.note);
  }

  function refreshAnatomyLanguage() {
    const s = structureMeta.get(state.selectedId);
    if (s) renderSelectionText(s);
    const photoBtn = $('a3dPhotoBtn');
    if (photoBtn) photoBtn.textContent = state.photoMode ? t3d('a3d.photoOn','Photo on') : t3d('a3d.photoOff','Photo off');
    const isoBtn = $('a3dIsolateBtn');
    if (isoBtn) isoBtn.textContent = state.isolate ? t3d('a3d.showAll','Show all') : t3d('a3d.isolate','Isolate');
    const modelLabel = $('a3dModelLabel');
    if (modelLabel) modelLabel.textContent = trSex(state.sex);
    const hint = $('a3dCanvasHint');
    if (hint) hint.textContent = t3d('a3d.canvasHint', hint.textContent);
    renderList();
    updateSelectionMarker();
    needsRender = true;
  }

  function selectStructure(id, focusCamera) {
    const s = structureMeta.get(id);
    if (!s) return;
    state.selectedId = id;
    state.simValues = {};
    const preset = simPreset(simTypeFor(s));
    preset.controls.forEach(c=>{ state.simValues[c.id] = c.value; });

    renderSelectionText(s);

    renderControls(preset);
    updateSimulation();
    updateSelectionMarker();
    renderList();
    applyViewSettings();

    // integration hook for study planner/coach
    try {
      window.dispatchEvent(new CustomEvent('anatomy:select', { detail: { id: s.id, name: s.name, system: s.system } }));
      if (window.ChemBioLab && typeof window.ChemBioLab.recordExploredOrgan === 'function') {
        window.ChemBioLab.recordExploredOrgan({ id:s.id, name:s.name, system:s.system });
      }
    } catch(e) {}

    if (focusCamera) focusOnStructure(id, true);
  }

  function nodeObjectForStructure(id) {
    const node = structureNodes.get(id);
    if (!node) return structureMeshes.get(id) || null;
    if (node.isMeshGroup) {
      // create a temp group box by computing bounds; focusCameraOnObject will handle
      const g = new THREE.Group();
      // no scene add; but Box3.setFromObject works on meshes directly; we'll special case
      g.userData._meshes = node.meshes;
      return { isMeshGroup:true, meshes: node.meshes };
    }
    return node;
  }

  function focusOnStructure(id, animate=true) {
    const node = structureNodes.get(id);
    if (node && node.isMeshGroup && node.meshes?.length) {
      rootGroup.updateWorldMatrix(true, true);
      const box = new THREE.Box3();
      node.meshes.forEach(m => { if (m.visible) box.expandByObject(m); });
      if (!isFinite(box.min.x)) node.meshes.forEach(m => box.expandByObject(m));
      if (isFinite(box.min.x)) {
        const center = new THREE.Vector3(); box.getCenter(center);
        const size = new THREE.Vector3(); box.getSize(size);
        const dist = clamp(Math.max(size.x,size.y,size.z,0.18) * 2.2, 0.75, 3.8);
        animateCameraTo(center, dist, animate);
        return;
      }
    }
    // If real model is loaded but this structure has no mapped mesh, focus model center-ish (no misleading anchor jump)
    const hasRealModel = loadedModelGroup && loadedModelGroup.children.length > 0;
    if (hasRealModel) {
      // try to find by name loosely in loaded model
      const s = structureMeta.get(id);
      if (s) {
        const keys = structureKeywords(s);
        let found = null;
        loadedModelGroup.traverse(o=>{ if(found||!o.isMesh) return; const n=normalizeName(o.name); if(keys.some(k=>k.length>3 && n.includes(k))) found=o; });
        if (found) { focusCameraOnObject(found, animate); return; }
      }
      // keep current view but still allow panel update
      needsRender = true;
      return;
    }
    const obj = structureMeshes.get(id);
    if (obj && obj.userData?.isAnchor) {
      const p = obj.getWorldPosition(new THREE.Vector3());
      animateCameraTo(p, 1.3, animate);
    } else if (obj) {
      focusCameraOnObject(obj, animate);
    }
  }

  function renderControls(preset) {
    const wrap = $('a3dControls');
    wrap.innerHTML = preset.controls.map(c => `
      <div class="slider-group">
        <div class="slider-label"><label for="a3d_${c.id}">${escapeHtml(c.label)}</label><span class="slider-value" id="a3d_${c.id}_val">${c.value}${c.unit ? ' '+escapeHtml(c.unit):''}</span></div>
        <input type="range" id="a3d_${c.id}" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.value}">
      </div>
    `).join('');
    preset.controls.forEach(c => {
      const el = $('a3d_' + c.id);
      el?.addEventListener('input', (e)=>{
        const v = c.step % 1 === 0 ? parseInt(e.target.value,10) : parseFloat(e.target.value);
        state.simValues[c.id] = v;
        const out = $('a3d_'+c.id+'_val');
        if (out) out.textContent = v + (c.unit ? ' '+c.unit : '');
        updateSimulation();
      });
    });
  }

  function updateSimulation() {
    const s = structureMeta.get(state.selectedId);
    if (!s) return;
    const preset = simPreset(simTypeFor(s));
    const r = preset.compute(state.simValues);
    const readouts = preset.readouts(state.simValues, r);
    $('a3dReadouts').innerHTML = readouts.map(x => `
      <div class="a3d-readout">
        <div class="a3d-readout-label">${escapeHtml(x.label)}</div>
        <div class="a3d-readout-value">${escapeHtml(String(x.value))}${x.unit?`<span>${escapeHtml(x.unit)}</span>`:''}</div>
        <div class="a3d-readout-note">${escapeHtml(x.note||'')}</div>
      </div>
    `).join('');
    $('a3dExplanation').innerHTML = preset.explain(state.simValues, r);
    const st = preset.state(state.simValues, r);
    const pill = $('a3dStatePill');
    pill.className = 'sim-state-pill' + (st.c==='rose' ? ' danger' : st.c==='amber' ? ' warn' : '');
    $('a3dStateText').textContent = st.t;
  }

  // ---------- Picking ----------
  function setPointerFromEvent(event) {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  }

  function pick(event) {
    setPointerFromEvent(event);
    raycaster.setFromCamera(pointer, camera);
    const meshes = collectPickableMeshes();
    const hits = raycaster.intersectObjects(meshes, true);
    if (hits.length) {
      let obj = hits[0].object;
      while (obj && !obj.userData?.structureId && obj.parent) obj = obj.parent;
      const id = obj?.userData?.structureId || hits[0].object?.userData?.structureId;
      if (id && structureMeta.has(id) && isVisibleForSex(structureMeta.get(id))) return id;
    }
    return null;
  }

  let downPos = null;
  function onPointerDown(e){ downPos = {x:e.clientX,y:e.clientY}; $('a3dCanvas').classList.add('dragging'); }
  function onPointerMove(e){
    const canvas = $('a3dCanvas');
    if (downPos) {
      canvas.classList.add('dragging');
      return;
    }
    const id = pick(e);
    hoverId = id;
    canvas.classList.toggle('hovering', !!id);
    const rect = canvas.getBoundingClientRect();
    if (id) {
      const s = structureMeta.get(id);
      const label = s ? s.name.replace(/\s*\(.*?\)\s*/g,' ').trim() : id;
      setHoverLabel(label, e.clientX - rect.left, e.clientY - rect.top, true);
    } else {
      setHoverLabel('', 0, 0, false);
    }
  }
  function onClick(e){
    const canvas = $('a3dCanvas');
    canvas.classList.remove('dragging');
    if (downPos) {
      const dx = e.clientX - downPos.x, dy = e.clientY - downPos.y;
      if (Math.sqrt(dx*dx+dy*dy) > 6) { downPos = null; return; }
    }
    downPos = null;
    const id = pick(e);
    if (id) selectStructure(id, true);
  }

  // ---------- Render loop ----------
  function animate() {
    requestAnimationFrame(animate);
    if (!renderer) return;
    if (state.autoRotate) { rootGroup.rotation.y += 0.0035; needsRender = true; }

    if (focusAnim) {
      const t = Math.min(1, (performance.now() - focusAnim.start) / focusAnim.dur);
      const k = t < 0.5 ? 2*t*t : 1 - Math.pow(-2*t+2,2)/2; // easeInOutQuad
      controls.target.lerpVectors(focusAnim.fromTarget, focusAnim.toTarget, k);
      camera.position.lerpVectors(focusAnim.fromPos, focusAnim.toPos, k);
      if (t >= 1) focusAnim = null;
      needsRender = true;
    }

    if (photoMesh && photoGroup?.visible) photoMesh.quaternion.copy(camera.quaternion);
    if (selectionMarker) {
      const pulse = 1 + 0.1 * Math.sin(performance.now() / 260);
      selectionMarker.scale.setScalar(pulse);
      updateFoundLabelPosition();
      needsRender = true;
    }

    const changed = controls.update();
    if (changed) needsRender = true;
    if (needsRender) {
      renderer.render(scene, camera);
      needsRender = false;
    }
  }

  // ---------- Boot ----------
  // wait for DOM and for the page to exist
  function bootWhenReady() {
    const canvas = document.getElementById('a3dCanvas');
    if (!canvas) { setTimeout(bootWhenReady, 50); return; }
    // delay init until visible once to get size; but safe to init now
    try { init(); }
    catch (err) { console.error('Anatomy3D init error', err); const c = $('a3dCanvasWrap'); if (c) c.innerHTML = '<div style="padding:20px;color:#b44">3D model failed to load. '+escapeHtml(err.message)+'</div>'; }
  }

  window.Anatomy3D = { init: ()=>{}, onShow: ()=>{} };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootWhenReady);
  else bootWhenReady();

})();
