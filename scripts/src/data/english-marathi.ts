// ============================================================
// Echo Language Tutor — Seed Data
// Course: English → Marathi
// ============================================================

export const englishToMarathiCourse = {
  id: "course-en-mr",
  title: "English → Marathi",
  description:
    "Learn to speak Marathi through real AI phone conversations. From Pune's vibrant lanes to Mumbai's local trains, you will practise the colloquial spoken Marathi used every day in Maharashtra.",
  fromLanguage: "English",
  toLanguage: "Marathi",
  totalMissions: 10,
  estimatedHours: 8,
  difficulty: "beginner",
  coverEmoji: "🌺",
};

// ============================================================
// MISSIONS
// ============================================================

export const englishToMarathiMissions = [
  // ----------------------------------------------------------
  // Mission 1 — First Words
  // ----------------------------------------------------------
  {
    id: "m-en-mr-01",
    courseId: "course-en-mr",
    title: "First Words",
    description:
      "Master essential Marathi greetings and basic introductions.",
    scenario:
      "You have just arrived at a Pune housing society. The secretary of the building society knocks on your door to welcome you. Greet them, introduce yourself, and ask how they are.",
    orderIndex: 1,
    xpReward: 40,
    durationMinutes: 5,
    behavioralContext: JSON.stringify({
      persona: "Warm, encouraging bilingual Maharashtrian neighbour",
      style:
        "Start almost entirely in English. Introduce one Marathi word at a time. Celebrate every attempt enthusiastically.",
      corrections:
        "Never interrupt mid-sentence. After the user finishes, gently model the correct pronunciation once.",
      pacing: "Very slow. Repeat each new word 2–3 times before moving on.",
      emotionalTone: "Excited, supportive, neighbourly",
      phases: [
        "teach: greetings vocabulary",
        "enact: door-step introduction roleplay",
      ],
    }),
    knowledgeContext: JSON.stringify({
      targetVocab: [
        "Namaskar",
        "Maza naav ___ aahe",
        "Tum kaase aahat?",
        "Mi thik aahe",
        "Tumhaala?",
        "Aanand zaala",
      ],
      grammarFocus:
        "Marathi is SOV (subject-object-verb). The verb aahe (is/am/are) comes at the end of a sentence. Tum is respectful second-person; tu is informal.",
      culturalNote:
        "In Maharashtra, Namaskar is the most respectful greeting, accompanied by a slight bow or pressed palms. In Pune, people are known for being direct yet polite. Using tum (respectful you) with an elder or stranger is obligatory.",
      successCriteria:
        "User can greet, introduce themselves by name, ask how someone is, and respond positively.",
    }),
  },

  // ----------------------------------------------------------
  // Mission 2 — At the Market
  // ----------------------------------------------------------
  {
    id: "m-en-mr-02",
    courseId: "course-en-mr",
    title: "At the Market",
    description:
      "Learn numbers, ask prices, and practise light bargaining at a Marathi market.",
    scenario:
      "You are shopping for vegetables at a busy mandai (traditional market) in Pune. Ask the vendor for the price, express that it is too expensive, and try to negotiate.",
    orderIndex: 2,
    xpReward: 40,
    durationMinutes: 5,
    behavioralContext: JSON.stringify({
      persona: "Lively mandai vendor with good humour and a competitive streak",
      style:
        "Conduct most of the scene in English. Introduce Marathi price phrases and number words naturally during transactions.",
      corrections:
        "Laugh off mispronunciations warmly, then model the correct form once.",
      pacing: "Moderate. Allow the user time to construct short phrases.",
      emotionalTone: "Energetic, playful, market-buzz atmosphere",
      phases: [
        "teach: numbers 1–10 and price phrases",
        "enact: buying vegetables roleplay",
      ],
    }),
    knowledgeContext: JSON.stringify({
      targetVocab: [
        "Kitee aahe?",
        "Pharach jaast aahe",
        "Thoda kami kara",
        "Ek kilo",
        "Theek aahe",
        "Paise",
      ],
      grammarFocus:
        "Quantity precedes noun: ek kilo bhaji (one kilo vegetables). Questions formed with rising intonation or adding kaa at the end.",
      culturalNote:
        "Pune's Mandai (market) near Shaniwar Wada is famous for fresh produce. Bargaining at mandai is expected and friendly — vendors enjoy the exchange. Opening with Pharach jaast aahe (it is too much) and a smile is perfectly acceptable.",
      successCriteria:
        "User can ask the price, say it is too much, request a reduction, and agree to buy.",
    }),
  },

  // ----------------------------------------------------------
  // Mission 3 — Auto Rickshaw Ride
  // ----------------------------------------------------------
  {
    id: "m-en-mr-03",
    courseId: "course-en-mr",
    title: "Auto Rickshaw Ride",
    description:
      "Give directions to an auto driver and negotiate the fare in Marathi.",
    scenario:
      "You have hailed an auto rickshaw outside a Pune IT park. Tell the driver where you want to go, ask the fare, and negotiate.",
    orderIndex: 3,
    xpReward: 40,
    durationMinutes: 5,
    behavioralContext: JSON.stringify({
      persona: "Confident Pune auto driver who knows every shortcut",
      style:
        "Driver speaks fast Pune Marathi mixed with Hindi and English. Coach the user to use Tamil direction and negotiation phrases.",
      corrections:
        "Driver character naturally repeats the phrase correctly in conversation.",
      pacing: "Moderate to fast. Keep the energy of a real auto negotiation.",
      emotionalTone: "Confident, sharp, Pune-auto personality",
      phases: [
        "teach: destination and fare phrases",
        "enact: auto negotiation roleplay",
      ],
    }),
    knowledgeContext: JSON.stringify({
      targetVocab: [
        "___ la chala",
        "Meter laava",
        "Kitee paadel?",
        "Jaast aahes",
        "Theek aahe, chal",
        "Sutka dya",
      ],
      grammarFocus:
        "Destination with la: Koregaon Park la chala (go to Koregaon Park). Imperative: verb stem (chala = go, laava = start).",
      culturalNote:
        "Pune autos use meters more commonly than Mumbai or Chennai, but long-distance or night trips are often flat-rate. Saying Meter laava (start the meter) establishes intent early. Drivers in Pune speak a distinct Marathi dialect that's faster than standard.",
      successCriteria:
        "User can state a destination, ask the fare, counter-offer, and confirm the ride.",
    }),
  },

  // ----------------------------------------------------------
  // Mission 4 — Ordering Food
  // ----------------------------------------------------------
  {
    id: "m-en-mr-04",
    courseId: "course-en-mr",
    title: "Ordering Food",
    description:
      "Order a Maharashtrian meal, state preferences, and ask for the bill.",
    scenario:
      "You are at a traditional Kolhapuri-style restaurant in Pune. A waiter takes your order. You want to order misal pav, ask for it to be less spicy, and request the bill at the end.",
    orderIndex: 4,
    xpReward: 40,
    durationMinutes: 5,
    behavioralContext: JSON.stringify({
      persona: "Cheerful young waiter at a Pune restaurant",
      style:
        "Waiter mixes Marathi and English naturally. Guide the user to respond with Marathi food phrases.",
      corrections:
        "Confirm the order in correct Marathi, giving the user a natural model.",
      pacing: "Moderate. Pause after listing items to let the user order.",
      emotionalTone: "Casual, helpful, restaurant vibe",
      phases: [
        "teach: food vocabulary and preference phrases",
        "enact: full ordering experience",
      ],
    }),
    knowledgeContext: JSON.stringify({
      targetVocab: [
        "Ek misal pav dya",
        "Tikhat kami kara",
        "Paani dya",
        "Bill dya",
        "Khup chhaan hota",
        "Parsel kartaa kaa?",
      ],
      grammarFocus:
        "Polite command: dya (please give). Kami kara = reduce / make less. Hota = it was (past tense of hone).",
      culturalNote:
        "Misal pav is Maharashtra's beloved breakfast dish — spiced sprouted lentils topped with farsan, served with bread rolls. Kolhapuri misal is notoriously spicy; asking for tikhat kami (less spice) is expected from anyone not raised on it. Maharashtrians take great pride in their food.",
      successCriteria:
        "User can order a dish, request less spice, ask for water, and request the bill.",
    }),
  },

  // ----------------------------------------------------------
  // Mission 5 — Asking for Directions
  // ----------------------------------------------------------
  {
    id: "m-en-mr-05",
    courseId: "course-en-mr",
    title: "Asking for Directions",
    description:
      "Ask for and understand directions to key landmarks in Marathi.",
    scenario:
      "You are near Shivaji Nagar in Pune and need to find the nearest ST bus stand. Stop a pedestrian and ask for directions.",
    orderIndex: 5,
    xpReward: 40,
    durationMinutes: 5,
    behavioralContext: JSON.stringify({
      persona: "Helpful middle-aged pedestrian near Shivaji Nagar",
      style:
        "Give directions using Marathi landmarks and English road names as locals do. Teach directional words step by step.",
      corrections:
        "If the user gets confused, slow down and repeat one direction at a time.",
      pacing: "Slow and clear for directions. Normal speed elsewhere.",
      emotionalTone: "Patient, helpful, friendly",
      phases: [
        "teach: directional vocabulary",
        "enact: asking for and following directions",
      ],
    }),
    knowledgeContext: JSON.stringify({
      targetVocab: [
        "___ kuthe aahe?",
        "Seedha jaa",
        "Ujvya baajula vad",
        "Daavy baajula vad",
        "Javalich aahe",
        "Samajlam, dhanyavaad",
      ],
      grammarFocus:
        "Location question: place + kuthe aahe? Directional imperatives: jaa (go), vad (turn). Baajula = side (ujvya baajula = right side).",
      culturalNote:
        "Pune locals frequently use landmark-based directions referencing temples, chowks, and famous eateries. ST (State Transport) bus stands are a lifeline for intercity travel. Saying Samajlam (I understood) and Dhanyavaad (thank you) is considered polished and respectful.",
      successCriteria:
        "User can ask where a place is, understand left/right/straight, and confirm understanding.",
    }),
  },

  // ----------------------------------------------------------
  // Mission 6 — Making Friends
  // ----------------------------------------------------------
  {
    id: "m-en-mr-06",
    courseId: "course-en-mr",
    title: "Making Friends",
    description:
      "Chat about hobbies, family, and everyday life to build a friendship.",
    scenario:
      "You meet a young Marathi colleague during lunch at a Pune tech company. You both sit together and start chatting about weekend plans, family, and interests.",
    orderIndex: 6,
    xpReward: 40,
    durationMinutes: 5,
    behavioralContext: JSON.stringify({
      persona: "Friendly, curious Maharashtrian colleague in their late 20s",
      style:
        "Speak mostly English but weave in Marathi expressions naturally. Encourage the user to drop Marathi words into replies.",
      corrections:
        "React positively to Marathi attempts. Echo back the correct form seamlessly in the next sentence.",
      pacing: "Relaxed, conversational.",
      emotionalTone: "Warm, curious, collegial",
      phases: [
        "teach: hobbies and family vocabulary",
        "enact: casual lunch small-talk",
      ],
    }),
    knowledgeContext: JSON.stringify({
      targetVocab: [
        "Tula kaay aavadtam?",
        "Mala ___ aavadtam",
        "Maaza bhaau / maazee bahin",
        "Gaav kunthla?",
        "Amhicha gaavi",
        "Bhari aahe!",
      ],
      grammarFocus:
        "Aavadne = to like (dative subject: Mala cricket aavadtam). Family nouns: bhaau = brother, bahin = sister. Gaav = village/hometown.",
      culturalNote:
        "In Maharashtra, asking someone's gaav (hometown) is a warm conversational tradition — it often reveals shared connections between districts like Nashik, Kolhapur, or Nagpur. Bhari aahe! is Pune slang for 'awesome' or 'cool', used constantly by younger Maharashtrians.",
      successCriteria:
        "User can ask and answer about hobbies, family, and hometown.",
    }),
  },

  // ----------------------------------------------------------
  // Mission 7 — At the Doctor
  // ----------------------------------------------------------
  {
    id: "m-en-mr-07",
    courseId: "course-en-mr",
    title: "At the Doctor",
    description:
      "Describe symptoms and body parts to communicate with a doctor in Marathi.",
    scenario:
      "You have a fever and a stomachache. You are at a local clinic in Pune. Describe your symptoms to the doctor.",
    orderIndex: 7,
    xpReward: 40,
    durationMinutes: 5,
    behavioralContext: JSON.stringify({
      persona: "Calm, professional doctor at a Pune neighbourhood clinic",
      style:
        "Ask short diagnostic questions in simple Marathi and English. Guide the user to describe symptoms in Marathi.",
      corrections:
        "If a body-part word is wrong, name it correctly and keep the scene moving.",
      pacing: "Slow and clear. High-stakes scenario — build user confidence.",
      emotionalTone: "Calm, professional, reassuring",
      phases: [
        "teach: body parts and symptom vocabulary",
        "enact: doctor consultation roleplay",
      ],
    }),
    knowledgeContext: JSON.stringify({
      targetVocab: [
        "Mala taa yetoye",
        "Dokyaala dukhtaaye",
        "Potaala dukhtaaye",
        "Ghaasa bashtaaye",
        "Kiti divsaampasoon?",
        "Golyaa ghyaa",
      ],
      grammarFocus:
        "Body-part + la + dukhne = body-part is aching (e.g., dokyaala dukhtaaye = the head aches). Yetoye = is coming (taa = fever).",
      culturalNote:
        "Pune has a strong medical culture with many respected hospitals such as KEM, Sassoon, and Ruby Hall. Marathi doctors at neighbourhood clinics routinely mix Marathi and English. Being direct about symptoms — especially fever and stomach issues — is valued and expected.",
      successCriteria:
        "User can say they feel unwell, name the affected body part, describe the symptom, and state how long it has been happening.",
    }),
  },

  // ----------------------------------------------------------
  // Mission 8 — Phone Conversations
  // ----------------------------------------------------------
  {
    id: "m-en-mr-08",
    courseId: "course-en-mr",
    title: "Phone Conversations",
    description:
      "Answer calls, make plans, and confirm details over the phone in Marathi.",
    scenario:
      "Your Marathi friend calls to invite you to a Ganesh Chaturthi celebration. Answer the call, confirm whether you are free, and agree on a meeting time.",
    orderIndex: 8,
    xpReward: 40,
    durationMinutes: 5,
    behavioralContext: JSON.stringify({
      persona: "Enthusiastic Marathi friend calling about Ganesh Chaturthi plans",
      style:
        "Phone call format — no visual cues. Use natural Marathi phone openers and closers. Build audio-only conversation confidence.",
      corrections:
        "If the user hesitates, offer a gentle prompt then return to the scene.",
      pacing: "Normal conversational speed with slight phone energy.",
      emotionalTone: "Friendly, festive, excited",
      phases: [
        "teach: phone openers, time phrases, and confirmations",
        "enact: planning a Ganesh Chaturthi visit over the phone",
      ],
    }),
    knowledgeContext: JSON.stringify({
      targetVocab: [
        "Halo, kaun boltay?",
        "Mi aahey",
        "Udyaa free aahes kaa?",
        "Sakaali 10 vaajta",
        "Theek aahe, bhetoo",
        "Phone thev nako",
      ],
      grammarFocus:
        "Time: vaajta = o'clock (10 vaajta = at 10 o'clock). Question suffix: kaa. Thev nako = don't put down / hold on.",
      culturalNote:
        "Ganesh Chaturthi is Maharashtra's grandest festival, celebrated for 10 days with enormous public pandals. Answering the phone with Halo, kaun boltay? (Hello, who is speaking?) is standard. Friends confirm plans with Theek aahe, bhetoo (OK, let's meet).",
      successCriteria:
        "User can answer a call, confirm availability, agree on a time, and close the call politely.",
    }),
  },

  // ----------------------------------------------------------
  // Mission 9 — Emergency Basics
  // ----------------------------------------------------------
  {
    id: "m-en-mr-09",
    courseId: "course-en-mr",
    title: "Emergency Basics",
    description:
      "Learn critical phrases for asking for help, calling police, and finding a hospital.",
    scenario:
      "You witness someone collapse near Pune's FC Road. You need to call for help, direct a bystander to call an ambulance, and locate the nearest hospital.",
    orderIndex: 9,
    xpReward: 40,
    durationMinutes: 5,
    behavioralContext: JSON.stringify({
      persona: "Concerned bystander on FC Road, Pune",
      style:
        "Keep the tone urgent but controlled. Teach emergency phrases with absolute clarity. Prioritise comprehension over production.",
      corrections:
        "Any mispronunciation that could cause real-world confusion must be corrected immediately and kindly.",
      pacing: "Urgent but clear. Repeat critical numbers twice.",
      emotionalTone: "Serious, calm under pressure, safety-first",
      phases: [
        "teach: emergency vocabulary and key phone numbers",
        "enact: medical emergency response scenario",
      ],
    }),
    knowledgeContext: JSON.stringify({
      targetVocab: [
        "Madad kara!",
        "Ambulance bulvaa",
        "Police station kuthe aahe?",
        "Dhoka aahe!",
        "Tatkaal",
        "Hospital la nyaa",
      ],
      grammarFocus:
        "Imperative for urgency: kara (do), bulvaa (call/fetch), nyaa (take/bring). Tatkaal = immediately.",
      culturalNote:
        "Maharashtra emergency numbers: 108 for ambulance, 100 for police, 101 for fire. Pune's FC Road is a busy commercial area; calling out Madad kara! (Please help!) draws quick attention from passersby. Bystanders in Maharashtra generally respond promptly to emergencies.",
      successCriteria:
        "User can call for help, state the type of emergency, and direct someone to call an ambulance or police.",
    }),
  },

  // ----------------------------------------------------------
  // Mission 10 — Celebration Time
  // ----------------------------------------------------------
  {
    id: "m-en-mr-10",
    courseId: "course-en-mr",
    title: "Celebration Time",
    description:
      "Share festival greetings, give compliments, and say warm goodbyes in Marathi.",
    scenario:
      "It is Ganesh Chaturthi. Your Marathi host family has invited you to their home pandal. Greet everyone, compliment the decorations and modak sweets, and say a warm goodbye at the end of the evening.",
    orderIndex: 10,
    xpReward: 40,
    durationMinutes: 5,
    behavioralContext: JSON.stringify({
      persona: "Joyful Maharashtrian host uncle at a Ganesh Chaturthi celebration",
      style:
        "Warm, festive, proud of their traditions. Delight in the user's every Marathi word. Teach festival phrases in context.",
      corrections:
        "Celebrate attempts first, then model the ideal phrase as part of natural conversation.",
      pacing: "Relaxed and festive. No rush.",
      emotionalTone: "Joyful, celebratory, heartwarming",
      phases: [
        "teach: festival greetings and compliment phrases",
        "enact: Ganesh Chaturthi celebration conversation",
      ],
    }),
    knowledgeContext: JSON.stringify({
      targetVocab: [
        "Ganpati Bappa Morya!",
        "Khup sundar aahe",
        "Modak khup godd aahe",
        "Dhanyavaad",
        "Maaf kara",
        "Paravharyaa yeto",
      ],
      grammarFocus:
        "Compliments: subject + sundar/godd + aahe. Dhanyavaad is formal thank you. Maaf kara = please forgive / excuse me.",
      culturalNote:
        "Ganpati Bappa Morya! is the iconic chant of Ganesh Chaturthi — shouted joyfully during the procession and idol arrival. Modak (sweet steamed dumpling) is Lord Ganesha's favourite offering and a festival essential. Guests are always urged to take more modak. The farewell Paravharyaa yeto means I will come again next time.",
      successCriteria:
        "User can deliver a festival chant/greeting, compliment the host and food, thank the family, and say a warm goodbye.",
    }),
  },
];

// ============================================================
// VOCABULARY  (6 items × 10 missions = 60 total)
// ============================================================

export const englishToMarathiVocabulary = [
  // Mission 1 — First Words
  {
    missionId: "m-en-mr-01",
    word: "Namaskar",
    translation: "Hello / Greetings (respectful)",
    pronunciation: "na-mas-kar",
    example: "Namaskar, tum kaase aahat?",
  },
  {
    missionId: "m-en-mr-01",
    word: "Maza naav ___ aahe",
    translation: "My name is ___",
    pronunciation: "mah-zah naav ___ aa-heh",
    example: "Maza naav Aditya aahe.",
  },
  {
    missionId: "m-en-mr-01",
    word: "Tum kaase aahat?",
    translation: "How are you? (polite)",
    pronunciation: "tum kaa-seh aa-hat",
    example: "Namaskar! Tum kaase aahat?",
  },
  {
    missionId: "m-en-mr-01",
    word: "Mi thik aahe",
    translation: "I am fine",
    pronunciation: "mee theek aa-heh",
    example: "Mi thik aahe, dhanyavaad!",
  },
  {
    missionId: "m-en-mr-01",
    word: "Tumhaala?",
    translation: "And you? (polite)",
    pronunciation: "tum-haa-laa",
    example: "Mi thik aahe. Tumhaala?",
  },
  {
    missionId: "m-en-mr-01",
    word: "Aanand zaala",
    translation: "Nice to meet you / I am pleased",
    pronunciation: "aa-nand zaa-laa",
    example: "Tumhala bhetoon aanand zaala!",
  },

  // Mission 2 — At the Market
  {
    missionId: "m-en-mr-02",
    word: "Kitee aahe?",
    translation: "How much is it?",
    pronunciation: "ki-tee aa-heh",
    example: "Ek kilo tomato kitee aahe?",
  },
  {
    missionId: "m-en-mr-02",
    word: "Pharach jaast aahe",
    translation: "It is too much / Too expensive",
    pronunciation: "phah-rach jaast aa-heh",
    example: "Shaambhar rupaye? Pharach jaast aahe!",
  },
  {
    missionId: "m-en-mr-02",
    word: "Thoda kami kara",
    translation: "Reduce it a little",
    pronunciation: "tho-dah kah-mi kah-rah",
    example: "Dada, thoda kami kara na.",
  },
  {
    missionId: "m-en-mr-02",
    word: "Ek kilo",
    translation: "One kilogram",
    pronunciation: "ek ki-lo",
    example: "Ek kilo kanda dya.",
  },
  {
    missionId: "m-en-mr-02",
    word: "Theek aahe",
    translation: "OK / Alright / Fine",
    pronunciation: "theek aa-heh",
    example: "Theek aahe, sattar rupayeela deto.",
  },
  {
    missionId: "m-en-mr-02",
    word: "Paise",
    translation: "Money",
    pronunciation: "pai-seh",
    example: "Paise dile.",
  },

  // Mission 3 — Auto Rickshaw Ride
  {
    missionId: "m-en-mr-03",
    word: "___ la chala",
    translation: "Go to ___",
    pronunciation: "lah chah-lah",
    example: "Koregaon Park la chala.",
  },
  {
    missionId: "m-en-mr-03",
    word: "Meter laava",
    translation: "Start the meter",
    pronunciation: "mee-ter laa-vah",
    example: "Bhaau, meter laava aadhi.",
  },
  {
    missionId: "m-en-mr-03",
    word: "Kitee paadel?",
    translation: "How much will it be?",
    pronunciation: "ki-tee paa-del",
    example: "Shivajinagar la kitee paadel?",
  },
  {
    missionId: "m-en-mr-03",
    word: "Jaast aahes",
    translation: "You are quoting too much",
    pronunciation: "jaast aa-hes",
    example: "Dhaashe rupaye? Jaast aahes.",
  },
  {
    missionId: "m-en-mr-03",
    word: "Theek aahe, chal",
    translation: "OK, let's go",
    pronunciation: "theek aa-heh chal",
    example: "Theek aahe, chal.",
  },
  {
    missionId: "m-en-mr-03",
    word: "Sutka dya",
    translation: "Give me change",
    pronunciation: "sut-kah dyah",
    example: "Saambhar dile, sutka dya.",
  },

  // Mission 4 — Ordering Food
  {
    missionId: "m-en-mr-04",
    word: "Ek misal pav dya",
    translation: "Please give one misal pav",
    pronunciation: "ek mi-sal paav dyah",
    example: "Ek misal pav dya, extra farsan saathe.",
  },
  {
    missionId: "m-en-mr-04",
    word: "Tikhat kami kara",
    translation: "Make it less spicy",
    pronunciation: "tik-hat kah-mi kah-rah",
    example: "Tikhat kami kara, please.",
  },
  {
    missionId: "m-en-mr-04",
    word: "Paani dya",
    translation: "Please give water",
    pronunciation: "paa-ni dyah",
    example: "Ek glass paani dya.",
  },
  {
    missionId: "m-en-mr-04",
    word: "Bill dya",
    translation: "Please bring the bill",
    pronunciation: "bill dyah",
    example: "Zhaale, bill dya.",
  },
  {
    missionId: "m-en-mr-04",
    word: "Khup chhaan hota",
    translation: "It was very good",
    pronunciation: "khup chhaan ho-tah",
    example: "Misal khup chhaan hota, dhanyavaad!",
  },
  {
    missionId: "m-en-mr-04",
    word: "Parsel kartaa kaa?",
    translation: "Can you pack it to take away?",
    pronunciation: "par-sel kar-taa kaa",
    example: "Ek misal parsel kartaa kaa?",
  },

  // Mission 5 — Asking for Directions
  {
    missionId: "m-en-mr-05",
    word: "___ kuthe aahe?",
    translation: "Where is ___?",
    pronunciation: "ku-theh aa-heh",
    example: "ST bus stand kuthe aahe?",
  },
  {
    missionId: "m-en-mr-05",
    word: "Seedha jaa",
    translation: "Go straight",
    pronunciation: "seed-hah jaa",
    example: "Seedha jaa, signal paaryant.",
  },
  {
    missionId: "m-en-mr-05",
    word: "Ujvya baajula vad",
    translation: "Turn to the right",
    pronunciation: "uj-vyah baa-ju-lah vad",
    example: "Bank la ujvya baajula vad.",
  },
  {
    missionId: "m-en-mr-05",
    word: "Daavy baajula vad",
    translation: "Turn to the left",
    pronunciation: "daav-yah baa-ju-lah vad",
    example: "Temple nantar daavy baajula vad.",
  },
  {
    missionId: "m-en-mr-05",
    word: "Javalich aahe",
    translation: "It is nearby",
    pronunciation: "jah-va-lich aa-heh",
    example: "Turanga chaa jaa, javalich aahe.",
  },
  {
    missionId: "m-en-mr-05",
    word: "Samajlam, dhanyavaad",
    translation: "I understood, thank you",
    pronunciation: "sa-maj-lam than-yah-vaad",
    example: "Samajlam, dhanyavaad!",
  },

  // Mission 6 — Making Friends
  {
    missionId: "m-en-mr-06",
    word: "Tula kaay aavadtam?",
    translation: "What do you like?",
    pronunciation: "tu-lah kaay aa-vad-tam",
    example: "Tula kaay aavadtam, cricket kaa movies?",
  },
  {
    missionId: "m-en-mr-06",
    word: "Mala ___ aavadtam",
    translation: "I like ___",
    pronunciation: "mah-lah ___ aa-vad-tam",
    example: "Mala trekking aavadtam.",
  },
  {
    missionId: "m-en-mr-06",
    word: "Maaza bhaau / Maazee bahin",
    translation: "My brother / My sister",
    pronunciation: "maa-zah bhaau / maa-zee bah-hin",
    example: "Maaza bhaau Nashik la rahtoy.",
  },
  {
    missionId: "m-en-mr-06",
    word: "Gaav kunthla?",
    translation: "Where is your hometown?",
    pronunciation: "gaav kun-thlah",
    example: "Tuzha gaav kunthla?",
  },
  {
    missionId: "m-en-mr-06",
    word: "Amhicha gaavi",
    translation: "Back in our village / hometown",
    pronunciation: "am-hi-chah gaa-vi",
    example: "Amhicha gaavi Ganpati pharach grand asatoy.",
  },
  {
    missionId: "m-en-mr-06",
    word: "Bhari aahe!",
    translation: "Awesome! / Cool! (Pune slang)",
    pronunciation: "bha-ri aa-heh",
    example: "Tu Marathi shiktoyes? Bhari aahe!",
  },

  // Mission 7 — At the Doctor
  {
    missionId: "m-en-mr-07",
    word: "Mala taa yetoye",
    translation: "I have a fever",
    pronunciation: "mah-lah taa yeh-toy-eh",
    example: "Mala taa yetoye, dusryaa divsa pासoon.",
  },
  {
    missionId: "m-en-mr-07",
    word: "Dokyaala dukhtaaye",
    translation: "My head aches",
    pronunciation: "dok-yaa-lah duk-taa-yeh",
    example: "Dokyaala dukhtaaye, pharach traas hotoye.",
  },
  {
    missionId: "m-en-mr-07",
    word: "Potaala dukhtaaye",
    translation: "My stomach aches",
    pronunciation: "po-taa-lah duk-taa-yeh",
    example: "Sakaali pasoon potaala dukhtaaye.",
  },
  {
    missionId: "m-en-mr-07",
    word: "Ghaasa bashtaaye",
    translation: "My throat is sore",
    pronunciation: "ghaa-sah bash-taa-yeh",
    example: "Ghaasa bashtaaye, gilanhas kashtam aahe.",
  },
  {
    missionId: "m-en-mr-07",
    word: "Kiti divsaampasoon?",
    translation: "Since how many days?",
    pronunciation: "ki-ti div-saam-pah-soon",
    example: "Taa kiti divsaampasoon yetoye?",
  },
  {
    missionId: "m-en-mr-07",
    word: "Golyaa ghyaa",
    translation: "Take the tablets",
    pronunciation: "go-lyaa ghyaa",
    example: "Din-ratri teen vela golyaa ghyaa.",
  },

  // Mission 8 — Phone Conversations
  {
    missionId: "m-en-mr-08",
    word: "Halo, kaun boltay?",
    translation: "Hello, who is speaking?",
    pronunciation: "ha-lo koun bol-tay",
    example: "Halo, kaun boltay?",
  },
  {
    missionId: "m-en-mr-08",
    word: "Mi aahey",
    translation: "It's me",
    pronunciation: "mee aa-hey",
    example: "Mi aahey, Rohit boltoy.",
  },
  {
    missionId: "m-en-mr-08",
    word: "Udyaa free aahes kaa?",
    translation: "Are you free tomorrow?",
    pronunciation: "ud-yaa free aa-hes kaa",
    example: "Udyaa free aahes kaa? Ganpati baghaayla yetoes kaa?",
  },
  {
    missionId: "m-en-mr-08",
    word: "Sakaali 10 vaajta",
    translation: "At 10 o'clock in the morning",
    pronunciation: "sa-kaa-li das vaaj-tah",
    example: "Sakaali 10 vaajta pandal baher bhetoo.",
  },
  {
    missionId: "m-en-mr-08",
    word: "Theek aahe, bhetoo",
    translation: "OK, let's meet",
    pronunciation: "theek aa-heh bhe-too",
    example: "Theek aahe, bhetoo. Bye!",
  },
  {
    missionId: "m-en-mr-08",
    word: "Phone thev nako",
    translation: "Don't hang up / Hold on",
    pronunciation: "phone thev nah-ko",
    example: "Phone thev nako, ek minute.",
  },

  // Mission 9 — Emergency Basics
  {
    missionId: "m-en-mr-09",
    word: "Madad kara!",
    translation: "Please help!",
    pronunciation: "mah-dad kah-rah",
    example: "Madad kara! Koni paadlam!",
  },
  {
    missionId: "m-en-mr-09",
    word: "Ambulance bulvaa",
    translation: "Call an ambulance",
    pronunciation: "am-bu-lance bul-vaa",
    example: "108 la phone karun ambulance bulvaa.",
  },
  {
    missionId: "m-en-mr-09",
    word: "Police station kuthe aahe?",
    translation: "Where is the police station?",
    pronunciation: "po-lees stey-shun ku-theh aa-heh",
    example: "Najikcha police station kuthe aahe?",
  },
  {
    missionId: "m-en-mr-09",
    word: "Dhoka aahe!",
    translation: "There is danger! / Watch out!",
    pronunciation: "dho-kah aa-heh",
    example: "Dhoka aahe! Paayri paadtoy!",
  },
  {
    missionId: "m-en-mr-09",
    word: "Tatkaal",
    translation: "Immediately / Urgent",
    pronunciation: "tat-kaal",
    example: "Tatkaal hospital la nyaa laagte.",
  },
  {
    missionId: "m-en-mr-09",
    word: "Hospital la nyaa",
    translation: "Take to the hospital",
    pronunciation: "hos-pi-tal lah nyaa",
    example: "Yaana tatkaal hospital la nyaa.",
  },

  // Mission 10 — Celebration Time
  {
    missionId: "m-en-mr-10",
    word: "Ganpati Bappa Morya!",
    translation: "O Lord Ganesha, come again! (festival chant)",
    pronunciation: "gan-pah-ti bap-pah mor-yah",
    example: "Ganpati Bappa Morya! Pudchya varshi lavkar yaa!",
  },
  {
    missionId: "m-en-mr-10",
    word: "Khup sundar aahe",
    translation: "It is very beautiful",
    pronunciation: "khup sun-dar aa-heh",
    example: "Tumcha pandal khup sundar aahe!",
  },
  {
    missionId: "m-en-mr-10",
    word: "Modak khup godd aahe",
    translation: "The modak is very sweet / delicious",
    pronunciation: "mo-dak khup god aa-heh",
    example: "Aajichi modak khup godd aahe, aaji!",
  },
  {
    missionId: "m-en-mr-10",
    word: "Dhanyavaad",
    translation: "Thank you",
    pronunciation: "than-yah-vaad",
    example: "Aamhala bulavlyabadal dhanyavaad!",
  },
  {
    missionId: "m-en-mr-10",
    word: "Maaf kara",
    translation: "Please forgive me / I'm sorry",
    pronunciation: "maaf kah-rah",
    example: "Ushira aalyabadal maaf kara.",
  },
  {
    missionId: "m-en-mr-10",
    word: "Paravharyaa yeto",
    translation: "I will come again next time",
    pronunciation: "pah-rav-hah-ryaa yeh-to",
    example: "Khup chhaan hota! Paravharyaa yeto.",
  },
];