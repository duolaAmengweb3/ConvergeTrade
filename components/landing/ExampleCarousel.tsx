'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useTranslation } from '@/lib/i18n/context';

const examples = [
  {
    id: 1,
    image: '/examples/FoaA-CuaMAA4Wuo.jpeg',
    convergeIndex: 65,
    keywords: ['明堂开阔', '气场流散', '多屏并列'] as [string, string, string],
    summary: '此局采光充沛、视野开阔，利于信息捕捉。然开放式布局人流往来，气场难聚，座位无实墙为靠，需加固根基方可稳健操盘。',
    imageDescription: '开放式办公空间，多台显示器并排放置，玻璃隔断通透明亮。MacBook搭配外接大屏，桌面有平板、手机等设备，整体呈现现代科技办公氛围。',
    blessingWord: '聚气凝神，稳中求进',
    // 风水口诀与典籍
    fengShuiWisdom: {
      classic: '《阳宅三要》',
      quote: '门主灶为阳宅三要，背后无靠主心神不宁',
      interpretation: '阳宅风水以门、主卧、灶为三大要素。办公环境中，座位背后的"靠山"同样重要，无靠则如临深渊，心无定所。'
    },
    formulas: [
      { name: '靠山诀', content: '背后有靠，贵人相助；背后无靠，劳而无功' },
      { name: '明堂诀', content: '明堂容万马，富贵自天来；明堂若逼仄，财帛难聚怀' },
      { name: '五行生克', content: '金旺木衰，决断有余而耐心不足，急功近利之象' }
    ],
    fiveElementAnalysis: {
      wood: 35,
      fire: 45,
      earth: 40,
      metal: 75,
      water: 55,
      dominant: '金',
      lacking: '木',
      analysis: '《黄帝内经》云："金曰从革"，金主决断、肃杀。此局金气过旺达75，木气仅35，犯"金克木"之象。金旺则性急易躁，木衰则缺乏生机与耐心，主短线频繁操作而难以长持。'
    },
    layoutScore: {
      mingTang: 90,
      backSupport: 35,
      leftDragon: 50,
      rightTiger: 60,
      organization: 65,
      lighting: 88
    },
    observations: [
      { content: '明堂极为开阔，视野可达数十米。《葬书》云："明堂开阔，财源广进"，此为大利之象，主目光长远，利于把握大势', category: 'environment', importance: 'high' },
      { content: '座位后方为开放通道，犯"背后无靠"之大忌。《八宅明镜》有云："宅后宜有靠，无靠则不安"，主持仓时心虚胆怯，稍有波动便惶恐离场', category: 'environment', importance: 'high' },
      { content: '桌面绿植稀缺，木气不足。风水云："无木则无生气"，缺少生发之力', category: 'objects', importance: 'medium' },
      { content: '人工照明充足均匀，光线适宜。《阳宅集成》云："光明则阳气足"，此为吉象', category: 'lighting', importance: 'medium' }
    ],
    suggestions: [
      { title: '速立靠山', description: '古诀云"有靠山者，得贵人助"。于座椅后方添置1.5米以上高背屏风或龟背竹等大叶绿植，形成虚拟靠山，可增强持仓定力', priority: 'urgent' },
      { title: '增木补气', description: '《五行大义》言"木主仁，主生发"。桌面东方位摆放富贵竹或绿萝，以木泄金、生发木气，养心性之耐心', priority: 'important' },
      { title: '金水相生', description: '金旺需水泄，于桌面北方位置一杯清水或小型水晶球，取"金生水、水泄金"之理，柔化金气之刚', priority: 'optional' }
    ],
    luckyItems: [
      { element: '木', item: '富贵竹九支', reason: '九为阳数之极，九支富贵竹可最大化生旺木气，以木泄金，调和五行', placement: '桌面左侧东方位，竹高宜过肩' },
      { element: '水', item: '天然黑曜石球', reason: '黑曜石属水，可泄金气之锐，又可镇定心神，《本草纲目》载其有安神之效', placement: '桌面北方位，忌与红色物品同放' }
    ],
    tradingAdvice: '《易经》乾卦九三爻辞云："君子终日乾乾，夕惕若厉，无咎"。此局利于日内短线，但切忌重仓过夜。每单交易前默数三秒，待心绪平稳再行下单，是为"惕若厉"之道。'
  },
  {
    id: 2,
    image: '/examples/G1B3BTJbIAEPGVo.jpeg',
    convergeIndex: 85,
    keywords: ['藏风聚气', '阴阳互补', '灵兽守护'] as [string, string, string],
    summary: '上佳之局。L型双工位据角落而设，藏风聚气，背靠实墙稳如磐石。原木桌面木气充盈，灵猫坐镇化解燥气，阴阳调和，诸事顺遂。',
    imageDescription: 'L型双工位家庭办公空间，左侧工位配单显示器与KEF专业音箱，有猫咪陪伴；右侧工位为Mac双屏编程环境。Herman Miller人体工学椅，原木桌面，角落布局靠墙而设。',
    blessingWord: '静水流深，厚积薄发',
    fengShuiWisdom: {
      classic: '《葬书》',
      quote: '气乘风则散，界水则止，古人聚之使不散，行之使有止，故谓之风水',
      interpretation: '郭璞《葬书》此言道出风水精髓——藏风聚气。角落之位，两墙相护，气流回旋而不散，正合此理。'
    },
    formulas: [
      { name: '藏风诀', content: '两墙相夹为藏风，气聚财聚人心定' },
      { name: '靠山诀', content: '背靠实墙如靠山，任凭风浪心不乱' },
      { name: '动静诀', content: '左动右静阴阳分，动主生发静主藏' }
    ],
    fiveElementAnalysis: {
      wood: 75,
      fire: 40,
      earth: 60,
      metal: 50,
      water: 65,
      dominant: '木',
      lacking: '火',
      analysis: '原木桌面与暖气片形成"水生木"之局，木气旺盛达75。《五行大义》云："木曰曲直"，主生发、耐心、仁厚。水木相生，格局流通。稍缺火气，可添暖光补之。'
    },
    layoutScore: {
      mingTang: 60,
      backSupport: 95,
      leftDragon: 75,
      rightTiger: 70,
      organization: 88,
      lighting: 72
    },
    observations: [
      { content: '背靠双面实墙，形成坚实靠山。《阳宅十书》云："背后有靠，升官有望"，此为上佳格局，主持仓稳健、心无旁骛', category: 'environment', importance: 'high' },
      { content: 'L型双工位，左侧主研究、右侧主执行，暗合"左青龙右白虎"之势。风水诀云："龙动虎静，动静相宜"，主决策有据、执行有力', category: 'organization', importance: 'high' },
      { content: '灵猫常驻桌上，为"活气"之象。古人云："宅有生气则旺"，灵猫灵动，可化解电子设备之燥气，增添生机', category: 'objects', importance: 'medium' },
      { content: '原木桌面取材天然，木气充盈。《木经》云："木有生生之德"，主耐心与成长', category: 'objects', importance: 'medium' },
      { content: '专业音箱左右对称，声场和谐。对称为阴阳平衡之象，有助专注', category: 'objects', importance: 'low' }
    ],
    suggestions: [
      { title: '守成为上', description: '《易经》坤卦云："地势坤，君子以厚德载物"。当前格局已臻上乘，守成即可，切勿妄动破坏既有气场', priority: 'important' },
      { title: '添火增运', description: '五行流通诀云："木旺宜火泄，火旺则木秀"。于南方位添置暖色台灯或红色小摆件，引火气以助木气外发', priority: 'optional' },
      { title: '财位激活', description: '此局东南角为财位，《玄空飞星》云该位宜见水。可置紫水晶簇或小型流水摆件，激活财运', priority: 'optional' }
    ],
    luckyItems: [
      { element: '火', item: '天然红玛瑙手串', reason: '红玛瑙属火，色泽温润。《本草纲目》载其可"养心血、安心神"，补火之余亦可增强决断之勇', placement: '置于桌面南方位，或佩戴于手' },
      { element: '水', item: '天然紫水晶簇', reason: '紫水晶属水，《博物志》云其可"开慧增智"。置于财位可引财气，又可增强分析研判之能', placement: '桌面东南角财位，晶尖朝上' }
    ],
    tradingAdvice: '《道德经》云："上善若水，水善利万物而不争"。此局水木相生，宜顺势而为，中长线布局为佳。猫咪安卧时气场最稳，此时决策往往灵验。切记：灵猫躁动时，市场亦多躁动，宜观望。'
  },
  {
    id: 3,
    image: '/examples/GMGPWQfaMAAAbzB.jpeg',
    convergeIndex: 78,
    keywords: ['文昌得力', '福禄双全', '书气盈室'] as [string, string, string],
    summary: '文昌大旺之局。书架环绕，藏书丰厚，书气盈室主智慧洞察。葫芦收煞聚财，悟空摆件镇守主破局突围，传统风水布局得当。稍显繁杂，宜作留白。',
    imageDescription: '书房办公环境，满墙书架藏书丰富。双显示器设置，桌上可见葫芦、孙悟空摆件、乐高汽车模型、Switch游戏机等。原木桌面暖色调，物品丰富但略显拥挤。',
    blessingWord: '博观约取，厚积薄发',
    fengShuiWisdom: {
      classic: '《阳宅三要》',
      quote: '书房宜明净，书多则文昌旺，然物杂则气滞',
      interpretation: '书房为文昌位所在，藏书丰富可催旺智慧运。但《阳宅集成》亦云："室雅何须大，花香不在多"，物品过繁则气场拥塞，需留三分白以通气。'
    },
    formulas: [
      { name: '文昌诀', content: '案头书卷气自华，文昌照命智慧发' },
      { name: '葫芦诀', content: '葫芦谐音福禄，口小肚大能收煞聚财' },
      { name: '留白诀', content: '三分留白气自通，满则溢兮盈则亏' }
    ],
    fiveElementAnalysis: {
      wood: 85,
      fire: 55,
      earth: 70,
      metal: 35,
      water: 45,
      dominant: '木',
      lacking: '金',
      analysis: '书籍五行属木，满墙藏书使木气高达85。《滴天髓》云："木旺无金，枝繁而不果"，木气过旺而金气不足，主研究有余而决断不足，易陷入"分析瘫痪"。'
    },
    layoutScore: {
      mingTang: 55,
      backSupport: 80,
      leftDragon: 70,
      rightTiger: 65,
      organization: 58,
      lighting: 75
    },
    observations: [
      { content: '书架环绕，文昌位大旺。《三元总录》云："文昌方位宜见高"，高大书架正合此法，主智慧通达、信息研判能力超群', category: 'environment', importance: 'high' },
      { content: '葫芦置于桌上，为传统风水吉物。《风水秘旨》云："葫芦化病、收煞、聚财"，其口小腹大，可吸纳秽气、聚敛财气', category: 'objects', importance: 'high' },
      { content: '悟空摆件镇守，取其"大闹天宫"之勇。孙悟空为破局之神，逆境时望之可增添突围之勇气', category: 'objects', importance: 'high' },
      { content: '桌面物品繁多，犯"明堂拥塞"之忌。《阳宅十书》云："案前宜空旷"，物多则气滞，思维亦滞', category: 'organization', importance: 'medium' },
      { content: '原木暖色调，五行属木属火，养心安神。《鲁班经》云："木色黄者为上品"，此为吉象', category: 'environment', importance: 'low' }
    ],
    suggestions: [
      { title: '三分留白', description: '古法云"三分留白，七分实用"。桌面至少留出三分之一空白区域，让气场流通。《黄帝宅经》云："气通则财通"', priority: 'urgent' },
      { title: '补金增断', description: '金主决断，木旺需金来修剪。于桌面西方位（金位）置铜制文昌塔或铜笔筒，取"金克木、木成器"之意，增强执行力', priority: 'important' },
      { title: '定期净化', description: '书多易积尘，尘为滞气。《居家必用》云："香能通神明、辟邪祟"。每周焚一柱檀香或艾草，净化空间能量', priority: 'important' }
    ],
    luckyItems: [
      { element: '金', item: '纯铜文昌塔', reason: '文昌塔为功名利禄之象征，铜制属金可补金气不足。《阳宅三要》云："文昌塔置于案头，主功名显达"', placement: '桌面西方位，塔尖朝上，高度宜过眼' },
      { element: '水', item: '天然黑曜石貔貅', reason: '貔貅为招财神兽，黑曜石属水可泄木气。《山海经》载貔貅"有口无肛，只进不出"，主财源广进', placement: '桌面偏北位置，貔貅头朝窗外或门外' }
    ],
    tradingAdvice: '《孙子兵法》云："夫未战而庙算胜者，得算多也"。此局利于研究分析、谋定后动。做决策前离开书桌走动片刻，古法云"动中生智"，可避免过度思虑。行情逆转时望向悟空，默念"定海神针"，以壮胆气。'
  },
];

export default function ExampleCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'overview' | 'fiveElement' | 'layout' | 'items'>('overview');
  const t = useTranslation();

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % examples.length);
    setActiveTab('overview');
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + examples.length) % examples.length);
    setActiveTab('overview');
  };

  const current = examples[currentIndex];

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-accent-jade';
    if (score >= 60) return 'text-accent-gold';
    return 'text-red-400';
  };

  const getElementColor = (element: string) => {
    const colors: Record<string, string> = {
      '木': 'bg-green-500/20 text-green-400 border-green-500/30',
      '火': 'bg-red-500/20 text-red-400 border-red-500/30',
      '土': 'bg-yellow-600/20 text-yellow-500 border-yellow-600/30',
      '金': 'bg-gray-300/20 text-gray-300 border-gray-400/30',
      '水': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      'Wood': 'bg-green-500/20 text-green-400 border-green-500/30',
      'Fire': 'bg-red-500/20 text-red-400 border-red-500/30',
      'Earth': 'bg-yellow-600/20 text-yellow-500 border-yellow-600/30',
      'Metal': 'bg-gray-300/20 text-gray-300 border-gray-400/30',
      'Water': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    };
    return colors[element] || 'bg-white/10 text-white border-white/20';
  };

  return (
    <section className="py-32 px-4 relative overflow-hidden">
      <div className="absolute top-0 bottom-0 left-8 md:left-24 w-px bg-white/5 hidden md:block" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:pl-32"
        >
          <div className="flex items-center gap-4 mb-4">
            <span className="text-accent-gold/60 text-sm tracking-widest font-serif">CASE STUDIES</span>
            <div className="h-px w-20 bg-accent-gold/20" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl text-text-primary mb-2">
            {t.examples.sectionTitle}
          </h2>
          <p className="text-text-secondary mt-2">{t.examples.sectionSubtitle}</p>
        </motion.div>

        <div className="relative md:pl-20">
          <div className="flex flex-col md:flex-row items-start gap-12 md:gap-16">

            {/* Left: Navigation */}
            <div className="hidden md:flex flex-col gap-6 w-1/5 sticky top-32">
              {examples.map((ex, index) => (
                <button
                  key={ex.id}
                  onClick={() => { setCurrentIndex(index); setActiveTab('overview'); }}
                  className={`group flex items-center gap-4 text-left transition-all duration-300 ${index === currentIndex ? 'opacity-100' : 'opacity-40 hover:opacity-70'}`}
                >
                  <span className={`font-serif text-2xl transition-colors ${index === currentIndex ? 'text-accent-gold' : 'text-text-secondary'}`}>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className={`h-px transition-all duration-300 ${index === currentIndex ? 'w-12 bg-accent-gold' : 'w-4 bg-text-secondary'}`} />
                </button>
              ))}
            </div>

            {/* Right: Main Content */}
            <div className="w-full md:w-4/5 relative">
              {/* Mobile Navigation */}
              <div className="absolute -left-4 top-1/2 -translate-y-1/2 z-20 md:hidden">
                <button onClick={prev} className="p-2 text-text-secondary hover:text-accent-gold">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
              </div>
              <div className="absolute -right-4 top-1/2 -translate-y-1/2 z-20 md:hidden">
                <button onClick={next} className="p-2 text-text-secondary hover:text-accent-gold">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                >
                  <div className="bg-bg-secondary/20 backdrop-blur-md border border-white/5 overflow-hidden">
                    {/* Image & Score Header */}
                    <div className="relative">
                      <div className="relative w-full aspect-[16/9] overflow-hidden">
                        <Image src={current.image} alt="案例图片" fill className="object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/40 to-transparent" />
                      </div>

                      {/* Floating Score Card */}
                      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                        <div>
                          <div className="flex gap-2 mb-2">
                            {current.keywords.map((k) => (
                              <span key={k} className="text-xs border border-accent-gold/30 px-2 py-0.5 text-accent-gold bg-bg-primary/80 backdrop-blur">
                                {k}
                              </span>
                            ))}
                          </div>
                          <p className="text-accent-gold font-serif text-sm italic bg-bg-primary/60 backdrop-blur px-2 py-1 inline-block">
                            「{current.blessingWord}」
                          </p>
                        </div>
                        <div className="bg-bg-primary/80 backdrop-blur p-4 text-center">
                          <div className="text-4xl font-serif text-accent-gold">{current.convergeIndex}</div>
                          <div className="text-xs text-text-secondary">{t.examples.convergeIndex}</div>
                        </div>
                      </div>
                    </div>

                    {/* Tab Navigation */}
                    <div className="flex border-b border-white/5">
                      {[
                        { key: 'overview', label: t.examples.tabOverview },
                        { key: 'fiveElement', label: t.examples.tabFiveElement },
                        { key: 'layout', label: t.examples.tabLayout },
                        { key: 'items', label: t.examples.tabLucky },
                      ].map((tab) => (
                        <button
                          key={tab.key}
                          onClick={() => setActiveTab(tab.key as typeof activeTab)}
                          className={`flex-1 py-3 text-sm font-serif transition-colors ${
                            activeTab === tab.key
                              ? 'text-accent-gold border-b-2 border-accent-gold'
                              : 'text-text-secondary hover:text-text-primary'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>

                    {/* Tab Content */}
                    <div className="p-6">
                      {activeTab === 'overview' && (
                        <div className="space-y-6">
                          {/* Summary */}
                          <div>
                            <p className="text-text-primary leading-relaxed">{current.summary}</p>
                          </div>

                          {/* Classic Quote */}
                          <div className="p-4 bg-gradient-to-r from-accent-gold/5 to-transparent border-l-2 border-accent-gold">
                            <div className="flex items-center gap-2 mb-2">
                              <span className="text-accent-gold font-serif">{t.examples.classicQuote}</span>
                              <span className="text-xs text-text-secondary">—— {current.fengShuiWisdom.classic}</span>
                            </div>
                            <p className="text-text-primary font-serif italic mb-2">「{current.fengShuiWisdom.quote}」</p>
                            <p className="text-sm text-text-secondary">{current.fengShuiWisdom.interpretation}</p>
                          </div>

                          {/* Feng Shui Formulas */}
                          <div>
                            <h4 className="font-serif text-lg text-text-primary mb-3">{t.examples.formulas}</h4>
                            <div className="grid gap-2">
                              {current.formulas.map((formula, i) => (
                                <div key={i} className="flex items-start gap-3 p-3 bg-white/5 rounded">
                                  <span className="text-accent-jade font-serif whitespace-nowrap">{formula.name}</span>
                                  <span className="text-text-secondary text-sm">「{formula.content}」</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Image Description */}
                          <div className="p-4 bg-white/5 rounded">
                            <p className="text-sm text-text-secondary">
                              <span className="text-accent-jade">{t.examples.imageDescription}</span>
                              {current.imageDescription}
                            </p>
                          </div>

                          {/* Observations */}
                          <div>
                            <h4 className="font-serif text-lg text-text-primary mb-3">{t.examples.observations}</h4>
                            <div className="space-y-2">
                              {current.observations.map((obs, i) => (
                                <div key={i} className="flex items-start gap-2">
                                  <span className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                                    obs.importance === 'high' ? 'bg-accent-gold' : obs.importance === 'medium' ? 'bg-accent-jade' : 'bg-text-secondary/50'
                                  }`} />
                                  <span className="text-sm text-text-secondary">{obs.content}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Suggestions */}
                          <div>
                            <h4 className="font-serif text-lg text-text-primary mb-3">{t.examples.suggestions}</h4>
                            <div className="space-y-3">
                              {current.suggestions.map((sug, i) => (
                                <div key={i} className="p-3 bg-white/5 rounded">
                                  <div className="flex items-center gap-2 mb-1">
                                    <span className={`text-xs px-2 py-0.5 rounded ${
                                      sug.priority === 'urgent' ? 'bg-red-500/20 text-red-400' :
                                      sug.priority === 'important' ? 'bg-accent-gold/20 text-accent-gold' :
                                      'bg-white/10 text-text-secondary'
                                    }`}>
                                      {sug.priority === 'urgent' ? t.examples.priorityUrgent : sug.priority === 'important' ? t.examples.priorityImportant : t.examples.priorityOptional}
                                    </span>
                                    <span className="font-medium text-text-primary">{sug.title}</span>
                                  </div>
                                  <p className="text-sm text-text-secondary">{sug.description}</p>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Trading Advice */}
                          <div className="p-4 bg-gradient-to-r from-accent-gold/10 to-accent-jade/10 rounded border border-accent-gold/20">
                            <h4 className="font-serif text-text-primary mb-2 flex items-center gap-2">
                              <span className="text-accent-gold">{t.examples.tradingAdvice}</span>
                            </h4>
                            <p className="text-sm text-text-secondary">{current.tradingAdvice}</p>
                          </div>
                        </div>
                      )}

                      {activeTab === 'fiveElement' && (
                        <div className="space-y-6">
                          <div className="grid grid-cols-5 gap-3">
                            {[
                              { key: 'wood', label: '木', value: current.fiveElementAnalysis.wood, color: 'bg-green-500' },
                              { key: 'fire', label: '火', value: current.fiveElementAnalysis.fire, color: 'bg-red-500' },
                              { key: 'earth', label: '土', value: current.fiveElementAnalysis.earth, color: 'bg-yellow-600' },
                              { key: 'metal', label: '金', value: current.fiveElementAnalysis.metal, color: 'bg-gray-300' },
                              { key: 'water', label: '水', value: current.fiveElementAnalysis.water, color: 'bg-blue-500' },
                            ].map((el) => (
                              <div key={el.key} className="text-center">
                                <div className="h-24 bg-white/5 rounded relative overflow-hidden mb-2">
                                  <div
                                    className={`absolute bottom-0 left-0 right-0 ${el.color} transition-all`}
                                    style={{ height: `${el.value}%` }}
                                  />
                                  <span className="absolute inset-0 flex items-center justify-center text-2xl font-serif text-white drop-shadow">
                                    {el.label}
                                  </span>
                                </div>
                                <span className="text-sm text-text-secondary">{el.value}</span>
                              </div>
                            ))}
                          </div>
                          <div className="flex gap-4 text-sm">
                            <span className="text-accent-jade">{t.examples.dominant}{current.fiveElementAnalysis.dominant}</span>
                            <span className="text-red-400">{t.examples.lacking}{current.fiveElementAnalysis.lacking}</span>
                          </div>
                          <p className="text-text-secondary">{current.fiveElementAnalysis.analysis}</p>
                        </div>
                      )}

                      {activeTab === 'layout' && (
                        <div className="space-y-4">
                          {[
                            { key: 'mingTang', label: t.examples.layoutMingTang, value: current.layoutScore.mingTang },
                            { key: 'backSupport', label: t.examples.layoutBackSupport, value: current.layoutScore.backSupport },
                            { key: 'leftDragon', label: t.examples.layoutLeftDragon, value: current.layoutScore.leftDragon },
                            { key: 'rightTiger', label: t.examples.layoutRightTiger, value: current.layoutScore.rightTiger },
                            { key: 'organization', label: t.examples.layoutOrganization, value: current.layoutScore.organization },
                            { key: 'lighting', label: t.examples.layoutLighting, value: current.layoutScore.lighting },
                          ].map((item) => (
                            <div key={item.key}>
                              <div className="flex justify-between text-sm mb-1">
                                <span className="text-text-secondary">{item.label}</span>
                                <span className={getScoreColor(item.value)}>{item.value}</span>
                              </div>
                              <div className="h-2 bg-white/10 rounded overflow-hidden">
                                <div
                                  className={`h-full rounded transition-all ${
                                    item.value >= 80 ? 'bg-accent-jade' : item.value >= 60 ? 'bg-accent-gold' : 'bg-red-400'
                                  }`}
                                  style={{ width: `${item.value}%` }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {activeTab === 'items' && (
                        <div className="space-y-4">
                          {current.luckyItems.map((item, i) => (
                            <div key={i} className={`p-4 rounded border ${getElementColor(item.element)}`}>
                              <div className="flex items-center gap-3 mb-2">
                                <span className="text-2xl font-serif">{item.element}</span>
                                <span className="font-medium text-text-primary">{item.item}</span>
                              </div>
                              <p className="text-sm text-text-secondary mb-1">{item.reason}</p>
                              <p className="text-xs text-text-secondary/70">摆放位置：{item.placement}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
