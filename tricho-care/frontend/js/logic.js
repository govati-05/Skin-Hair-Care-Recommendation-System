// ====== TRICHO CARE – SMART RESULT ENGINE ======
// logic.js — Core analysis, scoring, and recommendation system

// ====== PRODUCT DATABASE ======
const PRODUCTS_DB = {
  hair: [
    {
      id: 'p1', name: 'Minimalist 2% Salicylic Acid Shampoo',
      category: 'Shampoo', emoji: '🧴',
      ingredients: ['Salicylic Acid 2%', 'Zinc PCA', 'Niacinamide'],
      reason: 'Unclogs scalp follicles, reduces dandruff and sebum buildup',
      link: 'https://www.amazon.in/s?k=minimalist+salicylic+acid+shampoo',
      tags: ['dandruff', 'oily_scalp', 'scalp_acne']
    },
    {
      id: 'p2', name: 'WOW Apple Cider Vinegar Shampoo',
      category: 'Shampoo', emoji: '🍎',
      ingredients: ['Apple Cider Vinegar', 'Biotin', 'Saw Palmetto'],
      reason: 'Balances scalp pH, removes buildup from hard water',
      link: 'https://www.amazon.in/s?k=wow+apple+cider+vinegar+shampoo',
      tags: ['hard_water', 'buildup', 'oily_scalp']
    },
    {
      id: 'p3', name: 'Forest Essentials Bhringraj Hair Oil',
      category: 'Hair Oil', emoji: '🌿',
      ingredients: ['Bhringraj', 'Brahmi', 'Amla', 'Sesame Oil'],
      reason: 'Stimulates hair growth, nourishes follicles, reduces Vata imbalance',
      link: 'https://www.amazon.in/s?k=forest+essentials+bhringraj+hair+oil',
      tags: ['hair_loss', 'slow_growth', 'dry_scalp']
    },
    {
      id: 'p4', name: "The Ordinary Multi-Peptide Hair Serum",
      category: 'Serum', emoji: '💧',
      ingredients: ['Redensyl', 'Capixyl', 'Procyanidin B2', 'Biotin'],
      reason: 'Targets hair loss at multiple pathways, proven clinical actives',
      link: 'https://www.amazon.in/s?k=the+ordinary+multi+peptide+hair+serum',
      tags: ['hair_loss', 'thinning', 'alopecia']
    },
    {
      id: 'p5', name: 'Pilgrim Redensyl + Anagain Hair Growth Serum',
      category: 'Serum', emoji: '🔬',
      ingredients: ['Redensyl 3%', 'Anagain', 'Baicapil', 'Biotin'],
      reason: 'Clinically proven to reduce hair fall and activate dormant follicles',
      link: 'https://www.amazon.in/s?k=pilgrim+redensyl+hair+serum',
      tags: ['hair_loss', 'thinning', 'pcos_hair']
    },
    {
      id: 'p6', name: 'Mamaearth Onion Hair Mask',
      category: 'Mask', emoji: '🫙',
      ingredients: ['Onion Seed Oil', 'Argan Oil', 'Hydrolyzed Keratin'],
      reason: 'Deep conditions, strengthens hair shaft, reduces breakage',
      link: 'https://www.amazon.in/s?k=mamaearth+onion+hair+mask',
      tags: ['breakage', 'dry_hair', 'damaged']
    },
    {
      id: 'p7', name: 'Tresemme Keratin Smooth Conditioner',
      category: 'Conditioner', emoji: '🧖',
      ingredients: ['Hydrolyzed Keratin', 'Arginine', 'Panthenol'],
      reason: 'Fills in porous hair cuticles, reduces frizz and adds shine',
      link: 'https://www.amazon.in/s?k=tresemme+keratin+smooth+conditioner',
      tags: ['frizz', 'high_porosity', 'coarse']
    },
    {
      id: 'p8', name: 'Inatur Biotin Hair Growth Supplement',
      category: 'Supplement', emoji: '💊',
      ingredients: ['Biotin 10000mcg', 'Zinc', 'Selenium', 'Amino Acids'],
      reason: 'Supports keratin synthesis and follicle health from within',
      link: 'https://www.amazon.in/s?k=biotin+hair+growth+supplement+india',
      tags: ['nutritional_deficiency', 'slow_growth', 'brittle_hair']
    },
    {
      id: 'p9', name: "L'Oreal Elvive Extraordinary Oil",
      category: 'Hair Oil', emoji: '✨',
      ingredients: ['6 Rare Flower Oils', 'Camellia Oil', 'Argan Oil'],
      reason: 'Lightweight oil for shine, frizz control, and moisture sealing',
      link: 'https://www.amazon.in/s?k=loreal+elvive+extraordinary+oil',
      tags: ['frizz', 'dryness', 'low_porosity']
    },
    {
      id: 'p10', name: 'Soulflower Cold Pressed Castor Oil',
      category: 'Hair Oil', emoji: '🫙',
      ingredients: ['100% Cold Pressed Castor Oil', 'Ricinoleic Acid'],
      reason: 'Promotes hair growth, thickens hair, anti-fungal properties',
      link: 'https://www.amazon.in/s?k=soulflower+castor+oil',
      tags: ['thinning', 'slow_growth', 'dandruff']
    }
  ],
  skin: [
    {
      id: 's1', name: 'Minimalist 2% Salicylic Acid Cleanser',
      category: 'Cleanser', emoji: '🧴',
      ingredients: ['Salicylic Acid 2%', 'Hyaluronic Acid'],
      reason: 'Unclogs pores, removes excess sebum, prevents new breakouts',
      link: 'https://www.amazon.in/s?k=minimalist+salicylic+acid+face+wash',
      tags: ['acne', 'oily', 'blackheads', 'fungal']
    },
    {
      id: 's2', name: 'Minimalist 10% Niacinamide Serum',
      category: 'Serum', emoji: '💧',
      ingredients: ['Niacinamide 10%', 'Zinc PCA 1%'],
      reason: 'Controls oil, minimizes pores, fades dark spots, anti-inflammatory',
      link: 'https://www.amazon.in/s?k=minimalist+niacinamide+serum',
      tags: ['acne', 'oily', 'pores', 'pigmentation']
    },
    {
      id: 's3', name: 'The Derma Co 1% Retinol Serum',
      category: 'Serum', emoji: '🔬',
      ingredients: ['Retinol 1%', 'Bakuchiol', 'Peptides'],
      reason: 'Accelerates cell turnover, fades pigmentation, anti-aging',
      link: 'https://www.amazon.in/s?k=the+derma+co+retinol+serum',
      tags: ['anti_aging', 'pigmentation', 'dullness'],
      unsafe_for: ['pregnancy', 'breastfeeding']
    },
    {
      id: 's4', name: 'Dot & Key Waterlight Gel SPF 50',
      category: 'Sunscreen', emoji: '☀️',
      ingredients: ['SPF 50+', 'PA++++', 'Niacinamide', 'Centella Asiatica'],
      reason: 'Broad spectrum protection, lightweight gel, non-comedogenic',
      link: 'https://www.amazon.in/s?k=dot+key+waterlight+spf50',
      tags: ['all_types', 'oily', 'acne']
    },
    {
      id: 's5', name: 'Cetaphil Moisturizing Cream',
      category: 'Moisturizer', emoji: '🫧',
      ingredients: ['Glycerin', 'Niacinamide', 'Panthenol', 'Vitamin B3/B5'],
      reason: 'Fragrance-free, gentle for sensitive skin, rebuilds moisture barrier',
      link: 'https://www.amazon.in/s?k=cetaphil+moisturizing+cream',
      tags: ['dry', 'sensitive', 'damaged_barrier']
    },
    {
      id: 's6', name: 'Kama Ayurveda Rose Water Toner',
      category: 'Toner', emoji: '🌹',
      ingredients: ['Pure Rose Water', 'Glycerin', 'Aloe Vera'],
      reason: 'Balances pH, soothes redness, hydrates without irritation',
      link: 'https://www.amazon.in/s?k=kama+ayurveda+rose+water',
      tags: ['sensitive', 'redness', 'combination']
    },
    {
      id: 's7', name: 'Paula\'s Choice BHA Exfoliant 2%',
      category: 'Exfoliant', emoji: '⚗️',
      ingredients: ['Salicylic Acid 2%', 'Green Tea', 'Methylpropanediol'],
      reason: 'Exfoliates inside pores, reduces blackheads and clogged pores',
      link: 'https://www.amazon.in/s?k=paulas+choice+bha+exfoliant',
      tags: ['blackheads', 'pores', 'oily'],
      unsafe_for: ['pregnancy']
    },
    {
      id: 's8', name: 'Vitamin C Serum - Fixderma 20%',
      category: 'Serum', emoji: '🍊',
      ingredients: ['Vitamin C 20%', 'Hyaluronic Acid', 'Vitamin E'],
      reason: 'Brightens skin, fades hyperpigmentation, antioxidant protection',
      link: 'https://www.amazon.in/s?k=fixderma+vitamin+c+serum',
      tags: ['pigmentation', 'dullness', 'anti_aging']
    },
    {
      id: 's9', name: 'Cosrx Snail Mucin Essence 96%',
      category: 'Serum', emoji: '🐌',
      ingredients: ['Snail Secretion Filtrate 96%', 'Sodium Hyaluronate'],
      reason: 'Repairs damaged skin barrier, fades acne scars, intense hydration',
      link: 'https://www.amazon.in/s?k=cosrx+snail+mucin+essence',
      tags: ['acne_scars', 'dry', 'damaged_barrier']
    },
    {
      id: 's10', name: 'Simple Kind to Skin Gel Moisturiser',
      category: 'Moisturizer', emoji: '💦',
      ingredients: ['Vitamin E', 'Provitamin B5', 'No Harsh Chemicals'],
      reason: 'Oil-free, non-comedogenic, hydrates without clogging pores',
      link: 'https://www.amazon.in/s?k=simple+gel+moisturiser',
      tags: ['oily', 'combination', 'acne']
    }
  ]
};

// ====== MAIN ANALYSIS ENGINE ======

function generateResults(answers, type) {
  if (type === 'hair') return generateHairResults(answers);
  return generateSkinResults(answers);
}

function generateHairResults(answers) {
  let score = 100;
  const rootCauses = [];
  const keyIssues = [];
  const precautions = [];
  const diet = [];
  const nextSteps = [];
  const detectedTags = new Set();

  // ── Hormonal Analysis ──
  const hormonals = answers.hormonal_conditions || [];

  if (hormonals.includes('pcos')) {
    score -= 20;
    rootCauses.push({
      icon: '⬡', title: 'PCOS-Related Androgenic Alopecia',
      desc: 'Elevated androgens (testosterone) shrink hair follicles, causing progressive thinning at the crown and hairline.',
      severity: 'high'
    });
    keyIssues.push('Hormonal hair loss – follicle miniaturization due to elevated DHT');
    diet.push('🍵 Spearmint tea – lowers testosterone naturally');
    diet.push('🥬 Anti-inflammatory foods: leafy greens, flaxseed, berries');
    nextSteps.push({ step: '1', text: 'Get a hormonal panel: LH/FSH ratio, free testosterone, DHEA-S, prolactin' });
    nextSteps.push({ step: '2', text: 'Consult an endocrinologist or gynecologist for PCOS management' });
    detectedTags.add('hair_loss'); detectedTags.add('thinning'); detectedTags.add('pcos_hair');
  }

  if (hormonals.includes('thyroid')) {
    score -= 18;
    const thyType = answers.thyroid_type;
    rootCauses.push({
      icon: '⬡', title: `${thyType === 'hypo' ? 'Hypothyroid' : 'Hyperthyroid'} Hair Loss`,
      desc: thyType === 'hypo'
        ? 'Underactive thyroid slows metabolism and hair growth cycle, causing diffuse shedding.'
        : 'Overactive thyroid accelerates hair loss and makes hair fine and fragile.',
      severity: 'high'
    });
    keyIssues.push('Thyroid-induced diffuse hair loss – full scalp shedding');
    nextSteps.push({ step: '2', text: 'Check TSH, T3, T4 levels. Consult a thyroid specialist.' });
    detectedTags.add('hair_loss'); detectedTags.add('thinning');
  }

  if (hormonals.includes('postpartum')) {
    score -= 15;
    rootCauses.push({
      icon: '◈', title: 'Postpartum Telogen Effluvium',
      desc: 'After delivery, estrogen drop triggers a synchronized shift of hair follicles into telogen (resting/shedding) phase. This is temporary and resolves in 6–12 months.',
      severity: 'med'
    });
    keyIssues.push('Postpartum telogen effluvium – 3–6 month peak shedding is normal and temporary');
    nextSteps.push({ step: '1', text: 'Increase protein and iron-rich foods. Hair will regrow on its own by 12 months.' });
  }

  if (hormonals.includes('pregnancy')) {
    precautions.push('⚠️ Avoid minoxidil during pregnancy');
    precautions.push('⚠️ Consult your OB/GYN before starting any hair supplements');
  }

  // ── Nutritional Analysis ──
  const ironStatus = answers.iron_deficiency;
  if (ironStatus === 'yes_current' || ironStatus === 'possibly') {
    score -= 15;
    rootCauses.push({
      icon: '◉', title: 'Iron / Ferritin Deficiency',
      desc: 'Ferritin (stored iron) is essential for hair growth. Even subclinical deficiency causes diffuse shedding within 3–6 months.',
      severity: 'high'
    });
    keyIssues.push('Iron deficiency – low ferritin levels insufficient for hair follicle function');
    diet.push('🥩 Iron-rich foods: red meat, spinach, lentils, pumpkin seeds');
    diet.push('🍋 Pair iron with Vitamin C for better absorption');
    diet.push('❌ Avoid tea/coffee with iron-rich meals');
    nextSteps.push({ step: '2', text: 'Test: Complete Blood Count (CBC) + serum ferritin. Target ferritin > 70 ng/mL.' });
    detectedTags.add('nutritional_deficiency');
  }

  if (answers.protein_intake === 'no' || answers.protein_intake === 'sometimes') {
    score -= 10;
    rootCauses.push({
      icon: '◉', title: 'Protein Deficiency',
      desc: 'Hair is 95% keratin protein. Inadequate protein causes hair follicles to enter resting phase prematurely.',
      severity: 'med'
    });
    keyIssues.push('Low protein intake – insufficient amino acids for keratin synthesis');
    diet.push('🥚 Include eggs, paneer, dal, or legumes daily');
    diet.push('🥜 Aim for 0.8–1g protein per kg body weight');
    detectedTags.add('nutritional_deficiency');
  }

  // ── Scalp Analysis ──
  const scalp = answers.scalp_issues || [];
  if (scalp.includes('dandruff')) {
    score -= 8;
    if (answers.dandruff_type === 'oily_yellow') {
      rootCauses.push({
        icon: '◇', title: 'Seborrheic Dermatitis',
        desc: 'Oily, flaky scalp indicates Malassezia yeast overgrowth. This causes inflammation and can impede follicle function.',
        severity: 'med'
      });
      keyIssues.push('Seborrheic dermatitis – anti-fungal treatment needed');
      detectedTags.add('dandruff');
    } else {
      keyIssues.push('Dandruff – dry scalp or Malassezia overgrowth');
      detectedTags.add('dandruff');
    }
  }

  if (answers.hard_water === 'yes') {
    score -= 6;
    rootCauses.push({
      icon: '◇', title: 'Hard Water Mineral Buildup',
      desc: 'Calcium and magnesium deposits from hard water coat the hair shaft, causing dullness, dryness, and scalp irritation.',
      severity: 'low'
    });
    keyIssues.push('Hard water damage – mineral buildup affecting scalp and hair quality');
    precautions.push('💧 Use a chelating shampoo (with EDTA) once weekly to remove mineral buildup');
    precautions.push('💧 Consider a shower filter for chlorine and mineral removal');
    detectedTags.add('hard_water'); detectedTags.add('buildup');
  }

  // ── Lifestyle Factors ──
  const stressLevel = answers.stress_level || 5;
  if (stressLevel >= 7) {
    score -= 12;
    rootCauses.push({
      icon: '◎', title: 'Chronic Stress – Telogen Effluvium',
      desc: `Stress level ${stressLevel}/10. High cortisol forces hair follicles into the telogen (shedding) phase. Shedding appears 2–3 months after the stressful period.`,
      severity: stressLevel >= 9 ? 'high' : 'med'
    });
    keyIssues.push(`High stress (${stressLevel}/10) – driving hair cycle disruption`);
    diet.push('🧘 Ashwagandha adaptogen supplement – clinically reduces cortisol');
    precautions.push('🧘 Practice stress management: yoga, breathwork, or 20 min daily exercise');
  }

  if (answers.sleep_quality === 'poor') {
    score -= 8;
    keyIssues.push('Poor sleep – HGH (hair growth hormone) secreted primarily during deep sleep');
    precautions.push('😴 Prioritize 7–8 hours sleep. Hair repair occurs in the growth hormone window (10pm–2am)');
  }

  // ── Environmental / Styling ──
  const chemicals = answers.chemical_treatments || [];
  if (chemicals.includes('bleaching') || (chemicals.includes('coloring') && chemicals.includes('heat_styling'))) {
    score -= 10;
    rootCauses.push({
      icon: '⬦', title: 'Chemical & Heat Damage',
      desc: 'Repeated chemical treatments disrupt the disulfide bonds in keratin, leading to breakage, split ends, and high porosity.',
      severity: 'med'
    });
    keyIssues.push('Chemical / heat damage – compromised hair structure');
    detectedTags.add('breakage'); detectedTags.add('damaged');
  }

  if (answers.water_temp === 'hot') {
    score -= 4;
    precautions.push('🚿 Switch to lukewarm water – hot water strips natural oils and dehydrates the scalp');
  }

  // ── Hair Concerns Direct Scoring ──
  const concerns = answers.main_concerns || [];
  if (concerns.includes('hair_loss')) { score -= 5; detectedTags.add('hair_loss'); }
  if (concerns.includes('breakage')) { score -= 5; detectedTags.add('breakage'); }
  if (concerns.includes('thinning')) { score -= 5; detectedTags.add('thinning'); }
  if (concerns.includes('dryness')) { detectedTags.add('dry_hair'); }
  if (concerns.includes('frizz')) { detectedTags.add('frizz'); }

  // ── Positive factors ──
  if (answers.diet_quality === 'excellent') score += 5;
  if (answers.sleep_quality === 'excellent') score += 3;
  if (answers.protein_intake === 'yes') score += 3;

  // ── Clamp score ──
  score = Math.max(10, Math.min(100, Math.round(score)));

  // ── Severity ──
  const severity = score >= 70 ? 'Mild' : score >= 45 ? 'Moderate' : 'Severe';

  // ── Confidence ──
  const answeredQ = Object.keys(answers).length;
  const confidence = Math.min(98, 50 + answeredQ * 3);

  // ── Routine ──
  const routine = generateHairRoutine(answers, detectedTags);

  // ── Products ──
  const products = PRODUCTS_DB.hair.filter(p =>
    p.tags.some(t => detectedTags.has(t))
  ).slice(0, 5);

  if (products.length === 0) {
    products.push(...PRODUCTS_DB.hair.slice(0, 3));
  }

  // ── Default next steps ──
  if (nextSteps.length === 0) {
    nextSteps.push({ step: '1', text: 'Start a consistent routine using the recommended products above' });
    nextSteps.push({ step: '2', text: 'Retest in 3 months to track your hair health score improvement' });
  }
  nextSteps.push({ step: nextSteps.length + 1, text: 'Take progress photos monthly – hair changes are subtle but measurable over time' });

  return {
    score, severity, confidence: `${confidence}%`,
    rootCauses, keyIssues,
    routine, products, diet,
    precautions, nextSteps,
    subScores: {
      'Scalp Health': calculateScalpScore(answers),
      'Hair Strength': calculateStrengthScore(answers),
      'Nutritional Status': calculateNutritionScore(answers),
      'Hormonal Balance': calculateHormonalScore(answers)
    }
  };
}

function generateSkinResults(answers) {
  let score = 100;
  const rootCauses = [];
  const keyIssues = [];
  const precautions = [];
  const diet = [];
  const nextSteps = [];
  const detectedTags = new Set();

  // ── Determine pregnancy safety ──
  const hormonals = answers.hormonal_skin || [];
  const isPregnant = hormonals.includes('pregnancy') || hormonals.includes('postpartum');

  // ── Acne Analysis ──
  const concerns = answers.skin_concerns || [];
  const acneTypes = answers.acne_type || [];

  if (concerns.includes('acne')) {
    score -= 15;
    if (acneTypes.includes('cystic')) {
      score -= 10;
      rootCauses.push({
        icon: '◈', title: 'Cystic / Nodular Acne',
        desc: 'Deep, painful cysts indicate severe inflammation often linked to hormonal imbalances, gut health issues, or bacteria deep in follicles.',
        severity: 'high'
      });
      keyIssues.push('Cystic acne – requires prescription treatment (isotretinoin / spironolactone)');
      nextSteps.push({ step: '1', text: 'Consult a dermatologist – cystic acne requires prescription medication, not just skincare' });
      detectedTags.add('acne'); detectedTags.add('oily');
    }
    if (acneTypes.includes('fungal')) {
      score -= 8;
      rootCauses.push({
        icon: '◈', title: 'Fungal Acne (Malassezia Folliculitis)',
        desc: 'Uniform tiny bumps that are itchy indicate fungal overgrowth, not bacterial acne. Requires anti-fungal treatment.',
        severity: 'med'
      });
      keyIssues.push('Fungal acne – treat with anti-fungal actives (ketoconazole, zinc pyrithione)');
      precautions.push('⚠️ Avoid fatty acids (coconut oil, flaxseed oil) – feeds Malassezia yeast');
      detectedTags.add('fungal'); detectedTags.add('acne');
    }
    if (acneTypes.includes('hormonal')) {
      score -= 8;
      rootCauses.push({
        icon: '⬡', title: 'Hormonal Acne',
        desc: 'Jawline and chin breakouts indicate androgen-driven sebum overproduction, often linked to PCOS, progesterone dominance, or high DHT.',
        severity: 'high'
      });
      keyIssues.push('Hormonal acne – androgen-driven sebum excess, peaks around menstrual cycle');
      diet.push('🌿 Spearmint tea daily reduces androgen levels');
      diet.push('❌ Reduce dairy – casein protein raises IGF-1 and androgens');
      detectedTags.add('acne');
    }
    detectedTags.add('acne');
  }

  // ── Hormonal Impact ──
  if (hormonals.includes('pcos')) {
    score -= 12;
    rootCauses.push({
      icon: '⬡', title: 'PCOS-Related Skin Changes',
      desc: 'Elevated androgens increase sebum production, causing oily skin, clogged pores, and hormonal acne. Insulin resistance compounds the issue.',
      severity: 'high'
    });
    nextSteps.push({ step: '1', text: 'Address PCOS with an endocrinologist – systemic treatment improves skin simultaneously' });
    diet.push('🥦 Low-glycemic diet reduces insulin spikes and androgen levels');
  }

  // ── Moisture Barrier ──
  if (answers.moisture_barrier === 'irritated' || answers.moisture_barrier === 'tight') {
    score -= 12;
    rootCauses.push({
      icon: '◇', title: 'Compromised Moisture Barrier',
      desc: 'A damaged skin barrier (stratum corneum) allows irritants in and moisture out, causing sensitivity, dryness, and inflammation.',
      severity: 'med'
    });
    keyIssues.push('Compromised moisture barrier – needs ceramide, hyaluronic acid, and niacinamide');
    detectedTags.add('damaged_barrier'); detectedTags.add('sensitive'); detectedTags.add('dry');
  }

  // ── Pigmentation ──
  if (concerns.includes('pigmentation')) {
    score -= 8;
    if (answers.pigmentation_type === 'hormonal') {
      rootCauses.push({
        icon: '◉', title: 'Melasma (Hormonal Hyperpigmentation)',
        desc: 'Hormone-triggered overactive melanocytes cause patches of discoloration. Sunscreen is non-negotiable.',
        severity: 'med'
      });
      keyIssues.push('Melasma – requires SPF + brightening agents. Avoid heat and direct sun.');
    } else {
      keyIssues.push('Post-inflammatory hyperpigmentation (PIH) – Vitamin C and Niacinamide recommended');
    }
    detectedTags.add('pigmentation'); detectedTags.add('dullness');
  }

  // ── Sensitivity ──
  if ((answers.skin_reactions || []).includes('burning')) {
    score -= 8;
    keyIssues.push('Product sensitivity – damaged barrier causing stinging with most actives');
    detectedTags.add('sensitive'); detectedTags.add('damaged_barrier');
  }

  // ── Sun damage ──
  if (answers.sun_exposure === 'very_high' && answers.spf_use === 'no') {
    score -= 15;
    rootCauses.push({
      icon: '◎', title: 'UV Damage – Unprotected Sun Exposure',
      desc: 'UV radiation causes collagen degradation, hyperpigmentation, and significantly accelerates skin aging. Daily SPF is the #1 anti-aging tool.',
      severity: 'high'
    });
    keyIssues.push('UV damage – no SPF use with high sun exposure. This accelerates aging and pigmentation.');
    precautions.push('☀️ Apply SPF 50+ every morning, reapply every 2 hours outdoors');
    detectedTags.add('pigmentation');
  }

  // ── Diet triggers ──
  const dietTriggers = answers.diet_skin || [];
  if (dietTriggers.includes('dairy') && concerns.includes('acne')) {
    rootCauses.push({
      icon: '◉', title: 'Dairy-Triggered Acne',
      desc: 'Dairy products contain hormones and IGF-1 growth factor that stimulate sebaceous glands and promote acne formation.',
      severity: 'med'
    });
    diet.push('❌ Eliminate dairy for 4–6 weeks as a test. Replace with plant-based alternatives.');
  }
  if (dietTriggers.includes('sugar')) {
    score -= 5;
    keyIssues.push('High glycemic diet – spikes insulin, increases sebum and inflammation');
    diet.push('🫐 Replace refined carbs with whole grains, berries, and nuts');
  }

  // ── Hydration ──
  if (answers.water_intake === 'low') {
    score -= 6;
    keyIssues.push('Dehydration – insufficient water intake affects skin turgor and glow');
    diet.push('💧 Aim for 2–2.5L of water daily. Add electrolytes if sweating heavily.');
  }

  // ── Routine Quality ──
  const routine_steps = answers.current_routine || [];
  if (!routine_steps.includes('sunscreen') && !routine_steps.includes('nothing')) {
    score -= 8;
    keyIssues.push('No daily sunscreen – major gap in routine causing ongoing UV damage');
    detectedTags.add('all_types');
  }

  // ── Stress ──
  const stress = answers.stress_skin || 5;
  if (stress >= 7) {
    score -= 8;
    keyIssues.push(`High stress (${stress}/10) – cortisol increases inflammation and oil production`);
    precautions.push('🧘 Manage stress actively – cortisol directly worsens acne, rosacea, and eczema');
  }

  // ── Pregnancy Safety Filter ──
  if (isPregnant) {
    precautions.push('⚠️ PREGNANCY SAFE: Avoid retinoids, salicylic acid (>2%), hydroquinone, and high-dose Vitamin A');
    precautions.push('✅ SAFE: Hyaluronic acid, niacinamide, Vitamin C, glycerin, ceramides, azelaic acid');
  }

  // ── Positive factors ──
  if (answers.spf_use === 'always') score += 8;
  if (answers.routine_consistency === 'always') score += 5;
  if (answers.water_intake === 'high') score += 3;

  score = Math.max(10, Math.min(100, Math.round(score)));
  const severity = score >= 70 ? 'Mild' : score >= 45 ? 'Moderate' : 'Severe';
  const answeredQ = Object.keys(answers).length;
  const confidence = Math.min(98, 50 + answeredQ * 3);

  const routine = generateSkinRoutine(answers, detectedTags, isPregnant);

  // ── Filter products by pregnancy safety ──
  let products = PRODUCTS_DB.skin.filter(p =>
    p.tags.some(t => detectedTags.has(t))
  );
  if (isPregnant) {
    products = products.filter(p => !(p.unsafe_for || []).some(u => hormonals.includes(u)));
  }
  products = products.slice(0, 5);
  if (products.length === 0) products = PRODUCTS_DB.skin.slice(0, 3);

  if (nextSteps.length === 0) {
    nextSteps.push({ step: '1', text: 'Start with SPF every morning – this single step has the highest ROI' });
    nextSteps.push({ step: '2', text: 'Introduce one new product every 2 weeks to identify triggers' });
  }
  nextSteps.push({ step: nextSteps.length + 1, text: 'Retake the skin analysis in 6 weeks to measure improvement' });

  return {
    score, severity, confidence: `${confidence}%`,
    rootCauses, keyIssues,
    routine, products, diet,
    precautions, nextSteps,
    subScores: {
      'Moisture Barrier': calculateBarrierScore(answers),
      'Acne Control': calculateAcneScore(answers),
      'Protection Level': calculateProtectionScore(answers),
      'Routine Quality': calculateRoutineScore(answers)
    }
  };
}

// ====== ROUTINE GENERATORS ======

function generateHairRoutine(answers, tags) {
  const morning = [
    { title: 'Scalp Massage', desc: '3–5 min circular massage to boost blood flow to follicles. Can use 1–2 drops of rosemary oil.' },
    { title: 'Detangle Gently', desc: 'Use a wide-tooth comb. Start from ends and work upward to minimize breakage.' }
  ];
  if (tags.has('frizz') || tags.has('dry_hair')) {
    morning.push({ title: 'Leave-In or Serum', desc: 'Apply a lightweight leave-in conditioner or hair serum on damp hair to seal moisture.' });
  }
  if (tags.has('hair_loss') || tags.has('thinning')) {
    morning.push({ title: 'Hair Growth Serum', desc: 'Apply redensyl/peptide serum directly to scalp. Massage gently for 2 minutes.' });
  }

  const night = [
    { title: 'Scalp Oiling (2–3x/week)', desc: 'Warm oil massage 1–2 hours before wash. Focus on thinning areas.' },
    { title: 'Loose Braid or Bun', desc: "Use a silk/satin scrunchie. Avoid tight styles that cause traction alopecia." }
  ];
  if (tags.has('hair_loss') || tags.has('nutritional_deficiency')) {
    night.push({ title: 'Evening Supplement', desc: 'Take hair supplement with dinner: biotin, iron (if deficient), zinc.' });
  }

  const weekly = [
    { title: 'Deep Conditioning Mask', desc: 'Apply hair mask from mid-lengths to ends. Leave for 20–30 min under a warm towel.' },
    { title: 'Clarifying Wash', desc: 'Use chelating or clarifying shampoo to remove product and mineral buildup.' }
  ];
  if (tags.has('dandruff') || tags.has('oily_scalp')) {
    weekly.push({ title: 'Anti-Dandruff Treatment', desc: 'Apply anti-fungal scalp treatment the night before wash day.' });
  }

  return { morning, night, weekly };
}

function generateSkinRoutine(answers, tags, isPregnant) {
  const morning = [
    { title: 'Gentle Cleanser', desc: 'Wash with a pH-balanced cleanser. No harsh scrubbing.' },
    { title: 'Toner / Essence', desc: 'Apply hydrating toner to damp skin. Pat, don\'t rub.' }
  ];
  if (tags.has('acne') || tags.has('oily')) {
    morning.push({ title: 'Niacinamide Serum', desc: 'Apply niacinamide to control oil and calm inflammation.' });
  }
  if (tags.has('pigmentation') || tags.has('dullness')) {
    morning.push({ title: 'Vitamin C Serum', desc: 'Apply 2–3 drops of Vitamin C serum to brighten and protect.' });
  }
  morning.push({ title: 'Moisturizer', desc: 'Seal in hydration with a lightweight moisturizer.' });
  morning.push({ title: 'SPF 50+ (Non-Negotiable)', desc: 'Apply sunscreen as the final step. Reapply every 2 hours if outdoors.' });

  const night = [
    { title: 'Double Cleanse', desc: 'Oil cleanser first (removes SPF/makeup), then water-based cleanser.' },
    { title: 'Exfoliation (2–3x/week)', desc: 'AHA (glycolic) for dry/dull skin. BHA (salicylic) for oily/acne-prone.' }
  ];
  if (!isPregnant) {
    night.push({ title: 'Retinol (3x/week)', desc: 'Start with 0.025%. Apply to dry skin 20 min after cleansing.' });
  } else {
    night.push({ title: 'Bakuchiol (Safe Retinol Alternative)', desc: 'Plant-based alternative to retinol, safe during pregnancy. Apply nightly.' });
  }
  night.push({ title: 'Hydrating Serum + Moisturizer', desc: 'Hyaluronic acid serum followed by a rich moisturizer or sleeping mask.' });

  const weekly = [
    { title: 'Clay Mask (1x)', desc: 'Use kaolin/bentonite clay mask on T-zone for deep pore cleansing.' },
    { title: 'Sheet Mask / Hydration Boost (1x)', desc: 'Intensive hydration session with a hyaluronic acid sheet mask.' },
    { title: 'Face Massage with Gua Sha (2x)', desc: 'Promotes lymphatic drainage and reduces puffiness.' }
  ];

  return { morning, night, weekly };
}

// ====== SUB-SCORE CALCULATORS ======

function calculateScalpScore(answers) {
  let s = 100;
  const issues = answers.scalp_issues || [];
  if (issues.includes('dandruff')) s -= 20;
  if (issues.includes('scalp_acne')) s -= 15;
  if (issues.includes('burning')) s -= 20;
  if (issues.includes('itching')) s -= 10;
  if (answers.hard_water === 'yes') s -= 10;
  if (answers.scalp_type === 'oily') s -= 10;
  return Math.max(10, s);
}

function calculateStrengthScore(answers) {
  let s = 100;
  if (answers.hair_elasticity === 'poor') s -= 30;
  if (answers.hair_porosity === 'high') s -= 15;
  const concerns = answers.main_concerns || [];
  if (concerns.includes('breakage')) s -= 20;
  if (concerns.includes('split_ends')) s -= 10;
  const chemicals = answers.chemical_treatments || [];
  if (chemicals.includes('bleaching')) s -= 20;
  return Math.max(10, s);
}

function calculateNutritionScore(answers) {
  let s = 100;
  if (answers.diet_quality === 'poor') s -= 30;
  else if (answers.diet_quality === 'average') s -= 15;
  if (answers.protein_intake === 'no') s -= 25;
  else if (answers.protein_intake === 'sometimes') s -= 12;
  if (['yes_current', 'possibly'].includes(answers.iron_deficiency)) s -= 20;
  if (answers.sleep_quality === 'poor') s -= 10;
  return Math.max(10, s);
}

function calculateHormonalScore(answers) {
  let s = 100;
  const hormones = answers.hormonal_conditions || [];
  if (hormones.includes('pcos')) s -= 30;
  if (hormones.includes('thyroid')) s -= 25;
  if (hormones.includes('postpartum')) s -= 20;
  const stress = answers.stress_level || 5;
  s -= (stress - 5) * 3;
  return Math.max(10, s);
}

function calculateBarrierScore(answers) {
  let s = 100;
  if (answers.moisture_barrier === 'irritated') s -= 35;
  else if (answers.moisture_barrier === 'tight') s -= 20;
  const reactions = answers.skin_reactions || [];
  if (reactions.includes('burning')) s -= 25;
  if (answers.skin_type === 'sensitive') s -= 15;
  return Math.max(10, s);
}

function calculateAcneScore(answers) {
  let s = 100;
  const concerns = answers.skin_concerns || [];
  if (!concerns.includes('acne')) return 90;
  const acneTypes = answers.acne_type || [];
  if (acneTypes.includes('cystic')) s -= 40;
  if (acneTypes.includes('hormonal')) s -= 25;
  if (answers.acne_frequency === 'constant') s -= 20;
  return Math.max(10, s);
}

function calculateProtectionScore(answers) {
  let s = 100;
  if (answers.spf_use === 'no') s -= 50;
  else if (answers.spf_use === 'sometimes') s -= 25;
  if (answers.sun_exposure === 'very_high') s -= 20;
  return Math.max(10, s);
}

function calculateRoutineScore(answers) {
  let s = 30;
  const steps = answers.current_routine || [];
  s += steps.length * 10;
  if (steps.includes('sunscreen')) s += 20;
  if (answers.routine_consistency === 'always') s += 20;
  else if (answers.routine_consistency === 'usually') s += 10;
  return Math.min(100, Math.max(10, s));
}
