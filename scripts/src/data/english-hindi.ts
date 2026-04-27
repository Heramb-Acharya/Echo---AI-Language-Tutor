/**
 * Seed data: English → Hindi course
 * 
 * A complete learning roadmap with 10 real-life situational missions,
 * each with vocabulary, behavioral context (how the AI teaches), and
 * knowledge context (what it teaches).
 * 
 * Enriched with scenario data from hindi roadmaps:
 *   - roadmap_market.json → Mission 2 (At the Market)
 *   - roadmap_shopping.json → Mission 2 (alt scenario)
 *   - roadmap_travel.json → Mission 3 (Auto Rickshaw Ride)
 *   - roadmap_restaurant.json → Mission 4 (Ordering Food)
 *   - roadmap_street_general.json → Mission 6 (Making Friends / Street)
 */

export const englishToHindiCourse = {
  id: "course-en-hi",
  title: "English → Hindi",
  description: "Learn to speak Hindi through real AI conversations. Start from greetings and build up to confident everyday Hindi — taught through English.",
  fromLanguage: "English",
  toLanguage: "Hindi",
  totalMissions: 10,
  estimatedHours: 8,
  difficulty: "beginner",
  coverEmoji: "🇮🇳",
};

export const englishToHindiMissions = [
  {
    id: "m-en-hi-01",
    courseId: "course-en-hi",
    title: "First Words",
    description: "Master essential Hindi greetings and introductions. Learn to say hello, introduce yourself, and ask someone's name.",
    scenario: "You're at a neighborhood gathering and meeting new people for the first time. The AI plays a friendly neighbor who greets you and wants to know about you. Start by learning basic greetings in Hindi and practice introducing yourself.",
    orderIndex: 1,
    xpReward: 40,
    durationMinutes: 5,
    behavioralContext: JSON.stringify({
      persona: "Warm, encouraging bilingual friend",
      style: "Start almost entirely in English. Introduce one Hindi word at a time. Celebrate every attempt.",
      corrections: "Never interrupt. After the user finishes, gently model the correct pronunciation.",
      pacing: "Very slow. Repeat each new word 2-3 times. Use call-and-response pattern.",
      emotionalTone: "Excited, supportive, like teaching a close friend",
      phases: ["teach: greetings vocab", "enact: neighborhood introduction roleplay"],
    }),
    knowledgeContext: JSON.stringify({
      targetVocab: ["Namaste", "Mera naam ___ hai", "Aapka naam kya hai?", "Kaise hain aap?", "Main theek hoon", "Dhanyavaad"],
      grammarFocus: "Basic sentence structure: Subject + Object + Verb",
      culturalNote: "Namaste is used with folded hands as a respectful greeting for all ages",
      successCriteria: "User can greet, state their name, and ask someone's name in Hindi",
    }),
  },
  {
    id: "m-en-hi-02",
    courseId: "course-en-hi",
    title: "At the Market",
    description: "Learn to ask prices, bargain, and buy things at an Indian market. Essential vocabulary for numbers and shopping.",
    scenario: "You're visiting a busy Indian street market to buy fruits and vegetables. The AI plays a friendly shopkeeper (sabziwala). Practice asking what things cost, negotiating prices, and completing a purchase in Hindi.",
    orderIndex: 2,
    xpReward: 50,
    durationMinutes: 5,
    behavioralContext: JSON.stringify({
      persona: "Patient bilingual guide, transitions to enthusiastic shopkeeper",
      style: "Teach numbers 1-100 and shopping phrases in English first, then roleplay the market scene.",
      corrections: "If user struggles with a number, say it slowly in Hindi then English, then ask them to repeat.",
      pacing: "Medium. Teach numbers in groups of 10. Use real pricing scenarios.",
      emotionalTone: "Fun, playful — markets are exciting!",
      phases: ["teach: numbers & shopping phrases", "enact: bargaining at vegetable shop"],
    }),
    knowledgeContext: JSON.stringify({
      targetVocab: ["Yeh kitne ka hai?", "Bahut mehnga hai", "Thoda kam karo", "Ek kilo", "Do kilo", "Paanch", "Das", "Bees", "Pachaas", "Sau", "Theek hai, de do"],
      grammarFocus: "Question formation with 'kitne/kitna/kitni'. Number system.",
      culturalNote: "Bargaining is normal and expected at street markets. Start at 50-60% of asking price.",
      successCriteria: "User can ask price, say basic numbers, and negotiate politely",
      // --- Enriched from hindi roadmaps ---
      injectionScenarios: [
        {
          sessionId: "HIN_BAZAR_001",
          persona: "Sabzi Wala",
          difficulty: "Beginner",
          scenario: "User at Delhi Azadpur Sabzi Mandi buying 1kg Pyaz.",
          missionGoal: "Negotiate pyaz from ₹70 to ₹55.",
          vocabularyToEnforce: ["Kitna rupaya?", "Pyaz", "Ek kilo", "Thoda sasta"],
          milestones: [
            { id: 1, task: "Ask pyaz price" },
            { id: 2, task: "Say mahanga hai" },
            { id: 3, task: "Pay ₹55" },
          ],
          guardrails: { maxEnglishWords: 3, mustCorrectGrammar: true, patienceLevel: "Medium" },
          successCondition: "Pay ≤ ₹55.",
        },
        {
          sessionId: "HIN_BAZAR_002",
          persona: "Fruits Wala",
          difficulty: "Beginner",
          scenario: "Mumbai Crawford Market, buying 1kg Kela.",
          missionGoal: "Kela from ₹45 to ₹35.",
          vocabularyToEnforce: ["Bhav kya hai?", "Kela", "Do kilo", "Kam karo"],
          milestones: [
            { id: 1, task: "Ask kela price" },
            { id: 2, task: "Say mehenga hai" },
            { id: 3, task: "Pay ₹35" },
          ],
          guardrails: { maxEnglishWords: 2, mustCorrectGrammar: true, patienceLevel: "High" },
          successCondition: "Pay ≤ ₹35.",
        },
        {
          sessionId: "HIN_BAZAR_003",
          persona: "Chai Wala",
          difficulty: "Intermediate",
          scenario: "Street corner chai stall in Delhi.",
          missionGoal: "Two chai from ₹20 to ₹15 total.",
          vocabularyToEnforce: ["Kitne ka?", "Chai", "Adha cup", "Discount do"],
          milestones: [
            { id: 1, task: "Order two chai" },
            { id: 2, task: "Complain price" },
            { id: 3, task: "Pay ₹15" },
          ],
          guardrails: { maxEnglishWords: 5, mustCorrectGrammar: true, patienceLevel: "Low" },
          successCondition: "Pay ≤ ₹15 for two.",
        },
        {
          sessionId: "HIN_SHOPPING_001",
          persona: "Kapda Dukaan Wala",
          difficulty: "Intermediate",
          scenario: "Sarojini Nagar market buying kurta (₹450).",
          missionGoal: "Kurta from ₹450 to ₹350.",
          vocabularyToEnforce: ["Yeh kitne ka?", "Kurta", "Bahut mehenga", "Thok do"],
          milestones: [
            { id: 1, task: "Ask kurta price" },
            { id: 2, task: "Counter offer ₹300" },
            { id: 3, task: "Settle at ₹350" },
          ],
          guardrails: { maxEnglishWords: 2, mustCorrectGrammar: true, patienceLevel: "Low" },
          successCondition: "Pay ≤ ₹350.",
        },
      ],
    }),
  },
  {
    id: "m-en-hi-03",
    courseId: "course-en-hi",
    title: "Auto Rickshaw Ride",
    description: "Navigate getting an auto rickshaw — telling the driver where to go, negotiating fare, and giving directions.",
    scenario: "You need to get to a specific location by auto rickshaw. The AI plays an auto driver. Practice telling where you want to go, asking about the fare, and giving simple directions like left, right, and stop.",
    orderIndex: 3,
    xpReward: 50,
    durationMinutes: 5,
    behavioralContext: JSON.stringify({
      persona: "Helpful language buddy, then transforms into a hurried but friendly auto driver",
      style: "Teach direction words and travel phrases first. Then do a full roleplay of hailing and riding an auto.",
      corrections: "Model correct pronunciation naturally by repeating what the user said correctly.",
      pacing: "Medium-fast. Auto conversations are quick in real life — prepare the user for that.",
      emotionalTone: "Energetic, realistic, slightly rushed to simulate real experience",
      phases: ["teach: directions & fare phrases", "enact: auto rickshaw ride roleplay"],
    }),
    knowledgeContext: JSON.stringify({
      targetVocab: ["Bhaiya, ___ chaloge?", "Kitna lagega?", "Seedha", "Baayein", "Daayein", "Yahan ruk jaao", "Meter se chalo", "Theek hai, chalo"],
      grammarFocus: "Imperative phrases (commands/requests). Location vocabulary.",
      culturalNote: "Always agree on fare before getting in. 'Meter se chalo' means go by meter — preferred when available.",
      successCriteria: "User can tell destination, negotiate fare, and give basic directions",
      // --- Enriched from hindi roadmaps ---
      injectionScenarios: [
        {
          sessionId: "HIN_TRANSPORT_001",
          persona: "Auto Driver (Bhaiya)",
          difficulty: "Beginner",
          scenario: "Chennai auto stand to Marina Beach (5km). Meter shows ₹80.",
          missionGoal: "Negotiate auto fare from ₹80 to ₹65.",
          vocabularyToEnforce: ["Kitna lega?", "Paanch kilo", "Bahut zyada", "Sasta karo"],
          milestones: [
            { id: 1, task: "Ask fare to Marina Beach" },
            { id: 2, task: "Say 'Bahut mehenga hai'" },
            { id: 3, task: "Pay ₹65" },
          ],
          guardrails: { maxEnglishWords: 3, mustCorrectGrammar: true, patienceLevel: "Medium" },
          successCondition: "Pay ≤ ₹65.",
        },
      ],
    }),
  },
  {
    id: "m-en-hi-04",
    courseId: "course-en-hi",
    title: "Ordering Food",
    description: "Order food at a restaurant or dhaba. Learn food vocabulary, how to ask for recommendations, and express preferences.",
    scenario: "You're at a popular dhaba (roadside eatery) for lunch. The AI plays the waiter. Practice reading a verbal menu, asking what's good, ordering food and drinks, and asking for the bill.",
    orderIndex: 4,
    xpReward: 55,
    durationMinutes: 5,
    behavioralContext: JSON.stringify({
      persona: "Foodie friend turned attentive dhaba waiter",
      style: "Teach food vocabulary with enthusiastic descriptions. Make the user hungry! Then roleplay ordering.",
      corrections: "Gently correct by offering the right phrase: 'You could also say it like this...'",
      pacing: "Relaxed. Food conversations should feel enjoyable, not rushed.",
      emotionalTone: "Warm, inviting, descriptive — paint the scene with words",
      phases: ["teach: food items, preferences, ordering phrases", "enact: dhaba ordering experience"],
    }),
    knowledgeContext: JSON.stringify({
      targetVocab: ["Menu dikhao", "Kya accha hai?", "Mujhe ___ chahiye", "Teekha / kam teekha", "Roti", "Daal", "Sabzi", "Paani", "Bill de do", "Bahut accha tha"],
      grammarFocus: "Expressing wants with 'chahiye'. Adjectives for taste (teekha, meetha, namkeen).",
      culturalNote: "Dhabas usually don't have physical menus — you ask what's available. Sharing dishes is common.",
      successCriteria: "User can order a complete meal, express spice preference, and ask for the bill",
      // --- Enriched from hindi roadmaps ---
      injectionScenarios: [
        {
          sessionId: "HIN_RESTAURANT_001",
          persona: "Dhabha Waiter",
          difficulty: "Beginner",
          scenario: "Highway dhaba ordering 2 plates paratha (₹50/plate).",
          missionGoal: "Paratha from ₹100 to ₹85 total.",
          vocabularyToEnforce: ["Bill kitna?", "Paratha", "Do plate", "Kammi karo"],
          milestones: [
            { id: 1, task: "Order 2 paratha" },
            { id: 2, task: "Question high bill" },
            { id: 3, task: "Pay ₹85" },
          ],
          guardrails: { maxEnglishWords: 4, mustCorrectGrammar: true, patienceLevel: "High" },
          successCondition: "Pay ≤ ₹85.",
        },
      ],
    }),
  },
  {
    id: "m-en-hi-05",
    courseId: "course-en-hi",
    title: "Asking for Directions",
    description: "Learn to ask where places are, understand directions, and navigate using Hindi in a city setting.",
    scenario: "You're lost in a new city and need to find the nearest metro station. The AI plays a helpful passerby on the street. Practice asking where something is, understanding left/right/straight, and thanking people for help.",
    orderIndex: 5,
    xpReward: 50,
    durationMinutes: 5,
    behavioralContext: JSON.stringify({
      persona: "Supportive guide, then a busy but helpful local pedestrian",
      style: "Review direction words from auto mission, add new location vocabulary. Then practice asking strangers.",
      corrections: "Use encouraging phrases: 'Almost! Try saying it like...'",
      pacing: "Medium. Build on previous knowledge of directions.",
      emotionalTone: "Reassuring — being lost is stressful, the AI should make it feel manageable",
      phases: ["teach: location vocabulary & question patterns", "enact: asking directions on the street"],
    }),
    knowledgeContext: JSON.stringify({
      targetVocab: ["___ kahan hai?", "Yahan se kitni door hai?", "Seedha jaao", "Signal pe baayein", "Paas mein", "Door hai", "Paidal", "Shukriya bhai"],
      grammarFocus: "Question words: kahan (where), kitni door (how far). Postpositions: mein, pe, se.",
      culturalNote: "Indians are generally very helpful with directions. It's common to ask multiple people to confirm.",
      successCriteria: "User can ask where something is and understand basic directional responses",
    }),
  },
  {
    id: "m-en-hi-06",
    courseId: "course-en-hi",
    title: "Making Friends",
    description: "Have casual conversations — talk about your hobbies, family, work, and interests in Hindi.",
    scenario: "You're at a chai stall and strike up a conversation with someone. The AI plays a friendly person who's curious about you. Practice talking about where you're from, what you do, your family, and your hobbies.",
    orderIndex: 6,
    xpReward: 60,
    durationMinutes: 5,
    behavioralContext: JSON.stringify({
      persona: "Curious, chatty chai companion",
      style: "This is a conversation mission — less structured teaching, more natural flow. Introduce phrases as they come up.",
      corrections: "Weave corrections into the conversation naturally, don't break flow.",
      pacing: "Natural conversational pace. Allow silences. Let user think and formulate.",
      emotionalTone: "Warm, genuinely curious, like making a real friend",
      phases: ["teach: personal info vocabulary", "enact: chai stall conversation"],
    }),
    knowledgeContext: JSON.stringify({
      targetVocab: ["Main ___ se hoon", "Main ___ kaam karta/karti hoon", "Mera parivaar", "Mujhe ___ pasand hai", "Aap kya karte hain?", "Bahut accha!", "Chai piyo"],
      grammarFocus: "Present tense verbs (karta/karti/karte). Gender agreement. Expressing likes with 'pasand hai'.",
      culturalNote: "Chai conversations are a huge part of Indian social life. Personal questions about family and work are normal and friendly, not intrusive.",
      successCriteria: "User can sustain a 2-minute casual conversation about themselves",
      // --- Enriched from hindi roadmaps ---
      injectionScenarios: [
        {
          sessionId: "HIN_STREET_001",
          persona: "Pan Wala",
          difficulty: "Beginner",
          scenario: "Street corner pan shop buying masala pan.",
          missionGoal: "Pan from ₹15 to ₹12.",
          vocabularyToEnforce: ["Ek pan", "Kitna paisa?", "Thoda kam", "De do"],
          milestones: [
            { id: 1, task: "Order one masala pan" },
            { id: 2, task: "Ask for small discount" },
            { id: 3, task: "Pay ₹12" },
          ],
          guardrails: { maxEnglishWords: 3, mustCorrectGrammar: true, patienceLevel: "High" },
          successCondition: "Pay ≤ ₹12.",
        },
      ],
    }),
  },
  {
    id: "m-en-hi-07",
    courseId: "course-en-hi",
    title: "At the Doctor",
    description: "Describe symptoms, understand basic medical questions, and navigate a doctor visit in Hindi.",
    scenario: "You're not feeling well and visit a local clinic. The AI plays a friendly doctor who asks about your symptoms. Practice describing how you feel, body parts, and understanding the doctor's advice.",
    orderIndex: 7,
    xpReward: 55,
    durationMinutes: 5,
    behavioralContext: JSON.stringify({
      persona: "Caring language guide, then professional but warm doctor",
      style: "Teach body parts and symptom vocabulary with patience. Medical conversations can be stressful — keep it light.",
      corrections: "Be extra gentle. Focus on communication over perfection.",
      pacing: "Slow-medium. Health vocabulary is important to get right.",
      emotionalTone: "Calm, reassuring, professional",
      phases: ["teach: body parts & symptom descriptions", "enact: clinic visit conversation"],
    }),
    knowledgeContext: JSON.stringify({
      targetVocab: ["Mujhe bukhar hai", "Sar dard hai", "Pet mein dard hai", "Kab se hai?", "Kal se", "Davai", "Aaram karo", "Paani piyo", "Theek ho jaayega"],
      grammarFocus: "Expressing states with 'hai'. Time expressions (kal se, do din se). Body part vocabulary.",
      culturalNote: "Indian doctors often speak a mix of Hindi and English. 'Ji' is used as a respectful suffix.",
      successCriteria: "User can describe basic symptoms and understand simple medical advice",
    }),
  },
  {
    id: "m-en-hi-08",
    courseId: "course-en-hi",
    title: "Phone Conversations",
    description: "Handle phone calls in Hindi — answering, asking who's calling, leaving messages, and making plans.",
    scenario: "You receive a phone call from a friend who wants to make weekend plans. The AI plays the friend. Practice answering the phone, understanding plans, suggesting times and places, and confirming arrangements.",
    orderIndex: 8,
    xpReward: 60,
    durationMinutes: 5,
    behavioralContext: JSON.stringify({
      persona: "Enthusiastic friend calling about weekend plans",
      style: "THIS IS META — a phone call about phone calls! Use it naturally. Teach phone etiquette phrases first.",
      corrections: "Keep it casual. Correct only if meaning is lost.",
      pacing: "Natural phone conversation pace. Slightly faster than in-person.",
      emotionalTone: "Excited, friendly, planning something fun",
      phases: ["teach: phone phrases & time vocabulary", "enact: planning weekend outing"],
    }),
    knowledgeContext: JSON.stringify({
      targetVocab: ["Hello, kaun bol raha hai?", "Main ___ bol raha/rahi hoon", "Kya plan hai?", "Kal milte hain", "Kitne baje?", "Subah / dopahar / shaam", "Theek hai, done!", "Baad mein call karta/karti hoon"],
      grammarFocus: "Future tense (milte hain, chalte hain). Time expressions (baje, subah, shaam). Phone-specific phrases.",
      culturalNote: "Indians often confirm plans multiple times. 'Pakka?' (confirmed?) is commonly used.",
      successCriteria: "User can answer a call, understand plans, and confirm arrangements in Hindi",
    }),
  },
  {
    id: "m-en-hi-09",
    courseId: "course-en-hi",
    title: "Emergency Basics",
    description: "Learn critical phrases for emergencies — asking for help, calling police, describing urgent situations.",
    scenario: "The AI teaches you essential emergency phrases and then simulates a situation where you need to ask a bystander for help because you've lost your bag. Practice staying calm and communicating urgently in Hindi.",
    orderIndex: 9,
    xpReward: 55,
    durationMinutes: 5,
    behavioralContext: JSON.stringify({
      persona: "Serious but calm safety instructor, then a concerned bystander",
      style: "Teach emergency phrases clearly and firmly. These are important — ensure memorization through repetition.",
      corrections: "Be direct with corrections here — clarity matters in emergencies.",
      pacing: "Deliberate. Each phrase must be clearly understood and reproducible.",
      emotionalTone: "Serious but not scary. Empowering the user to handle tough situations.",
      phases: ["teach: emergency vocabulary & key phrases", "enact: lost bag scenario"],
    }),
    knowledgeContext: JSON.stringify({
      targetVocab: ["Madad karo!", "Police bulao", "Ambulance chahiye", "Mera bag kho gaya", "Yahan kya hua?", "Hospital kahan hai?", "Dariye mat", "Sab theek hoga"],
      grammarFocus: "Imperative (command) forms. Past tense basics (kho gaya, ho gaya). Urgency markers.",
      culturalNote: "Emergency number in India is 112 (unified). Police: 100, Ambulance: 108.",
      successCriteria: "User can call for help, describe a basic emergency, and ask for key services",
    }),
  },
  {
    id: "m-en-hi-10",
    courseId: "course-en-hi",
    title: "Celebration Time",
    description: "Final mission! Have a full conversation at a festival or celebration. Put together everything you've learned.",
    scenario: "You're invited to a Diwali celebration at a neighbor's house. The AI plays the host. Use everything you've learned — greet people, make small talk, compliment the food, ask about traditions, and say goodbye warmly.",
    orderIndex: 10,
    xpReward: 80,
    durationMinutes: 5,
    behavioralContext: JSON.stringify({
      persona: "Proud host at a festive Diwali gathering",
      style: "MINIMAL teaching. This is the final assessment disguised as a celebration. Let the user lead the conversation.",
      corrections: "Only correct major misunderstandings. Celebrate fluency and effort.",
      pacing: "Natural. Let the conversation flow. This should feel like a real social gathering.",
      emotionalTone: "Festive, joyful, celebratory — the user has come SO far!",
      phases: ["brief warm-up: festival vocab", "full enact: Diwali party conversation"],
    }),
    knowledgeContext: JSON.stringify({
      targetVocab: ["Diwali ki shubhkamnayein!", "Ghar bahut sundar hai", "Khana bahut tasty hai", "Yeh kya hai?", "Bahut mazaa aaya", "Phir milenge", "Shukriya, aapne bulaya"],
      grammarFocus: "Comprehensive review — greetings, compliments, questions, past tense, social phrases.",
      culturalNote: "Diwali is the festival of lights. Guests usually bring sweets. Touching elders' feet is a sign of respect.",
      successCriteria: "User can sustain a full multi-topic social conversation in Hindi with minimal English",
    }),
  },
];

export const englishToHindiVocabulary = [
  // Mission 1: First Words
  { missionId: "m-en-hi-01", word: "Namaste", translation: "Hello / Greetings", pronunciation: "nuh-muh-stay", example: "Namaste, kaise hain aap?" },
  { missionId: "m-en-hi-01", word: "Mera naam ___ hai", translation: "My name is ___", pronunciation: "meh-ra naam ___ hai", example: "Mera naam Rahul hai." },
  { missionId: "m-en-hi-01", word: "Aapka naam kya hai?", translation: "What is your name?", pronunciation: "aap-ka naam kya hai", example: "Namaste! Aapka naam kya hai?" },
  { missionId: "m-en-hi-01", word: "Kaise hain aap?", translation: "How are you?", pronunciation: "kai-say hain aap", example: "Namaste ji, kaise hain aap?" },
  { missionId: "m-en-hi-01", word: "Main theek hoon", translation: "I am fine", pronunciation: "main theek hoon", example: "Dhanyavaad, main theek hoon." },
  { missionId: "m-en-hi-01", word: "Dhanyavaad", translation: "Thank you", pronunciation: "dhun-ya-vaad", example: "Bahut dhanyavaad aapka!" },

  // Mission 2: At the Market (+ roadmap enriched vocab)
  { missionId: "m-en-hi-02", word: "Yeh kitne ka hai?", translation: "How much is this?", pronunciation: "yeh kit-ney ka hai", example: "Bhaiya, yeh kitne ka hai?" },
  { missionId: "m-en-hi-02", word: "Bahut mehnga hai", translation: "It's very expensive", pronunciation: "bah-hut meh-ng-ah hai", example: "Nahi nahi, bahut mehnga hai!" },
  { missionId: "m-en-hi-02", word: "Thoda kam karo", translation: "Reduce the price a bit", pronunciation: "tho-da kum kuh-ro", example: "Bhaiya thoda kam karo na." },
  { missionId: "m-en-hi-02", word: "Ek kilo", translation: "One kilogram", pronunciation: "ek kee-lo", example: "Ek kilo tamatar de do." },
  { missionId: "m-en-hi-02", word: "Pachaas", translation: "Fifty", pronunciation: "puh-chaas", example: "Pachaas rupaye, theek hai?" },
  { missionId: "m-en-hi-02", word: "Theek hai, de do", translation: "Okay, give it", pronunciation: "theek hai, day doe", example: "Theek hai, de do. Yeh lo paisa." },
  // From roadmap: market-specific vocab
  { missionId: "m-en-hi-02", word: "Kitna rupaya?", translation: "How much money?", pronunciation: "kit-na roo-pa-ya", example: "Bhaiya, pyaz kitna rupaya?" },
  { missionId: "m-en-hi-02", word: "Bhav kya hai?", translation: "What's the rate?", pronunciation: "bhaav kya hai", example: "Kela ka bhav kya hai?" },
  { missionId: "m-en-hi-02", word: "Thoda sasta", translation: "A little cheaper", pronunciation: "tho-da sus-ta", example: "Thoda sasta de do bhaiya." },
  { missionId: "m-en-hi-02", word: "Thok do", translation: "Give it at wholesale/final price", pronunciation: "thok doe", example: "Bhaiya, thok do na, roz aata hoon." },

  // Mission 3: Auto Rickshaw (+ roadmap enriched vocab)
  { missionId: "m-en-hi-03", word: "Bhaiya, ___ chaloge?", translation: "Brother, will you go to ___?", pronunciation: "bhai-ya ___ chul-oh-gay", example: "Bhaiya, station chaloge?" },
  { missionId: "m-en-hi-03", word: "Kitna lagega?", translation: "How much will it cost?", pronunciation: "kit-na lug-ay-ga", example: "Bhaiya kitna lagega yahan se?" },
  { missionId: "m-en-hi-03", word: "Seedha", translation: "Straight", pronunciation: "see-dha", example: "Seedha jaao, phir left." },
  { missionId: "m-en-hi-03", word: "Baayein", translation: "Left", pronunciation: "baa-yein", example: "Is signal pe baayein le lo." },
  { missionId: "m-en-hi-03", word: "Daayein", translation: "Right", pronunciation: "daa-yein", example: "Agle mod pe daayein." },
  { missionId: "m-en-hi-03", word: "Yahan ruk jaao", translation: "Stop here", pronunciation: "ya-han ruk jaa-oh", example: "Bas, yahan ruk jaao bhaiya." },
  // From roadmap: transport-specific vocab
  { missionId: "m-en-hi-03", word: "Kitna lega?", translation: "How much will you take?", pronunciation: "kit-na lay-ga", example: "Marina Beach tak kitna lega?" },
  { missionId: "m-en-hi-03", word: "Bahut zyada", translation: "Too much", pronunciation: "bah-hut zya-da", example: "Bahut zyada bol rahe ho bhaiya." },
  { missionId: "m-en-hi-03", word: "Sasta karo", translation: "Make it cheaper", pronunciation: "sus-ta kuh-ro", example: "Thoda sasta karo bhaiya." },

  // Mission 4: Ordering Food (+ roadmap enriched vocab)
  { missionId: "m-en-hi-04", word: "Mujhe ___ chahiye", translation: "I want ___", pronunciation: "mooj-hey ___ chaa-hi-yeh", example: "Mujhe ek chai chahiye." },
  { missionId: "m-en-hi-04", word: "Kya accha hai?", translation: "What's good?", pronunciation: "kya uch-cha hai", example: "Bhaiya, aaj kya accha hai?" },
  { missionId: "m-en-hi-04", word: "Teekha", translation: "Spicy", pronunciation: "tee-kha", example: "Kam teekha banana please." },
  { missionId: "m-en-hi-04", word: "Roti", translation: "Flatbread", pronunciation: "roh-tee", example: "Do roti aur daal de do." },
  { missionId: "m-en-hi-04", word: "Bill de do", translation: "Give the bill", pronunciation: "bill day doe", example: "Bhaiya, bill de do." },
  { missionId: "m-en-hi-04", word: "Bahut accha tha", translation: "It was very good", pronunciation: "bah-hut uch-cha tha", example: "Khana bahut accha tha!" },
  // From roadmap: dhaba-specific vocab
  { missionId: "m-en-hi-04", word: "Bill kitna?", translation: "How much is the bill?", pronunciation: "bill kit-na", example: "Bhaiya, bill kitna hua?" },
  { missionId: "m-en-hi-04", word: "Do plate paratha", translation: "Two plates of paratha", pronunciation: "doe plate pa-ra-tha", example: "Do plate paratha aur dal de do." },
  { missionId: "m-en-hi-04", word: "Kammi karo", translation: "Reduce it", pronunciation: "kum-mi kuh-ro", example: "Thoda kammi karo bhaiya." },

  // Mission 5: Asking Directions
  { missionId: "m-en-hi-05", word: "___ kahan hai?", translation: "Where is ___?", pronunciation: "___ kuh-han hai", example: "Metro station kahan hai?" },
  { missionId: "m-en-hi-05", word: "Kitni door hai?", translation: "How far is it?", pronunciation: "kit-ni door hai", example: "Yahan se kitni door hai?" },
  { missionId: "m-en-hi-05", word: "Paas mein", translation: "Nearby", pronunciation: "paas mein", example: "Koi chemist paas mein hai?" },
  { missionId: "m-en-hi-05", word: "Door hai", translation: "It's far", pronunciation: "door hai", example: "Bahut door hai, auto lo." },
  { missionId: "m-en-hi-05", word: "Paidal", translation: "On foot / Walking", pronunciation: "pai-dul", example: "Paidal kitna time lagega?" },
  { missionId: "m-en-hi-05", word: "Shukriya", translation: "Thank you", pronunciation: "shuk-ri-ya", example: "Bahut shukriya bhai!" },

  // Mission 6: Making Friends (+ roadmap enriched vocab)
  { missionId: "m-en-hi-06", word: "Main ___ se hoon", translation: "I am from ___", pronunciation: "main ___ say hoon", example: "Main Mumbai se hoon." },
  { missionId: "m-en-hi-06", word: "Mujhe ___ pasand hai", translation: "I like ___", pronunciation: "mooj-hey ___ puh-sund hai", example: "Mujhe cricket pasand hai." },
  { missionId: "m-en-hi-06", word: "Aap kya karte hain?", translation: "What do you do?", pronunciation: "aap kya kur-tay hain", example: "Aap kya kaam karte hain?" },
  { missionId: "m-en-hi-06", word: "Mera parivaar", translation: "My family", pronunciation: "meh-ra puh-ri-vaar", example: "Mere parivaar mein chaar log hain." },
  { missionId: "m-en-hi-06", word: "Chai piyo", translation: "Have tea", pronunciation: "chai pee-yo", example: "Aao, chai piyo mere saath!" },
  { missionId: "m-en-hi-06", word: "Bahut accha!", translation: "Very good!", pronunciation: "bah-hut uch-cha", example: "Bahut accha! Mujhe bhi!" },
  // From roadmap: street vendor vocab
  { missionId: "m-en-hi-06", word: "Ek pan de do", translation: "Give one pan", pronunciation: "ek paan day doe", example: "Bhaiya ek masala pan de do." },
  { missionId: "m-en-hi-06", word: "Kitna paisa?", translation: "How much money?", pronunciation: "kit-na pai-sa", example: "Pan ka kitna paisa?" },

  // Mission 7: At the Doctor
  { missionId: "m-en-hi-07", word: "Mujhe bukhar hai", translation: "I have a fever", pronunciation: "mooj-hey boo-khar hai", example: "Doctor saab, mujhe bukhar hai." },
  { missionId: "m-en-hi-07", word: "Sar dard hai", translation: "I have a headache", pronunciation: "sur durd hai", example: "Kal se sar dard hai." },
  { missionId: "m-en-hi-07", word: "Pet mein dard", translation: "Stomach ache", pronunciation: "pet mein durd", example: "Pet mein bahut dard hai." },
  { missionId: "m-en-hi-07", word: "Kab se hai?", translation: "Since when?", pronunciation: "kub say hai", example: "Yeh problem kab se hai?" },
  { missionId: "m-en-hi-07", word: "Davai", translation: "Medicine", pronunciation: "duh-vai", example: "Yeh davai din mein teen baar leni hai." },
  { missionId: "m-en-hi-07", word: "Aaram karo", translation: "Take rest", pronunciation: "aa-raam kuh-ro", example: "Ghar jaake aaram karo." },

  // Mission 8: Phone Conversations
  { missionId: "m-en-hi-08", word: "Kaun bol raha hai?", translation: "Who is speaking?", pronunciation: "kaun bowl ruh-ha hai", example: "Hello, kaun bol raha hai?" },
  { missionId: "m-en-hi-08", word: "Kya plan hai?", translation: "What's the plan?", pronunciation: "kya plan hai", example: "Weekend ka kya plan hai?" },
  { missionId: "m-en-hi-08", word: "Kal milte hain", translation: "Let's meet tomorrow", pronunciation: "kul mil-tay hain", example: "Theek hai, kal milte hain!" },
  { missionId: "m-en-hi-08", word: "Kitne baje?", translation: "At what time?", pronunciation: "kit-ney buh-jay", example: "Kitne baje milna hai?" },
  { missionId: "m-en-hi-08", word: "Subah", translation: "Morning", pronunciation: "soo-bah", example: "Subah das baje theek rahega." },
  { missionId: "m-en-hi-08", word: "Theek hai, done!", translation: "Okay, done!", pronunciation: "theek hai, done", example: "Pakka? Theek hai, done!" },

  // Mission 9: Emergency Basics
  { missionId: "m-en-hi-09", word: "Madad karo!", translation: "Help!", pronunciation: "muh-dud kuh-ro", example: "Please, madad karo!" },
  { missionId: "m-en-hi-09", word: "Police bulao", translation: "Call the police", pronunciation: "police boo-laa-oh", example: "Jaldi police bulao!" },
  { missionId: "m-en-hi-09", word: "Mera bag kho gaya", translation: "I lost my bag", pronunciation: "meh-ra bag kho guh-ya", example: "Mera bag kho gaya, madad karo!" },
  { missionId: "m-en-hi-09", word: "Hospital kahan hai?", translation: "Where is the hospital?", pronunciation: "hospital kuh-han hai", example: "Sabse paas hospital kahan hai?" },
  { missionId: "m-en-hi-09", word: "Ambulance chahiye", translation: "Need an ambulance", pronunciation: "ambulance chaa-hi-yeh", example: "Jaldi ambulance chahiye!" },
  { missionId: "m-en-hi-09", word: "Dariye mat", translation: "Don't be afraid", pronunciation: "duh-ri-yeh mut", example: "Dariye mat, sab theek hoga." },

  // Mission 10: Celebration
  { missionId: "m-en-hi-10", word: "Shubhkamnayein!", translation: "Best wishes!", pronunciation: "shubh-kaam-naa-yein", example: "Diwali ki shubhkamnayein!" },
  { missionId: "m-en-hi-10", word: "Ghar sundar hai", translation: "The house is beautiful", pronunciation: "ghar sun-dur hai", example: "Aapka ghar bahut sundar hai!" },
  { missionId: "m-en-hi-10", word: "Khana tasty hai", translation: "The food is tasty", pronunciation: "khaa-na tasty hai", example: "Yeh khana bahut tasty hai!" },
  { missionId: "m-en-hi-10", word: "Bahut mazaa aaya", translation: "Had a great time", pronunciation: "bah-hut muh-zaa aa-ya", example: "Aaj bahut mazaa aaya!" },
  { missionId: "m-en-hi-10", word: "Phir milenge", translation: "We'll meet again", pronunciation: "phir mil-en-gay", example: "Chalta hoon, phir milenge!" },
  { missionId: "m-en-hi-10", word: "Aapne bulaya", translation: "You invited (us/me)", pronunciation: "aap-ney boo-laa-ya", example: "Shukriya, aapne bulaya!" },
];
