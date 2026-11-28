export const CATEGORIES = ['Food', 'News', 'Health', 'Sports', 'Education'];

export const VALID_STATUSES = [
  'Sources support this',
  'Sources contradict this',
  'Mixed evidence',
  'Insufficient evidence',
];

export const EXAMPLE_CLAIMS = {
  Food: 'Drinking warm lemon water every morning melts body fat within two weeks. Also, the FDA classifies raw honey as safe for infants under 12 months.',
  News: 'A viral post claims the Eiffel Tower was permanently closed to visitors in 2025 due to structural collapse, and that Paris banned all electric scooters from public rental schemes in 2023.',
  Health: 'Taking high-dose Vitamin C supplements prevents catching the common cold in the general population, while regular brisk walking lowers cardiovascular disease risk.',
  Sports: 'Usain Bolt still holds the men’s 100m world record of 9.58 seconds set in Berlin in 2009, and Lionel Messi has won 10 Ballon d’Or awards.',
  Education: 'Studies show students only learn through one fixed "learning style" like visual or auditory, whereas spacing study sessions over multiple days improves long-term retention.',
};

const CURATED_MOCK_SETS = {
  Food: [
    {
      claim: 'Drinking warm lemon water every morning melts body fat within two weeks.',
      category: 'Food',
      status: 'Sources contradict this',
      conciseExplanation:
        'Nutritional research shows lemon water does not directly burn or melt body fat; weight loss depends on overall calorie balance.',
      detailedExplanation:
        'Clinical nutrition sources confirm that neither warm water nor lemon juice increases fat oxidation enough to cause rapid fat loss in two weeks. Substituting sugary beverages with lemon water can modestly reduce daily calorie intake, which supports weight management indirectly, not through a fat-melting mechanism.',
      conciseEvidence:
        'Dietetic organizations and peer-reviewed hydration studies report no direct fat-burning effect from lemon juice or warm water.',
      detailedEvidence:
        'Guidance from registered dietitians and health institutions (including Harvard Health and Cleveland Clinic) notes that lemon water offers hydration and modest vitamin C, while weight loss requires sustained energy deficit. Claims of targeted fat melting in two weeks are unsupported by clinical trials.',
      limitationsNote:
        'Replacing high-calorie drinks with water can still support modest weight control, which some posts conflate with fat melting.',
      sources: [
        {
          sourceName: 'Harvard Health Publishing',
          title: 'Does drinking water help you lose weight?',
          date: '2024',
          url: 'https://www.health.harvard.edu/blog/does-drinking-water-help-you-lose-weight-201602119129',
        },
        {
          sourceName: 'Cleveland Clinic',
          title: '7 Reasons to Start Your Day With Lemon Water',
          date: '2024',
          url: 'https://health.clevelandclinic.org/benefits-of-lemon-water',
        },
      ],
    },
    {
      claim: 'The FDA classifies raw honey as safe for infants under 12 months.',
      category: 'Food',
      status: 'Sources contradict this',
      conciseExplanation:
        'The FDA, CDC, and AAP explicitly advise against giving honey of any kind to infants under 12 months due to infant botulism risk.',
      detailedExplanation:
        'Federal food safety and pediatric authorities clearly warn that raw or processed honey can contain Clostridium botulinum spores. Because an infant’s digestive tract is still developing, those spores can germinate and cause infant botulism, a rare but serious illness.',
      conciseEvidence:
        'Public health agencies unanimously state honey is unsafe for babies under one year old.',
      detailedEvidence:
        'Both the U.S. Food and Drug Administration (FDA) and the Centers for Disease Control and Prevention (CDC) state that infants younger than 12 months must not be fed honey, including raw honey or foods cooked with honey.',
      limitationsNote:
        'Guidance applies to all children under 12 months; after age one, honey is generally considered safe.',
      sources: [
        {
          sourceName: 'CDC',
          title: 'Infant Botulism Prevention and Honey Guidance',
          date: '2024',
          url: 'https://www.cdc.gov/botulism/prevention/index.html',
        },
        {
          sourceName: 'FDA',
          title: 'Food Safety for Moms-to-Be and Infants',
          date: '2024',
          url: 'https://www.fda.gov/food/people-risk-foodborne-illness/food-safety-infants-and-toddlers',
        },
      ],
    },
  ],
  News: [
    {
      claim: 'The Eiffel Tower was permanently closed to visitors in 2025 due to structural collapse.',
      category: 'News',
      status: 'Sources contradict this',
      conciseExplanation:
        'Official operator notices and major news agencies confirm the Eiffel Tower did not suffer a structural collapse and remains open to visitors.',
      detailedExplanation:
        'Fact-checkers and official Société d’Exploitation de la Tour Eiffel (SETE) updates show no structural collapse occurred. Occasional temporary closures have been due to labor strikes or routine maintenance, while false collapse stories originate from fabricated social media rumors.',
      conciseEvidence:
        'Official landmark schedules and wire reports confirm normal visitor operations with no collapse event.',
      detailedEvidence:
        'SETE visitor bulletins, Reuters, and AFP reporting verify the monument continues operating daily, with standard scheduled maintenance works rather than any structural failure.',
      limitationsNote:
        'Short-term closures for weather or strikes happen occasionally and are sometimes misrepresented online as permanent closures.',
      sources: [
        {
          sourceName: 'Official Eiffel Tower Site',
          title: 'Visitor Information & Opening Hours',
          date: '2025',
          url: 'https://www.toureiffel.paris/en/rates-opening-times',
        },
        {
          sourceName: 'Reuters Fact Check',
          title: 'Fact Check: Eiffel Tower rumors and viral imagery',
          date: '2024',
          url: 'https://www.reuters.com/fact-check/',
        },
      ],
    },
    {
      claim: 'Paris banned electric scooters from public rental schemes in 2023.',
      category: 'News',
      status: 'Sources support this',
      conciseExplanation:
        'Following an April 2023 public referendum, Paris ended licenses for shared rental e-scooters effective September 1, 2023.',
      detailedExplanation:
        'Paris residents voted overwhelmingly in a citywide consultation in April 2023 to end free-floating rental electric scooters. City Hall did not renew operator contracts, making the ban on shared rental e-scooters take effect on September 1, 2023.',
      conciseEvidence:
        'Municipal records and international news coverage confirm the 2023 ban on rental e-scooters in Paris.',
      detailedEvidence:
        'Reports from BBC News and Associated Press document the April 2023 referendum (nearly 89% voting against rental scooters) and the removal of rental fleets by September 2023.',
      limitationsNote:
        'The ban applies specifically to shared commercial rental scooters, not privately owned e-scooters.',
      sources: [
        {
          sourceName: 'BBC News',
          title: 'Paris bans rental e-scooters after public referendum',
          date: '2023',
          url: 'https://www.bbc.com/news/world-europe-66682673',
        },
        {
          sourceName: 'Associated Press',
          title: 'Paris becomes first European capital to ban rented e-scooters',
          date: '2023',
          url: 'https://apnews.com/article/paris-electric-scooters-ban-8e6d5b2d7b',
        },
      ],
    },
  ],
  Health: [
    {
      claim: 'Taking high-dose Vitamin C supplements prevents catching the common cold in the general population.',
      category: 'Health',
      status: 'Sources contradict this',
      conciseExplanation:
        'Large clinical reviews show routine Vitamin C supplementation does not prevent colds in the general population, though it may slightly shorten duration.',
      detailedExplanation:
        'Systematic Cochrane reviews covering thousands of participants found that regular daily Vitamin C does not reduce the incidence of common colds among ordinary adults and children. A modest reduction in cold duration (around 8% in adults) has been observed, and preventive benefits appear limited to people under extreme physical stress.',
      conciseEvidence:
        'Cochrane and NIH reviews find no meaningful cold-prevention benefit for everyday Vitamin C supplementation.',
      detailedEvidence:
        'The National Institutes of Health (NIH) Office of Dietary Supplements and Cochrane Library meta-analyses report consistent null results for cold prevention in the general population, noting minor symptom duration reductions when taken regularly.',
      limitationsNote:
        'Exceptions have been observed in small trials of marathon runners or soldiers exposed to extreme cold stress.',
      sources: [
        {
          sourceName: 'NIH Office of Dietary Supplements',
          title: 'Vitamin C — Fact Sheet for Health Professionals',
          date: '2024',
          url: 'https://ods.od.nih.gov/factsheets/VitaminC-HealthProfessional/',
        },
        {
          sourceName: 'Cochrane Library',
          title: 'Vitamin C for preventing and treating the common cold',
          date: '2013',
          url: 'https://www.cochranelibrary.com/cdsr/doi/10.1002/14651858.CD000980.pub4/full',
        },
      ],
    },
    {
      claim: 'Regular brisk walking lowers cardiovascular disease risk.',
      category: 'Health',
      status: 'Sources support this',
      conciseExplanation:
        'Extensive epidemiological and clinical evidence shows regular brisk walking significantly reduces heart disease and stroke risk.',
      detailedExplanation:
        'Cardiology guidelines from the American Heart Association and WHO consistently identify moderate-intensity aerobic activity—such as 150 minutes per week of brisk walking—as effective at lowering blood pressure, improving lipid profiles, and reducing cardiovascular mortality.',
      conciseEvidence:
        'Major public health bodies and large cohort studies strongly support brisk walking for heart health.',
      detailedEvidence:
        'Research summarized by the American Heart Association and British Journal of Sports Medicine links daily brisk walking to lower rates of coronary heart disease, stroke, and premature cardiovascular death.',
      limitationsNote:
        'Risk reduction magnitude depends on baseline health, frequency, intensity, and overall lifestyle factors.',
      sources: [
        {
          sourceName: 'American Heart Association',
          title: 'Why Walking is the Most Popular Form of Exercise',
          date: '2024',
          url: 'https://www.heart.org/en/healthy-living/fitness/walking',
        },
        {
          sourceName: 'World Health Organization',
          title: 'Physical Activity Fact Sheet',
          date: '2024',
          url: 'https://www.who.int/news-room/fact-sheets/detail/physical-activity',
        },
      ],
    },
  ],
  Sports: [
    {
      claim: 'Usain Bolt still holds the men’s 100m world record of 9.58 seconds set in Berlin in 2009.',
      category: 'Sports',
      status: 'Sources support this',
      conciseExplanation:
        'World Athletics official records confirm Usain Bolt’s 9.58-second run on August 16, 2009 in Berlin remains the men’s 100m world record.',
      detailedExplanation:
        'Official World Athletics databases verify that Jamaican sprinter Usain Bolt ran 9.58 seconds at the 2009 World Championships in Athletics in Berlin. No athlete has recorded a faster wind-legal time in competition since then.',
      conciseEvidence:
        'World Athletics and Olympic records list 9.58s (Berlin, 2009) as the standing men’s 100m world record.',
      detailedEvidence:
        'Official governing body records from World Athletics and Olympics.com corroborate the exact time (9.58 seconds), date (August 16, 2009), and venue (Olympiastadion, Berlin).',
      limitationsNote:
        'Wind-legal verification is complete and officially ratified by World Athletics.',
      sources: [
        {
          sourceName: 'World Athletics',
          title: '100 Metres Men — World Records',
          date: '2025',
          url: 'https://worldathletics.org/records/by-discipline/sprints/100-metres/outdoor/men',
        },
        {
          sourceName: 'Olympics.com',
          title: 'Usain Bolt Athletics World Records',
          date: '2024',
          url: 'https://olympics.com/en/athletes/usain-bolt',
        },
      ],
    },
    {
      claim: 'Lionel Messi has won 10 Ballon d’Or awards.',
      category: 'Sports',
      status: 'Sources contradict this',
      conciseExplanation:
        'Lionel Messi holds the all-time record with 8 Ballon d’Or awards, not 10.',
      detailedExplanation:
        'Official France Football and UEFA records show Lionel Messi has won 8 Ballon d’Or trophies (2009, 2010, 2011, 2012, 2015, 2019, 2021, and 2023). While he holds the record for most wins, the claim of 10 overstates the total by two.',
      conciseEvidence:
        'Ballon d’Or award archives confirm Messi has won 8 times (most recently in 2023).',
      detailedEvidence:
        'Records from France Football, UEFA, and ESPN show Messi won his eighth Ballon d’Or in October 2023; Rodri won the 2024 award, leaving Messi at eight.',
      limitationsNote:
        'Award counts reflect official Ballon d’Or honors and exclude separate FIFA Best awards.',
      sources: [
        {
          sourceName: 'UEFA.com',
          title: 'Ballon d’Or Winners List and Records',
          date: '2024',
          url: 'https://www.uefa.com/news-media/news/0286-19565e393212-30110b79d65d-1000--ballon-d-or-winners/',
        },
        {
          sourceName: 'ESPN',
          title: 'Complete History of Ballon d’Or Winners',
          date: '2024',
          url: 'https://www.espn.com/soccer/story/_/id/38779100/ballon-dor-winners-list',
        },
      ],
    },
  ],
  Education: [
    {
      claim: 'Students only learn effectively through one fixed "learning style" like visual or auditory.',
      category: 'Education',
      status: 'Sources contradict this',
      conciseExplanation:
        'Controlled cognitive science studies find no strong evidence that matching instruction to a single "learning style" improves learning outcomes.',
      detailedExplanation:
        'Reviews in Psychological Science in the Public Interest and APA reports classify rigid VARK "learning styles" matching (the meshing hypothesis) as a persistent educational myth. Students have preferences, but teaching aligned to the subject matter and multimodal practice works better than pigeonholing learners.',
      conciseEvidence:
        'Peer-reviewed psychology reviews consistently fail to support matching teaching to fixed learning styles.',
      detailedEvidence:
        'Studies by Pashler et al. and guidance from the American Psychological Association conclude there is insufficient experimental evidence that tailoring instruction exclusively to visual, auditory, or kinesthetic styles improves test performance.',
      limitationsNote:
        'Combining visual and verbal explanations helps most learners, which differs from restricting students to a single fixed style.',
      sources: [
        {
          sourceName: 'American Psychological Association',
          title: 'Belief in Learning Styles Myth May Be Detrimental',
          date: '2019',
          url: 'https://www.apa.org/news/press/releases/2019/05/learning-styles-myth',
        },
        {
          sourceName: 'Association for Psychological Science',
          title: 'Learning Styles: Concepts and Evidence',
          date: '2009',
          url: 'https://journals.sagepub.com/doi/10.1111/j.1539-6053.2009.01038.x',
        },
      ],
    },
    {
      claim: 'Spacing study sessions over multiple days improves long-term retention.',
      category: 'Education',
      status: 'Sources support this',
      conciseExplanation:
        'Decades of memory research confirm that distributed practice ("spacing effect") produces stronger long-term recall than cramming.',
      detailedExplanation:
        'Cognitive psychology meta-analyses demonstrate that spacing study sessions across days or weeks strengthens memory consolidation and recall accuracy compared to massed cramming in a single sitting, across age groups and academic subjects.',
      conciseEvidence:
        'Educational psychology syntheses strongly validate distributed practice for durable learning.',
      detailedEvidence:
        'Landmark reviews by Dunlosky et al. and IES Practice Guides rate distributed practice as one of the highest-utility learning techniques supported by experimental classroom and lab studies.',
      limitationsNote:
        'Optimal spacing intervals depend on how long the material needs to be retained.',
      sources: [
        {
          sourceName: 'Institute of Education Sciences (IES)',
          title: 'Organizing Instruction and Study to Improve Student Learning',
          date: '2007',
          url: 'https://ies.ed.gov/ncee/wwc/PracticeGuide/1',
        },
        {
          sourceName: 'Association for Psychological Science',
          title: 'Improving Students’ Learning With Effective Learning Techniques',
          date: '2013',
          url: 'https://journals.sagepub.com/doi/10.1177/1529100612453266',
        },
      ],
    },
  ],
};

function formatMockItem(item, detailLevel) {
  const isDetailed = detailLevel === 'Detailed';
  return {
    claim: item.claim,
    category: item.category,
    status: item.status,
    explanation: isDetailed ? item.detailedExplanation : item.conciseExplanation,
    evidenceSummary: isDetailed ? item.detailedEvidence : item.conciseEvidence,
    limitationsNote: item.limitationsNote,
    sources: item.sources,
  };
}

function splitInputIntoClaims(text) {
  const cleaned = text.trim();
  const sentences = cleaned
    .split(/(?<=[.!?])\s+|\n+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 8);
  return sentences.length > 0 ? sentences.slice(0, 4) : [cleaned];
}

const FALLBACK_SOURCES_BY_CATEGORY = {
  Food: [
    {
      sourceName: 'FDA Food Safety',
      title: 'Food Facts and Consumer Nutrition Guidance',
      date: '2025',
      url: 'https://www.fda.gov/food',
    },
    {
      sourceName: 'USDA Nutrition.gov',
      title: 'Evidence-Based Nutrition Resources',
      date: '2025',
      url: 'https://www.nutrition.gov/',
    },
  ],
  News: [
    {
      sourceName: 'Reuters Fact Check',
      title: 'Verified Reporting and Claim Checks',
      date: '2025',
      url: 'https://www.reuters.com/fact-check/',
    },
    {
      sourceName: 'AP Fact Check',
      title: 'Associated Press Verification Desk',
      date: '2025',
      url: 'https://apnews.com/ap-fact-check',
    },
  ],
  Health: [
    {
      sourceName: 'World Health Organization',
      title: 'WHO Health Topics & Evidence Briefs',
      date: '2025',
      url: 'https://www.who.int/health-topics',
    },
    {
      sourceName: 'MedlinePlus (NIH)',
      title: 'Trusted Medical & Health Information',
      date: '2025',
      url: 'https://medlineplus.gov/',
    },
  ],
  Sports: [
    {
      sourceName: 'Olympics.com',
      title: 'Official Sports Results & Records',
      date: '2025',
      url: 'https://olympics.com/en/sports/',
    },
    {
      sourceName: 'ESPN',
      title: 'Official Statistics & League Archives',
      date: '2025',
      url: 'https://www.espn.com/',
    },
  ],
  Education: [
    {
      sourceName: 'NCES',
      title: 'National Center for Education Statistics',
      date: '2025',
      url: 'https://nces.ed.gov/',
    },
    {
      sourceName: 'UNESCO Education',
      title: 'Global Education Data & Research',
      date: '2025',
      url: 'https://www.unesco.org/en/education',
    },
  ],
};

export function getMockVerification({
  text = '',
  category,
  detailLevel = 'Concise',
  attachment = null,
}) {
  const safeCategory = CATEGORIES.includes(category) ? category : 'News';
  const normalizedText = String(text || '').trim().toLowerCase();
  const exampleText = EXAMPLE_CLAIMS[safeCategory].toLowerCase();
  const isDetailed = detailLevel === 'Detailed';

  if (attachment) {
    const isPdf = attachment.mimeType === 'application/pdf';
    const fileLabel = attachment.name || (isPdf ? 'uploaded-document.pdf' : 'uploaded-image.png');
    const categorySources = FALLBACK_SOURCES_BY_CATEGORY[safeCategory];
    const hasPromptText = normalizedText.length > 0;

    return [
      {
        claim: hasPromptText
          ? text.trim()
          : isPdf
          ? `Factual statements extracted from PDF document "${fileLabel}" regarding ${safeCategory}.`
          : `Visual claim and on-screen text extracted from image "${fileLabel}" regarding ${safeCategory}.`,
        category: safeCategory,
        status: isPdf ? 'Mixed evidence' : 'Insufficient evidence',
        explanation: isDetailed
          ? `Demo Mock Mode simulated inspection of ${
              isPdf ? 'PDF document' : 'image'
            } "${fileLabel}" in the ${safeCategory} category. Switch to Live AI Search with a configured Gemini API key to perform real multimodal OCR, visual reading, and live Google Search grounding on uploaded files.`
          : `Demo Mock Mode cannot run live OCR or search on "${fileLabel}". Enable Live AI Search with a Gemini API key to verify claims inside uploaded ${
              isPdf ? 'PDFs' : 'images'
            }.`,
        evidenceSummary: isDetailed
          ? `Offline ${safeCategory} reference links are shown below as placeholders. In Live AI Search mode, Gemini 3.8 Flash reads text, charts, and captions directly from the ${
              isPdf ? 'PDF pages' : 'image'
            } and cross-checks them against live web sources.`
          : `Offline ${safeCategory} reference portals provided; live multimodal verification requires Live AI Search.`,
        limitationsNote:
          'Available sources do not provide conclusive evidence on this claim.',
        sources: categorySources,
      },
    ];
  }

  if (
    normalizedText === exampleText ||
    normalizedText.includes(exampleText.slice(0, 35))
  ) {
    return CURATED_MOCK_SETS[safeCategory].map((item) =>
      formatMockItem(item, detailLevel)
    );
  }

  const extractedClaims = splitInputIntoClaims(text);
  const categorySources = FALLBACK_SOURCES_BY_CATEGORY[safeCategory];

  return extractedClaims.map((claimText, index) => {
    const lower = claimText.toLowerCase();
    let status = 'Insufficient evidence';
    let explanation =
      'Available demo sources do not contain specific verification for this custom statement.';
    let evidenceSummary =
      'Demo Mock Mode uses offline reference summaries; switch to Live AI Search with a Gemini API key to verify custom real-time claims.';
    let limitationsNote =
      'Available sources do not provide conclusive evidence on this claim.';

    if (
      lower.includes('always') ||
      lower.includes('100%') ||
      lower.includes('melts') ||
      lower.includes('miracle') ||
      lower.includes('never')
    ) {
      status = 'Mixed evidence';
      explanation = isDetailed
        ? 'Broad or absolute phrasing in this claim typically lacks uniform support across primary sources. While partial elements may hold in narrow contexts, general claims require closer verification against primary records.'
        : 'Broad or absolute claims rarely hold without caveats; primary sources show mixed or context-dependent findings.';
      evidenceSummary = isDetailed
        ? `Category reference archives for ${safeCategory} indicate that sweeping generalizations often omit key conditions, sample limits, or regional variations.`
        : `Offline ${safeCategory} references highlight important caveats and missing context.`;
      limitationsNote =
        'Demo Mock Mode is active—connect Live AI Search to inspect live articles addressing this exact claim.';
    } else if (index === 0 && extractedClaims.length > 1) {
      status = 'Mixed evidence';
      explanation = isDetailed
        ? 'Demo Mock Mode extracted this statement separately so each claim can be evaluated on its own merits. Live AI Search queries current web sources for specific corroboration or contradiction.'
        : 'Extracted as a distinct claim; offline demo references show partial context pending live web verification.';
      evidenceSummary = `Reference portals in ${safeCategory} cover related topics, though exact figures or dates in custom inputs require live search grounding.`;
      limitationsNote =
        'Available sources do not provide conclusive evidence on this claim.';
    }

    return {
      claim: claimText,
      category: safeCategory,
      status,
      explanation,
      evidenceSummary,
      limitationsNote,
      sources: categorySources,
    };
  });
}
