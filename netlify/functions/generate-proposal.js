export async function handler(event) {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method not allowed' }),
    };
  }

  const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
  if (!OPENAI_API_KEY) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'OpenAI API key not configured' }),
    };
  }

  const { jobTitle, jobDescription } = JSON.parse(event.body || '{}');
  if (!jobTitle || !jobDescription) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: 'Missing jobTitle or jobDescription' }),
    };
  }

  const prompt = `You are an agency proposal writer for Upwork. Create a persuasive, concise proposal for this job: ${jobTitle}. Include why this client should hire the team, relevant experience, a pricing range, a custom question, and a follow-up call suggestion. Job details: ${jobDescription}`;

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [{ role: 'system', content: 'You are a senior Upwork proposal assistant.' }, { role: 'user', content: prompt }],
        max_tokens: 650,
        temperature: 0.9,
      }),
    });

    const data = await response.json();
    const proposal = data.choices?.[0]?.message?.content ?? 'Unable to generate proposal at this time.';

    return {
      statusCode: 200,
      body: JSON.stringify({ proposal }),
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message ?? 'OpenAI request failed' }),
    };
  }
}
