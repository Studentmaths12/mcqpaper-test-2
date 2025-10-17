import fetch from "node-fetch";

export async function aiMarking(answer: string, rubric: string) {
  const OPENAI_KEY = process.env.OPENAI_API_KEY;
  if (!OPENAI_KEY) throw new Error("OPENAI_API_KEY not set");

  // Example using OpenAI completions (pseudo - update for actual API)
  const prompt = `Mark the student's answer against the rubric. Provide score out of 10 and brief feedback.\n\nRubric:\n${rubric}\n\nAnswer:\n${answer}`;
  const res = await fetch("https://api.openai.com/v1/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${OPENAI_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "text-davinci-003",
      prompt,
      max_tokens: 200
    })
  });
  const data = await res.json();
  // Parse result for a score (this is simplistic)
  const text = data.choices?.[0]?.text || "";
  // Try to extract a number from response
  const match = text.match(/(\d{1,3})/);
  const score = match ? parseInt(match[1], 10) : 0;
  return { score, feedback: text.trim() };
}