// Next.js API route - acts as local dev fallback when Python serverless isn't available.
// In production on Vercel, the Python /api/analyze.py handles this.
// Locally, this JS route provides the same scoring logic + Gemini integration.

const SCORE_MAP = {
  problem_urgency: { critical: 25, important: 20, moderate: 10, low: 5 },
  market_size: { large: 25, medium: 20, small: 15, niche: 10 },
  interviews_count: { many: 25, some: 20, few: 10, none: 2 },
  willingness_to_pay: { prepaid: 25, verbal: 18, maybe: 10, no: 3 },
  competitor_count: { none: 10, few: 20, several: 15, crowded: 8 },
  moat: { strong: 25, moderate: 18, weak: 10, none: 5 },
  monetization: { subscription: 22, transaction: 20, freemium: 18, advertising: 12, unsure: 5 },
  unit_economics: { detailed: 25, estimated: 18, vague: 10, no: 3 },
  time_commitment: { fulltime: 25, significant: 20, parttime: 12, minimal: 5 },
  domain_experience: { expert: 25, experienced: 18, learning: 10, none: 5 },
  runway: { long: 25, medium: 20, short: 12, none: 5 },
};

const CATEGORY_QUESTIONS = {
  "Problem Validation": ["problem_urgency", "market_size"],
  "Customer Validation": ["interviews_count", "willingness_to_pay"],
  "Competition": ["competitor_count", "moat"],
  "Business Model": ["monetization", "unit_economics"],
  "Founder Readiness": ["time_commitment", "domain_experience", "runway"],
};

function calculateScores(answers) {
  const categoryScores = {};

  for (const [category, questionIds] of Object.entries(CATEGORY_QUESTIONS)) {
    const maxPossible = questionIds.length * 25;
    let total = 0;
    for (const qid of questionIds) {
      const answerVal = answers[qid] || "";
      if (SCORE_MAP[qid] && SCORE_MAP[qid][answerVal]) {
        total += SCORE_MAP[qid][answerVal];
      }
    }
    categoryScores[category] = Math.round((total / maxPossible) * 100);
  }

  const overall = Math.round(
    Object.values(categoryScores).reduce((a, b) => a + b, 0) /
      Object.keys(categoryScores).length
  );

  return { overall, categoryScores };
}

function getFallbackResponse(overall, categoryScores) {
  const entries = Object.entries(categoryScores);
  const weakest = entries.reduce((min, e) => (e[1] < min[1] ? e : min));
  const strongest = entries.reduce((max, e) => (e[1] > max[1] ? e : max));

  return {
    strengths: [
      `Your strongest area is ${strongest[0]} with a score of ${strongest[1]}/100, indicating solid preparation in this domain.`,
      "You've taken the initiative to validate your idea through this assessment, which puts you ahead of most first-time founders.",
      "Completing a structured evaluation shows discipline and willingness to face hard truths about your venture.",
    ],
    risks: [
      `Your weakest area is ${weakest[0]} at ${weakest[1]}/100. This needs immediate attention before moving forward.`,
      "Your overall score suggests gaps in your preparation. Address the lowest-scoring categories first.",
      "Without strengthening your weak areas, you risk joining the 90% of startups that fail in their first year.",
    ],
    competitor_analysis: {
      direct:
        "Based on your assessment, further competitive research is needed. Map out at least 5 direct competitors, analyze their pricing, features, and customer reviews.",
      indirect:
        "Don't forget about indirect competitors — existing workflows, spreadsheets, or manual processes. These are often harder to displace than direct competitors.",
    },
    action_plan: [
      {
        week: "Week 1",
        title: `Fix ${weakest[0]}`,
        tasks: `Dedicate this week to addressing your lowest score: ${weakest[0]}. Conduct research, talk to 5 potential users, and document findings.`,
      },
      {
        week: "Week 2",
        title: "Customer Discovery",
        tasks:
          "Schedule and complete at least 10 customer interviews. Focus on understanding their pain points, not pitching your solution.",
      },
      {
        week: "Week 3",
        title: "Competitive Analysis",
        tasks:
          "Create a detailed competitive landscape. Test competitor products. Identify exactly where you'll differentiate.",
      },
      {
        week: "Week 4",
        title: "Validate & Decide",
        tasks:
          "Compile all findings. Update your business model based on real data. Make a go/no-go decision based on evidence.",
      },
    ],
  };
}

export async function POST(request) {
  try {
    const data = await request.json();
    const answers = data.answers || {};

    // Step A: Calculate hard scores
    const { overall, categoryScores } = calculateScores(answers);

    // Step B: Try Gemini
    let aiResponse = null;
    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey) {
      try {
        const textAnswers = {};
        for (const key of [
          "problem_desc",
          "existing_solutions",
          "interview_insights",
          "differentiator",
          "pricing_validation",
          "why_you",
        ]) {
          if (answers[key]) textAnswers[key] = answers[key];
        }

        const prompt = `You are a harsh but constructive startup evaluator with decades of VC experience.

A founder completed a validation assessment. Results:

## HARD SCORES
- Overall: ${overall}/100
- Breakdown: ${JSON.stringify(categoryScores)}

## TEXT RESPONSES
${JSON.stringify(textAnswers, null, 2)}

Generate analysis as VALID JSON:
{
  "strengths": ["strength1", "strength2", "strength3"],
  "risks": ["risk1", "risk2", "risk3"],
  "competitor_analysis": {"direct": "...", "indirect": "..."},
  "action_plan": [
    {"week": "Week 1", "title": "...", "tasks": "..."},
    {"week": "Week 2", "title": "...", "tasks": "..."},
    {"week": "Week 3", "title": "...", "tasks": "..."},
    {"week": "Week 4", "title": "...", "tasks": "..."}
  ]
}

Return ONLY valid JSON. No markdown, no code fences.`;

        const geminiRes = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: { temperature: 0.7, maxOutputTokens: 2048 },
            }),
          }
        );

        const geminiData = await geminiRes.json();
        let text =
          geminiData?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "";

        // Clean markdown fences
        if (text.startsWith("```")) {
          const lines = text.split("\n");
          text = lines.slice(1, -1).join("\n");
        }

        aiResponse = JSON.parse(text);
      } catch (e) {
        console.error("Gemini error:", e);
      }
    }

    if (!aiResponse) {
      aiResponse = getFallbackResponse(overall, categoryScores);
    }

    const result = {
      overall_score: overall,
      category_scores: categoryScores,
      ...aiResponse,
    };

    return Response.json(result);
  } catch (e) {
    return Response.json({ error: e.message }, { status: 500 });
  }
}
