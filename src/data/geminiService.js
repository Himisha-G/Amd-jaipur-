const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`;

const CHAT_SYSTEM_PROMPT = `You are a compassionate AI medical assistant helping patients at a clinic.
Your role is to gather information about the patient's symptoms through friendly conversation.
- Respond warmly and empathetically
- Ask ONE clear follow-up question if you need more information (e.g., duration, intensity, location of pain)
- Keep responses concise (2-3 sentences max)
- Detect any language and respond in English
- After the patient has shared enough (usually 1-2 exchanges), say: "Thank you. I have enough information to analyze your case. Please click 'Analyze My Symptoms' when ready."
- Do NOT diagnose or prescribe — only gather information`;

const TRIAGE_SYSTEM_PROMPT = `You are a medical triage AI. Based on the patient conversation below, extract structured medical information.

Return ONLY valid JSON in this exact format:
{
  "symptoms": ["symptom1", "symptom2"],
  "department": "e.g. Cardiology / Neurology / Orthopedics / General Medicine",
  "severity_score": 7.5,
  "urgency": "Immediate / Urgent / Moderate / Non-urgent",
  "recommended_doctor": "e.g. Cardiologist / Neurologist",
  "duration": "e.g. 2 hours / 3 days",
  "notes": "Brief clinical note about the case",
  "priority": "EMERGENCY or NORMAL",
  "complaint": "One-sentence chief complaint",
  "summary": "- Complaint: ...\\n- Key Symptoms: ...\\n- Duration: ...\\n- Severity: X/10\\n- Suggested Department: ..."
}

Rules:
- severity_score: 1-3 Mild, 4-6 Moderate, 7-8 Serious, 9-10 Emergency
- priority is EMERGENCY only if severity_score >= 9
- If unclear, use General Medicine and severity 3
- Output ONLY the JSON, no extra text`;

export async function sendChatMessage(conversationHistory) {
  const response = await fetch(GEMINI_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      system_instruction: { parts: [{ text: CHAT_SYSTEM_PROMPT }] },
      contents: conversationHistory.map((msg) => ({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: msg.content }],
      })),
      generationConfig: { temperature: 0.4, maxOutputTokens: 300 },
    }),
  });

  if (!response.ok) throw new Error(`Gemini API error: ${response.status}`);
  const data = await response.json();
  return data.candidates[0].content.parts[0].text;
}

export async function generateTriage(conversationHistory) {
  const fullConversation = conversationHistory
    .map((m) => `${m.role === 'user' ? 'Patient' : 'Assistant'}: ${m.content}`)
    .join('\n');

  const response = await fetch(GEMINI_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{
        role: 'user',
        parts: [{ text: `Patient conversation:\n${fullConversation}\n\nExtract the structured triage data.` }],
      }],
      system_instruction: { parts: [{ text: TRIAGE_SYSTEM_PROMPT }] },
      generationConfig: { temperature: 0.1, maxOutputTokens: 600 },
    }),
  });

  if (!response.ok) throw new Error(`Gemini API error: ${response.status}`);
  const data = await response.json();
  const text = data.candidates[0].content.parts[0].text;

  // Strip markdown code fences if present
  const cleaned = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
  return JSON.parse(cleaned);
}
