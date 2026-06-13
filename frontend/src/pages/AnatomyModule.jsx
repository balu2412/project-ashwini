import React, { useState } from 'react';
import { X, Globe } from 'lucide-react';

const LANGUAGES = ['English', 'Hindi', 'Telugu'];

const ORGAN_DATA = {
  brain: {
    label: { English: 'Brain', Hindi: 'मस्तिष्क', Telugu: 'మెదడు' },
    color: '#8B5CF6',
    tests: {
      English: ['MRI Brain', 'CT Scan Head', 'EEG (Electroencephalogram)', 'PET Scan', 'Lumbar Puncture (Spinal Tap)', 'Neuropsychological Tests'],
      Hindi: ['ब्रेन MRI', 'सिर CT स्कैन', 'EEG (मस्तिष्क तरंग परीक्षण)', 'PET स्कैन', 'स्पाइनल टैप', 'न्यूरो मनोवैज्ञानिक परीक्षण'],
      Telugu: ['మెదడు MRI', 'తల CT స్కాన్', 'EEG', 'PET స్కాన్', 'స్పైనల్ టాప్', 'న్యూరో పరీక్షలు'],
    },
    diseases: {
      English: ['Stroke', 'Migraine', 'Epilepsy', 'Alzheimer\'s Disease', 'Brain Tumor', 'Meningitis', 'Parkinson\'s Disease'],
      Hindi: ['स्ट्रोक', 'माइग्रेन', 'मिर्गी', 'अल्जाइमर रोग', 'ब्रेन ट्यूमर', 'मेनिनजाइटिस', 'पार्किंसन रोग'],
      Telugu: ['స్ట్రోక్', 'మైగ్రేన్', 'మూర్ఛ', 'అల్జీమర్స్', 'బ్రెయిన్ ట్యూమర్', 'మెనింజైటిస్', 'పార్కిన్సన్'],
    },
    symptoms: {
      English: ['Severe headache', 'Dizziness', 'Memory loss', 'Confusion', 'Seizures', 'Vision changes', 'Speech difficulty'],
      Hindi: ['तेज सिरदर्द', 'चक्कर आना', 'याददाश्त खोना', 'भ्रम', 'दौरे', 'दृष्टि परिवर्तन', 'बोलने में कठिनाई'],
      Telugu: ['తీవ్రమైన తలనొప్పి', 'తలతిరగడం', 'జ్ఞాపకశక్తి కోల్పోవడం', 'గందరగోళం', 'పక్షవాతం', 'దృష్టి మార్పులు', 'మాట్లాడడంలో కష్టం'],
    },
  },
  heart: {
    label: { English: 'Heart', Hindi: 'हृदय', Telugu: 'హృదయం' },
    color: '#EF4444',
    tests: {
      English: ['ECG / EKG', 'Echocardiogram', 'Cardiac MRI', 'Stress Test (TMT)', 'Coronary Angiography', 'Cardiac Enzymes (Troponin, CPK)'],
      Hindi: ['ECG / EKG', 'इकोकार्डियोग्राम', 'कार्डिएक MRI', 'TMT टेस्ट', 'कोरोनरी एंजियोग्राफी', 'ट्रोपोनिन परीक्षण'],
      Telugu: ['ECG / EKG', 'ఎకోకార్డియోగ్రామ్', 'కార్డియాక్ MRI', 'TMT పరీక్ష', 'ఆంజియోగ్రఫీ', 'ట్రోపోనిన్ పరీక్ష'],
    },
    diseases: {
      English: ['Heart Attack (MI)', 'Heart Failure', 'Arrhythmia', 'Coronary Artery Disease', 'Valve Disease', 'Hypertension', 'Cardiomyopathy'],
      Hindi: ['दिल का दौरा', 'हृदय विफलता', 'अनियमित धड़कन', 'कोरोनरी आर्टरी रोग', 'वाल्व रोग', 'उच्च रक्तचाप', 'कार्डियोमायोपैथी'],
      Telugu: ['గుండెపోటు', 'గుండె వైఫల్యం', 'అరిత్మియా', 'కొరోనరీ ఆర్టరీ వ్యాధి', 'వాల్వ్ వ్యాధి', 'అధిక రక్తపోటు', 'కార్డియోమయోపతి'],
    },
    symptoms: {
      English: ['Chest pain or pressure', 'Shortness of breath', 'Palpitations', 'Fatigue', 'Leg swelling', 'Dizziness', 'Cold sweats'],
      Hindi: ['सीने में दर्द', 'सांस लेने में कठिनाई', 'धड़कन', 'थकान', 'पैरों में सूजन', 'चक्कर', 'ठंडा पसीना'],
      Telugu: ['ఛాతీ నొప్పి', 'శ్వాస తీసుకోవడంలో కష్టం', 'గుండె దడ', 'అలసట', 'కాళ్ళ వాపు', 'తలతిరగడం', 'చల్లటి చెమట'],
    },
  },
  lungs: {
    label: { English: 'Lungs', Hindi: 'फेफड़े', Telugu: 'ఊపిరితిత్తులు' },
    color: '#3B82F6',
    tests: {
      English: ['Chest X-Ray', 'CT Chest', 'Spirometry (PFT)', 'Bronchoscopy', 'ABG (Blood Gas)', 'Sputum Culture', 'Pulse Oximetry'],
      Hindi: ['छाती X-Ray', 'CT चेस्ट', 'स्पायरोमेट्री', 'ब्रोंकोस्कोपी', 'रक्त गैस परीक्षण', 'थूक संस्कृति', 'ऑक्सीमेट्री'],
      Telugu: ['ఛాతీ X-రే', 'CT ఛాతీ', 'స్పైరోమెట్రీ', 'బ్రోంకోస్కోపీ', 'రక్త గ్యాస్ పరీక్ష', 'స్పుటమ్ కల్చర్', 'ఆక్సీమెట్రీ'],
    },
    diseases: {
      English: ['Pneumonia', 'Asthma', 'COPD', 'Tuberculosis', 'Lung Cancer', 'Pulmonary Embolism', 'Bronchitis', 'COVID-19'],
      Hindi: ['निमोनिया', 'अस्थमा', 'COPD', 'क्षय रोग (TB)', 'फेफड़े का कैंसर', 'पल्मोनरी एम्बोलिज्म', 'ब्रोंकाइटिस', 'कोविड-19'],
      Telugu: ['న్యుమోనియా', 'ఆస్తమా', 'COPD', 'క్షయ (TB)', 'ఊపిరితిత్తుల క్యాన్సర్', 'పల్మనరీ ఎంబోలిజమ్', 'బ్రోంకైటిస్', 'కోవిడ్-19'],
    },
    symptoms: {
      English: ['Cough (dry or productive)', 'Wheezing', 'Shortness of breath', 'Chest tightness', 'Coughing blood', 'Fever', 'Blue lips or fingernails'],
      Hindi: ['खांसी', 'सांस फूलना', 'घरघराहट', 'सीने में जकड़न', 'खून की खांसी', 'बुखार', 'नीले होठ'],
      Telugu: ['దగ్గు', 'శ్వాస తీసుకోవడంలో కష్టం', 'విజిల్ శబ్దం', 'ఛాతీ బిగుతు', 'రక్తం దగ్గు', 'జ్వరం', 'నీలి పెదవులు'],
    },
  },
  liver: {
    label: { English: 'Liver', Hindi: 'यकृत', Telugu: 'కాలేయం' },
    color: '#F59E0B',
    tests: {
      English: ['Liver Function Tests (LFT)', 'SGPT / SGOT (ALT/AST)', 'Bilirubin', 'Albumin', 'Prothrombin Time (PT)', 'Liver Ultrasound', 'FibroScan', 'Hepatitis Panel'],
      Hindi: ['लिवर फंक्शन टेस्ट', 'SGPT / SGOT', 'बिलीरुबिन', 'एल्बुमिन', 'प्रोथ्रॉम्बिन टाइम', 'लिवर अल्ट्रासाउंड', 'हेपेटाइटिस पैनल'],
      Telugu: ['లివర్ ఫంక్షన్ టెస్ట్', 'SGPT / SGOT', 'బిలిరుబిన్', 'అల్బుమిన్', 'లివర్ అల్ట్రాసౌండ్', 'హెపటైటిస్ పరీక్షలు'],
    },
    diseases: {
      English: ['Hepatitis A, B, C', 'Fatty Liver Disease (NAFLD)', 'Liver Cirrhosis', 'Jaundice', 'Liver Cancer', 'Wilson\'s Disease', 'Alcoholic Liver Disease'],
      Hindi: ['हेपेटाइटिस A, B, C', 'फैटी लिवर', 'लिवर सिरोसिस', 'पीलिया', 'लिवर कैंसर', 'शराबी लिवर रोग'],
      Telugu: ['హెపటైటిస్ A, B, C', 'ఫ్యాటీ లివర్', 'లివర్ సిరోసిస్', 'జాండీస్', 'లివర్ క్యాన్సర్', 'ఆల్కహాలిక్ లివర్ వ్యాధి'],
    },
    symptoms: {
      English: ['Jaundice (yellow skin/eyes)', 'Abdominal pain (upper right)', 'Fatigue', 'Dark urine', 'Pale stools', 'Nausea', 'Swollen abdomen (Ascites)'],
      Hindi: ['पीलिया', 'पेट के ऊपरी दाहिने भाग में दर्द', 'थकान', 'गहरा मूत्र', 'पीला मल', 'मतली', 'पेट में सूजन'],
      Telugu: ['జాండీస్', 'పైన కుడివైపు పేట నొప్పి', 'అలసట', 'ముదురు మూత్రం', 'పల్లటి మలం', 'వికారం', 'పేట వాపు'],
    },
  },
  kidneys: {
    label: { English: 'Kidneys', Hindi: 'गुर्दे', Telugu: 'మూత్రపిండాలు' },
    color: '#06B6D4',
    tests: {
      English: ['Serum Creatinine', 'Blood Urea Nitrogen (BUN)', 'eGFR', 'Urine Routine (Urinalysis)', 'Urine Culture', 'Kidney Ultrasound', 'CT KUB', 'Kidney Biopsy'],
      Hindi: ['सीरम क्रिएटिनिन', 'BUN', 'eGFR', 'मूत्र परीक्षण', 'मूत्र संस्कृति', 'गुर्दे का अल्ट्रासाउंड', 'CT KUB', 'बायोप्सी'],
      Telugu: ['సీరమ్ క్రియేటినిన్', 'BUN', 'eGFR', 'యూరిన్ పరీక్ష', 'యూరిన్ కల్చర్', 'కిడ్నీ అల్ట్రాసౌండ్', 'CT KUB', 'బయాప్సీ'],
    },
    diseases: {
      English: ['Kidney Stones', 'Chronic Kidney Disease (CKD)', 'Urinary Tract Infection (UTI)', 'Acute Kidney Injury', 'Nephrotic Syndrome', 'Polycystic Kidney Disease', 'Glomerulonephritis'],
      Hindi: ['गुर्दे की पथरी', 'क्रोनिक किडनी रोग', 'मूत्र मार्ग संक्रमण', 'तीव्र गुर्दे की चोट', 'नेफ्रोटिक सिंड्रोम', 'पॉलीसिस्टिक किडनी'],
      Telugu: ['మూత్రపిండాల రాళ్ళు', 'దీర్ఘకాలిక మూత్రపిండ వ్యాధి', 'UTI', 'తీవ్రమైన మూత్రపిండ గాయం', 'నెఫ్రోటిక్ సిండ్రోమ్'],
    },
    symptoms: {
      English: ['Back/flank pain', 'Frequent urination', 'Blood in urine (Hematuria)', 'Swollen ankles', 'Foamy urine', 'High blood pressure', 'Decreased urine output'],
      Hindi: ['पीठ/कमर दर्द', 'बार-बार पेशाब', 'पेशाब में खून', 'टखनों में सूजन', 'झागदार पेशाब', 'उच्च रक्तचाप'],
      Telugu: ['వెన్నునొప్పి', 'తరచుగా మూత్ర విసర్జన', 'మూత్రంలో రక్తం', 'పాదాల వాపు', 'నురుగు మూత్రం', 'అధిక రక్తపోటు'],
    },
  },
  stomach: {
    label: { English: 'Stomach', Hindi: 'पेट', Telugu: 'కడుపు' },
    color: '#10B981',
    tests: {
      English: ['Endoscopy (OGD)', 'H. pylori Test', 'Barium Swallow', 'Gastric Emptying Study', 'Stool Occult Blood', 'Colonoscopy', 'Abdominal Ultrasound'],
      Hindi: ['एंडोस्कोपी', 'H. pylori टेस्ट', 'बेरियम स्वालो', 'मल परीक्षण', 'कोलोनोस्कोपी', 'पेट का अल्ट्रासाउंड'],
      Telugu: ['ఎండోస్కోపీ', 'H. pylori పరీక్ష', 'బేరియమ్ స్వాలో', 'స్టూల్ పరీక్ష', 'కోలోనోస్కోపీ', 'పేట అల్ట్రాసౌండ్'],
    },
    diseases: {
      English: ['Gastritis', 'GERD (Acid Reflux)', 'Peptic Ulcer', 'IBS', 'Crohn\'s Disease', 'Stomach Cancer', 'Appendicitis', 'Food Poisoning'],
      Hindi: ['गैस्ट्राइटिस', 'GERD (एसिड रिफ्लक्स)', 'पेट का अल्सर', 'IBS', 'क्रोहन रोग', 'पेट का कैंसर', 'अपेंडिसाइटिस'],
      Telugu: ['గ్యాస్ట్రైటిస్', 'GERD', 'పెప్టిక్ అల్సర్', 'IBS', 'క్రోన్స్ వ్యాధి', 'పేట క్యాన్సర్', 'అపెండిసైటిస్'],
    },
    symptoms: {
      English: ['Abdominal pain', 'Nausea and vomiting', 'Bloating and gas', 'Heartburn', 'Loss of appetite', 'Diarrhea', 'Blood in stool'],
      Hindi: ['पेट दर्द', 'मतली और उल्टी', 'सूजन और गैस', 'सीने में जलन', 'भूख न लगना', 'दस्त', 'मल में खून'],
      Telugu: ['పేట నొప్పి', 'వికారం మరియు వాంతి', 'గ్యాస్', 'గుండెల్లో మంట', 'ఆకలి లేకపోవడం', 'అతిసారం', 'మలంలో రక్తం'],
    },
  },
  thyroid: {
    label: { English: 'Thyroid', Hindi: 'थायरॉइड', Telugu: 'థైరాయిడ్' },
    color: '#F97316',
    tests: {
      English: ['TSH (Thyroid Stimulating Hormone)', 'T3 and T4', 'Free T3 / Free T4', 'Anti-TPO Antibodies', 'Thyroid Ultrasound', 'FNAC (Biopsy)', 'Thyroid Scan'],
      Hindi: ['TSH', 'T3 और T4', 'Free T3 / Free T4', 'एंटी-TPO एंटीबॉडी', 'थायरॉइड अल्ट्रासाउंड', 'FNAC बायोप्सी'],
      Telugu: ['TSH', 'T3 మరియు T4', 'ఫ్రీ T3 / T4', 'యాంటీ-TPO యాంటీబాడీస్', 'థైరాయిడ్ అల్ట్రాసౌండ్', 'FNAC'],
    },
    diseases: {
      English: ['Hypothyroidism', 'Hyperthyroidism', 'Graves\' Disease', 'Hashimoto\'s Thyroiditis', 'Goiter', 'Thyroid Nodules', 'Thyroid Cancer'],
      Hindi: ['हाइपोथायरायडिज्म', 'हाइपरथायरायडिज्म', 'ग्रेव्स रोग', 'हाशिमोटो थायरायडिटिस', 'गॉइटर', 'थायरॉइड गांठ', 'थायरॉइड कैंसर'],
      Telugu: ['హైపోథైరాయిడిజం', 'హైపర్ థైరాయిడిజం', 'గ్రేవ్స్ వ్యాధి', 'హాషిమోటో', 'గాయిటర్', 'థైరాయిడ్ నోడ్యూల్స్'],
    },
    symptoms: {
      English: ['Fatigue', 'Weight changes', 'Hair loss', 'Cold/heat intolerance', 'Neck swelling', 'Heart palpitations', 'Mood changes', 'Constipation or diarrhea'],
      Hindi: ['थकान', 'वजन परिवर्तन', 'बालों का झड़ना', 'ठंड/गर्मी असहिष्णुता', 'गले में सूजन', 'धड़कन', 'मनोदशा परिवर्तन'],
      Telugu: ['అలసట', 'బరువు మార్పులు', 'జుట్టు రాలడం', 'చలి/వేడి సహించలేకపోవడం', 'మెడ వాపు', 'గుండె దడ', 'మూడ్ మార్పులు'],
    },
  },
  spine: {
    label: { English: 'Spine', Hindi: 'रीढ़', Telugu: 'వెన్నెముక' },
    color: '#64748B',
    tests: {
      English: ['MRI Spine', 'CT Myelogram', 'X-Ray Spine', 'Bone Density (DEXA)', 'EMG/Nerve Conduction', 'Discography'],
      Hindi: ['MRI स्पाइन', 'CT माइलोग्राम', 'X-Ray रीढ़', 'बोन डेंसिटी', 'EMG परीक्षण'],
      Telugu: ['MRI స్పైన్', 'CT మైలోగ్రామ్', 'X-రే వెన్నెముక', 'బోన్ డెన్సిటీ', 'EMG పరీక్ష'],
    },
    diseases: {
      English: ['Herniated Disc', 'Sciatica', 'Scoliosis', 'Osteoporosis', 'Spinal Stenosis', 'Ankylosing Spondylitis', 'Back Muscle Strain'],
      Hindi: ['हर्नियेटेड डिस्क', 'साइटिका', 'स्कोलियोसिस', 'ऑस्टियोपोरोसिस', 'स्पाइनल स्टेनोसिस', 'एंकाइलोजिंग स्पॉन्डिलाइटिस'],
      Telugu: ['హెర్నియేటెడ్ డిస్క్', 'సైటికా', 'స్కోలియోసిస్', 'ఆస్టియోపోరోసిస్', 'స్పైనల్ స్టెనోసిస్', 'వెన్నెముక ఆంకైలోజింగ్'],
    },
    symptoms: {
      English: ['Back pain', 'Leg numbness/tingling', 'Neck pain', 'Muscle weakness', 'Loss of bladder control', 'Radiating pain', 'Stiffness'],
      Hindi: ['पीठ दर्द', 'पैरों में सुन्नता', 'गर्दन दर्द', 'मांसपेशियों की कमजोरी', 'मूत्राशय नियंत्रण खोना'],
      Telugu: ['వెన్నునొప్పి', 'కాళ్ళ తిమ్మిరి', 'మెడ నొప్పి', 'కండరాల బలహీనత', 'మూత్రాశయ నియంత్రణ కోల్పోవడం'],
    },
  },
};

const HOTSPOTS = [
  { id: 'brain',   cx: 150, cy: 52,  r: 30 },
  { id: 'thyroid', cx: 150, cy: 102, r: 14 },
  { id: 'heart',   cx: 128, cy: 165, r: 18 },
  { id: 'lungs',   cx: 150, cy: 170, r: 28, shape: 'wide' },
  { id: 'stomach', cx: 150, cy: 225, r: 18 },
  { id: 'liver',   cx: 172, cy: 210, r: 16 },
  { id: 'kidneys', cx: 150, cy: 260, r: 22, shape: 'wide' },
  { id: 'spine',   cx: 150, cy: 200, r: 10, shape: 'line' },
];

const BodySVG = ({ selectedOrgan, onSelect, lang }) => {
  const data = ORGAN_DATA;
  return (
    <svg viewBox="0 0 300 450" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-xs mx-auto">
      {/* Body outline */}
      <g fill="none" stroke="#1B3A5C" strokeWidth="1.5">
        {/* Head */}
        <ellipse cx="150" cy="52" rx="32" ry="36" fill="#0F2035" />
        {/* Neck */}
        <rect x="137" y="86" width="26" height="20" rx="4" fill="#0F2035" />
        {/* Torso */}
        <path d="M100 105 Q80 115 75 200 Q72 280 90 360 L110 360 L115 290 L185 290 L190 360 L210 360 Q228 280 225 200 Q220 115 200 105 Z" fill="#0A1929" />
        {/* Arms */}
        <path d="M100 110 Q70 130 60 200 Q58 230 65 260 L80 255 Q78 230 82 200 Q90 140 110 120 Z" fill="#0A1929" />
        <path d="M200 110 Q230 130 240 200 Q242 230 235 260 L220 255 Q222 230 218 200 Q210 140 190 120 Z" fill="#0A1929" />
        {/* Legs */}
        <path d="M115 290 L105 400 L125 400 L140 320 L145 400 L155 400 L160 320 L175 400 L195 400 L185 290 Z" fill="#0A1929" />
      </g>

      {/* Organ hotspots */}
      {HOTSPOTS.map((h) => {
        const organ = data[h.id];
        if (!organ) return null;
        const isSelected = selectedOrgan === h.id;
        const isLungs = h.id === 'lungs';
        const isKidneys = h.id === 'kidneys';
        return (
          <g key={h.id} onClick={() => onSelect(h.id)} style={{ cursor: 'pointer' }}>
            {isLungs ? (
              <>
                <ellipse cx={h.cx - 22} cy={h.cy} rx={13} ry={20}
                  fill={isSelected ? organ.color : `${organ.color}30`}
                  stroke={organ.color} strokeWidth={isSelected ? 2 : 1}
                  className="transition-all duration-200"
                />
                <ellipse cx={h.cx + 22} cy={h.cy} rx={13} ry={20}
                  fill={isSelected ? organ.color : `${organ.color}30`}
                  stroke={organ.color} strokeWidth={isSelected ? 2 : 1}
                  className="transition-all duration-200"
                />
              </>
            ) : isKidneys ? (
              <>
                <ellipse cx={h.cx - 18} cy={h.cy} rx={10} ry={15}
                  fill={isSelected ? organ.color : `${organ.color}30`}
                  stroke={organ.color} strokeWidth={isSelected ? 2 : 1}
                  className="transition-all duration-200"
                />
                <ellipse cx={h.cx + 18} cy={h.cy} rx={10} ry={15}
                  fill={isSelected ? organ.color : `${organ.color}30`}
                  stroke={organ.color} strokeWidth={isSelected ? 2 : 1}
                  className="transition-all duration-200"
                />
              </>
            ) : h.shape === 'line' ? null : (
              <circle
                cx={h.cx} cy={h.cy} r={h.r}
                fill={isSelected ? organ.color : `${organ.color}30`}
                stroke={organ.color} strokeWidth={isSelected ? 2 : 1}
                className="transition-all duration-200"
              >
                {isSelected && <animate attributeName="r" values={`${h.r};${h.r + 3};${h.r}`} dur="1.5s" repeatCount="indefinite" />}
              </circle>
            )}
            {/* Label */}
            {h.id !== 'spine' && h.id !== 'lungs' && h.id !== 'kidneys' && (
              <text x={h.cx} y={h.cy + 2} textAnchor="middle" fill="white"
                fontSize="7" fontWeight="600" pointerEvents="none">
                {organ.label[lang]?.slice(0, 8)}
              </text>
            )}
          </g>
        );
      })}

      {/* Spine line */}
      <line x1="150" y1="108" x2="150" y2="285" stroke="#64748B" strokeWidth="3"
        strokeDasharray="4 3" strokeLinecap="round"
        className="cursor-pointer"
        onClick={() => onSelect('spine')}
        opacity={selectedOrgan === 'spine' ? 1 : 0.5}
      />
    </svg>
  );
};

const InfoPanel = ({ organId, lang, onClose }) => {
  const organ = ORGAN_DATA[organId];
  if (!organ) return null;
  const [tab, setTab] = useState('tests');
  const tabs = ['tests', 'diseases', 'symptoms'];

  return (
    <div className="ashwini-card h-full animate-slide-up overflow-y-auto"
      style={{ borderLeft: `3px solid ${organ.color}` }}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-display font-bold text-lg text-ashwini-text">
            {organ.label[lang]}
          </h3>
          <p className="text-xs text-ashwini-subtle mt-0.5">Select a tab to explore</p>
        </div>
        <button onClick={onClose}
          className="p-1.5 rounded-lg text-ashwini-subtle hover:text-ashwini-text hover:bg-ashwini-bg transition-colors">
          <X size={16} />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-4 bg-ashwini-bg p-1 rounded-lg">
        {tabs.map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={`flex-1 py-1.5 rounded-md text-xs font-semibold capitalize transition-all ${
              tab === t ? 'text-ashwini-bg' : 'text-ashwini-muted hover:text-ashwini-text'
            }`}
            style={tab === t ? { backgroundColor: organ.color } : {}}>
            {t === 'tests' ? '🔬 Tests' : t === 'diseases' ? '🏥 Diseases' : '🩺 Symptoms'}
          </button>
        ))}
      </div>

      <ul className="space-y-2">
        {(organ[tab]?.[lang] || organ[tab]?.['English'] || []).map((item, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-ashwini-muted
                                  p-2 rounded-lg bg-ashwini-bg hover:bg-ashwini-surface transition-colors">
            <span className="shrink-0 mt-0.5" style={{ color: organ.color }}>•</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
};

const AnatomyModule = () => {
  const [selectedOrgan, setSelectedOrgan] = useState(null);
  const [lang, setLang] = useState('English');

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Language selector */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex items-center gap-2 text-ashwini-muted text-sm">
          <Globe size={15} /> Language:
        </div>
        {LANGUAGES.map((l) => (
          <button key={l} onClick={() => setLang(l)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
              lang === l
                ? 'bg-ashwini-primary text-ashwini-bg'
                : 'bg-ashwini-surface border border-ashwini-border text-ashwini-muted hover:border-ashwini-primary/40'
            }`}>
            {l === 'English' ? '🇬🇧 English' : l === 'Hindi' ? '🇮🇳 हिंदी' : '🟡 తెలుగు'}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Body SVG panel */}
        <div className="ashwini-card">
          <p className="text-center text-xs text-ashwini-subtle mb-4">
            👆 Click any organ to learn about tests, diseases & symptoms
          </p>
          <BodySVG selectedOrgan={selectedOrgan} onSelect={setSelectedOrgan} lang={lang} />
          {/* Legend */}
          <div className="mt-4 pt-4 border-t border-ashwini-border">
            <p className="section-label">Clickable Organs</p>
            <div className="flex flex-wrap gap-2">
              {Object.entries(ORGAN_DATA).map(([id, o]) => (
                <button key={id} onClick={() => setSelectedOrgan(id)}
                  className={`px-2.5 py-1 rounded-full text-xs font-medium border transition-all ${
                    selectedOrgan === id ? 'text-white' : 'bg-transparent text-ashwini-muted'
                  }`}
                  style={{
                    borderColor: o.color,
                    backgroundColor: selectedOrgan === id ? o.color : 'transparent',
                  }}>
                  {o.label[lang]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Info panel */}
        {selectedOrgan ? (
          <InfoPanel organId={selectedOrgan} lang={lang} onClose={() => setSelectedOrgan(null)} />
        ) : (
          <div className="ashwini-card flex flex-col items-center justify-center py-16 gap-3 text-center">
            <div className="w-16 h-16 rounded-2xl bg-ashwini-primary/10 border border-ashwini-primary/20
                            flex items-center justify-center text-3xl">
              🫀
            </div>
            <h3 className="font-display font-semibold text-ashwini-text">Select an Organ</h3>
            <p className="text-ashwini-muted text-sm max-w-xs">
              Click on any organ in the body diagram to explore related tests, diseases, and symptoms.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AnatomyModule;
