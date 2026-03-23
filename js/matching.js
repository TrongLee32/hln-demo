// ============================================================
// Humiint Demo — AI Matching Engine (Client-side, Rule-based)
// ============================================================

const WEIGHTS = {
  skillOverlap:  0.35,
  experience:    0.20,
  pricingFit:    0.15,
  availability:  0.10,
  rating:        0.10,
  location:      0.05,
  completeness:  0.05,
};

function computeMatchScore(expert, job) {
  const signals = {
    skillOverlap:  computeSkillOverlap(expert.skills, job.requiredSkills),
    experience:    computeExperienceFit(expert.yearsExperience, job),
    pricingFit:    computePricingFit(expert, job),
    availability:  computeAvailabilityScore(expert.availability),
    rating:        computeRatingScore(expert.ratingAvg),
    location:      computeLocationScore(expert, job),
    completeness:  computeCompletenessScore(expert),
  };

  const rawScore = Object.entries(WEIGHTS).reduce((sum, [key, weight]) => {
    return sum + (signals[key] * weight);
  }, 0);

  return {
    score:   Math.round(rawScore * 100),
    signals,
  };
}

// ── Signal calculators ───────────────────────────────────────

function computeSkillOverlap(expertSkills, jobRequiredSkills) {
  if (!jobRequiredSkills || jobRequiredSkills.length === 0) return 0.5;
  if (!expertSkills || expertSkills.length === 0) return 0;

  const expertSet = new Set(expertSkills.map(s => s.toLowerCase()));
  const matched   = jobRequiredSkills.filter(s => expertSet.has(s.toLowerCase())).length;
  const total     = jobRequiredSkills.length;
  const overlap   = matched / total;
  const bonus     = matched === total ? 0.2 : 0;

  return Math.min(1, overlap + bonus);
}

function computeExperienceFit(expertYOE, job) {
  const tierYoeMap = {
    rising_star:   { min: 0,  ideal: 2  },
    professional:  { min: 2,  ideal: 5  },
    senior:        { min: 5,  ideal: 8  },
    guru:          { min: 10, ideal: 15 },
  };

  const required = tierYoeMap[job.requiredExpertiseTier] || { min: 0, ideal: 5 };
  const yoe = expertYOE || 0;

  if (yoe < required.min) return Math.max(0, yoe / Math.max(required.min, 1) * 0.5);
  if (yoe >= required.ideal) return 1.0;
  return 0.5 + (0.5 * (yoe - required.min) / Math.max(required.ideal - required.min, 1));
}

function computePricingFit(expert, job) {
  if (job.budgetType === 'fixed') {
    const hrs = durationToHours(job.duration);
    const impliedRate = job.budgetAmount / hrs;
    if (!expert.hourlyRate) return 0.5;
    const ratio = impliedRate / expert.hourlyRate;
    if (ratio >= 0.8 && ratio <= 1.4) return 1.0;
    if (ratio >= 0.5 && ratio <  0.8) return 0.7;
    if (ratio >  1.4 && ratio <= 2.0) return 0.8;
    if (ratio < 0.5)                  return 0.3;
    return 0.5;
  }

  if (job.budgetType === 'hourly') {
    const min = job.hourlyRateMin || 0;
    const max = job.hourlyRateMax || 9999;
    if (!expert.hourlyRate) return 0.5;
    if (expert.hourlyRate >= min && expert.hourlyRate <= max)        return 1.0;
    if (expert.hourlyRate <  min && expert.hourlyRate >= min * 0.8)  return 0.7;
    if (expert.hourlyRate >  max && expert.hourlyRate <= max * 1.3)  return 0.6;
    return 0.2;
  }

  return 0.5;
}

function computeAvailabilityScore(availability) {
  const scoreMap = {
    actively_available: 1.0,
    open_to_right:      0.8,
    available_from:     0.5,
    fully_booked:       0.1,
    hidden:             0.0,
  };
  return scoreMap[availability] || 0.5;
}

function computeRatingScore(ratingAvg) {
  if (!ratingAvg || ratingAvg === 0) return 0.3;
  return (ratingAvg - 1) / 4;
}

function computeLocationScore(expert, job) {
  if (!job.requiredCountry) return 1.0;
  if (expert.countries && expert.countries.includes('GLOBAL')) return 1.0;
  if (expert.countries && expert.countries.includes(job.requiredCountry)) return 1.0;
  return 0.5;
}

function computeCompletenessScore(expert) {
  let score = 0;
  const checks = [
    [expert.bio && expert.bio.length > 100,              0.15],
    [expert.skills && expert.skills.length >= 3,         0.15],
    [expert.certifications && expert.certifications.length > 0, 0.15],
    [expert.portfolioFiles && expert.portfolioFiles.length > 0, 0.15],
    [expert.hourlyRate > 0,                              0.10],
    [expert.ratingAvg > 0,                               0.15],
    [expert.introVideoUrl !== null && expert.introVideoUrl !== undefined, 0.10],
    [expert.isVerified,                                  0.05],
  ];
  for (const [condition, weight] of checks) {
    if (condition) score += weight;
  }
  return Math.min(1, score);
}

function durationToHours(duration) {
  const map = { short: 80, medium: 200, long: 500, ongoing: 800 };
  return map[duration] || 200;
}

// ── Batch computation ────────────────────────────────────────

async function computeAllScores() {
  const [experts, jobs] = await Promise.all([
    dbGetAll('experts'),
    dbGetByIndex('jobs', 'status', 'published'),
  ]);

  let computed = 0;

  for (const expert of experts) {
    for (const job of jobs) {
      const existing = await findExistingScore(expert.userId, job.id);
      if (existing) continue;

      const { score, signals } = computeMatchScore(expert, job);
      await dbAdd('matchScores', {
        id:         uid(),
        expertId:   expert.userId,
        jobId:      job.id,
        score,
        signals,
        computedAt: new Date().toISOString(),
      });
      computed++;
    }
  }

  console.log(`[Matching] Computed ${computed} match scores`);
}

async function findExistingScore(expertId, jobId) {
  const scores = await dbGetByIndex('matchScores', 'expertId', expertId);
  return scores.find(s => s.jobId === jobId) || null;
}

async function getScoreForPair(expertId, jobId) {
  const scores = await dbGetByIndex('matchScores', 'expertId', expertId);
  return scores.find(s => s.jobId === jobId) || null;
}

async function getTopExpertsForJob(jobId, limit = 20) {
  const scores = await dbGetByIndex('matchScores', 'jobId', jobId);
  return scores.sort((a, b) => b.score - a.score).slice(0, limit);
}

async function getTopJobsForExpert(expertId, limit = 10) {
  const scores = await dbGetByIndex('matchScores', 'expertId', expertId);
  return scores.sort((a, b) => b.score - a.score).slice(0, limit);
}

// ── Featured boost ranking ───────────────────────────────────

function applyFeaturedBoost(results) {
  const THRESHOLDS = { platinum: 50, gold: 50, silver: 40 };

  const platinum = results.filter(r => r.expert.featuredTier === 'platinum' && r.score >= THRESHOLDS.platinum);
  const gold     = results.filter(r => r.expert.featuredTier === 'gold'     && r.score >= THRESHOLDS.gold);
  const silver   = results.filter(r => r.expert.featuredTier === 'silver'   && r.score >= THRESHOLDS.silver);
  const organic  = results.filter(r =>
    !['platinum','gold','silver'].includes(r.expert.featuredTier) ||
    r.score < (THRESHOLDS[r.expert.featuredTier] || 999)
  );

  const sortByScore = arr => [...arr].sort((a, b) => b.score - a.score);

  return [
    ...sortByScore(platinum).slice(0, 3),
    ...sortByScore(gold).slice(0, 3),
    ...sortByScore([...silver, ...organic]),
  ];
}

// ── Proactive suggestions ────────────────────────────────────

async function triggerProactiveSuggestions(type, entityId) {
  if (type === 'new_job') {
    const job     = await dbGet('jobs', entityId);
    const experts = await dbGetAll('experts');
    for (const expert of experts) {
      const { score } = computeMatchScore(expert, job);
      if (score >= 70) {
        await dbAdd('notifications', {
          id:        uid(),
          userId:    expert.userId,
          type:      'application',
          title:     'New job matches your profile',
          body:      `"${job.title}" — ${score}% match`,
          link:      `#/expert/job/${job.id}`,
          isRead:    false,
          createdAt: new Date().toISOString(),
        });
      }
    }
  }

  if (type === 'new_expert') {
    const expert = await dbGet('experts', entityId);
    const jobs   = await dbGetByIndex('jobs', 'status', 'published');
    for (const job of jobs) {
      const { score } = computeMatchScore(expert, job);
      if (score >= 70) {
        await dbAdd('notifications', {
          id:        uid(),
          userId:    job.clientId,
          type:      'application',
          title:     'New expert matches your job',
          body:      `${expert.displayName} — ${score}% match for "${job.title}"`,
          link:      `#/client/expert/${expert.userId}`,
          isRead:    false,
          createdAt: new Date().toISOString(),
        });
      }
    }
  }
}

window.computeMatchScore         = computeMatchScore;
window.computeAllScores          = computeAllScores;
window.getScoreForPair           = getScoreForPair;
window.getTopExpertsForJob       = getTopExpertsForJob;
window.getTopJobsForExpert       = getTopJobsForExpert;
window.applyFeaturedBoost        = applyFeaturedBoost;
window.triggerProactiveSuggestions = triggerProactiveSuggestions;
