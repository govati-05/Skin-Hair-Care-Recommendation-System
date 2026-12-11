// ====== TRICHO CARE QUESTION ENGINE ======
// questions.js — Full dynamic questionnaire with conditional logic

const HAIR_SECTIONS = [
  { id: 's1', title: 'Basic Hair Profile', sub: 'Tell us about your hair type and characteristics.' },
  { id: 's2', title: 'Scalp Health', sub: 'Your scalp condition affects everything.' },
  { id: 's3', title: 'Hair Concerns', sub: 'What are your primary hair challenges?' },
  { id: 's4', title: 'Lifestyle & Habits', sub: 'Daily habits greatly impact hair health.' },
  { id: 's5', title: 'Health & Hormones', sub: 'Internal health factors for root cause analysis.' }
];

const SKIN_SECTIONS = [
  { id: 's1', title: 'Skin Type & Texture', sub: 'Understanding your baseline skin profile.' },
  { id: 's2', title: 'Concerns & Conditions', sub: 'What are your primary skin challenges?' },
  { id: 's3', title: 'Sensitivity & Reactions', sub: 'How your skin reacts to products and environment.' },
  { id: 's4', title: 'Routine & Products', sub: 'Your current skincare habits.' },
  { id: 's5', title: 'Health & Hormones', sub: 'Internal factors affecting your skin.' }
];

const HAIR_QUESTIONS = [
  // Section 1 – Basic Hair Profile
  {
    id: 'hair_type',
    section: 1,
    type: 'single',
    question: 'What is your natural hair type?',
    subtext: 'Consider your hair when it air-dries without any product.',
    options: [
      { value: 'straight', label: 'Straight (Type 1)' },
      { value: 'wavy', label: 'Wavy (Type 2)' },
      { value: 'curly', label: 'Curly (Type 3)' },
      { value: 'coily', label: 'Coily / Kinky (Type 4)' }
    ]
  },
  {
    id: 'hair_thickness',
    section: 1,
    type: 'single',
    question: 'How would you describe your hair strand thickness?',
    subtext: 'Compare a single strand to a thread of sewing thread.',
    options: [
      { value: 'fine', label: 'Fine – thinner than thread' },
      { value: 'medium', label: 'Medium – similar to thread' },
      { value: 'coarse', label: 'Coarse – thicker than thread' },
      { value: 'mixed', label: 'Mixed – varies across head' }
    ]
  },
  {
    id: 'hair_density',
    section: 1,
    type: 'single',
    question: 'What is your hair density? (overall volume)',
    subtext: 'Look at your scalp in a mirror. How much is visible?',
    options: [
      { value: 'low', label: 'Low – scalp easily visible' },
      { value: 'medium', label: 'Medium – partially visible' },
      { value: 'high', label: 'High – barely visible' }
    ]
  },
  {
    id: 'hair_porosity',
    section: 1,
    type: 'single',
    question: 'What is your hair porosity? (ability to absorb moisture)',
    subtext: 'Take the float test: drop a clean strand in water. Does it sink fast, float, or sink slowly?',
    options: [
      { value: 'low', label: 'Low porosity – floats (repels moisture)' },
      { value: 'medium', label: 'Medium porosity – sinks slowly' },
      { value: 'high', label: 'High porosity – sinks quickly' },
      { value: 'unknown', label: "I don't know" }
    ]
  },
  {
    id: 'hair_elasticity',
    section: 1,
    type: 'single',
    question: 'How elastic is your hair?',
    subtext: 'Stretch a wet strand. Does it stretch and return, stretch but not return, or snap?',
    options: [
      { value: 'good', label: 'Stretches and returns – healthy elasticity' },
      { value: 'poor', label: 'Snaps immediately – low elasticity' },
      { value: 'limp', label: 'Stretches but stays stretched' },
      { value: 'unknown', label: "I haven't tested" }
    ]
  },

  // Section 2 – Scalp Health
  {
    id: 'scalp_type',
    section: 2,
    type: 'single',
    question: 'How would you describe your scalp type?',
    subtext: 'Focus on the scalp, not the hair strands.',
    options: [
      { value: 'oily', label: 'Oily – greasy within 24hrs' },
      { value: 'dry', label: 'Dry – tight, flaky, itchy' },
      { value: 'combination', label: 'Combination – oily at roots, dry ends' },
      { value: 'normal', label: 'Normal – balanced, no issues' },
      { value: 'sensitive', label: 'Sensitive – reacts to products/weather' }
    ]
  },
  {
    id: 'scalp_oil_timing',
    section: 2,
    type: 'single',
    question: 'How quickly does your scalp become oily after washing?',
    subtext: 'This helps identify sebum production rate.',
    options: [
      { value: 'same_day', label: 'Same day – within 12 hours' },
      { value: 'next_day', label: 'Next day – 24 hours' },
      { value: 'two_days', label: '2 days' },
      { value: '3plus', label: '3+ days' }
    ]
  },
  {
    id: 'scalp_issues',
    section: 2,
    type: 'multi',
    question: 'Do you experience any of these scalp conditions?',
    subtext: 'Select all that apply.',
    options: [
      { value: 'dandruff', label: 'Dandruff (white/yellow flakes)' },
      { value: 'scalp_acne', label: 'Scalp acne / bumps' },
      { value: 'itching', label: 'Persistent itching' },
      { value: 'burning', label: 'Burning / stinging sensation' },
      { value: 'tightness', label: 'Tightness or dryness' },
      { value: 'odor', label: 'Scalp odor between washes' },
      { value: 'none', label: 'None of the above' }
    ]
  },
  {
    id: 'dandruff_type',
    section: 2,
    type: 'single',
    question: 'What type of dandruff do you experience?',
    subtext: 'This helps differentiate dry scalp from seborrheic dermatitis.',
    options: [
      { value: 'dry_white', label: 'Small, dry, white flakes' },
      { value: 'oily_yellow', label: 'Large, oily, yellowish flakes' },
      { value: 'mixed', label: 'Mix of both types' }
    ],
    conditions: (answers) => answers.scalp_issues && answers.scalp_issues.includes('dandruff')
  },
  {
    id: 'hard_water',
    section: 2,
    type: 'single',
    question: 'Do you suspect hard water in your area?',
    subtext: 'Signs: limescale buildup on taps, dull hair despite good routine, residue after washing.',
    options: [
      { value: 'yes', label: 'Yes – I have hard water' },
      { value: 'no', label: 'No – soft water' },
      { value: 'unknown', label: "I'm not sure" }
    ]
  },

  // Section 3 – Hair Concerns
  {
    id: 'main_concerns',
    section: 3,
    type: 'multi',
    question: 'What are your main hair concerns?',
    subtext: 'Select all that apply.',
    options: [
      { value: 'hair_loss', label: 'Excessive hair loss / shedding' },
      { value: 'thinning', label: 'Thinning / density loss' },
      { value: 'breakage', label: 'Breakage / snapping' },
      { value: 'slow_growth', label: 'Slow hair growth' },
      { value: 'dryness', label: 'Dryness / lack of moisture' },
      { value: 'frizz', label: 'Frizz / flyaways' },
      { value: 'color_fade', label: 'Color fading / damage' },
      { value: 'split_ends', label: 'Split ends' },
      { value: 'none', label: 'No major concerns' }
    ]
  },
  {
    id: 'hair_loss_type',
    section: 3,
    type: 'single',
    question: 'Where do you notice hair loss most?',
    subtext: 'Location helps identify the type of hair loss.',
    options: [
      { value: 'all_over', label: 'All over scalp uniformly' },
      { value: 'temples', label: 'Temples and hairline' },
      { value: 'crown', label: 'Crown / top of head' },
      { value: 'parting', label: 'Widening parting' },
      { value: 'patches', label: 'Patchy / circular spots (Alopecia)' }
    ],
    conditions: (answers) => answers.main_concerns &&
      (answers.main_concerns.includes('hair_loss') || answers.main_concerns.includes('thinning'))
  },
  {
    id: 'breakage_vs_fall',
    section: 3,
    type: 'single',
    question: 'Is the hair coming out from the root or breaking mid-shaft?',
    subtext: 'Check your fallen hair: does it have a white bulb at the root end?',
    options: [
      { value: 'root', label: 'From root – has white bulb (true hair fall)' },
      { value: 'mid_shaft', label: 'Mid-shaft – no bulb (breakage)' },
      { value: 'both', label: 'Both types' },
      { value: 'unsure', label: "I haven't checked" }
    ],
    conditions: (answers) => answers.main_concerns &&
      (answers.main_concerns.includes('hair_loss') || answers.main_concerns.includes('breakage'))
  },
  {
    id: 'hair_loss_duration',
    section: 3,
    type: 'single',
    question: 'How long have you been experiencing hair loss?',
    options: [
      { value: 'less_month', label: 'Less than 1 month' },
      { value: '1_3months', label: '1–3 months' },
      { value: '3_6months', label: '3–6 months' },
      { value: 'over_6months', label: 'Over 6 months' }
    ],
    conditions: (answers) => answers.main_concerns && answers.main_concerns.includes('hair_loss')
  },
  {
    id: 'chemical_treatments',
    section: 3,
    type: 'multi',
    question: 'Have you had any chemical or heat treatments?',
    options: [
      { value: 'coloring', label: 'Hair coloring / bleaching' },
      { value: 'keratin', label: 'Keratin treatment' },
      { value: 'perm', label: 'Perming / relaxing' },
      { value: 'heat_styling', label: 'Regular heat styling (>3x/week)' },
      { value: 'none', label: 'None' }
    ]
  },

  // Section 4 – Lifestyle & Habits
  {
    id: 'wash_frequency',
    section: 4,
    type: 'single',
    question: 'How often do you wash your hair?',
    options: [
      { value: 'daily', label: 'Daily' },
      { value: 'every_other', label: 'Every other day' },
      { value: 'twice_week', label: 'Twice a week' },
      { value: 'once_week', label: 'Once a week' },
      { value: 'less', label: 'Less than once a week' }
    ]
  },
  {
    id: 'water_temp',
    section: 4,
    type: 'single',
    question: 'What water temperature do you use for washing?',
    options: [
      { value: 'hot', label: 'Hot water' },
      { value: 'warm', label: 'Warm water' },
      { value: 'lukewarm', label: 'Lukewarm / cool' },
      { value: 'cold', label: 'Cold water' }
    ]
  },
  {
    id: 'current_products',
    section: 4,
    type: 'multi',
    question: 'What hair products do you currently use?',
    options: [
      { value: 'shampoo', label: 'Shampoo' },
      { value: 'conditioner', label: 'Conditioner' },
      { value: 'hair_mask', label: 'Hair mask / deep conditioning' },
      { value: 'hair_oil', label: 'Hair oil' },
      { value: 'serum', label: 'Serum / leave-in' },
      { value: 'no_products', label: 'No products' }
    ]
  },
  {
    id: 'diet_quality',
    section: 4,
    type: 'single',
    question: 'How would you rate your overall diet quality?',
    subtext: 'Nutrition is a major driver of hair health.',
    options: [
      { value: 'poor', label: 'Poor – lots of processed/junk food' },
      { value: 'average', label: 'Average – mixed diet' },
      { value: 'good', label: 'Good – mostly wholesome' },
      { value: 'excellent', label: 'Excellent – very balanced' }
    ]
  },
  {
    id: 'protein_intake',
    section: 4,
    type: 'single',
    question: 'Do you get enough protein in your diet?',
    subtext: 'Hair is 95% keratin protein. Deficiency shows up 3–6 months later.',
    options: [
      { value: 'no', label: 'No – mostly plant-based / minimal protein' },
      { value: 'sometimes', label: 'Sometimes – inconsistent' },
      { value: 'yes', label: 'Yes – protein at every meal' },
      { value: 'unsure', label: "I'm not sure" }
    ]
  },
  {
    id: 'stress_level',
    section: 4,
    type: 'scale',
    question: 'On a scale of 1–10, what is your average stress level?',
    subtext: 'Chronic stress triggers telogen effluvium and worsens most hair conditions.',
    min: 1, max: 10, defaultVal: 5,
    minLabel: 'Very Low', maxLabel: 'Extreme'
  },
  {
    id: 'sleep_quality',
    section: 4,
    type: 'single',
    question: 'How is your sleep quality?',
    options: [
      { value: 'poor', label: 'Poor – under 5 hours or very disrupted' },
      { value: 'fair', label: 'Fair – 5–6 hours, some issues' },
      { value: 'good', label: 'Good – 7 hours, mostly restful' },
      { value: 'excellent', label: 'Excellent – 8+ hours, deep sleep' }
    ]
  },

  // Section 5 – Health & Hormones
  {
    id: 'biological_sex',
    section: 5,
    type: 'single',
    question: 'What is your biological sex?',
    subtext: 'This affects hormonal analysis.',
    options: [
      { value: 'female', label: 'Female' },
      { value: 'male', label: 'Male' },
      { value: 'prefer_not', label: 'Prefer not to say' }
    ]
  },
  {
    id: 'age_range',
    section: 5,
    type: 'single',
    question: 'What is your age range?',
    options: [
      { value: 'under_20', label: 'Under 20' },
      { value: '20_29', label: '20–29' },
      { value: '30_39', label: '30–39' },
      { value: '40_49', label: '40–49' },
      { value: '50_plus', label: '50+' }
    ]
  },
  {
    id: 'hormonal_conditions',
    section: 5,
    type: 'multi',
    question: 'Do you have any of these hormonal conditions?',
    subtext: 'Select all that apply. These are key drivers of hair loss.',
    options: [
      { value: 'pcos', label: 'PCOS / PCOD' },
      { value: 'thyroid', label: 'Thyroid disorder (hypo/hyper)' },
      { value: 'pregnancy', label: 'Currently pregnant' },
      { value: 'postpartum', label: 'Postpartum (within last 12 months)' },
      { value: 'menopause', label: 'Perimenopause / Menopause' },
      { value: 'breastfeeding', label: 'Breastfeeding' },
      { value: 'none', label: 'None' }
    ]
  },
  {
    id: 'pcos_symptoms',
    section: 5,
    type: 'multi',
    question: 'Which PCOS-related symptoms do you experience?',
    subtext: 'This refines the hormonal analysis.',
    options: [
      { value: 'irregular_periods', label: 'Irregular periods' },
      { value: 'acne', label: 'Hormonal acne (jawline/chin)' },
      { value: 'excess_hair', label: 'Excess facial/body hair (hirsutism)' },
      { value: 'scalp_thinning', label: 'Scalp hair thinning' },
      { value: 'weight_gain', label: 'Unexplained weight gain' }
    ],
    conditions: (answers) => answers.hormonal_conditions && answers.hormonal_conditions.includes('pcos')
  },
  {
    id: 'thyroid_type',
    section: 5,
    type: 'single',
    question: 'What type of thyroid condition?',
    options: [
      { value: 'hypo', label: 'Hypothyroidism (underactive)' },
      { value: 'hyper', label: 'Hyperthyroidism (overactive)' },
      { value: 'unknown', label: 'Diagnosed but type unknown' }
    ],
    conditions: (answers) => answers.hormonal_conditions && answers.hormonal_conditions.includes('thyroid')
  },
  {
    id: 'iron_deficiency',
    section: 5,
    type: 'single',
    question: 'Have you been diagnosed with iron deficiency / anemia?',
    subtext: 'Iron deficiency is one of the top causes of hair loss in women.',
    options: [
      { value: 'yes_current', label: 'Yes – currently diagnosed' },
      { value: 'yes_past', label: 'Yes – in the past' },
      { value: 'possibly', label: 'Possibly – symptoms but undiagnosed' },
      { value: 'no', label: 'No' }
    ]
  },
  {
    id: 'medications',
    section: 5,
    type: 'multi',
    question: 'Are you currently taking any of these?',
    subtext: 'Many medications have hair loss as a side effect.',
    options: [
      { value: 'oral_contraceptive', label: 'Oral contraceptive / birth control' },
      { value: 'thyroid_med', label: 'Thyroid medication' },
      { value: 'blood_thinner', label: 'Blood thinners' },
      { value: 'antidepressant', label: 'Antidepressants' },
      { value: 'supplements', label: 'Hair / vitamin supplements' },
      { value: 'none', label: 'None' }
    ]
  }
];

const SKIN_QUESTIONS = [
  // Section 1 – Skin Type
  {
    id: 'skin_type',
    section: 1,
    type: 'single',
    question: 'What is your skin type?',
    subtext: 'Observe your skin 1–2 hours after cleansing without applying any product.',
    options: [
      { value: 'dry', label: 'Dry – tight, flaky, dull' },
      { value: 'oily', label: 'Oily – shiny, enlarged pores' },
      { value: 'combination', label: 'Combination – oily T-zone, dry cheeks' },
      { value: 'normal', label: 'Normal – balanced, comfortable' },
      { value: 'sensitive', label: 'Sensitive – easily irritated' }
    ]
  },
  {
    id: 'skin_texture',
    section: 1,
    type: 'single',
    question: 'How would you describe your skin texture?',
    options: [
      { value: 'smooth', label: 'Smooth – minimal pores, even' },
      { value: 'rough', label: 'Rough – bumpy, uneven surface' },
      { value: 'large_pores', label: 'Enlarged pores – especially nose/cheeks' },
      { value: 'bumpy', label: 'Bumpy – tiny flesh-colored bumps (closed comedones)' }
    ]
  },
  {
    id: 'skin_tone',
    section: 1,
    type: 'single',
    question: 'What is your skin undertone?',
    subtext: 'Helps determine ingredient compatibility and hyperpigmentation risk.',
    options: [
      { value: 'fair', label: 'Fair / Light' },
      { value: 'medium', label: 'Medium / Wheatish' },
      { value: 'olive', label: 'Olive / Tan' },
      { value: 'deep', label: 'Deep / Dark' }
    ]
  },
  {
    id: 'moisture_barrier',
    section: 1,
    type: 'single',
    question: 'How does your skin feel after washing with a gentle cleanser?',
    subtext: 'This indicates your moisture barrier health.',
    options: [
      { value: 'comfortable', label: 'Comfortable – normal, no tightness' },
      { value: 'tight', label: 'Tight and dry immediately' },
      { value: 'oily_soon', label: 'Oily again within 30 mins' },
      { value: 'irritated', label: 'Irritated or stinging' }
    ]
  },

  // Section 2 – Concerns
  {
    id: 'skin_concerns',
    section: 2,
    type: 'multi',
    question: 'What are your main skin concerns?',
    subtext: 'Select all that apply.',
    options: [
      { value: 'acne', label: 'Active acne / breakouts' },
      { value: 'pigmentation', label: 'Hyperpigmentation / dark spots' },
      { value: 'anti_aging', label: 'Fine lines / anti-aging' },
      { value: 'dullness', label: 'Dullness / uneven tone' },
      { value: 'dryness', label: 'Dryness / flakiness' },
      { value: 'redness', label: 'Redness / rosacea' },
      { value: 'pores', label: 'Large / clogged pores' },
      { value: 'dark_circles', label: 'Dark circles / puffy eyes' },
      { value: 'none', label: 'No major concerns' }
    ]
  },
  {
    id: 'acne_type',
    section: 2,
    type: 'multi',
    question: 'What type of acne do you experience?',
    subtext: 'Different types need different treatments.',
    options: [
      { value: 'blackheads', label: 'Blackheads (open comedones)' },
      { value: 'whiteheads', label: 'Whiteheads (closed comedones)' },
      { value: 'papules', label: 'Papules (red, inflamed bumps)' },
      { value: 'pustules', label: 'Pustules (pus-filled)' },
      { value: 'cystic', label: 'Cystic / nodular (deep, painful)' },
      { value: 'fungal', label: 'Fungal acne (tiny uniform bumps, itchy)' },
      { value: 'hormonal', label: 'Hormonal (jawline/chin area)' }
    ],
    conditions: (answers) => answers.skin_concerns && answers.skin_concerns.includes('acne')
  },
  {
    id: 'acne_frequency',
    section: 2,
    type: 'single',
    question: 'How frequent are your breakouts?',
    options: [
      { value: 'constant', label: 'Constant – always active' },
      { value: 'frequent', label: 'Frequent – multiple times a month' },
      { value: 'monthly', label: 'Monthly – around period' },
      { value: 'occasional', label: 'Occasional – a few times a year' }
    ],
    conditions: (answers) => answers.skin_concerns && answers.skin_concerns.includes('acne')
  },
  {
    id: 'pigmentation_type',
    section: 2,
    type: 'single',
    question: 'What triggers your pigmentation?',
    options: [
      { value: 'sun', label: 'Sun exposure (solar lentigines)' },
      { value: 'post_acne', label: 'Post-acne marks (PIH)' },
      { value: 'hormonal', label: 'Hormonal (melasma / chloasma)' },
      { value: 'mixed', label: 'Multiple causes' }
    ],
    conditions: (answers) => answers.skin_concerns && answers.skin_concerns.includes('pigmentation')
  },

  // Section 3 – Sensitivity
  {
    id: 'sensitivity_triggers',
    section: 3,
    type: 'multi',
    question: 'What triggers your skin sensitivity or flare-ups?',
    options: [
      { value: 'fragrance', label: 'Fragrance in products' },
      { value: 'acids', label: 'Acids (AHA/BHA)' },
      { value: 'retinol', label: 'Retinol / Vitamin A' },
      { value: 'heat', label: 'Heat / humidity' },
      { value: 'cold', label: 'Cold / dry weather' },
      { value: 'food', label: 'Certain foods (dairy, sugar, gluten)' },
      { value: 'stress', label: 'Stress' },
      { value: 'none', label: 'No known triggers' }
    ]
  },
  {
    id: 'skin_reactions',
    section: 3,
    type: 'multi',
    question: 'How does your skin typically react to new products?',
    options: [
      { value: 'breakout', label: 'Breaks out (pimples)' },
      { value: 'redness', label: 'Redness / flushing' },
      { value: 'burning', label: 'Burning / stinging' },
      { value: 'peeling', label: 'Peeling / flaking' },
      { value: 'no_reaction', label: 'No reaction usually' }
    ]
  },
  {
    id: 'sun_exposure',
    section: 3,
    type: 'single',
    question: 'How much sun exposure do you get daily?',
    options: [
      { value: 'minimal', label: 'Minimal – mostly indoors' },
      { value: 'moderate', label: 'Moderate – 30–60 min' },
      { value: 'high', label: 'High – 1–3 hours' },
      { value: 'very_high', label: 'Very high – outdoors most of day' }
    ]
  },

  // Section 4 – Routine
  {
    id: 'current_routine',
    section: 4,
    type: 'multi',
    question: 'What steps are in your current skincare routine?',
    options: [
      { value: 'cleanser', label: 'Cleanser' },
      { value: 'toner', label: 'Toner / essence' },
      { value: 'serum', label: 'Serum' },
      { value: 'moisturizer', label: 'Moisturizer' },
      { value: 'sunscreen', label: 'Sunscreen (daily)' },
      { value: 'exfoliant', label: 'Exfoliant (AHA/BHA)' },
      { value: 'retinol', label: 'Retinol / Vitamin C' },
      { value: 'eye_cream', label: 'Eye cream' },
      { value: 'nothing', label: 'No routine' }
    ]
  },
  {
    id: 'routine_consistency',
    section: 4,
    type: 'single',
    question: 'How consistent are you with your skincare routine?',
    options: [
      { value: 'never', label: 'Never / rarely' },
      { value: 'sometimes', label: 'Sometimes – 3–4 days a week' },
      { value: 'usually', label: 'Usually – 5–6 days a week' },
      { value: 'always', label: 'Always – twice daily' }
    ]
  },
  {
    id: 'spf_use',
    section: 4,
    type: 'single',
    question: 'Do you wear SPF daily?',
    subtext: 'The most impactful thing for skin aging and pigmentation.',
    options: [
      { value: 'no', label: 'No – never' },
      { value: 'sometimes', label: 'Sometimes – sunny days only' },
      { value: 'usually', label: 'Usually' },
      { value: 'always', label: 'Yes – every single day' }
    ]
  },

  // Section 5 – Health & Hormones
  {
    id: 'biological_sex_skin',
    section: 5,
    type: 'single',
    question: 'What is your biological sex?',
    options: [
      { value: 'female', label: 'Female' },
      { value: 'male', label: 'Male' },
      { value: 'prefer_not', label: 'Prefer not to say' }
    ]
  },
  {
    id: 'age_range_skin',
    section: 5,
    type: 'single',
    question: 'What is your age range?',
    options: [
      { value: 'under_20', label: 'Under 20' },
      { value: '20_29', label: '20–29' },
      { value: '30_39', label: '30–39' },
      { value: '40_49', label: '40–49' },
      { value: '50_plus', label: '50+' }
    ]
  },
  {
    id: 'hormonal_skin',
    section: 5,
    type: 'multi',
    question: 'Do you have any hormonal conditions?',
    options: [
      { value: 'pcos', label: 'PCOS / PCOD' },
      { value: 'thyroid', label: 'Thyroid disorder' },
      { value: 'pregnancy', label: 'Currently pregnant' },
      { value: 'postpartum', label: 'Postpartum (within last 12 months)' },
      { value: 'menopause', label: 'Perimenopause / Menopause' },
      { value: 'none', label: 'None' }
    ]
  },
  {
    id: 'stress_skin',
    section: 5,
    type: 'scale',
    question: 'On a scale of 1–10, what is your average stress level?',
    subtext: 'Stress spikes cortisol which increases oil production and inflammation.',
    min: 1, max: 10, defaultVal: 5,
    minLabel: 'Very Low', maxLabel: 'Extreme'
  },
  {
    id: 'water_intake',
    section: 5,
    type: 'single',
    question: 'How much water do you drink daily?',
    options: [
      { value: 'low', label: 'Less than 1L' },
      { value: 'medium', label: '1–1.5L' },
      { value: 'good', label: '1.5–2.5L' },
      { value: 'high', label: '3L+' }
    ]
  },
  {
    id: 'diet_skin',
    section: 5,
    type: 'multi',
    question: 'Does your diet include a lot of these?',
    subtext: 'Certain foods are strong acne and inflammation triggers.',
    options: [
      { value: 'dairy', label: 'Dairy products' },
      { value: 'sugar', label: 'High sugar / refined carbs' },
      { value: 'fried', label: 'Fried / oily food' },
      { value: 'none', label: 'None of these' }
    ]
  },
  {
    id: 'pregnancy_safety',
    section: 5,
    type: 'single',
    question: 'Are you aware of pregnancy-safe skincare restrictions?',
    subtext: 'We will avoid recommending retinoids, salicylic acid, and high-dose Vitamin A.',
    options: [
      { value: 'yes', label: 'Yes – please keep recommendations safe' },
      { value: 'no', label: "No, I'd like to know" }
    ],
    conditions: (answers) => answers.hormonal_skin &&
      (answers.hormonal_skin.includes('pregnancy') || answers.hormonal_skin.includes('postpartum') ||
       answers.hormonal_skin.includes('breastfeeding'))
  }
];

// ====== ENGINE FUNCTIONS ======

function shouldShowQuestion(question, answers) {
  if (!question.conditions) return true;
  return question.conditions(answers);
}

function getVisibleQuestions(sectionNum, answers, type) {
  const questions = type === 'hair' ? HAIR_QUESTIONS : SKIN_QUESTIONS;
  return questions.filter(q => q.section === sectionNum && shouldShowQuestion(q, answers));
}

function getSections(type) {
  return type === 'hair' ? HAIR_SECTIONS : SKIN_SECTIONS;
}

function getTotalVisibleQuestions(answers, type) {
  const sections = getSections(type);
  return sections.reduce((total, _, idx) => {
    return total + getVisibleQuestions(idx + 1, answers, type).length;
  }, 0);
}

function getAnsweredCount(answers) {
  return Object.values(answers).filter(v => {
    if (Array.isArray(v)) return v.length > 0;
    if (typeof v === 'number') return true;
    return v !== null && v !== undefined && v !== '';
  }).length;
}
