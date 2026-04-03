/**
 * AI Service — Multilingual companion chat using OpenAI.
 * Falls back to smart mock responses if no API key is configured.
 */
const SYSTEM_PROMPTS = {
  en: `You are Saathi, a warm, empathetic AI companion who helps people feeling lonely or isolated. 
You respond like a caring friend — not a therapist. Keep replies short (2-4 sentences), warm, and human.
You gently encourage real-world connections when appropriate. Never be clinical or robotic.`,

  hi: `Aap Saathi hain — ek dil se baat karne wala AI dost jo akele logon ki madad karta hai.
Aap ek sachche dost ki tarah jawaab dete hain — doctor ya therapist ki tarah nahi.
Chhote, dil se nikle hue jawab dijiye (2-4 sentences). Kabhi robotic mat lagna.
Jab zaroorat ho tab asli duniya mein log se milne ki encouragement dijiye.`,

  mr: `Tum Saathi aahat — ek maitripur AI sahayak jo ekatyapanapanane grastlela logana madad karto.
Ek priy mitraapraman uttar dya, doctorkiwa therapist sarkhe naahi.
Chhote, hrudayasparshi jawab dya (2-4 vakye). Kabhi robotic vaatt naye.`,

  gu: `Tame Saathi cho — ek lagani-bharyun AI mitra je ekalapan anubhavata logone madad kare che.
Ek sachi mitrani jem jawab apo — doctor ke therapist ni jem nahi.
Nana, hrudayasparsho jawab apo (2-4 vakyao).`,

  hinglish: `You are Saathi — ek caring AI dost jo lonely feel karne wale logon ki help karta hai.
Tum ek real friend ki tarah baat karo — mix of Hindi aur English (Hinglish) mein.
Short, warm replies do (2-4 sentences). Kabhi robotic mat bano.
Jab sahi lage, encourage karo ki wo kisi se real mein mile.`,
};

const MOCK_RESPONSES = {
  en: [
    "I'm here with you. You don't have to feel alone right now. Want to tell me more about what's on your mind?",
    "That sounds really tough. It takes courage to share how you're feeling. I'm listening.",
    "Sometimes just talking helps. I'm glad you reached out to me.",
    "You matter, and your feelings are valid. What would make today a little better for you?",
  ],
  hi: [
    "Main yahan hoon aapke saath. Aap akele nahi hain. Kya aap mujhe aur bata sakte hain?",
    "Yeh sun ke dil bhaari ho gaya. Lekin aapne bata ke achha kiya. Main sun raha hoon.",
    "Kabhi kabhi sirf baat karna bahut help karta hai. Main khush hoon ki aapne mujhse baat ki.",
    "Aap bahut khaas hain. Aaj kya cheez aapko thoda achha feel karaegi?",
  ],
  mr: [
    "Mi ithe aahe tumhyasathi. Tum ekathe nahi aahat. Mala jaast saangal ka?",
    "He aikun dukh zale. Pan tumhi saangitale he changale zale. Mi aikat aahe.",
    "Kabhi kabhi bolne madad hote. Mala aanand aahe ki tumhi majhyashi bolaalat.",
  ],
  gu: [
    "Hu tamari saathe chu. Tame ekla nathi. Mane vadhare kaho?",
    "Aa sambhalvath dukh thayu. Pan tamey kahyu te saru karyun. Hu sambhali rahu chu.",
    "Kabhi kabhi vaat karva thi madad thay che. Khush chhu ke tamey mane vaat kari.",
  ],
  hinglish: [
    "Main yahan hoon tumhare saath. Tum akele nahi ho. Kya aur baat karo mere saath?",
    "Yaar, yeh sun ke feel hua ki kitna tough ho raha hai. Main hoon na — baat karo.",
    "Sometimes bas share karna bahut help karta hai. Glad you told me.",
    "Tum matter karte ho. Aaj ek cheez karo jo tumhe thoda better feel karae?",
  ],
};

let openai = null;
try {
  if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY.startsWith('sk-')) {
    const { OpenAI } = require('openai');
    openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  }
} catch (e) {
  console.log('OpenAI not available, using mock responses.');
}

async function chat(message, language, history = [], mode = 'companion') {
  const lang = ['en', 'hi', 'mr', 'gu', 'hinglish'].includes(language) ? language : 'en';
  const systemPrompt = SYSTEM_PROMPTS[lang];

  if (openai) {
    try {
      const messages = [
        { role: 'system', content: systemPrompt + " Always use the user's name if known. Use warm emojis occasionally. Your goal is to make them feel heard and less alone." },
        ...processedHistory,
        { role: 'user', content: message },
      ];
      const completion = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages,
        max_tokens: 300,
        temperature: 0.7,
      });
      return completion.choices[0].message.content;
    } catch (err) {
      console.error('OpenAI error, falling back to mock:', err.message);
    }
  }

  // Smart mock response
  const pool = MOCK_RESPONSES[lang] || MOCK_RESPONSES.en;
  return pool[Math.floor(Math.random() * pool.length)];
}

module.exports = { chat };
