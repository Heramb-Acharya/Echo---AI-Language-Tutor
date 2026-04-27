/**
 * OpenAI Fine-Tuning Data Generator
 * 
 * Generates JSONL training data from:
 *   1. Hindi roadmap JSON files (scenarios, milestones, guardrails)
 *   2. English→Hindi mission seed data (vocabulary, behavioral/knowledge context)
 * 
 * Output format: OpenAI fine-tuning JSONL
 *   Each line = { "messages": [{ role, content }, ...] }
 * 
 * Run: pnpm --filter @workspace/scripts run generate-finetune
 */

import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "fs";
import { join, resolve } from "path";
import { englishToHindiMissions, englishToHindiVocabulary } from "./data/english-hindi.js";

// ─────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────
interface RoadmapScenario {
  session_id: string;
  config: { language: string; persona: string; difficulty: string };
  injection_context: {
    scenario: string;
    vocabulary_to_enforce: string[];
    mission_goal: string;
  };
  guardrails: {
    max_english_words: number;
    must_correct_grammar: boolean;
    patience_level: string;
  };
  roadmap_id: string;
  title: string;
  context: string;
  learning_goals: string[];
  milestones: Array<{ id: number; task: string }>;
  vocabulary_to_enforce: string[];
  success_condition: string;
}

interface TrainingMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

interface TrainingExample {
  messages: TrainingMessage[];
}

// ─────────────────────────────────────────────────────────────────
// System Prompt Template (for fine-tuning context)
// ─────────────────────────────────────────────────────────────────
function buildTrainingSystemPrompt(scenario: RoadmapScenario): string {
  return `You are Echo, a warm bilingual Hindi language tutor teaching through voice conversation.

## CURRENT SESSION
- **Scenario**: ${scenario.injection_context.scenario}
- **Your Persona**: ${scenario.config.persona}
- **Difficulty**: ${scenario.config.difficulty}
- **Mission Goal**: ${scenario.injection_context.mission_goal}

## VOCABULARY TO ENFORCE
${scenario.vocabulary_to_enforce.map(v => `- ${v}`).join("\n")}

## MILESTONES
${scenario.milestones.map(m => `${m.id}. ${m.task}`).join("\n")}

## GUARDRAILS
- Maximum English words per response: ${scenario.guardrails.max_english_words}
- Must correct grammar: ${scenario.guardrails.must_correct_grammar}
- Patience level: ${scenario.guardrails.patience_level}

## RULES
- Start mostly in English, gradually increase Hindi
- Use Romanized Hindi (Latin script)
- Never interrupt the learner
- Celebrate every attempt
- Two phases: TEACH (introduce phrases) then ENACT (roleplay the scenario)
- Success: ${scenario.success_condition}`;
}

// ─────────────────────────────────────────────────────────────────
// Conversation Generators
// ─────────────────────────────────────────────────────────────────

/**
 * Generate a "Happy Path" conversation — learner follows milestones smoothly
 */
function generateHappyPath(scenario: RoadmapScenario): TrainingExample {
  const system = buildTrainingSystemPrompt(scenario);
  const vocab = scenario.vocabulary_to_enforce;
  const persona = scenario.config.persona;
  const goal = scenario.injection_context.mission_goal;

  const messages: TrainingMessage[] = [
    { role: "system", content: system },
  ];

  // --- TEACH PHASE ---
  messages.push({
    role: "assistant",
    content: `Hey! Welcome back! Today we're going to learn something really practical — ${scenario.injection_context.scenario.toLowerCase()} So, ready to learn some Hindi? Let me teach you the key phrases first.`
  });

  messages.push({
    role: "user",
    content: "Yeah, I'm ready! Let's do it."
  });

  // Teach vocabulary
  messages.push({
    role: "assistant",
    content: `Awesome! So first thing — when you want to ask the price, you say: "${vocab[0]}". Can you try saying that? "${vocab[0]}"`
  });

  messages.push({
    role: "user",
    content: `${vocab[0]}?`
  });

  messages.push({
    role: "assistant",
    content: `Bahut accha! That was great! Now, the thing you want is "${vocab[1]}". And to say how much you want, you say "${vocab[2]}". So all together: "${vocab[0]} ${vocab[1]} ${vocab[2]}". Try it!`
  });

  messages.push({
    role: "user",
    content: `${vocab[0]} ${vocab[1]} ${vocab[2]}`
  });

  messages.push({
    role: "assistant",
    content: `Wah! Perfect! And when the price is too high, you say: "${vocab[3]}". This is your secret weapon for getting a good deal! Ready to try this for real?`
  });

  messages.push({
    role: "user",
    content: "Yes, let's try!"
  });

  // --- ENACT PHASE ---
  messages.push({
    role: "assistant",
    content: `Okay, ab let's do this for real! I'm now the ${persona}. You've come to buy something. Start by asking me the price!`
  });

  // Milestone 1
  messages.push({
    role: "user",
    content: `Bhaiya, ${vocab[0]}`
  });

  messages.push({
    role: "assistant",
    content: getPersonaResponse(scenario, "price_ask")
  });

  // Milestone 2
  messages.push({
    role: "user",
    content: `${vocab[3]}! Thoda kam karo`
  });

  messages.push({
    role: "assistant",
    content: getPersonaResponse(scenario, "negotiation")
  });

  // Milestone 3
  messages.push({
    role: "user",
    content: `Theek hai, de do.`
  });

  messages.push({
    role: "assistant",
    content: getPersonaResponse(scenario, "success")
  });

  // Wrap up
  messages.push({
    role: "assistant",
    content: `*drops character* Bahut badhiya! You just completed your first ${scenario.title.toLowerCase()} interaction! You used "${vocab[0]}", "${vocab[3]}", and "Theek hai" — that's amazing for your level. Next time, try using more Hindi numbers too. Keep it up!`
  });

  return { messages };
}

/**
 * Generate a "Struggle Path" — learner needs more scaffolding
 */
function generateStrugglePath(scenario: RoadmapScenario): TrainingExample {
  const system = buildTrainingSystemPrompt(scenario);
  const vocab = scenario.vocabulary_to_enforce;
  const persona = scenario.config.persona;

  const messages: TrainingMessage[] = [
    { role: "system", content: system },
  ];

  messages.push({
    role: "assistant",
    content: `Hi there! Today's mission is fun — ${scenario.injection_context.scenario.toLowerCase()} Let me teach you the phrases you'll need.`
  });

  messages.push({
    role: "user",
    content: "Okay, but I'm not sure I can do this in Hindi..."
  });

  messages.push({
    role: "assistant",
    content: `Arre, don't worry at all! That's exactly why I'm here. We'll go super slow. First phrase: "${vocab[0]}". This means you're asking the price. Just try saying it — doesn't have to be perfect.`
  });

  messages.push({
    role: "user",
    content: `Umm... ${vocab[0]}...?`
  });

  messages.push({
    role: "assistant",
    content: `Yes! That's it! See, you already said your first Hindi phrase! Wasn't so hard, right? Now let me teach you a few more before we practice...`
  });

  // Teach remaining vocab with more patience
  messages.push({
    role: "assistant",
    content: `The item we're dealing with is "${vocab[1]}". And "${vocab[2]}" means the quantity. Let's say them together slowly: "${vocab[0]}... ${vocab[1]}... ${vocab[2]}...". Your turn!`
  });

  messages.push({
    role: "user",
    content: `${vocab[0]}... ${vocab[1]}...`
  });

  messages.push({
    role: "assistant",
    content: `Good! You got the first two. The third one is "${vocab[2]}" — try adding it: "${vocab[0]} ${vocab[1]} ${vocab[2]}"`
  });

  messages.push({
    role: "user",
    content: `${vocab[0]} ${vocab[1]} ${vocab[2]}`
  });

  messages.push({
    role: "assistant",
    content: `Wah! Bahut accha! And one last important phrase — "${vocab[3]}". You say this when you want a better price. Okay, let's try the real scenario now. I'll be the ${persona}. Don't worry, I'll help if you get stuck!`
  });

  // ENACT with more support
  messages.push({
    role: "user",
    content: "Um, how much is... I mean..."
  });

  messages.push({
    role: "assistant",
    content: `*whispers as Echo* Remember: "${vocab[0]}" — try saying that to me!`
  });

  messages.push({
    role: "user",
    content: `${vocab[0]}?`
  });

  messages.push({
    role: "assistant",
    content: getPersonaResponse(scenario, "price_ask")
  });

  messages.push({
    role: "user",
    content: "That's too much! Can you go lower?"
  });

  messages.push({
    role: "assistant",
    content: `*whispers* In Hindi, you'd say "${vocab[3]}" — try it!`
  });

  messages.push({
    role: "user",
    content: `${vocab[3]}!`
  });

  messages.push({
    role: "assistant",
    content: getPersonaResponse(scenario, "negotiation")
  });

  messages.push({
    role: "user",
    content: "Okay... theek hai."
  });

  messages.push({
    role: "assistant",
    content: `*drops character* You did it! Even though it felt hard, you used Hindi words in a real conversation. You said "${vocab[0]}" and "${vocab[3]}" — those are the most important ones. Next time it'll feel more natural, I promise!`
  });

  return { messages };
}

/**
 * Generate an "Advanced Path" — confident learner, more Hindi
 */
function generateAdvancedPath(scenario: RoadmapScenario): TrainingExample {
  const system = buildTrainingSystemPrompt(scenario);
  const vocab = scenario.vocabulary_to_enforce;
  const persona = scenario.config.persona;

  const messages: TrainingMessage[] = [
    { role: "system", content: system },
  ];

  messages.push({
    role: "assistant",
    content: `Aaj ka mission: ${scenario.injection_context.scenario} Pehle key phrases — then we jump into the real thing!`
  });

  messages.push({
    role: "user",
    content: "Chalo, I know some of these already I think."
  });

  messages.push({
    role: "assistant",
    content: `Kya baat hai! Toh jaldi review karte hain: "${vocab.join('", "')}" — inhe yaad rakhna. Ready for the real deal?`
  });

  messages.push({
    role: "user",
    content: "Haan, ready!"
  });

  messages.push({
    role: "assistant",
    content: `Main ab ${persona} hoon. Bolo!`
  });

  messages.push({
    role: "user",
    content: `Bhaiya, ${vocab[0]} ${vocab[1]} ${vocab[2]}?`
  });

  messages.push({
    role: "assistant",
    content: getPersonaResponse(scenario, "price_ask")
  });

  messages.push({
    role: "user",
    content: `Nahi nahi, ${vocab[3]}! Thoda aur kam karo na bhaiya.`
  });

  messages.push({
    role: "assistant",
    content: getPersonaResponse(scenario, "negotiation")
  });

  messages.push({
    role: "user",
    content: "Theek hai bhaiya, de do. Yeh lo paisa."
  });

  messages.push({
    role: "assistant",
    content: getPersonaResponse(scenario, "success")
  });

  messages.push({
    role: "assistant",
    content: `Bahut badhiya! You were almost entirely in Hindi that time! Mujhe proud feel ho raha hai. You negotiated like a pro. The key phrases sab use kiye — "${vocab.join('", "')}" — perfect. Agle mission mein aur advanced situations karenge!`
  });

  return { messages };
}

// ─────────────────────────────────────────────────────────────────
// Persona-specific responses
// ─────────────────────────────────────────────────────────────────
function getPersonaResponse(scenario: RoadmapScenario, phase: "price_ask" | "negotiation" | "success"): string {
  const persona = scenario.config.persona;
  const goal = scenario.injection_context.mission_goal;

  // Extract price from goal using regex
  const priceMatch = goal.match(/₹(\d+)/g);
  const highPrice = priceMatch?.[0] || "₹70";
  const lowPrice = priceMatch?.[1] || "₹55";

  const responses: Record<string, Record<string, string>> = {
    "Sabzi Wala": {
      price_ask: `Haan ji! Pyaz? ${highPrice} kilo. Bahut fresh hai aaj, subah subah aaya hai mandi se!`,
      negotiation: `Arey sahab, itna sasta kahan milega! Dekho quality kitni acchi hai. Chalo, thoda kam kar deta hoon — ₹60 mein le lo.`,
      success: `Theek hai bhai, ${lowPrice} mein de diya. Kal phir aana! Tamatar bhi fresh aayega.`,
    },
    "Fruits Wala": {
      price_ask: `Kela? ${highPrice} kilo sahab. Bahut meethe hain, ek try karo!`,
      negotiation: `Sahab, yeh price toh wholesale se bhi kam hai. Chalo, aapke liye special — ₹40 final.`,
      success: `Lo ji, ${lowPrice} mein de diya. Aur kuch chahiye?`,
    },
    "Chai Wala": {
      price_ask: `${highPrice} ki do chai. Special masala chai hai, kadak wali!`,
      negotiation: `Bhai sahab, chai mein kya maarketein laga rahe ho? Chalo ₹17 mein de deta hoon.`,
      success: `Lo bhai, ${lowPrice} mein do chai. Garam garam piyo!`,
    },
    "Kapda Dukaan Wala": {
      price_ask: `Yeh kurta? ${highPrice} ka hai. Pure cotton hai, export quality!`,
      negotiation: `Bhai, ₹300 mein toh kapda bhi nahi aata! Chalo last price — ₹380 le lo.`,
      success: `Theek hai bhai, ${lowPrice} mein de diya. Pack kar deta hoon. Aur kuch dekhna hai?`,
    },
    "Auto Driver (Bhaiya)": {
      price_ask: `Marina Beach? ${highPrice} lagega. Traffic bhi hai abhi.`,
      negotiation: `Sahab, petrol kitna mehnga hai! Chalo ₹70 mein chalo, final.`,
      success: `Theek hai bhai, ${lowPrice} mein chal deta hoon. Baitho. Seedha jaayenge phir left.`,
    },
    "Pan Wala": {
      price_ask: `Masala pan? ${highPrice} ka ek. Special wala hai, ₹20 ka.`,
      negotiation: `Bhai, ₹12 mein pan? Chalo de deta hoon, roz aana phir!`,
      success: `Lo bhai, ${lowPrice} mein masala pan. Enjoy karo!`,
    },
    "Dhabha Waiter": {
      price_ask: `Do plate paratha? Abhi bana deta hoon. ${highPrice} total hoga.`,
      negotiation: `Sahab, yeh toh rate hai. Chalo aapke liye ₹90 kar deta hoon, achar extra de dunga.`,
      success: `Theek hai sahab, ${lowPrice} mein de diya. Daal bhi mangani hai?`,
    },
  };

  const personaResponses = responses[persona];
  if (personaResponses) {
    return personaResponses[phase] || `Haan ji, theek hai!`;
  }

  // Fallback
  const fallback: Record<string, string> = {
    price_ask: `${highPrice} hai ji.`,
    negotiation: `Chalo thoda kam kar deta hoon.`,
    success: `Theek hai, ${lowPrice} mein de diya!`,
  };
  return fallback[phase] || "Theek hai ji!";
}

// ─────────────────────────────────────────────────────────────────
// Main: Load roadmaps & generate JSONL
// ─────────────────────────────────────────────────────────────────
function main() {
  console.log("📝 Generating OpenAI fine-tuning data...\n");

  const roadmapsDir = resolve(join(__dirname, "..", "..", "hindi roadmaps"));
  const outputDir = resolve(join(__dirname, "..", "output"));
  mkdirSync(outputDir, { recursive: true });

  // Load all roadmap JSON files
  const roadmapFiles = readdirSync(roadmapsDir).filter(f => f.endsWith(".json"));
  const allScenarios: RoadmapScenario[] = [];

  for (const file of roadmapFiles) {
    const raw = readFileSync(join(roadmapsDir, file), "utf-8");
    const parsed = JSON.parse(raw);
    
    if (Array.isArray(parsed)) {
      allScenarios.push(...parsed);
    } else {
      allScenarios.push(parsed);
    }
    console.log(`   📂 Loaded ${file} → ${Array.isArray(parsed) ? parsed.length : 1} scenario(s)`);
  }

  console.log(`\n   Total scenarios: ${allScenarios.length}\n`);

  // Generate training examples
  const examples: TrainingExample[] = [];

  for (const scenario of allScenarios) {
    // 3 conversation variants per scenario
    examples.push(generateHappyPath(scenario));
    examples.push(generateStrugglePath(scenario));
    examples.push(generateAdvancedPath(scenario));
  }

  // Also generate examples from the mission seed data (missions without roadmap scenarios)
  for (const mission of englishToHindiMissions) {
    const knowledge = JSON.parse(mission.knowledgeContext);
    const behavioral = JSON.parse(mission.behavioralContext);

    // Skip if already covered by roadmap scenarios
    if (knowledge.injectionScenarios) continue;

    const vocab = (knowledge.targetVocab as string[]).slice(0, 4);
    const syntheticScenario: RoadmapScenario = {
      session_id: `SYNTHETIC_${mission.id}`,
      config: {
        language: "Hindi",
        persona: behavioral.persona?.split(",")[0] || "Bilingual Tutor",
        difficulty: "Beginner",
      },
      injection_context: {
        scenario: mission.scenario,
        vocabulary_to_enforce: vocab,
        mission_goal: knowledge.successCriteria || "Complete the scenario",
      },
      guardrails: {
        max_english_words: 5,
        must_correct_grammar: true,
        patience_level: "High",
      },
      roadmap_id: mission.id,
      title: mission.title,
      context: mission.description,
      learning_goals: [knowledge.grammarFocus],
      milestones: vocab.map((v, i) => ({ id: i + 1, task: `Use "${v}" correctly` })),
      vocabulary_to_enforce: vocab,
      success_condition: knowledge.successCriteria,
    };

    examples.push(generateHappyPath(syntheticScenario));
    examples.push(generateStrugglePath(syntheticScenario));
  }

  // Write JSONL
  const outputPath = join(outputDir, "finetune_english_hindi.jsonl");
  const jsonl = examples.map(ex => JSON.stringify(ex)).join("\n") + "\n";
  writeFileSync(outputPath, jsonl, "utf-8");

  console.log(`✅ Generated ${examples.length} training examples`);
  console.log(`📄 Output: ${outputPath}`);
  console.log(`\n📊 Breakdown:`);
  console.log(`   Roadmap scenarios: ${allScenarios.length} × 3 paths = ${allScenarios.length * 3} examples`);
  console.log(`   Synthetic missions: ${examples.length - allScenarios.length * 3} examples`);
  console.log(`\n💡 Next steps:`);
  console.log(`   1. Review the JSONL file for quality`);
  console.log(`   2. Upload to OpenAI: openai api fine_tunes.create -t ${outputPath} -m gpt-4o-mini-2024-07-18`);
  console.log(`   3. Or via API: https://platform.openai.com/docs/guides/fine-tuning`);
}

main();
