import {
  BlackboardProblem,
  LanguageLock,
  ResearchBarrier,
  SamplePrompt,
  TutorModeId,
} from '../types/tutor';

export const LANGUAGE_META: Record<
  LanguageLock,
  {
    label: string;
    bcp47: 'en-IN' | 'hi-IN';
    lockDescription: string;
    listeningHint: string;
  }
> = {
  en: {
    label: 'EN',
    bcp47: 'en-IN',
    lockDescription: 'Locked to Indian English (en-IN).',
    listeningHint: 'Listening in Indian English (en-IN)...',
  },
  hinglish: {
    label: 'Hinglish',
    bcp47: 'en-IN',
    lockDescription: 'Locked to Hinglish (en-IN) — stays bilingual without reverting to formal English.',
    listeningHint: 'Listening in Hinglish (en-IN)...',
  },
  hi: {
    label: 'हिंदी',
    bcp47: 'hi-IN',
    lockDescription: 'हिंदी (hi-IN) लॉक है — जवाब अंग्रेज़ी में वापस नहीं बदलेगा।',
    listeningHint: 'हिंदी में सुन रहा है (hi-IN)...',
  },
};

export const TUTOR_MODES: Array<{
  id: TutorModeId;
  title: string;
  subtitle: string;
  surveyShare: string;
  defaultTopicId: string;
}> = [
  {
    id: 'mock-test',
    title: 'Mock Test',
    subtitle: '10-min oral doubt quizzes',
    surveyShare: '40% student demand',
    defaultTopicId: 'physics-gauss',
  },
  {
    id: 'homework',
    title: 'Homework',
    subtitle: 'Step-by-step verbal solver',
    surveyShare: '43.3% student demand',
    defaultTopicId: 'linear-equations',
  },
  {
    id: 'concept',
    title: 'Concept',
    subtitle: 'Explain topics simply (analogies)',
    surveyShare: '56.7% student demand',
    defaultTopicId: 'chem-sn1-sn2',
  },
  {
    id: 'practice',
    title: 'Practice',
    subtitle: 'Rapid voice flashcards & doubts',
    surveyShare: 'Daily exam drills',
    defaultTopicId: 'calculus-derivative',
  },
];

export const BLACKBOARD_TOPICS: Record<string, BlackboardProblem> = {
  'linear-equations': {
    id: 'linear-equations',
    shortTitle: 'Linear Equations',
    subject: 'Mathematics',
    classTag: 'CBSE Foundation · Algebra',
    equationPrompt: 'Linear equations: 2x - 5 = 9; solve for x',
    steps: [
      'Step 1: Add 5 to both sides → 2x = 9 + 5 = 14',
      'Step 2: Divide both sides by 2 → x = 14 / 2',
      'Step 3: Final answer → x = 7',
    ],
    verification: 'Verification check: 2(7) - 5 = 14 - 5 = 9 ✓',
    recapBullets: [
      "Rule of transposing signs (-5 becomes +5 across '=')",
      'Isolating the variable x by dividing out the coefficient',
      'Verification check: 2(7) - 5 = 14 - 5 = 9 ✓',
    ],
    mode: 'homework',
    progressPercent: 65,
  },
  'physics-gauss': {
    id: 'physics-gauss',
    shortTitle: "Gauss's Law",
    subject: 'Physics',
    classTag: 'Class 12 CBSE · Electrostatics',
    equationPrompt: "Gauss's Law: Φ_E = ∮ E · dA = q_enclosed / ε₀",
    steps: [
      'Step 1: Choose a symmetric Gaussian surface enclosing charge q',
      'Step 2: E is uniform on the sphere → E · (4πr²) = q / ε₀',
      'Step 3: Electric field → E = q / (4πε₀ r²)',
    ],
    verification: 'Check: Matches Coulomb inverse-square law E ∝ 1/r² ✓',
    recapBullets: [
      'Total electric flux depends only on enclosed charge q_in, not surface shape',
      'Spherical symmetry pulls E outside the surface integral',
      'Units check: N·m²/C = (C) / (C²·N⁻¹·m⁻²) ✓',
    ],
    mode: 'mock-test',
    progressPercent: 52,
  },
  'chem-sn1-sn2': {
    id: 'chem-sn1-sn2',
    shortTitle: 'SN1 vs SN2',
    subject: 'Organic Chemistry',
    classTag: 'Class 12 · Haloalkanes',
    equationPrompt: 'SN1 (2-step, 3° carbocation) vs SN2 (1-step, 1° inversion)',
    steps: [
      'Step 1 (SN1): Leaving group exits → planar carbocation (3° > 2° > 1°)',
      'Step 2 (SN2): Backside nucleophile attack → Walden inversion (1° > 2°)',
      'Step 3 (Solvent): Polar protic favours SN1; polar aprotic favours SN2',
    ],
    verification: 'Memory hook: SN1 = 2 steps (racemic), SN2 = 1 step (umbrella flip) ✓',
    recapBullets: [
      'SN1 rate = k[R-X] (unimolecular); forms racemic mixture',
      'SN2 rate = k[R-X][Nu⁻] (bimolecular); single transition state',
      'CBSE exam favorite: tert-butyl bromide goes SN1, methyl bromide goes SN2',
    ],
    mode: 'concept',
    progressPercent: 40,
  },
  'calculus-derivative': {
    id: 'calculus-derivative',
    shortTitle: 'Derivatives Drill',
    subject: 'Mathematics',
    classTag: 'Class 12 · Calculus & JEE',
    equationPrompt: 'Differentiate f(x) = 3x² - 4x + 7 using power rule',
    steps: [
      'Step 1: Apply d/dx(xⁿ) = n·xⁿ⁻¹ to 3x² → 6x',
      'Step 2: Differentiate -4x → -4; constant 7 → 0',
      'Step 3: Combine → f\'(x) = 6x - 4 (slope at x = 2 is 8)',
    ],
    verification: 'Verification: Slope at x = 2 → 6(2) - 4 = 8 ✓',
    recapBullets: [
      'Power rule drops the exponent down and subtracts 1',
      'Derivative of any constant term (+7) is always 0',
      'Instantaneous rate of change at x = 2 equals 8 ✓',
    ],
    mode: 'practice',
    progressPercent: 78,
  },
};

export const SAMPLE_STUDENT_PROMPTS: SamplePrompt[] = [
  {
    id: 'sp-transpose',
    label: 'Why does -5 become +5?',
    utterance: 'How did you get 14? Does the minus 5 become plus on the other side?',
    language: 'en',
    topicId: 'linear-equations',
    subjectTag: 'Algebra',
  },
  {
    id: 'sp-hinglish-linear',
    label: 'Hinglish: Step 2 phir se samjhao',
    utterance: 'Sir, 2x = 14 se x = 7 kaise aaya? Ek baar Hinglish mein simple batao.',
    language: 'hinglish',
    topicId: 'linear-equations',
    subjectTag: 'Hinglish',
  },
  {
    id: 'sp-hindi-gauss',
    label: 'हिंदी: गॉस का नियम सरल भाषा में',
    utterance: 'गॉस का नियम क्या है? क्लास 12 फिजिक्स के लिए आसान उदाहरण से समझाइए।',
    language: 'hi',
    topicId: 'physics-gauss',
    subjectTag: 'Class 12 Physics',
  },
  {
    id: 'sp-sn1-sn2',
    label: 'SN1 vs SN2 exam difference',
    utterance: 'Confused between SN1 and SN2 in organic chemistry, give me an umbrella analogy.',
    language: 'hinglish',
    topicId: 'chem-sn1-sn2',
    subjectTag: 'Chemistry',
  },
  {
    id: 'sp-derivative',
    label: 'Practice: Differentiate 3x² - 4x + 7',
    utterance: 'Solve derivative of 3x square minus 4x plus 7 step by step.',
    language: 'en',
    topicId: 'calculus-derivative',
    subjectTag: 'Calculus',
  },
];

export const FIRST_WEEK_QUICK_CHIPS: Array<{
  id: string;
  label: string;
  topicId: string;
  preferredLang: LanguageLock;
  targetScreen: 'tutor' | 'hub';
}> = [
  {
    id: 'chip-linear',
    label: 'Solve 2x - 5 = 9',
    topicId: 'linear-equations',
    preferredLang: 'hinglish',
    targetScreen: 'tutor',
  },
  {
    id: 'chip-gauss',
    label: "Class 12: Gauss's Law",
    topicId: 'physics-gauss',
    preferredLang: 'hi',
    targetScreen: 'tutor',
  },
  {
    id: 'chip-chem',
    label: 'SN1 vs SN2 analogy',
    topicId: 'chem-sn1-sn2',
    preferredLang: 'hinglish',
    targetScreen: 'tutor',
  },
  {
    id: 'chip-hub',
    label: 'Open 24×7 Tutor Hub',
    topicId: 'linear-equations',
    preferredLang: 'hinglish',
    targetScreen: 'hub',
  },
];

export const MILESTONE_2_BARRIERS: ResearchBarrier[] = [
  {
    id: 'typing-pref',
    percentage: '63%',
    numericValue: 63,
    title: 'Typing Preference',
    studentContext:
      'Students default to typing because voice feels hidden or disruptive to quick exam prep.',
    designFix:
      'First-week quick-entry chips, hybrid text+voice blackboard, and a warm-gold 24×7 Tutor entry right on the mic trigger.',
    targetScreen: 'home',
    targetScreenLabel: 'Screen 1 · Home & Discovery',
  },
  {
    id: 'accuracy',
    percentage: '26.7%',
    numericValue: 26.7,
    title: 'Accuracy & Accent Concerns',
    studentContext:
      'Indian English accents and code-switched Hinglish get misheard or drift back to English mid-doubt.',
    designFix:
      'Live editable transcript box to fix words before sending + persistent Language Lock (EN | Hinglish | हिंदी) bound to en-IN / hi-IN.',
    targetScreen: 'tutor',
    targetScreenLabel: 'Screen 3 · Active Voice Tutor',
  },
  {
    id: 'embarrassment',
    percentage: '23.3%',
    numericValue: 23.3,
    title: 'Public Embarrassment',
    studentContext:
      'Studying in college libraries, hostels, or coaching halls makes spoken AI replies socially awkward.',
    designFix:
      'One-tap Quiet / Library Mode immediately mutes spoken TTS while keeping live blackboard equations and text explanations active.',
    targetScreen: 'tutor',
    targetScreenLabel: 'Screen 3 · Quiet / Library Mode',
  },
  {
    id: 'privacy',
    percentage: '16.7%',
    numericValue: 16.7,
    title: 'Privacy Anxiety',
    studentContext:
      'Hesitation around voice recording storage and sharing under Indian data protection expectations.',
    designFix:
      'Non-blocking inline DPDPA 2023 security strip inside the Tutor Hub explaining encryption and zero third-party sharing.',
    targetScreen: 'hub',
    targetScreenLabel: 'Screen 2 · 24×7 Tutor Hub',
  },
  {
    id: 'control',
    percentage: '10%',
    numericValue: 10,
    title: 'Lack of Control',
    studentContext:
      'Students feel locked into a fast, unstoppable audio monologue during tricky numericals.',
    designFix:
      'Speech pacing chips (0.75× | 1× | 1.25×), tap-to-interrupt voice orb, instant pause/mute, and step-by-step blackboard pacing.',
    targetScreen: 'tutor',
    targetScreenLabel: 'Screen 3 · Pacing & Controls',
  },
];

/**
 * Local deterministic tutor responder that keeps replies strictly locked
 * to the chosen language (EN | Hinglish | हिंदी) and updates the blackboard topic.
 */
export function generateMockTutorResponse(
  utterance: string,
  language: LanguageLock,
  currentTopicId: string
): {
  replyText: string;
  nextTopicId: string;
  revealStepCount: number;
} {
  const q = utterance.toLowerCase();

  let nextTopicId = currentTopicId;
  if (q.includes('gauss') || q.includes('गॉस') || q.includes('flux') || q.includes('फिजिक्स')) {
    nextTopicId = 'physics-gauss';
  } else if (q.includes('sn1') || q.includes('sn2') || q.includes('organic') || q.includes('umbrella')) {
    nextTopicId = 'chem-sn1-sn2';
  } else if (q.includes('deriv') || q.includes('differen') || q.includes('3x') || q.includes('calculus')) {
    nextTopicId = 'calculus-derivative';
  } else if (
    q.includes('2x') ||
    q.includes('14') ||
    q.includes('minus 5') ||
    q.includes('-5') ||
    q.includes('linear') ||
    q.includes('x = 7')
  ) {
    nextTopicId = 'linear-equations';
  }

  // Specific doubt replies per topic + locked language
  if (nextTopicId === 'linear-equations') {
    const askingAboutStep1 = q.includes('14') || q.includes('5') || q.includes('transpose') || q.includes('plus');
    if (language === 'hi') {
      return {
        nextTopicId,
        revealStepCount: askingAboutStep1 ? 2 : 3,
        replyText: askingAboutStep1
          ? 'बिल्कुल सही पकड़ा! समीकरण को संतुलित रखने के लिए दोनों तरफ 5 जोड़ते हैं। तो बाईं ओर का -5 कट जाता है और दाईं ओर 9 + 5 = 14 बन जाता है। अब 2x = 14 है — आगे x निकालने के लिए 2 से भाग देंगे।'
          : 'आसान है! पहले दोनों तरफ 5 जोड़ें ताकि 2x = 14 मिले। फिर दोनों तरफ 2 से भाग दें, तो x = 7 आता है। जांच करें: 2 गुना 7 घटा 5 बराबर 9। बिल्कुल सही!',
      };
    }
    if (language === 'hinglish') {
      return {
        nextTopicId,
        revealStepCount: askingAboutStep1 ? 2 : 3,
        replyText: askingAboutStep1
          ? 'Bilkul sahi pakda! Equation balance rakhne ke liye dono sides par +5 add karte hain. Isliye left side ka -5 cancel ho jata hai aur right side mein 9 + 5 = 14 ban jata hai. Ab 2x = 14 ko 2 se divide karo to x = 7 milta hai.'
          : 'Simple hai! Step 1 mein -5 ko right side bhejo to 2x = 9 + 5 = 14. Step 2 mein dono sides ko 2 se divide karo, so x = 7. Quick check: 2 into 7 minus 5 equals 9 — ekdum correct!',
      };
    }
    return {
      nextTopicId,
      revealStepCount: askingAboutStep1 ? 2 : 3,
      replyText: askingAboutStep1
        ? 'Great question! Yes, transposing -5 across the equals sign is the same as adding 5 to both sides. That cancels -5 on the left and gives 9 + 5 = 14 on the right. Dividing both sides by 2 gives x = 7.'
        : 'To isolate x in 2x - 5 = 9, first add 5 to both sides so 2x = 14. Next, divide both sides by 2 to get x = 7. Double-checking: 2 times 7 minus 5 equals 9.',
    };
  }

  if (nextTopicId === 'physics-gauss') {
    if (language === 'hi') {
      return {
        nextTopicId,
        revealStepCount: 3,
        replyText:
          'गॉस के नियम को एक कमरे में जलते बल्ब की तरह समझिए। कमरे से बाहर निकलने वाली कुल रोशनी केवल अंदर रखे बल्ब की शक्ति पर निर्भर करती है, कमरे के आकार पर नहीं। इसी तरह कुल विद्युत फ्लक्स, अंदर बंद आवेश q बटा एप्सिलॉन-नॉट के बराबर होता है।',
      };
    }
    if (language === 'hinglish') {
      return {
        nextTopicId,
        revealStepCount: 3,
        replyText:
          "Gauss's Law ko aise socho jaise ek glass sphere ke andar bulb rakha ho. Bahar aane wala total flux sirf andar ke enclosed charge q par depend karta hai, shape par nahi. Formula hai E into 4 pi r-square equals q by epsilon-naught.",
      };
    }
    return {
      nextTopicId,
      revealStepCount: 3,
      replyText:
        "Think of Gauss's Law like a light bulb inside a closed box: total light leaving depends only on the bulb inside, not the box shape. So total electric flux equals enclosed charge divided by epsilon-naught, giving E equals q over 4 pi epsilon-naught r squared.",
    };
  }

  if (nextTopicId === 'chem-sn1-sn2') {
    if (language === 'hi') {
      return {
        nextTopicId,
        revealStepCount: 3,
        replyText:
          'SN1 दो चरणों में होता है — पहले पुराना समूह हटता है और कार्बोकैटायन बनता है। SN2 एक ही चरण में पीछे से हमला करता है, जैसे तेज हवा में छाता उलट जाता है — इसे ही वॉल्डेन इनवर्जन कहते हैं।',
      };
    }
    if (language === 'hinglish') {
      return {
        nextTopicId,
        revealStepCount: 3,
        replyText:
          'Umbrella analogy yaad rakho! SN2 ek hi step mein backside se attack karta hai, jaise tez hawa mein umbrella ulta flip ho jata hai — isko Walden inversion kehte hain. Aur SN1 do steps mein hota hai, pehle 3-degree carbocation banta hai.',
      };
    }
    return {
      nextTopicId,
      revealStepCount: 3,
      replyText:
        'Picture an umbrella flipping inside out in strong wind — that is SN2! The nucleophile attacks from the back in one concerted step. SN1 takes two steps, forming a planar carbocation first, which is why tertiary halides prefer SN1.',
    };
  }

  // Calculus derivative default
  if (language === 'hi') {
    return {
      nextTopicId,
      revealStepCount: 3,
      replyText:
        'पावर रूल लगाते हैं: 3x² का अवकलज 6x होगा, -4x का अवकलज -4, और अचर 7 का शून्य हो जाता है। तो अंतिम उत्तर f dash x बराबर 6x घटा 4 है।',
    };
  }
  if (language === 'hinglish') {
    return {
      nextTopicId,
      revealStepCount: 3,
      replyText:
        'Power rule lagao: 3x square ka derivative 2 aage aakar 6x banega, -4x ka -4 bachega, aur constant 7 zero ho jayega. So final derivative hai 6x minus 4. x equal to 2 par slope 8 aayega!',
    };
  }
  return {
    nextTopicId,
    revealStepCount: 3,
    replyText:
      'Using the power rule term by term: 3x squared becomes 6x, minus 4x becomes minus 4, and the constant 7 drops to zero. So the derivative is 6x minus 4, giving a slope of 8 at x equals 2.',
  };
}
