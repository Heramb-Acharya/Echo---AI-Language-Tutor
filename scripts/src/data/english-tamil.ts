// ============================================================
// Echo Language Tutor — Seed Data
// Course: English → Tamil
// ============================================================

export const englishToTamilCourse = {
  id: "course-en-ta",
  title: "English → Tamil",
  description:
    "Learn to speak Tamil through real AI phone conversations. From busy Chennai markets to temple festivals, you will practise the colloquial spoken Tamil used every day in Tamil Nadu.",
  fromLanguage: "English",
  toLanguage: "Tamil",
  totalMissions: 10,
  estimatedHours: 8,
  difficulty: "beginner",
  coverEmoji: "🏛️",
};

// ============================================================
// MISSIONS
// ============================================================

export const englishToTamilMissions = [
  // ----------------------------------------------------------
  // Mission 1 — First Words
  // ----------------------------------------------------------
  {
    id: "m-en-ta-01",
    courseId: "course-en-ta",
    title: "First Words",
    description: "Master essential Tamil greetings and basic introductions.",
    scenario:
      "You have just moved into a Chennai apartment. Your neighbour knocks on the door to say hello. Greet them, introduce yourself, and ask how they are.",
    orderIndex: 1,
    xpReward: 40,
    durationMinutes: 5,
    behavioralContext: JSON.stringify({
      persona: "Warm, encouraging bilingual neighbour",
      style:
        "Start almost entirely in English. Introduce one Tamil word at a time. Celebrate every attempt enthusiastically.",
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
        "Vanakkam",
        "En peyar ___",
        "Neenga eppadi irukkinga?",
        "Naan nalla irukkeen",
        "Ungalukku?",
        "Santhosham",
      ],
      grammarFocus:
        "Tamil uses verb-final word order (SOV). Honorific plural (-nga ending) is used with strangers and elders even when addressing one person.",
      culturalNote:
        "In Tamil Nadu, Vanakkam is spoken with palms pressed together (namaste gesture). Using the respectful -nga suffix immediately signals politeness and is expected when meeting someone for the first time.",
      successCriteria:
        "User can greet, state their name, ask how someone is, and respond positively.",
    }),
  },

  // ----------------------------------------------------------
  // Mission 2 — At the Market
  // ----------------------------------------------------------
  {
    id: "m-en-ta-02",
    courseId: "course-en-ta",
    title: "At the Market",
    description:
      "Learn numbers, ask prices, and practise light bargaining at a Tamil market.",
    scenario:
      "You are shopping for vegetables at a busy koyambedu-style market in Chennai. Ask the vendor for the price, express that it is too expensive, and try to negotiate.",
    orderIndex: 2,
    xpReward: 40,
    durationMinutes: 5,
    behavioralContext: JSON.stringify({
      persona: "Lively market vendor who enjoys a bit of friendly bargaining",
      style:
        "Conduct most of the scene in English. Introduce Tamil price phrases and number words naturally during transactions.",
      corrections:
        "Laugh off mispronunciations warmly, then model the right form once.",
      pacing: "Moderate. Allow the user time to construct short phrases.",
      emotionalTone: "Energetic, playful, market-buzz atmosphere",
      phases: [
        "teach: numbers 1–10 and price phrases",
        "enact: buying vegetables roleplay",
      ],
    }),
    knowledgeContext: JSON.stringify({
      targetVocab: [
        "Evvalavu?",
        "Romba jaasthi",
        "Koncham kudunga",
        "Oru kilo",
        "Seri",
        "Panam",
      ],
      grammarFocus:
        "Quantity phrases precede the noun: oru kilo tomato (one kilo tomato). Questions are formed by rising intonation or the suffix -aa.",
      culturalNote:
        "Bargaining is culturally expected at koyambedu and local street markets. Vendors often quote a slightly inflated first price. A smile and a polite Romba jaasthi (too much) opens the negotiation without offence.",
      successCriteria:
        "User can ask the price, say it is too much, request a discount, and agree to buy.",
    }),
  },

  // ----------------------------------------------------------
  // Mission 3 — Auto Rickshaw Ride
  // ----------------------------------------------------------
  {
    id: "m-en-ta-03",
    courseId: "course-en-ta",
    title: "Auto Rickshaw Ride",
    description:
      "Give directions to an auto driver and negotiate the fare in Tamil.",
    scenario:
      "You have hailed an auto rickshaw outside a Chennai mall. Tell the driver your destination, ask how much it will cost, and settle on a price.",
    orderIndex: 3,
    xpReward: 40,
    durationMinutes: 5,
    behavioralContext: JSON.stringify({
      persona: "Chatty Chennai auto driver with a big personality",
      style:
        "Driver speaks fast Chennai Tamil mixed with English. Coach the user to use key Tamil direction and negotiation phrases.",
      corrections:
        "Driver character repeats the correct phrase naturally in the flow of conversation.",
      pacing: "Moderate to fast. Keep the energy of a real auto negotiation.",
      emotionalTone: "Humorous, lively, quintessentially Chennai",
      phases: [
        "teach: destination and fare phrases",
        "enact: auto negotiation roleplay",
      ],
    }),
    knowledgeContext: JSON.stringify({
      targetVocab: [
        "___ ku ponga",
        "Meter podu",
        "Ethanai aagum?",
        "Vera vazhiyillai",
        "Seri, poi vaanga",
        "Idhuve podhum",
      ],
      grammarFocus:
        "Destination dative: place + ku (to a place). Imperative for requests: verb stem + nga (polite command).",
      culturalNote:
        "Chennai autos rarely use meters voluntarily. Saying Meter podu (put the meter) is a common first move. Many rides are negotiated flat-rate. Knowing a rough fare beforehand gives you confidence.",
      successCriteria:
        "User can state a destination, ask the fare, counter-offer, and confirm the ride.",
    }),
  },

  // ----------------------------------------------------------
  // Mission 4 — Ordering Food
  // ----------------------------------------------------------
  {
    id: "m-en-ta-04",
    courseId: "course-en-ta",
    title: "Ordering Food",
    description:
      "Order a South Indian meal, state preferences, and ask for the bill.",
    scenario:
      "You are at a traditional Chennai mess (restaurant). A waiter comes to take your order. Order food, say you prefer less spice, and ask for the bill at the end.",
    orderIndex: 4,
    xpReward: 40,
    durationMinutes: 5,
    behavioralContext: JSON.stringify({
      persona: "Efficient and friendly mess waiter",
      style:
        "Waiter rattles off menu items in a mix of Tamil and English. Guide the user to respond with Tamil food phrases.",
      corrections:
        "Confirm the order back in correct Tamil, giving the user a natural model.",
      pacing: "Moderate. Pause after listing items to let the user order.",
      emotionalTone: "Casual, helpful, classic mess-canteen vibe",
      phases: [
        "teach: food vocabulary and preference phrases",
        "enact: full ordering experience",
      ],
    }),
    knowledgeContext: JSON.stringify({
      targetVocab: [
        "Oru idli saapdu",
        "Kaaram kuravaa podu",
        "Thanni kudunga",
        "Bill kudunga",
        "Romba nalla irundhuchu",
        "Parcel panna mudiuma?",
      ],
      grammarFocus:
        "Infinitive + saapdu for eating requests. Kudu (give) is the casual command; kudunga is polite.",
      culturalNote:
        "Traditional Chennai mess restaurants serve meals on banana leaves for lunch. Idli-sambar, dosa, and rice-based meals are staples. Asking for kaaram kuravaa (less spice) is completely normal and never offends.",
      successCriteria:
        "User can order a dish, customise spice level, request water, and ask for the bill.",
    }),
  },

  // ----------------------------------------------------------
  // Mission 5 — Asking for Directions
  // ----------------------------------------------------------
  {
    id: "m-en-ta-05",
    courseId: "course-en-ta",
    title: "Asking for Directions",
    description: "Ask for and understand directions to key landmarks in Tamil.",
    scenario:
      "You are lost near Marina Beach and need to find the nearest bus stop. Stop a pedestrian and ask for directions.",
    orderIndex: 5,
    xpReward: 40,
    durationMinutes: 5,
    behavioralContext: JSON.stringify({
      persona: "Helpful middle-aged pedestrian near Marina Beach",
      style:
        "Give directions naturally using a mix of Tamil landmarks and English street names, as locals do. Teach directional words step by step.",
      corrections:
        "If the user gets confused, slow down and repeat directions one segment at a time.",
      pacing: "Slow and clear for directions. Normal conversational speed elsewhere.",
      emotionalTone: "Patient, helpful, friendly",
      phases: [
        "teach: directional vocabulary",
        "enact: asking for and following directions",
      ],
    }),
    knowledgeContext: JSON.stringify({
      targetVocab: [
        "___ enga irukku?",
        "Nera ponga",
        "Valadu tiruppu",
        "Idadu tiruppu",
        "Konjam dooram",
        "Theriyala, manikkireen",
      ],
      grammarFocus:
        "Location questions: place + enga irukku? Direction commands use verb stems: po (go), tiruppu (turn).",
      culturalNote:
        "Chennai locals often give directions using landmarks (temples, theatres, banks) rather than street names. It is polite to listen fully before asking again. Saying manikkireen (I understand) keeps the interaction smooth.",
      successCriteria:
        "User can ask where a place is, understand left/right/straight, and confirm understanding.",
    }),
  },

  // ----------------------------------------------------------
  // Mission 6 — Making Friends
  // ----------------------------------------------------------
  {
    id: "m-en-ta-06",
    courseId: "course-en-ta",
    title: "Making Friends",
    description:
      "Chat about hobbies, family, and everyday life to build a friendship.",
    scenario:
      "You meet a young colleague at a Chennai IT office. You are both waiting for a meeting to start. Have a casual conversation about your weekends, family, and interests.",
    orderIndex: 6,
    xpReward: 40,
    durationMinutes: 5,
    behavioralContext: JSON.stringify({
      persona: "Friendly, curious IT colleague in their late 20s",
      style:
        "Speak mostly English but weave in Tamil expressions naturally. Encourage the user to drop Tamil words into their replies.",
      corrections:
        "React positively to Tamil attempts. Seamlessly echo back the correct form in your next sentence.",
      pacing: "Relaxed, conversational.",
      emotionalTone: "Warm, curious, collegial",
      phases: [
        "teach: hobbies and family vocabulary",
        "enact: casual office small-talk",
      ],
    }),
    knowledgeContext: JSON.stringify({
      targetVocab: [
        "Unakku enna pidikkum?",
        "Naan ___ paakuven",
        "En amma/appa",
        "Ooru edhuvaa?",
        "Namba oorula",
        "Super-aa irukku!",
      ],
      grammarFocus:
        "Pidikku (to like) used with dative subject: Enakku cinema pidikkum. Present habitual: naan + verb stem + uven/-ven.",
      culturalNote:
        "In Tamil Nadu, asking someone's home district (ooru) is a common and warm ice-breaker. It signals interest in their roots. Super-aa irukku is ubiquitous colloquial praise equivalent to 'awesome!'",
      successCriteria:
        "User can ask and answer questions about hobbies, family, and hometown.",
    }),
  },

  // ----------------------------------------------------------
  // Mission 7 — At the Doctor
  // ----------------------------------------------------------
  {
    id: "m-en-ta-07",
    courseId: "course-en-ta",
    title: "At the Doctor",
    description:
      "Describe symptoms and body parts to communicate with a doctor in Tamil.",
    scenario:
      "You have a fever and a sore throat. You are at a government hospital clinic in Chennai. Describe your symptoms to the doctor.",
    orderIndex: 7,
    xpReward: 40,
    durationMinutes: 5,
    behavioralContext: JSON.stringify({
      persona: "Calm, professional doctor at a Chennai government clinic",
      style:
        "Ask short diagnostic questions in simple Tamil and English. Guide the user to describe symptoms in Tamil.",
      corrections:
        "If a body-part word is wrong, name it correctly and point the conversation forward.",
      pacing: "Slow and clear. This is a high-stakes scenario; build confidence.",
      emotionalTone: "Calm, professional, reassuring",
      phases: [
        "teach: body parts and symptom vocabulary",
        "enact: doctor consultation roleplay",
      ],
    }),
    knowledgeContext: JSON.stringify({
      targetVocab: [
        "Enakku kaichal irukku",
        "Thalaivali",
        "Thaai velipu",
        "Vayiru vali",
        "Ethanai naal aayidhu?",
        "Maaththirai saapdunga",
      ],
      grammarFocus:
        "Enakku + noun + irukku = I have [ailment]. Body-part + vali = [part] pain (e.g., thalai vali = headache).",
      culturalNote:
        "Government hospitals in Tamil Nadu are widely used. Doctors at public clinics are accustomed to patients mixing Tamil and English. Being direct about symptoms is valued — there is no need to be overly polite about pain.",
      successCriteria:
        "User can say they are unwell, name the affected body part, describe the symptom, and state how long it has been happening.",
    }),
  },

  // ----------------------------------------------------------
  // Mission 8 — Phone Conversations
  // ----------------------------------------------------------
  {
    id: "m-en-ta-08",
    courseId: "course-en-ta",
    title: "Phone Conversations",
    description: "Answer calls, make plans, and confirm details over the phone in Tamil.",
    scenario:
      "Your Tamil friend calls to invite you to a temple festival this weekend. Answer the call, confirm whether you are free, and agree on a meeting time.",
    orderIndex: 8,
    xpReward: 40,
    durationMinutes: 5,
    behavioralContext: JSON.stringify({
      persona: "Enthusiastic Tamil friend calling about weekend plans",
      style:
        "Phone call format — no visual cues. Use natural phone-Tamil openers and closers. Build the user's confidence with audio-only conversation.",
      corrections:
        "If the user hesitates, give a gentle prompt like 'Try saying...' then return to the scene.",
      pacing: "Normal conversational speed. Slight phone energy.",
      emotionalTone: "Friendly, excited about the festival",
      phases: [
        "teach: phone openers, time phrases, and confirmations",
        "enact: planning a temple visit over the phone",
      ],
    }),
    knowledgeContext: JSON.stringify({
      targetVocab: [
        "Helo, yaaru pesureenga?",
        "Naan thaan",
        "Naalaikku free-aa?",
        "Kaalaila 9 manikku",
        "Seri, parthukkalaam",
        "Phoone vaikka vendaam",
      ],
      grammarFocus:
        "Time expressions: manikku = o'clock. Free-aa? uses the question suffix -aa. Vaikka vendaam = please don't hang up / don't put down.",
      culturalNote:
        "Answering a call with Helo, yaaru pesureenga? (Hello, who is speaking?) is standard in Tamil Nadu. Friends confirm plans with Seri, parthukkalaam (OK, let's meet). Festivals like Panguni Uthiram draw large family groups.",
      successCriteria:
        "User can answer a call, confirm availability, agree on a time, and close the call politely.",
    }),
  },

  // ----------------------------------------------------------
  // Mission 9 — Emergency Basics
  // ----------------------------------------------------------
  {
    id: "m-en-ta-09",
    courseId: "course-en-ta",
    title: "Emergency Basics",
    description: "Learn critical phrases for asking for help, reaching police, and finding a hospital.",
    scenario:
      "You witness a road accident near Anna Salai. You need to call for help, direct a bystander to call the police, and help the injured person locate a hospital.",
    orderIndex: 9,
    xpReward: 40,
    durationMinutes: 5,
    behavioralContext: JSON.stringify({
      persona: "Concerned bystander at an accident scene in Chennai",
      style:
        "Keep the tone urgent but controlled. Teach emergency phrases with absolute clarity. Prioritise comprehension over production.",
      corrections:
        "Any mispronunciation that could cause confusion in a real emergency must be corrected immediately and kindly.",
      pacing: "Urgent but clear. Repeat critical numbers and words twice.",
      emotionalTone: "Serious, calm under pressure, safety-first",
      phases: [
        "teach: emergency vocabulary and key phone numbers",
        "enact: accident response scenario",
      ],
    }),
    knowledgeContext: JSON.stringify({
      targetVocab: [
        "Udavi seyyunga!",
        "Ambulance koopudunga",
        "Police station enga irukku?",
        "Aabathu!",
        "Avasaram",
        "Hospital kitta ponga",
      ],
      grammarFocus:
        "Imperative urgency: verb stem + udunga (do it now, respectful). Aabathu (danger/emergency) is a standalone exclamation.",
      culturalNote:
        "Tamil Nadu emergency numbers: 108 for ambulance, 100 for police, 101 for fire. Bystander culture in Chennai is generally responsive — calling out Udavi seyyunga! (Please help!) will attract attention quickly.",
      successCriteria:
        "User can call for help, mention the emergency type, and direct someone to call an ambulance or police.",
    }),
  },

  // ----------------------------------------------------------
  // Mission 10 — Celebration Time
  // ----------------------------------------------------------
  {
    id: "m-en-ta-10",
    courseId: "course-en-ta",
    title: "Celebration Time",
    description:
      "Share festival greetings, give compliments, and say warm goodbyes in Tamil.",
    scenario:
      "It is Pongal. Your Tamil host family has invited you for the celebration. Greet everyone, compliment the food and decorations, and say a warm goodbye at the end of the evening.",
    orderIndex: 10,
    xpReward: 40,
    durationMinutes: 5,
    behavioralContext: JSON.stringify({
      persona: "Joyful Tamil host grandmother at a Pongal celebration",
      style:
        "Warm, festive, generous with praise. Delight in the user's every Tamil word. Teach festival-specific phrases in context.",
      corrections:
        "Celebrate attempts first, then model the ideal phrase as part of natural conversation.",
      pacing: "Relaxed and festive. No rush.",
      emotionalTone: "Joyful, celebratory, heartwarming",
      phases: [
        "teach: festival greetings and compliment phrases",
        "enact: Pongal celebration conversation",
      ],
    }),
    knowledgeContext: JSON.stringify({
      targetVocab: [
        "Pongal-o Pongal!",
        "Romba azhagaa irukku",
        "Saapadu supera irukku",
        "Nandri",
        "Mannichukonga",
        "Mella varuveen",
      ],
      grammarFocus:
        "Compliments: subject + azhagaa/supera + irukku. Nandri is formal thank you; in casual speech Thenkyu (Thank you) is widely used.",
      culturalNote:
        "Pongal is Tamil Nadu's biggest harvest festival, celebrated in January over four days. The phrase Pongal-o Pongal! is the traditional exclamation as the sweet rice dish (pongal) boils over the pot — symbolising abundance. Guests are always pressed to eat more.",
      successCriteria:
        "User can deliver a festival greeting, compliment the host, express thanks, apologise if needed, and say a warm goodbye.",
    }),
  },
];

// ============================================================
// VOCABULARY  (6 items × 10 missions = 60 total)
// ============================================================

export const englishToTamilVocabulary = [
  // Mission 1 — First Words
  {
    missionId: "m-en-ta-01",
    word: "Vanakkam",
    translation: "Hello / Greetings",
    pronunciation: "vah-nah-kkam",
    example: "Vanakkam, neenga eppadi irukkinga?",
  },
  {
    missionId: "m-en-ta-01",
    word: "En peyar ___",
    translation: "My name is ___",
    pronunciation: "en pay-yar",
    example: "En peyar Ravi.",
  },
  {
    missionId: "m-en-ta-01",
    word: "Neenga eppadi irukkinga?",
    translation: "How are you? (polite)",
    pronunciation: "neen-gah ep-pah-di i-ruk-king-ah",
    example: "Vanakkam! Neenga eppadi irukkinga?",
  },
  {
    missionId: "m-en-ta-01",
    word: "Naan nalla irukkeen",
    translation: "I am fine",
    pronunciation: "naan nah-llah i-ruk-keen",
    example: "Naan nalla irukkeen, nandri!",
  },
  {
    missionId: "m-en-ta-01",
    word: "Ungalukku?",
    translation: "And you? (polite)",
    pronunciation: "un-gah-luk-ku",
    example: "Naan nalla irukkeen. Ungalukku?",
  },
  {
    missionId: "m-en-ta-01",
    word: "Santhosham",
    translation: "Nice to meet you / Happiness",
    pronunciation: "san-tho-sham",
    example: "Ungalai paartha santhosham!",
  },

  // Mission 2 — At the Market
  {
    missionId: "m-en-ta-02",
    word: "Evvalavu?",
    translation: "How much?",
    pronunciation: "ev-vah-lah-vu",
    example: "Oru kilo tomato evvalavu?",
  },
  {
    missionId: "m-en-ta-02",
    word: "Romba jaasthi",
    translation: "Too much / Too expensive",
    pronunciation: "rom-bah jaas-thi",
    example: "Nooru rupees-aa? Romba jaasthi!",
  },
  {
    missionId: "m-en-ta-02",
    word: "Koncham kudunga",
    translation: "Give a small discount / a little less",
    pronunciation: "kon-cham ku-dun-gah",
    example: "Annaa, koncham kudunga.",
  },
  {
    missionId: "m-en-ta-02",
    word: "Oru kilo",
    translation: "One kilogram",
    pronunciation: "o-ru ki-lo",
    example: "Oru kilo vengayam kudunga.",
  },
  {
    missionId: "m-en-ta-02",
    word: "Seri",
    translation: "OK / Alright / Deal",
    pronunciation: "seh-ri",
    example: "Seri, elubadhu rupees-ku kudunga.",
  },
  {
    missionId: "m-en-ta-02",
    word: "Panam",
    translation: "Money",
    pronunciation: "pah-nam",
    example: "Panam thanthutteen.",
  },

  // Mission 3 — Auto Rickshaw Ride
  {
    missionId: "m-en-ta-03",
    word: "___ ku ponga",
    translation: "Go to ___",
    pronunciation: "ku pon-gah",
    example: "Central station ku ponga.",
  },
  {
    missionId: "m-en-ta-03",
    word: "Meter podu",
    translation: "Start the meter",
    pronunciation: "mee-ter po-du",
    example: "Anna, meter podu.",
  },
  {
    missionId: "m-en-ta-03",
    word: "Ethanai aagum?",
    translation: "How much will it cost?",
    pronunciation: "eth-ah-nai aa-gum",
    example: "T-Nagar ku ethanai aagum?",
  },
  {
    missionId: "m-en-ta-03",
    word: "Vera vazhiyillai",
    translation: "No other way / No choice",
    pronunciation: "veh-rah vaa-zhi-yil-lai",
    example: "Vera vazhiyillai, seri.",
  },
  {
    missionId: "m-en-ta-03",
    word: "Seri, poi vaanga",
    translation: "OK, let's go",
    pronunciation: "seh-ri poi vaan-gah",
    example: "Seri, poi vaanga.",
  },
  {
    missionId: "m-en-ta-03",
    word: "Idhuve podhum",
    translation: "This is enough (for payment)",
    pronunciation: "i-thuu-veh po-thum",
    example: "Idhuve podhum, baaki vendam.",
  },

  // Mission 4 — Ordering Food
  {
    missionId: "m-en-ta-04",
    word: "Oru idli saapdu",
    translation: "I'll have one idli",
    pronunciation: "o-ru id-li saap-du",
    example: "Oru idli saapdu, sambar-oda.",
  },
  {
    missionId: "m-en-ta-04",
    word: "Kaaram kuravaa podu",
    translation: "Make it less spicy",
    pronunciation: "kaa-ram ku-rah-vaa po-du",
    example: "Kaaram kuravaa podu, please.",
  },
  {
    missionId: "m-en-ta-04",
    word: "Thanni kudunga",
    translation: "Please give water",
    pronunciation: "than-ni ku-dun-gah",
    example: "Thanni kudunga, annaa.",
  },
  {
    missionId: "m-en-ta-04",
    word: "Bill kudunga",
    translation: "Please bring the bill",
    pronunciation: "bill ku-dun-gah",
    example: "Saaptu aachhu, bill kudunga.",
  },
  {
    missionId: "m-en-ta-04",
    word: "Romba nalla irundhuchu",
    translation: "It was very good",
    pronunciation: "rom-bah nah-llah i-run-thu-chu",
    example: "Dosa romba nalla irundhuchu!",
  },
  {
    missionId: "m-en-ta-04",
    word: "Parcel panna mudiuma?",
    translation: "Can you pack it to take away?",
    pronunciation: "par-sel pan-nah mu-di-u-mah",
    example: "Oru dosa parcel panna mudiuma?",
  },

  // Mission 5 — Asking for Directions
  {
    missionId: "m-en-ta-05",
    word: "___ enga irukku?",
    translation: "Where is ___?",
    pronunciation: "en-gah i-ruk-ku",
    example: "Bus stop enga irukku?",
  },
  {
    missionId: "m-en-ta-05",
    word: "Nera ponga",
    translation: "Go straight",
    pronunciation: "neh-rah pon-gah",
    example: "Nera ponga, appuram valadu tiruppu.",
  },
  {
    missionId: "m-en-ta-05",
    word: "Valadu tiruppu",
    translation: "Turn right",
    pronunciation: "vah-lah-du ti-rup-pu",
    example: "Signal la valadu tiruppu.",
  },
  {
    missionId: "m-en-ta-05",
    word: "Idadu tiruppu",
    translation: "Turn left",
    pronunciation: "i-dah-du ti-rup-pu",
    example: "Bank poora idadu tiruppu.",
  },
  {
    missionId: "m-en-ta-05",
    word: "Konjam dooram",
    translation: "A short distance / Not far",
    pronunciation: "kon-jam doo-ram",
    example: "Konjam dooram thaan, nadale poyidunga.",
  },
  {
    missionId: "m-en-ta-05",
    word: "Theriyala, manikkireen",
    translation: "I understand, noted",
    pronunciation: "the-ri-yah-lah mah-nik-ki-reen",
    example: "Theriyala, manikkireen. Nandri!",
  },

  // Mission 6 — Making Friends
  {
    missionId: "m-en-ta-06",
    word: "Unakku enna pidikkum?",
    translation: "What do you like?",
    pronunciation: "u-nah-ku en-nah pi-dik-kum",
    example: "Unakku enna pidikkum, cinema-aa cricket-aa?",
  },
  {
    missionId: "m-en-ta-06",
    word: "Naan ___ paakuven",
    translation: "I watch / go for ___",
    pronunciation: "naan paa-ku-ven",
    example: "Naan weekend-la cricket paakuven.",
  },
  {
    missionId: "m-en-ta-06",
    word: "En amma / appa",
    translation: "My mother / My father",
    pronunciation: "en am-mah / en ap-pah",
    example: "En amma Chennai-la irukkanga.",
  },
  {
    missionId: "m-en-ta-06",
    word: "Ooru edhuvaa?",
    translation: "Where are you from? (hometown)",
    pronunciation: "oo-ru eh-thu-vaa",
    example: "Nee ooru edhuvaa?",
  },
  {
    missionId: "m-en-ta-06",
    word: "Namba oorula",
    translation: "Back in my hometown / where I come from",
    pronunciation: "nam-bah oo-ru-lah",
    example: "Namba oorula Pongal romba grand-aa celebrate pannuvanga.",
  },
  {
    missionId: "m-en-ta-06",
    word: "Super-aa irukku!",
    translation: "That's awesome! / Great!",
    pronunciation: "su-per-aa i-ruk-ku",
    example: "Nee Tamil pesuree? Super-aa irukku!",
  },

  // Mission 7 — At the Doctor
  {
    missionId: "m-en-ta-07",
    word: "Enakku kaichal irukku",
    translation: "I have a fever",
    pronunciation: "eh-nah-ku kai-chal i-ruk-ku",
    example: "Enakku kaichal irukku, rendu naal aayidhuchu.",
  },
  {
    missionId: "m-en-ta-07",
    word: "Thalaivali",
    translation: "Headache",
    pronunciation: "thah-lai-vah-li",
    example: "Thalaivali romba jaasthi irukku.",
  },
  {
    missionId: "m-en-ta-07",
    word: "Thaai velipu",
    translation: "Sore throat",
    pronunciation: "thaa-i veh-li-pu",
    example: "Thaai velipu irukku, saapda kashtamaa irukku.",
  },
  {
    missionId: "m-en-ta-07",
    word: "Vayiru vali",
    translation: "Stomach ache",
    pronunciation: "vah-yi-ru vah-li",
    example: "Enakku vayiru vali irukku.",
  },
  {
    missionId: "m-en-ta-07",
    word: "Ethanai naal aayidhu?",
    translation: "How many days has it been?",
    pronunciation: "eth-ah-nai naal aay-i-thu",
    example: "Kaichal ethanai naal aayidhu?",
  },
  {
    missionId: "m-en-ta-07",
    word: "Maaththirai saapdunga",
    translation: "Take the tablet / medicine",
    pronunciation: "maat-ti-rai saap-dun-gah",
    example: "Rendu naalukku maaththirai saapdunga.",
  },

  // Mission 8 — Phone Conversations
  {
    missionId: "m-en-ta-08",
    word: "Helo, yaaru pesureenga?",
    translation: "Hello, who is speaking?",
    pronunciation: "heh-lo yaa-ru peh-su-reen-gah",
    example: "Helo, yaaru pesureenga?",
  },
  {
    missionId: "m-en-ta-08",
    word: "Naan thaan",
    translation: "It's me (I'm the one)",
    pronunciation: "naan thaan",
    example: "Naan thaan, Priya pesureen.",
  },
  {
    missionId: "m-en-ta-08",
    word: "Naalaikku free-aa?",
    translation: "Are you free tomorrow?",
    pronunciation: "naa-lai-ku free-aa",
    example: "Naalaikku free-aa? Kovil-ku varuviyaa?",
  },
  {
    missionId: "m-en-ta-08",
    word: "Kaalaila 9 manikku",
    translation: "At 9 o'clock in the morning",
    pronunciation: "kaa-lai-lah on-badu mah-nik-ku",
    example: "Kaalaila 9 manikku station-la paarkalaam.",
  },
  {
    missionId: "m-en-ta-08",
    word: "Seri, parthukkalaam",
    translation: "OK, let's meet up / catch you then",
    pronunciation: "seh-ri par-thuk-kah-laam",
    example: "Seri, parthukkalaam. Bye!",
  },
  {
    missionId: "m-en-ta-08",
    word: "Phoone vaikka vendaam",
    translation: "Don't hang up / Hold on",
    pronunciation: "phone vai-kah ven-daam",
    example: "Phoone vaikka vendaam, konjam neram.",
  },

  // Mission 9 — Emergency Basics
  {
    missionId: "m-en-ta-09",
    word: "Udavi seyyunga!",
    translation: "Please help!",
    pronunciation: "u-dah-vi sey-yun-gah",
    example: "Udavi seyyunga, accident aayidhuchu!",
  },
  {
    missionId: "m-en-ta-09",
    word: "Ambulance koopudunga",
    translation: "Call an ambulance",
    pronunciation: "am-bu-lance koo-pu-dun-gah",
    example: "108 la phone panni ambulance koopudunga.",
  },
  {
    missionId: "m-en-ta-09",
    word: "Police station enga irukku?",
    translation: "Where is the police station?",
    pronunciation: "po-lees stey-shun en-gah i-ruk-ku",
    example: "Police station enga irukku? Thirudan vandhan.",
  },
  {
    missionId: "m-en-ta-09",
    word: "Aabathu!",
    translation: "Danger! / Watch out!",
    pronunciation: "aa-bah-thu",
    example: "Aabathu! Pakkam pakkam paarunga!",
  },
  {
    missionId: "m-en-ta-09",
    word: "Avasaram",
    translation: "Emergency / Urgent",
    pronunciation: "ah-vah-sah-ram",
    example: "Avasaram, hospital poganam.",
  },
  {
    missionId: "m-en-ta-09",
    word: "Hospital kitta ponga",
    translation: "Go to the nearest hospital",
    pronunciation: "hos-pi-tal kit-tah pon-gah",
    example: "Ungalukku kitta irukka hospital ku ponga.",
  },

  // Mission 10 — Celebration Time
  {
    missionId: "m-en-ta-10",
    word: "Pongal-o Pongal!",
    translation: "Pongal festival greeting / It is boiling over!",
    pronunciation: "pon-gal-o pon-gal",
    example: "Pongal-o Pongal! Iniya Pongal nalvazhthukkal!",
  },
  {
    missionId: "m-en-ta-10",
    word: "Romba azhagaa irukku",
    translation: "It looks very beautiful",
    pronunciation: "rom-bah ah-zhah-gaa i-ruk-ku",
    example: "Kolam romba azhagaa irukku!",
  },
  {
    missionId: "m-en-ta-10",
    word: "Saapadu supera irukku",
    translation: "The food is superb",
    pronunciation: "saap-du su-per-ah i-ruk-ku",
    example: "Ammaa, saapadu supera irukku!",
  },
  {
    missionId: "m-en-ta-10",
    word: "Nandri",
    translation: "Thank you",
    pronunciation: "nan-dri",
    example: "Unga veetla saapthathu nandri!",
  },
  {
    missionId: "m-en-ta-10",
    word: "Mannichukonga",
    translation: "Please forgive me / Excuse me",
    pronunciation: "man-ni-chuk-on-gah",
    example: "Thaamas aayiduchu, mannichukonga.",
  },
  {
    missionId: "m-en-ta-10",
    word: "Mella varuveen",
    translation: "I will come again soon",
    pronunciation: "mel-lah vah-ru-veen",
    example: "Mella varuveen, vaanga vaanga!",
  },
];