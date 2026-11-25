const clamp01 = (v) => Math.min(1, Math.max(0, v));
const norm = (v, good, bad) => (v == null || Number.isNaN(v) ? null : clamp01((v - good) / (bad - good)));
const mean = (a) => (a.length ? a.reduce((s, x) => s + x, 0) / a.length : null);
const byAge = (age, at5, at10) => at5 + (at10 - at5) * ((Math.min(10, Math.max(5, age)) - 5) / 5);
const sum = (a, f) => a.reduce((s, x) => s + f(x), 0);

function weighted(factors) {
  const avail = factors.filter((f) => f.score != null);
  const w = sum(avail, (f) => f.weight);
  return w ? Math.round((sum(avail, (f) => f.score * f.weight) / w) * 100) : 0;
}

function inverse(...scores) {
  const s = scores.filter((x) => x != null);
  return s.length ? Math.round(100 - mean(s) * 100) : 50;
}

export function categorize(score) {
  if (score < 35) return { key: 'low', label: 'منخفض الخطورة' };
  if (score < 60) return { key: 'moderate', label: 'متوسط - يحتاج متابعة' };
  return { key: 'high', label: 'مرتفع - يوصى بتقييم مختص' };
}

export function computeCognitiveProfile({ profile, games }) {
  const age = Number(profile.age);
  const g = games || {};
  const expTime = byAge(age, 90000, 45000);

  const jigsaw = g.jigsaw || {};
  const shapeShadow = g.shapeShadow || {};
  const memory = g.memory || {};
  const colorSort = g.colorSort || {};

  const jigsawAccuracy = jigsaw.totalPieces ? jigsaw.correctPlacements / jigsaw.totalPieces : 0;
  const jigsawErrorRate = jigsaw.totalPieces ? jigsaw.incorrectPlacements / jigsaw.totalPieces : 0;
  const shapeAccuracy = shapeShadow.rounds ? shapeShadow.matches / shapeShadow.rounds : 0;
  const colorAccuracy = colorSort.totalItems ? colorSort.sorted / colorSort.totalItems : 0;
  const colorErrorRate = colorSort.totalItems ? colorSort.misplaced / colorSort.totalItems : 0;
  const memAccuracy = memory.totalTrials ? memory.correctSequences / memory.totalTrials : 0;

  const visualSpatialFactors = [
    { key: 'jigsawAccuracy', label: 'دقة تركيب الصورة', weight: 0.35, score: norm(1 - jigsawAccuracy, 0.1, 0.5) },
    { key: 'jigsawError', label: 'أخطاء التوضيع', weight: 0.2, score: norm(jigsawErrorRate, 0.1, 0.6) },
    { key: 'shapeMatch', label: 'مطابقة الأشكال والظلال', weight: 0.3, score: norm(1 - shapeAccuracy, 0.1, 0.5) },
    { key: 'shapeSpeed', label: 'سرعة المطابقة البصرية', weight: 0.15, score: norm(shapeShadow.completionTimeMs, expTime, expTime * 2) },
  ];

  const workingMemoryFactors = [
    { key: 'maxLevel', label: 'أقصى مستوى تذكر', weight: 0.5, score: norm(memory.maxLevel || 0, 6, 3) },
    { key: 'sequenceAccuracy', label: 'دقة تكرار المتتاليات', weight: 0.5, score: norm(1 - memAccuracy, 0.1, 0.5) },
  ];

  const attentionFactors = [
    { key: 'sortAccuracy', label: 'دقة التصنيف اللوني', weight: 0.4, score: norm(1 - colorAccuracy, 0.05, 0.4) },
    { key: 'sortSpeed', label: 'سرعة التصنيف', weight: 0.3, score: norm(colorSort.completionTimeMs, expTime, expTime * 2.5) },
    { key: 'misplacement', label: 'أخطاء التوضيع اللوني', weight: 0.3, score: norm(colorErrorRate, 0.05, 0.3) },
  ];

  const f = (list, key) => { const found = list.find((x) => x.key === key); return found ? found.score : null; };

  const visualSpatialIndex = weighted(visualSpatialFactors);
  const workingMemoryIndex = weighted(workingMemoryFactors);
  const attentionIndex = weighted(attentionFactors);
  const composite = Math.max(visualSpatialIndex, workingMemoryIndex, attentionIndex);

  const radar = [
    { axis: 'الإدراك البصري المكاني', value: inverse(f(visualSpatialFactors, 'jigsawAccuracy'), f(visualSpatialFactors, 'shapeMatch')) },
    { axis: 'الذاكرة العاملة', value: inverse(f(workingMemoryFactors, 'maxLevel'), f(workingMemoryFactors, 'sequenceAccuracy')) },
    { axis: 'الانتباه البصري', value: inverse(f(attentionFactors, 'sortAccuracy'), f(attentionFactors, 'misplacement')) },
    { axis: 'سرعة المعالجة', value: inverse(f(visualSpatialFactors, 'shapeSpeed'), norm(jigsaw.completionTimeMs, expTime, expTime * 2.5)) },
    { axis: 'التصنيف والتمييز', value: inverse(f(visualSpatialFactors, 'shapeMatch'), f(attentionFactors, 'sortAccuracy')) },
    { axis: 'الدقة الحركية', value: inverse(f(visualSpatialFactors, 'jigsawError'), f(attentionFactors, 'misplacement')) },
  ];

  return {
    features: { games: g },
    visualSpatial: { index: visualSpatialIndex, category: categorize(visualSpatialIndex), factors: visualSpatialFactors },
    workingMemory: { index: workingMemoryIndex, category: categorize(workingMemoryIndex), factors: workingMemoryFactors },
    attention: { index: attentionIndex, category: categorize(attentionIndex), factors: attentionFactors },
    composite: { index: composite, category: categorize(composite) },
    radar,
  };
}