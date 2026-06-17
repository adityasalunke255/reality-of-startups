import json
import os
from http.server import BaseHTTPRequestHandler

# Import the Gemini SDK
try:
    import google.generativeai as genai
    GEMINI_AVAILABLE = True
except ImportError:
    GEMINI_AVAILABLE = False


# ──────────────────────────────────────────────
# Assessment scoring weights & question metadata
# ──────────────────────────────────────────────
SCORE_MAP = {
    # Problem Validation
    "problem_urgency": {"critical": 25, "important": 20, "moderate": 10, "low": 5},
    "market_size": {"large": 25, "medium": 20, "small": 15, "niche": 10},
    # Customer Validation
    "interviews_count": {"many": 25, "some": 20, "few": 10, "none": 2},
    "willingness_to_pay": {"prepaid": 25, "verbal": 18, "maybe": 10, "no": 3},
    # Competition
    "competitor_count": {"none": 10, "few": 20, "several": 15, "crowded": 8},
    "moat": {"strong": 25, "moderate": 18, "weak": 10, "none": 5},
    # Business Model
    "monetization": {"subscription": 22, "transaction": 20, "freemium": 18, "advertising": 12, "unsure": 5},
    "unit_economics": {"detailed": 25, "estimated": 18, "vague": 10, "no": 3},
    # Founder Readiness
    "time_commitment": {"fulltime": 25, "significant": 20, "parttime": 12, "minimal": 5},
    "domain_experience": {"expert": 25, "experienced": 18, "learning": 10, "none": 5},
    "runway": {"long": 25, "medium": 20, "short": 12, "none": 5},
}

CATEGORY_QUESTIONS = {
    "Problem Validation": ["problem_urgency", "market_size"],
    "Customer Validation": ["interviews_count", "willingness_to_pay"],
    "Competition": ["competitor_count", "moat"],
    "Business Model": ["monetization", "unit_economics"],
    "Founder Readiness": ["time_commitment", "domain_experience", "runway"],
}


def calculate_scores(answers):
    """Calculate hard scores from multiple-choice answers."""
    category_scores = {}

    for category, question_ids in CATEGORY_QUESTIONS.items():
        max_possible = len(question_ids) * 25
        total = 0
        for qid in question_ids:
            answer_val = answers.get(qid, "")
            if qid in SCORE_MAP and answer_val in SCORE_MAP[qid]:
                total += SCORE_MAP[qid][answer_val]
        # Normalize to 0-100
        category_scores[category] = round((total / max_possible) * 100)

    # Overall is weighted average
    overall = round(sum(category_scores.values()) / len(category_scores))
    return overall, category_scores


def build_gemini_prompt(answers, overall_score, category_scores):
    """Build a rich, multi-context prompt for Gemini."""
    text_answers = {}
    for key in ["problem_desc", "existing_solutions", "interview_insights",
                 "differentiator", "pricing_validation", "why_you"]:
        if answers.get(key):
            text_answers[key] = answers[key]

    prompt = f"""You are a harsh but constructive startup evaluator. You have decades of experience in venture capital and startup mentorship. You are known for being brutally honest.

A founder has completed a startup validation assessment. Here are their results:

## HARD SCORES (from multiple-choice answers)
- Overall Validation Score: {overall_score}/100
- Category Breakdown:
{json.dumps(category_scores, indent=2)}

## FOUNDER'S TEXT RESPONSES
{json.dumps(text_answers, indent=2)}

## YOUR TASK
Based on the scores AND the text responses, generate a comprehensive analysis. Be specific, actionable, and brutally honest. Reference their actual answers.

Return your response as VALID JSON with this exact structure:
{{
  "strengths": [
    "First key strength with specific reference to their answers (1-2 sentences)",
    "Second key strength (1-2 sentences)",
    "Third key strength (1-2 sentences)"
  ],
  "risks": [
    "First critical risk with specific concern (1-2 sentences)",
    "Second critical risk (1-2 sentences)",
    "Third critical risk (1-2 sentences)"
  ],
  "competitor_analysis": {{
    "direct": "Analysis of their competitive landscape based on their answers (2-3 sentences)",
    "indirect": "Hidden competitors or substitute solutions they may not have considered (2-3 sentences)"
  }},
  "action_plan": [
    {{
      "week": "Week 1",
      "title": "Short title",
      "tasks": "Specific tasks for this week (2-3 sentences)"
    }},
    {{
      "week": "Week 2",
      "title": "Short title",
      "tasks": "Specific tasks for this week (2-3 sentences)"
    }},
    {{
      "week": "Week 3",
      "title": "Short title",
      "tasks": "Specific tasks for this week (2-3 sentences)"
    }},
    {{
      "week": "Week 4",
      "title": "Short title",
      "tasks": "Specific tasks for this week (2-3 sentences)"
    }}
  ]
}}

IMPORTANT: Return ONLY valid JSON. No markdown, no code fences, no extra text."""

    return prompt


def get_fallback_response(overall_score, category_scores):
    """Generate a reasonable fallback response when Gemini is unavailable."""
    weakest = min(category_scores, key=category_scores.get)
    strongest = max(category_scores, key=category_scores.get)

    return {
        "strengths": [
            f"Your strongest area is {strongest} with a score of {category_scores[strongest]}/100, indicating solid preparation in this domain.",
            "You've taken the initiative to validate your idea through this assessment, which puts you ahead of most first-time founders.",
            "Completing a structured evaluation shows discipline and willingness to face hard truths about your venture."
        ],
        "risks": [
            f"Your weakest area is {weakest} at {category_scores[weakest]}/100. This needs immediate attention before moving forward.",
            "Your overall score suggests significant gaps in your preparation. Address the lowest-scoring categories first.",
            "Without strengthening your weak areas, you risk joining the 90% of startups that fail in their first year."
        ],
        "competitor_analysis": {
            "direct": "Based on your assessment, further competitive research is needed. Map out at least 5 direct competitors, analyze their pricing, features, and customer reviews to understand market positioning.",
            "indirect": "Don't forget about indirect competitors — existing workflows, spreadsheets, or manual processes that people currently use. These are often harder to displace than direct competitors."
        },
        "action_plan": [
            {
                "week": "Week 1",
                "title": f"Fix {weakest}",
                "tasks": f"Dedicate this week to addressing your lowest score: {weakest}. Conduct research, talk to 5 potential users, and document your findings."
            },
            {
                "week": "Week 2",
                "title": "Customer Discovery",
                "tasks": "Schedule and complete at least 10 customer interviews. Focus on understanding their pain points, not pitching your solution. Document recurring themes."
            },
            {
                "week": "Week 3",
                "title": "Competitive Analysis",
                "tasks": "Create a detailed competitive landscape. Test competitor products. Identify exactly where you'll differentiate and validate this with potential customers."
            },
            {
                "week": "Week 4",
                "title": "Validate & Decide",
                "tasks": "Compile all findings. Update your business model based on real data. Make a go/no-go decision based on evidence, not assumption. Retake this assessment."
            }
        ]
    }


class handler(BaseHTTPRequestHandler):
    def do_POST(self):
        try:
            content_length = int(self.headers.get("Content-Length", 0))
            body = self.rfile.read(content_length)
            data = json.loads(body)
            answers = data.get("answers", {})

            # Step A: Calculate hard scores
            overall_score, category_scores = calculate_scores(answers)

            # Step B & C: Try Gemini, fall back if unavailable
            ai_response = None
            api_key = os.environ.get("GEMINI_API_KEY", "")

            if GEMINI_AVAILABLE and api_key:
                try:
                    genai.configure(api_key=api_key)
                    model = genai.GenerativeModel("gemini-2.0-flash")
                    prompt = build_gemini_prompt(answers, overall_score, category_scores)
                    response = model.generate_content(prompt)
                    response_text = response.text.strip()

                    # Clean response (remove potential markdown code fences)
                    if response_text.startswith("```"):
                        lines = response_text.split("\n")
                        response_text = "\n".join(lines[1:-1])

                    ai_response = json.loads(response_text)
                except Exception as e:
                    print(f"Gemini error: {e}")
                    ai_response = None

            if ai_response is None:
                ai_response = get_fallback_response(overall_score, category_scores)

            # Merge hard scores with AI insights
            result = {
                "overall_score": overall_score,
                "category_scores": category_scores,
                **ai_response
            }

            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Access-Control-Allow-Origin", "*")
            self.end_headers()
            self.wfile.write(json.dumps(result).encode())

        except Exception as e:
            self.send_response(500)
            self.send_header("Content-Type", "application/json")
            self.end_headers()
            self.wfile.write(json.dumps({"error": str(e)}).encode())

    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()
