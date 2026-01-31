import { TranslationKeys } from './zh';

export const en: TranslationKeys = {
  // Common
  common: {
    loading: 'Loading...',
    back: 'Back',
    next: 'Next',
    cancel: 'Cancel',
    confirm: 'Confirm',
    delete: 'Delete',
    save: 'Save',
    share: 'Share',
    copy: 'Copy',
    home: 'Home',
    history: 'History',
  },

  // Navigation
  nav: {
    home: 'Home',
    history: 'History',
    guide: 'Guide',
    bagua: '☰',
  },

  // Landing Page - Hero
  hero: {
    badge: 'WEB3 Feng Shui System',
    title1: 'Converge',
    title2: 'Trade',
    subtitle: 'When chaos clouds the mind, let an image be your guide. Observe its form, read its flow, and converge to clarity — generating your',
    subtitleHighlight: 'Converge Index',
    subtitleEnd: 'with actionable insights, ready to execute.',
    sponsorText: 'Community Sponsor: ',
    btnStart: 'Start Analysis',
    btnCommunity: 'Join Community',
    trustPrivacy: 'Privacy Protected',
    trustOther: 'Secure',
    trustInstant: 'Instant Analysis',
    // Dual Entry
    fengshui: {
      title: 'Feng Shui',
      subtitle: 'Environment Analysis',
      desc: 'Capture your trading desk for feng shui diagnosis',
      btn: 'Start Analysis',
    },
    itemMatch: {
      title: 'Item Match',
      subtitle: 'Five Elements Affinity',
      desc: 'Upload item photo to check compatibility',
      btn: 'Start Matching',
    },
    palmReading: {
      title: 'Palm Reading',
      subtitle: 'Destiny Analysis',
      desc: 'Upload palm photo to reveal trading potential',
      btn: 'Start Reading',
    },
  },

  // Landing Page - Value Cards
  valueCards: {
    sectionTitle: 'Three Pillars',
    sectionSubtitle: 'Observe · Understand · Center',
    card1Title: 'Form Analysis',
    card1Subtitle: 'Gateway of Insight',
    card1Desc: 'No guesswork, only observation: harsh lighting, disrupted flow, cluttered pressure — transform vague discomfort into clear, actionable insights.',
    card2Title: 'Five Elements',
    card2Subtitle: 'Path of Balance',
    card2Desc: 'Beyond rearranging objects, we harmonize rhythms. Using the Five Elements framework, we rebalance warmth, space, and energy, letting your mind settle and focus return naturally.',
    card3Title: 'Converge Seal',
    card3Subtitle: 'Harbor of Return',
    card3Desc: 'Capture your "convergence moment" as a seal. One card, one insight, two key actions. For self-reflection or sharing — witness the journey from chaos to clarity.',
  },

  // Landing Page - Example Carousel
  examples: {
    sectionTitle: 'Past Analyses',
    sectionSubtitle: 'Real user case studies',
    tabOverview: 'Overview',
    tabFiveElement: 'Elements',
    tabLayout: 'Layout',
    tabLucky: 'Fortune',
    convergeIndex: 'Converge Index',
    classicQuote: 'Classic Quote',
    formulas: 'Feng Shui Principles',
    imageDescription: 'Observation: ',
    observations: 'Analysis',
    suggestions: 'Recommendations',
    tradingAdvice: 'Trading Wisdom',
    priorityUrgent: 'Urgent',
    priorityImportant: 'Important',
    priorityOptional: 'Optional',
    layoutMingTang: 'Open Space',
    layoutBackSupport: 'Back Support',
    layoutLeftDragon: 'Left Dragon',
    layoutRightTiger: 'Right Tiger',
    layoutOrganization: 'Organization',
    layoutLighting: 'Lighting',
    dominant: 'Strongest: ',
    lacking: 'Weakest: ',
  },

  // Footer
  footer: {
    privacy: 'Privacy Notice: Images are used for instant analysis only, leaving no trace. EXIF data will be automatically removed before upload.',
    disclaimer: 'Disclaimer: Feng Shui is an environmental study. This analysis is for reference only. Trading involves risk; profits and losses are your responsibility.',
    copyright: 'ConvergeTrade',
  },

  // Upload Page
  upload: {
    steps: ['Capture', 'Concern', 'Profile', 'Result'],
    backHome: 'Back to Home',
    title: 'Upload Your Desk Photo',
    nextStep: 'Next: Select Your Concern',
    photoGuideTitle: 'Photo Tips',
    guideFullDesk: 'Include Full Desk',
    guideFullDeskDesc: 'Let AI see your complete trading environment',
    guideLight: 'Good Lighting',
    guideLightDesc: 'Avoid too dark or overexposed photos',
    guidePrivacy: 'Protect Privacy',
    guidePrivacyDesc: 'Cover or remove IDs, passwords, etc.',
    guideData: 'Hide Trading Data',
    guideDataDesc: 'Account balance, positions and other sensitive info',
    privacyNote: 'Photos are used for this analysis only and will not be stored. EXIF data (location, device) will be automatically removed before upload.',
    dropzone: 'Drag and drop an image here, or click to select',
    supportedFormats: 'Supports JPG, PNG, WebP',
    uploaded: '✓ Photo uploaded',
    compressed: 'Compressed',
  },

  // Generating Animation
  generating: {
    invalidScene: 'Please Upload a Scene Photo',
    analysisFailed: 'Analysis Failed',
    invalidSceneHint: 'Please upload a photo of your trading desk, office environment, or indoor space for professional feng shui analysis',
    btnReupload: 'Upload Again',
    analyzing: 'The master is analyzing your space...',
    phases: {
      observe: 'Observe',
      observeDesc: 'Reading forms and energy...',
      analyze: 'Analyze',
      analyzeDesc: 'Calculating Five Elements...',
      converge: 'Converge',
      convergeDesc: 'Forming the final reading...',
    },
    wisdoms: [
      'Gather wind and energy, wealth follows',
      'Open space brings open vision',
      'Strong backing, confident holding',
      'Five Elements in harmony, balanced moves',
      'Still waters run deep',
      'Flow with the trend, not against',
      'Calm mind sees the pattern',
      'Environment shapes mindset',
    ],
  },

  // Concern Page
  concern: {
    steps: ['Upload', 'Concern', 'Profile', 'Result'],
    backUpload: 'Back to Upload',
    title: 'Select Your Current Concern',
    subtitle: 'Choose what best describes your current state for more targeted advice',
    nextStep: 'Next: Birth Info (Optional)',
    concerns: {
      restless: {
        title: 'Restless Mind',
        desc: 'Unable to stay calm while trading, frequent operations, prone to impulsive decisions',
      },
      scattered: {
        title: 'Scattered Focus',
        desc: 'Attention scattered, difficulty focusing on analysis and strategy execution',
      },
      sleepless: {
        title: 'Late Night Trading',
        desc: 'Staying up late watching markets, disrupted schedule affecting judgment',
      },
      overtrading: {
        title: 'Not Taking Profits',
        desc: 'Overconfident after profits, not taking profits in time, eventually giving back gains',
      },
      chasing: {
        title: 'Chasing Losses',
        desc: 'Unwilling to cut losses, keep adding positions, getting deeper into trouble',
      },
    },
  },

  // Birth Page
  birth: {
    steps: ['Upload', 'Concern', 'Profile', 'Result'],
    backConcern: 'Back to Concern',
    title: 'Birth Information',
    subtitle: 'Providing birth info allows for more personalized Five Elements analysis and feng shui recommendations',
    tabDatetime: 'Date & Time',
    tabBazi: 'Chinese Astrology',
    year: 'Year',
    month: 'Month',
    day: 'Day',
    hour: 'Birth Hour (Optional)',
    hourUnknown: 'Unknown',
    hours: {
      zi: 'Zi (23:00-01:00)',
      chou: 'Chou (01:00-03:00)',
      yin: 'Yin (03:00-05:00)',
      mao: 'Mao (05:00-07:00)',
      chen: 'Chen (07:00-09:00)',
      si: 'Si (09:00-11:00)',
      wu: 'Wu (11:00-13:00)',
      wei: 'Wei (13:00-15:00)',
      shen: 'Shen (15:00-17:00)',
      you: 'You (17:00-19:00)',
      xu: 'Xu (19:00-21:00)',
      hai: 'Hai (21:00-23:00)',
    },
    yearPillar: 'Year Pillar',
    monthPillar: 'Month Pillar',
    dayPillar: 'Day Pillar',
    hourPillar: 'Hour Pillar (Optional)',
    privacyNote: 'Birth information is used for this Five Elements analysis only and will not be stored.',
    btnStart: 'Start Analysis',
    btnSkip: 'Skip This Step',
    required: '*',
  },


  // Result Page
  result: {
    navHome: 'Home',
    navHistory: 'History',
    imageDescription: 'Observation: ',
    tradingAdvice: 'Trading Wisdom',
    btnNewAnalysis: 'Start New Analysis',
    analysisTime: 'Analysis Time: ',
    observations: {
      title: 'Observations',
      categories: {
        environment: 'Environment',
        posture: 'Ergonomics',
        objects: 'Desk Items',
        lighting: 'Lighting',
        organization: 'Organization',
      },
      importance: {
        high: 'High',
        medium: 'Medium',
        low: 'Low',
      },
      impact: 'Trading Impact: ',
      collapse: 'Collapse',
      showAll: 'Show all {count} items',
    },
    suggestions: {
      title: 'Action Items',
      completed: 'Completed {done}/{total}',
      priority: {
        urgent: 'Urgent',
        important: 'Important',
        optional: 'Optional',
      },
      effort: {
        easy: 'Easy',
        medium: 'Medium',
        hard: 'Hard',
      },
      relatedObs: 'Related to #{num}',
    },
    luckyItems: {
      title: 'Lucky Items',
      elements: {
        metal: 'Metal',
        wood: 'Wood',
        water: 'Water',
        fire: 'Fire',
        earth: 'Earth',
      },
      taboo: 'Avoid: ',
      disclaimer: '* Lucky items are for reference only, sincerity matters most',
    },
    convergeIndex: {
      label: 'Index',
      title: 'Converge Index',
      levels: {
        excellent: 'Excellent',
        good: 'Good',
        fair: 'Fair',
        poor: 'Needs Work',
        bad: 'Critical',
      },
    },
    fiveElements: {
      title: 'Five Elements Energy',
      wood: 'Wood',
      fire: 'Fire',
      earth: 'Earth',
      metal: 'Metal',
      water: 'Water',
      woodDesc: 'Growth · Patience',
      fireDesc: 'Action · Decision',
      earthDesc: 'Stability · Grounding',
      metalDesc: 'Precision · Wealth',
      waterDesc: 'Wisdom · Calm',
      dominant: 'Strongest',
      lacking: 'Needs',
      strongLabel: '↑',
      weakLabel: '↓',
    },
    layout: {
      title: 'Layout Six Dimensions',
      average: 'Average',
      points: 'pts',
      mingTang: 'Open Space',
      backSupport: 'Back Support',
      leftDragon: 'Left Dragon',
      rightTiger: 'Right Tiger',
      organization: 'Organization',
      lighting: 'Lighting',
      mingTangDesc: 'Front space openness, affects decision vision',
      backSupportDesc: 'Back support stability, affects holding confidence',
      leftDragonDesc: 'Left energy field, should be high and active',
      rightTigerDesc: 'Right energy field, should be low and calm',
      organizationDesc: 'Desk orderliness, affects clarity of thought',
      lightingDesc: 'Light appropriateness, affects mental balance',
      levels: {
        excellent: 'Excellent',
        good: 'Good',
        fair: 'Fair',
        weak: 'Weak',
        poor: 'Poor',
      },
      overallLabel: 'Layout Grade:',
      overall: {
        excellent: 'Supreme · Gather Wind & Energy',
        good: 'Upper · Proper Layout',
        fair: 'Upper-Mid · Adjustable',
        weak: 'Mid · Needs Improvement',
        poor: 'Lower · Urgent Adjustment',
      },
    },
    shareCard: {
      title1: 'Converge',
      title2: 'Trade',
      userImage: 'User Desk',
      scoreUnit: 'pts',
      observationLabel: 'Analysis',
      btnSave: 'Save Card',
      dialogTitle: 'Converge Card',
      btnSaveImage: 'Save Image',
      btnCopyText: 'Copy Text',
      btnShareX: 'Share on X (Twitter)',
    },
  },

  // History Page
  history: {
    backHome: 'Back to Home',
    title: 'History',
    btnClearAll: 'Clear All',
    empty: 'No analysis records yet',
    btnStart: 'Start Analysis',
    deleteDialog: {
      title: 'Delete Record',
      message: 'Are you sure you want to delete this record? This action cannot be undone.',
    },
    clearDialog: {
      title: 'Clear All Records',
      message: 'Are you sure you want to clear all history? This action cannot be undone.',
    },
  },

  // Metadata
  metadata: {
    title: 'ConvergeTrade - Trading Desk Feng Shui',
    description: 'Upload your trading desk photo and get professional feng shui analysis with actionable recommendations',
    keywords: 'trading feng shui, desk analysis, converge index, trading psychology, five elements',
    ogDescription: 'Upload your trading desk photo and discover hidden energy patterns affecting your trading',
  },

  // Share text
  share: {
    template: `【ConvergeTrade · Converge Index {score}】

{keywords}

{summary}

----------------
{slogan}

👇 Check your Converge Index
#ConvergeTrade #TradingFengShui #Web3`,
    slogans: [
      'Your desk reflects your trading mind',
      'Gather energy, gather wealth',
      'Clean desk, clear mind',
      'Losing money is fine, leaking fortune is not',
      'Without backing, how can you withstand drawdowns',
    ],
  },

  // Item Match
  itemMatch: {
    upload: {
      steps: ['Upload Item', 'Birth Info', 'Compatibility'],
      title: 'Upload Item Photo',
      subtitle: 'Capture the item you want to analyze for Five Elements compatibility',
      guide: {
        title: 'Photo Tips',
        tip1: 'Make sure the item is clearly visible',
        tip2: 'Good lighting to see materials and colors',
        tip3: 'Focus on single item, avoid cluttered background',
        tip4: 'Do not upload QR codes, screenshots, or text images',
      },
      itemName: 'Item Name (Optional)',
      itemNamePlaceholder: 'e.g., Amethyst Bracelet',
      materialHint: 'Material Hint (Optional)',
      materialHintPlaceholder: 'e.g., Natural Crystal, Rosewood',
      nextStep: 'Next: Birth Info',
    },
    birth: {
      title: 'Birth Information',
      subtitle: 'Item Match requires your birth info for Five Elements compatibility analysis',
      required: '* Birth information is required for Five Elements matching',
      btnAnalyze: 'Start Compatibility Analysis',
    },
    generating: {
      title: 'Analyzing compatibility...',
      invalidItem: 'Please Upload an Item Photo',
      invalidItemHint: 'Please upload photos of jewelry, decorations, or daily items. QR codes and screenshots cannot be analyzed.',
      phases: {
        observe: 'Identify',
        observeDesc: 'Analyzing material, color, form...',
        analyze: 'Match',
        analyzeDesc: 'Calculating Five Elements compatibility...',
        converge: 'Conclude',
        convergeDesc: 'Generating compatibility result...',
      },
    },
    result: {
      compatibilityIndex: 'Compatibility Index',
      verdict: {
        fit: 'Compatible',
        adjustable: 'Adjustable',
        unfit: 'Incompatible',
      },
      itemProfile: {
        title: 'Item Five Elements Profile',
        primary: 'Primary Element',
        secondary: 'Secondary Element',
        evidence: 'Identification Basis',
      },
      userProfile: {
        title: 'Your Five Elements Need',
        need: 'Favorable',
        avoid: 'Unfavorable',
      },
      analysis: {
        title: 'Compatibility Analysis',
      },
      classics: {
        title: 'Classic Formulas',
      },
      trading: {
        title: 'Trading Wisdom',
        strengths: 'Trading Benefits',
        cautions: 'Cautions',
        bestTiming: 'Best Timing',
      },
      recommendations: {
        title: 'Usage Recommendations',
        doNow: 'Immediate Actions',
        howToUse: 'Usage Scenarios',
        pairing: 'Pairing Suggestions',
        alternatives: 'Alternatives',
        tips: 'Tips',
        avoid: 'Avoid',
      },
      shareCard: {
        title: 'Item Match',
        btnSave: 'Save Card',
      },
      btnNewAnalysis: 'Analyze New Item',
    },
  },

  // Palm Reading
  palm: {
    upload: {
      steps: ['Upload Palm', 'Birth Info', 'Reading'],
      title: 'Upload Palm Photo',
      subtitle: 'Capture your palm to reveal destiny and trading potential',
      handTypeLabel: 'Select hand to analyze',
      rightHand: 'Right Hand',
      rightHandDesc: 'Developed traits',
      leftHand: 'Left Hand',
      leftHandDesc: 'Innate potential',
      guide: {
        title: 'Photo Tips',
        tip1: 'Palm facing up, fingers naturally spread',
        tip2: 'Even lighting, clear palm lines visible',
        tip3: 'Palm should fill most of the frame',
        tip4: 'Avoid back of hand, fist, or blurry photos',
      },
      nextStep: 'Next: Birth Info',
    },
    birth: {
      title: 'Birth Info (Optional)',
      subtitle: 'Providing birth info allows cross-validation with BaZi for better accuracy',
      optional: 'This step is optional, you can skip and proceed with palm reading',
      btnAnalyze: 'Start Palm Reading',
      btnSkip: 'Skip, Analyze Directly',
    },
    generating: {
      title: 'Reading your palm...',
      invalidPalm: 'Cannot Identify Palm',
      invalidPalmHint: 'Please upload a clear photo of your palm facing up, fingers spread, with good lighting',
      phases: {
        observe: 'Observe',
        observeDesc: 'Analyzing hand shape, lines, mounts...',
        analyze: 'Interpret',
        analyzeDesc: 'Reading three main lines, eight mounts...',
        converge: 'Conclude',
        convergeDesc: 'Generating palm reading...',
      },
    },
    result: {
      fortuneIndex: 'Fortune Index',
      tradingPotential: 'Trading Potential',
      mainLines: 'Three Main Lines',
      auxLines: 'Auxiliary Lines',
      mounds: 'Eight Mounts',
      specialPatterns: 'Special Patterns',
      tradingAdvice: 'Trading Advice',
      classics: 'Classic References',
      formulas: 'Palmistry Formulas',
      btnNewAnalysis: 'Read Again',
    },
  },
};
