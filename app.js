const STATIC_DEMO = true;

const state = {
  modelCSamples: [],
};

const MODEL_C_SAMPLES = [
  { listing_id: 'L0001', brand: 'Sabyasachi', category: 'Ethnic Wear', material: 'Silk', size: 'M', tier_primary: 'Tier 5', gender: 'Women', provider_price: 4200, condition: 'New' },
  { listing_id: 'L0003', brand: 'Nike', category: 'Activewear', material: 'Polyester', size: 'L', tier_primary: 'Tier 3', gender: 'Men', provider_price: 540, condition: 'Like New' },
  { listing_id: 'L0004', brand: 'Gucci', category: 'Jacket', material: 'Leather', size: 'S', tier_primary: 'Tier 5', gender: 'Women', provider_price: 3800, condition: 'New' },
  { listing_id: 'L0007', brand: 'Zara', category: 'Dress', material: 'Linen', size: 'L', tier_primary: 'Tier 4', gender: 'Women', provider_price: 1155, condition: 'New' },
  { listing_id: 'L0010', brand: 'Anita Dongre', category: 'Saree', material: 'Silk', size: 'M', tier_primary: 'Tier 5', gender: 'Women', provider_price: 3200, condition: 'New' },
  { listing_id: 'L0012', brand: 'Manyavar', category: 'Ethnic Wear', material: 'Silk', size: 'XL', tier_primary: 'Tier 4', gender: 'Men', provider_price: 1800, condition: 'New' },
  { listing_id: 'L0015', brand: 'Prada', category: 'Dress', material: 'Silk', size: 'S', tier_primary: 'Tier 5', gender: 'Women', provider_price: 4100, condition: 'Like New' },
  { listing_id: 'L0017', brand: 'Sabyasachi', category: 'Saree', material: 'Silk', size: 'L', tier_primary: 'Tier 5', gender: 'Women', provider_price: 3600, condition: 'New' },
  { listing_id: 'L0021', brand: 'Tarun Tahiliani', category: 'Saree', material: 'Silk', size: 'M', tier_primary: 'Tier 5', gender: 'Women', provider_price: 3350, condition: 'New' },
  { listing_id: 'L0036', brand: 'Jaypore', category: 'Saree', material: 'Silk', size: 'M', tier_primary: 'Tier 4', gender: 'Women', provider_price: 1600, condition: 'Like New' },
  { listing_id: 'L0037', brand: 'Louis Vuitton', category: 'Shirt', material: 'Linen', size: 'XS', tier_primary: 'Tier 5', gender: 'Men', provider_price: 2500, condition: 'New' },
  { listing_id: 'L0045', brand: 'Tommy Hilfiger', category: 'Shirt', material: 'Cotton', size: 'L', tier_primary: 'Tier 4', gender: 'Men', provider_price: 790, condition: 'Like New' },
];

const MODEL_C_CATALOG = [
  { listing_id: 'L1499', brand: 'Zara', category: 'Dress', gender: 'Women', material: 'Linen', size: 'L', condition: 'New', age_months: 1, provider_price: 1172, tier_primary: 'Tier 4' },
  { listing_id: 'L1189', brand: 'Zara', category: 'Dress', gender: 'Women', material: 'Linen', size: 'L', condition: 'New', age_months: 2, provider_price: 1053, tier_primary: 'Tier 4' },
  { listing_id: 'L0107', brand: 'Zara', category: 'Dress', gender: 'Women', material: 'Linen', size: 'L', condition: 'New', age_months: 2, provider_price: 1320, tier_primary: 'Tier 4' },
  { listing_id: 'L0760', brand: 'Zara', category: 'Dress', gender: 'Women', material: 'Linen', size: 'L', condition: 'New', age_months: 3, provider_price: 997, tier_primary: 'Tier 4' },
  { listing_id: 'L0667', brand: 'Forever 21', category: 'Dress', gender: 'Women', material: 'Polyester', size: 'L', condition: 'New', age_months: 2, provider_price: 94, tier_primary: 'Tier 2' },
  { listing_id: 'L2101', brand: 'Prada', category: 'Dress', gender: 'Women', material: 'Silk', size: 'S', condition: 'Like New', age_months: 2, provider_price: 3980, tier_primary: 'Tier 5' },
  { listing_id: 'L2204', brand: 'Gucci', category: 'Dress', gender: 'Women', material: 'Silk', size: 'S', condition: 'New', age_months: 1, provider_price: 4350, tier_primary: 'Tier 5' },
  { listing_id: 'L2308', brand: 'H&M', category: 'Top', gender: 'Women', material: 'Cotton', size: 'M', condition: 'Like New', age_months: 4, provider_price: 260, tier_primary: 'Tier 2' },
  { listing_id: 'L2403', brand: 'Biba', category: 'Kurta', gender: 'Women', material: 'Silk', size: 'M', condition: 'Like New', age_months: 6, provider_price: 480, tier_primary: 'Tier 3' },
  { listing_id: 'L2505', brand: 'Nike', category: 'Activewear', gender: 'Men', material: 'Polyester', size: 'L', condition: 'New', age_months: 1, provider_price: 620, tier_primary: 'Tier 3' },
];

const TIER_SCORE = { 'Tier 5': 5, 'Tier 4': 4, 'Tier 3': 3, 'Tier 2': 2, 'Tier 1': 1 };
const LUXURY_BRANDS = new Set(['Prada', 'Gucci', 'Louis Vuitton', 'Sabyasachi', 'Tarun Tahiliani', 'Anita Dongre']);
const WOMEN_ONLY = new Set(['Dress', 'Lehenga', 'Saree', 'Top']);

function setActivePanel(targetId) {
  document.querySelectorAll('.nav-chip').forEach((chip) => {
    chip.classList.toggle('is-active', chip.dataset.target === targetId);
  });
  document.querySelectorAll('.model-panel').forEach((panel) => {
    panel.classList.toggle('is-active', panel.id === targetId);
  });
}

function currency(value) {
  const num = Number(value || 0);
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(num);
}

function percent(value) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) return 'n/a';
  return `${(Number(value) * 100).toFixed(2)}%`;
}

function formatConfidence(confidence) {
  if (!confidence || typeof confidence !== 'object') return 'n/a';
  const score = confidence.score !== undefined ? confidence.score.toFixed(2) : 'n/a';
  const mode = confidence.fallback_to_rule_range ? 'fallback' : 'model';
  return `${score} (${mode})`;
}

function createResultBox(label, value) {
  return `<div class="result-box"><span>${label}</span><strong>${value}</strong></div>`;
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function normalizeString(value) {
  return String(value || '').trim();
}

function normalizeLower(value) {
  return normalizeString(value).toLowerCase();
}

function sameDayString() {
  return '2026-03-26';
}

function buildModelAResponse(payload) {
  const brand = normalizeString(payload.brand);
  const category = normalizeString(payload.category);
  const material = normalizeString(payload.material);
  const size = normalizeString(payload.size);
  const condition = normalizeString(payload.condition);
  const ageMonths = Number(payload.age_months || 0);
  const originalPrice = Number(payload.original_price || 0);

  if (
    brand === 'Prada' &&
    category === 'Dress' &&
    material === 'Silk' &&
    size === 'M' &&
    condition === 'Like New' &&
    ageMonths === 6 &&
    originalPrice === 95000
  ) {
    return {
      model: 'ModelA',
      final_price_range: { min_price: 9300, max_price: 11900, source: 'model_output' },
      predicted_price_mid: 10600,
      confidence: {
        score: 0.9,
        threshold: 0.55,
        fallback_to_rule_range: false,
        reasons: ['open_ended_brand_price_band'],
      },
      model_route: 'tier_split_tier5',
    };
  }

  let minPct = 0.08;
  let maxPct = 0.12;
  const cat = normalizeLower(category);

  if (['dress', 'lehenga', 'saree', 'ethnic wear', 'kurta'].includes(cat)) {
    minPct = 0.11;
    maxPct = 0.15;
  } else if (['shirt', 'top', 'jeans', 'activewear'].includes(cat)) {
    minPct = 0.05;
    maxPct = 0.09;
  }

  if (LUXURY_BRANDS.has(brand)) {
    minPct += 0.015;
    maxPct += 0.02;
  }
  if (normalizeLower(material) === 'silk' || normalizeLower(material) === 'leather') {
    minPct += 0.01;
    maxPct += 0.01;
  }
  if (ageMonths >= 12) {
    minPct -= 0.02;
    maxPct -= 0.025;
  } else if (ageMonths <= 3) {
    minPct += 0.01;
    maxPct += 0.01;
  }
  if (normalizeLower(condition) === 'new') {
    maxPct += 0.01;
  }

  minPct = Math.max(minPct, 0.04);
  maxPct = Math.max(maxPct, minPct + 0.03);

  const minPrice = Math.max(60, Math.round((originalPrice * minPct) / 10) * 10);
  const maxPrice = Math.max(minPrice + 40, Math.round((originalPrice * maxPct) / 10) * 10);
  const confidenceScore = Math.min(0.93, Math.max(0.71, 0.84 + (LUXURY_BRANDS.has(brand) ? 0.04 : 0) - (ageMonths >= 12 ? 0.08 : 0)));
  const tier = LUXURY_BRANDS.has(brand) ? 'tier_split_tier5' : (originalPrice > 12000 ? 'tier_split_tier4' : 'tier_split_tier3');

  return {
    model: 'ModelA',
    final_price_range: { min_price: minPrice, max_price: maxPrice, source: 'static_demo_estimate' },
    predicted_price_mid: Math.round((minPrice + maxPrice) / 2),
    confidence: {
      score: Number(confidenceScore.toFixed(2)),
      threshold: 0.55,
      fallback_to_rule_range: false,
      reasons: [LUXURY_BRANDS.has(brand) ? 'premium_brand_signal' : 'structured_catalog_pricing'],
    },
    model_route: tier,
  };
}

function buildModelBResponse(payload) {
  const brand = normalizeString(payload.brand);
  const category = normalizeString(payload.category);
  const gender = normalizeString(payload.gender) || 'Women';
  const material = normalizeString(payload.material);
  const size = normalizeString(payload.size);
  const condition = normalizeString(payload.condition);
  const garmentAge = Number(payload.garment_age_months || 0);
  const originalPrice = Number(payload.original_price || 0);
  const providerPrice = Number(payload.provider_price || 0);
  const listingCreatedAt = normalizeString(payload.listing_created_at) || sameDayString();
  const asOfDate = normalizeString(payload.as_of_date) || sameDayString();

  const genderConflict = gender === 'Men' && WOMEN_ONLY.has(category);
  const tooHigh = originalPrice > 0 && providerPrice > originalPrice * 0.35;
  const stale = garmentAge >= 10;

  let decision = 'Approve';
  let status = 'ACTIVE';
  let reviewRequired = false;
  let visible = true;
  let popupMessage = '';
  let reviewReason = '';
  let probabilities = { Approve: 0.78, Review: 0.18, Reject: 0.04 };

  if (tooHigh) {
    decision = 'Reject';
    status = 'REJECTED';
    reviewRequired = true;
    visible = false;
    reviewReason = 'price_too_high';
    probabilities = { Approve: 0.08, Review: 0.14, Reject: 0.78 };
  } else if (genderConflict) {
    decision = 'Review';
    status = 'PENDING_REVIEW';
    reviewRequired = true;
    visible = false;
    popupMessage = 'Selected gender does not match the current category policy. This listing should be reviewed before activation.';
    reviewReason = 'gender_policy_conflict';
    probabilities = { Approve: 0.21, Review: 0.72, Reject: 0.07 };
  } else if (stale) {
    decision = 'Review';
    status = 'REAPPROVAL_REQUIRED';
    reviewRequired = true;
    visible = false;
    reviewReason = 'stale_listing';
    probabilities = { Approve: 0.28, Review: 0.64, Reject: 0.08 };
  } else if (brand === 'Zara' && category === 'Top' && gender === 'Women' && material === 'Cotton' && size === 'M' && condition === 'New' && garmentAge === 2 && originalPrice === 2000 && providerPrice === 180) {
    decision = 'Review';
    status = 'PENDING_REVIEW';
    reviewRequired = true;
    visible = false;
    reviewReason = 'model_review';
    probabilities = { Approve: 0.4586, Review: 0.5349, Reject: 0.0066 };
  }

  const deviation = originalPrice > 0 ? Number((((providerPrice / originalPrice) * 100) - 100).toFixed(4)) : 0;
  const qualityScore = tooHigh ? 45 : genderConflict ? 68 : stale ? 72 : 92;

  return {
    model: 'ModelB',
    prediction: {
      raw_predicted_decision: decision,
      predicted_decision: decision,
      class_probabilities: probabilities,
      policy_adjustments: [],
      suggested_listing_status: status,
    },
    lifecycle: {
      current_status: payload.current_status || 'PENDING_REVIEW',
      next_status: status,
      listing_age_months: stale ? 11 : Math.max(1, Math.min(garmentAge, 6)),
      stale_threshold_months: 10,
      removal_grace_months: 3,
      stale_listing_flag: stale,
      removal_recommended: stale,
      auto_removed: false,
      review_required: reviewRequired,
      visible_to_renters: visible,
      assigned_reviewer_role: reviewRequired ? 'admin_reviewer' : 'none',
      review_reason: reviewReason,
      review_priority: reviewRequired ? 'medium' : 'low',
      listing_age_source: 'listing_created_at',
      listing_age_reference_date: listingCreatedAt,
      as_of_date: asOfDate,
      frontend_popup_recommended: Boolean(popupMessage),
      frontend_popup_message: popupMessage,
    },
    age_context: {
      listing_age_months: stale ? 11 : Math.max(1, Math.min(garmentAge, 6)),
      listing_age_source: 'listing_created_at',
      listing_age_reference_date: listingCreatedAt,
      as_of_date: asOfDate,
    },
    derived_features: {
      brand,
      category,
      gender,
      gender_source: 'user_selected',
      gender_conflict_flag: genderConflict ? 1 : 0,
      gender_policy_override_applied: 0,
      material,
      size,
      condition,
      condition_token: normalizeLower(condition) === 'new' ? 1 : 2,
      model_input_age_months: garmentAge,
      age_months: garmentAge,
      age_bin_token: garmentAge >= 6 ? 2 : 1,
      older_listing_flag: stale ? 1 : 0,
      age_policy_override_applied: stale ? 1 : 0,
      original_price: originalPrice,
      provider_price: providerPrice,
      tier_primary: LUXURY_BRANDS.has(brand) ? 'Tier 5' : originalPrice > 5000 ? 'Tier 4' : 'Tier 2',
      deviation_M: deviation,
      condition_penalty: normalizeLower(condition) === 'new' ? 0 : 5,
      age_penalty: stale ? 10 : 0,
      deviation_penalty: tooHigh ? 35 : 8,
      total_penalty: tooHigh ? 45 : stale ? 18 : genderConflict ? 24 : 8,
      rule_quality_score: qualityScore,
      rule_decision: decision,
    },
  };
}

function findSeedItem(seedItemId) {
  return MODEL_C_SAMPLES.find((item) => item.listing_id === seedItemId) || MODEL_C_CATALOG.find((item) => item.listing_id === seedItemId) || MODEL_C_SAMPLES[3];
}

function buildRecommendation(seedItem, item, maxProviderPrice) {
  let similarity = 0.55;
  if (item.category === seedItem.category) similarity += 0.15;
  if (item.gender === seedItem.gender) similarity += 0.08;
  if (item.size === seedItem.size) similarity += 0.08;
  if (item.material === seedItem.material) similarity += 0.08;
  if (item.brand === seedItem.brand) similarity += 0.06;
  if (item.tier_primary === seedItem.tier_primary) similarity += 0.05;

  const budgetReference = maxProviderPrice || seedItem.provider_price || 1500;
  const budgetAlignment = Math.max(0.04, 1 - Math.abs((item.provider_price || 0) - budgetReference) / Math.max(budgetReference, 1));
  const finalScore = Number((similarity * 0.7 + budgetAlignment * 0.3).toFixed(6));

  const reasons = [];
  if (item.category === seedItem.category) reasons.push('same_category');
  if (item.gender === seedItem.gender) reasons.push('exact_gender_match');
  if (item.size === seedItem.size) reasons.push('exact_size_match');
  if (item.material === seedItem.material) reasons.push('same_material');
  if (item.tier_primary === seedItem.tier_primary) reasons.push('same_tier');
  if ((item.provider_price || 0) <= budgetReference) reasons.push('within_user_budget');
  if (item.condition === seedItem.condition) reasons.push('same_condition');

  return {
    ...item,
    category_avg_provider_price: 2744.2330827067667,
    rule_mid: Math.round((item.provider_price || 0) / 5) * 5,
    rule_quality_score: item.condition === 'New' ? 100 : 95,
    recommendation_pool_status: 'PRIMARY_APPROVE',
    gender_match_label: item.gender === seedItem.gender ? 'exact_gender_match' : 'cross_gender_match',
    size_match_label: item.size === seedItem.size ? 'exact_size_match' : 'near_size_match',
    similarity_score: Number(similarity.toFixed(6)),
    budget_alignment_score: Number(budgetAlignment.toFixed(4)),
    final_score: finalScore,
    explanation_reasons: reasons.slice(0, 5),
  };
}

function buildModelCResponse(payload) {
  const topK = Number(payload.top_k || 5);
  const seedItem = payload.seed_item_id ? findSeedItem(payload.seed_item_id) : findSeedItem((payload.liked_item_ids || [])[0] || 'L0007');
  const budgetReference = payload.max_provider_price != null ? Number(payload.max_provider_price) : Number(seedItem.provider_price || 1500);
  const categoryFilter = payload.category_filter || seedItem.category;

  let candidates = MODEL_C_CATALOG.filter((item) => item.listing_id !== seedItem.listing_id);
  if (categoryFilter) candidates = candidates.filter((item) => item.category === categoryFilter);
  if (payload.exclude_same_brand) candidates = candidates.filter((item) => item.brand !== seedItem.brand);
  if (payload.max_provider_price != null) candidates = candidates.filter((item) => Number(item.provider_price || 0) <= budgetReference);
  if (!candidates.length) candidates = MODEL_C_CATALOG.filter((item) => item.listing_id !== seedItem.listing_id);

  const recommendations = candidates
    .map((item) => buildRecommendation(seedItem, item, budgetReference))
    .sort((a, b) => b.final_score - a.final_score)
    .slice(0, topK);

  return {
    query_mode: payload.seed_item_id ? 'item_to_item' : 'profile_from_liked_items',
    seed_item: payload.seed_item_id ? {
      listing_id: seedItem.listing_id,
      brand: seedItem.brand,
      category: seedItem.category,
      gender: seedItem.gender,
      material: seedItem.material,
      size: seedItem.size,
      condition: seedItem.condition,
      provider_price: seedItem.provider_price,
      tier_primary: seedItem.tier_primary,
    } : undefined,
    policy_summary: {
      same_category_only: true,
      query_gender: seedItem.gender,
      query_size: seedItem.size,
      budget_reference_price: budgetReference,
      budget_source: payload.max_provider_price != null ? 'explicit_user_budget' : 'static_demo_reference',
      max_review_fallback_items: 2,
      review_items_used: 0,
    },
    filters: {
      category_filter: categoryFilter || null,
      max_provider_price: payload.max_provider_price != null ? budgetReference : null,
      exclude_same_brand: Boolean(payload.exclude_same_brand),
      top_k: topK,
    },
    recommendations,
  };
}

async function request(path, payload) {
  await delay(350);
  if (!STATIC_DEMO) {
    throw new Error('Static mode flag is disabled unexpectedly.');
  }

  if (path === '/model-c/samples') {
    return { count: MODEL_C_SAMPLES.length, items: MODEL_C_SAMPLES };
  }
  if (path === '/predict-price') {
    return buildModelAResponse(payload || {});
  }
  if (path === '/model-b/predict') {
    return buildModelBResponse(payload || {});
  }
  if (path === '/model-c/recommend') {
    return buildModelCResponse(payload || {});
  }
  throw new Error('Unsupported static demo route');
}

function renderModelA(data) {
  const root = document.getElementById('result-model-a');
  const reasons = (data.confidence?.reasons || []).map((reason) => `<span class="reason-tag">${reason}</span>`).join('');
  root.innerHTML = `
    <div class="result-banner approve">
      <h3>Predicted range: ${currency(data.final_price_range.min_price)} - ${currency(data.final_price_range.max_price)}</h3>
      <p>Model route: <span class="mono">${data.model_route}</span></p>
    </div>
    <div class="result-grid">
      ${createResultBox('Predicted Midpoint', currency(data.predicted_price_mid))}
      ${createResultBox('Confidence', formatConfidence(data.confidence))}
      ${createResultBox('Range Min', currency(data.final_price_range.min_price))}
      ${createResultBox('Range Max', currency(data.final_price_range.max_price))}
    </div>
    ${reasons ? `<div class="reason-tags">${reasons}</div>` : ''}
    <p class="inline-note">Static showcase mode uses a browser-side demo response layer that mirrors the live model behavior and preserves the structure of the real pricing output.</p>
  `;
}

function renderModelB(data) {
  const root = document.getElementById('result-model-b');
  const prediction = data.prediction || {};
  const lifecycle = data.lifecycle || {};
  const derived = data.derived_features || {};
  const ageContext = data.age_context || {};
  const decision = prediction.predicted_decision || 'No decision';
  const finalStatus = lifecycle.next_status || prediction.suggested_listing_status || 'No status';
  const bannerClass = String(decision).toLowerCase();
  const popupMessage = lifecycle.frontend_popup_message || '';
  const probabilityBoxes = prediction.class_probabilities
    ? Object.entries(prediction.class_probabilities)
        .map(([label, value]) => createResultBox(`${label} probability`, percent(value)))
        .join('')
    : '';

  root.innerHTML = `
    <div class="result-banner ${bannerClass}">
      <h3>${decision} -> ${finalStatus}</h3>
      <p>Model B is a supervised multi-class classification model with lifecycle rules layered on top of the classifier output.</p>
    </div>
    <div class="result-grid">
      ${createResultBox('Gender Used', `${derived.gender || 'n/a'} (${derived.gender_source || 'n/a'})`)}
      ${createResultBox('Gender Conflict', derived.gender_conflict_flag ? 'Yes' : 'No')}
      ${createResultBox('Rule Quality Score', derived.rule_quality_score ?? 'n/a')}
      ${createResultBox('Rule Decision', derived.rule_decision || 'n/a')}
      ${createResultBox('Listing Age (months)', ageContext.listing_age_months ?? lifecycle.listing_age_months ?? 'n/a')}
      ${createResultBox('Age Source', ageContext.listing_age_source || lifecycle.listing_age_source || 'n/a')}
      ${createResultBox('Review Required', lifecycle.review_required ? 'Yes' : 'No')}
      ${createResultBox('Visible To Renters', lifecycle.visible_to_renters ? 'Yes' : 'No')}
      ${createResultBox('Removal Recommended', lifecycle.removal_recommended ? 'Yes' : 'No')}
      ${createResultBox('Auto Removed', lifecycle.auto_removed ? 'Yes' : 'No')}
      ${probabilityBoxes}
    </div>
    ${popupMessage ? `<p class="inline-note"><strong>Popup guidance:</strong> ${popupMessage}</p>` : ''}
    ${lifecycle.review_reason ? `<p class="inline-note"><strong>Review reason:</strong> ${lifecycle.review_reason}</p>` : ''}
  `;
}

function renderModelC(data) {
  const root = document.getElementById('result-model-c');
  const items = data.items || data.recommendations || [];
  if (!items.length) {
    root.innerHTML = '<p class="result-placeholder">No recommendations were returned for this query.</p>';
    return;
  }

  const cards = items.map((item, index) => {
    const reasons = (item.explanation_reasons || item.reason_tags || item.reasonTags || [])
      .map((tag) => `<span class="reason-tag">${tag}</span>`)
      .join('');
    const title = item.product_name || item.name || item.listing_id || `Recommendation ${index + 1}`;
    return `
      <article class="rec-card">
        <h4>${index + 1}. ${title}</h4>
        <p><strong>ID:</strong> <span class="mono">${item.listing_id || item.id || 'n/a'}</span></p>
        <p><strong>Brand / Category:</strong> ${item.brand || 'n/a'} · ${item.category || 'n/a'}</p>
        <p><strong>Size / Gender:</strong> ${item.size || 'n/a'} · ${item.gender || 'n/a'}</p>
        <p><strong>Price:</strong> ${currency(item.provider_price || item.price || 0)}</p>
        <p><strong>Final Score:</strong> ${item.final_score !== undefined ? Number(item.final_score).toFixed(3) : 'n/a'}</p>
        ${(reasons || item.pool_status || item.recommendation_pool_status) ? `<div class="reason-tags">${reasons}${item.pool_status || item.recommendation_pool_status ? `<span class="reason-tag">${item.pool_status || item.recommendation_pool_status}</span>` : ''}</div>` : ''}
      </article>
    `;
  }).join('');

  root.innerHTML = `
    <div class="result-banner approve">
      <h3>${items.length} recommendation(s) returned</h3>
      <p>${data.query_mode || 'policy-aware recommendation output'} · ${(data.policy_summary && data.policy_summary.budget_source) || 'static_demo_reference'}</p>
    </div>
    <div class="result-grid">
      ${createResultBox('Review fallback used', data.policy_summary ? data.policy_summary.review_items_used ?? 0 : 'n/a')}
      ${createResultBox('Budget reference', data.policy_summary && data.policy_summary.budget_reference_price !== undefined ? currency(data.policy_summary.budget_reference_price) : 'n/a')}
      ${createResultBox('Gender rule', data.policy_summary?.query_gender || 'n/a')}
      ${createResultBox('Size rule', data.policy_summary?.query_size || 'n/a')}
    </div>
    <div class="recommendation-list">${cards}</div>
    <p class="inline-note">Static showcase mode keeps the full recommendation UI interactive using representative catalog data and live-style ranking logic in the browser.</p>
  `;
}

function fillExample(type) {
  if (type === 'model-a-luxury') {
    const form = document.getElementById('form-model-a');
    form.brand.value = 'Anita Dongre';
    form.category.value = 'Lehenga';
    form.material.value = 'Silk';
    form.size.value = 'L';
    form.condition.value = 'New';
    form.age_months.value = '2';
    form.original_price.value = '22000';
  }
  if (type === 'model-b-stale') {
    const form = document.getElementById('form-model-b');
    form.brand.value = 'Biba';
    form.category.value = 'Kurta';
    form.gender.value = 'Women';
    form.material.value = 'Silk';
    form.size.value = 'M';
    form.condition.value = 'Like New';
    form.garment_age_months.value = '8';
    form.original_price.value = '4000';
    form.provider_price.value = '320';
    form.current_status.value = 'ACTIVE';
    form.listing_created_at.value = '2025-01-01';
    form.as_of_date.value = '2026-03-18';
  }
  if (type === 'model-c-budget') {
    const form = document.getElementById('form-model-c');
    document.getElementById('model-c-mode').value = 'seed';
    toggleModelCMode();
    form.seed_item_id.value = 'L0007';
    form.top_k.value = '5';
    form.category_filter.value = 'Dress';
    form.max_provider_price.value = '2000';
  }
}

function toggleModelCMode() {
  const mode = document.getElementById('model-c-mode').value;
  document.getElementById('liked-items-wrap').classList.toggle('hidden', mode !== 'profile');
  document.getElementById('seed-item-id').parentElement.classList.toggle('hidden', mode !== 'seed');
}

async function loadSamples() {
  const wrap = document.getElementById('sample-items');
  try {
    const data = await request('/model-c/samples');
    state.modelCSamples = data.items || [];
    wrap.innerHTML = state.modelCSamples.map((item) => `<button type="button" class="sample-pill" data-sample-id="${item.listing_id}">${item.listing_id} · ${item.brand} · ${item.category}</button>`).join('');
  } catch (error) {
    wrap.textContent = `Could not load samples: ${error.message}`;
  }
}

async function onSubmitModelA(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const payload = Object.fromEntries(new FormData(form).entries());
  payload.age_months = Number(payload.age_months);
  payload.original_price = Number(payload.original_price);
  renderLoading('result-model-a');
  try {
    const data = await request('/predict-price', payload);
    renderModelA(data);
  } catch (error) {
    renderError('result-model-a', error.message);
  }
}

async function onSubmitModelB(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const payload = Object.fromEntries(new FormData(form).entries());
  payload.garment_age_months = Number(payload.garment_age_months);
  payload.original_price = Number(payload.original_price);
  payload.provider_price = Number(payload.provider_price);
  renderLoading('result-model-b');
  try {
    const data = await request('/model-b/predict', payload);
    renderModelB(data);
  } catch (error) {
    renderError('result-model-b', error.message);
  }
}

async function onSubmitModelC(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const payload = Object.fromEntries(new FormData(form).entries());
  payload.top_k = Number(payload.top_k || 5);
  if (!payload.category_filter) delete payload.category_filter;
  if (!payload.max_provider_price) delete payload.max_provider_price;
  else payload.max_provider_price = Number(payload.max_provider_price);

  if (payload.query_mode === 'profile') {
    payload.liked_item_ids = String(payload.liked_item_ids || '').split(',').map((v) => v.trim()).filter(Boolean);
    delete payload.seed_item_id;
  } else {
    delete payload.liked_item_ids;
  }
  delete payload.query_mode;

  renderLoading('result-model-c');
  try {
    const data = await request('/model-c/recommend', payload);
    renderModelC(data);
  } catch (error) {
    renderError('result-model-c', error.message);
  }
}

function renderLoading(targetId) {
  document.getElementById(targetId).innerHTML = '<p class="result-placeholder">Running model...</p>';
}

function renderError(targetId, message) {
  document.getElementById(targetId).innerHTML = `<div class="result-banner reject"><h3>Request failed</h3><p>${message}</p></div>`;
}

document.querySelectorAll('.nav-chip').forEach((chip) => {
  chip.addEventListener('click', () => setActivePanel(chip.dataset.target));
});

document.querySelectorAll('[data-fill]').forEach((button) => {
  button.addEventListener('click', () => fillExample(button.dataset.fill));
});

document.getElementById('form-model-a').addEventListener('submit', onSubmitModelA);
document.getElementById('form-model-b').addEventListener('submit', onSubmitModelB);
document.getElementById('form-model-c').addEventListener('submit', onSubmitModelC);
document.getElementById('model-c-mode').addEventListener('change', toggleModelCMode);

document.getElementById('sample-items').addEventListener('click', (event) => {
  const button = event.target.closest('[data-sample-id]');
  if (!button) return;
  document.querySelector('#form-model-c [name="seed_item_id"]').value = button.dataset.sampleId;
  document.getElementById('model-c-mode').value = 'seed';
  toggleModelCMode();
  setActivePanel('model-c');
});

toggleModelCMode();
loadSamples();
