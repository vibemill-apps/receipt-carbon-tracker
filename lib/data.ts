export interface NewsItem {
  id: string;
  headline: string;
  body: string;
  category: string;
  date: string;
  source: string;
  sourceUrl: string;
  stat?: string;
  status?: string;
  imageColor?: string;
}

export const newsItems: NewsItem[] = [
  {
    id: "1",
    headline: "Convert your receipt into carbon footprint impact instantly",
    body: "A mobile utility that parses shopping receipts (photo upload or text paste) and estimates the carbon emissions associated with your purchases by item category. It breaks down which products contributed most to your footprint, suggests lower-impact alternatives from the same store, and tracks trends over time.",
    category: "carbon",
    date: "2025-03-15",
    source: "VibeMill",
    sourceUrl: "https://vibemill.dev/synthetic/sustainability_climate/1f5e0a76",
    stat: "~4.2 kg CO2e per avg receipt",
    status: "active",
    imageColor: "#10b981"
  },
  {
    id: "2",
    headline: "EU carbon border tax begins full enforcement",
    body: "The Carbon Border Adjustment Mechanism (CBAM) now requires importers of steel, cement, aluminum, fertilizers, electricity, and hydrogen to purchase certificates covering embedded emissions. Early data shows a 12% drop in high-carbon imports from non-EU countries in Q1 2025.",
    category: "policy",
    date: "2025-03-14",
    source: "Reuters",
    sourceUrl: "https://reuters.com",
    stat: "12% drop in high-carbon imports",
    status: "enforced",
    imageColor: "#3b82f6"
  },
  {
    id: "3",
    headline: "Global tree cover loss slows for second consecutive year",
    body: "Satellite data from the World Resources Institute indicates tree cover loss fell by 9% in 2024 compared to the previous year, driven by reduced deforestation in the Brazilian Amazon and Indonesian peatlands. However, Africa's tropical forests continue to decline at an alarming rate.",
    category: "forests",
    date: "2025-03-12",
    source: "WRI",
    sourceUrl: "https://wri.org",
    stat: "9% reduction in loss",
    status: "positive",
    imageColor: "#22c55e"
  },
  {
    id: "4",
    headline: "New EV battery tech cuts charging time to 10 minutes",
    body: "Researchers at MIT have demonstrated a lithium-ion battery that can charge to 80% capacity in under 10 minutes without degrading lifespan. The technology uses a novel electrode architecture that could enter commercial production by 2027.",
    category: "tech",
    date: "2025-03-10",
    source: "MIT News",
    sourceUrl: "https://news.mit.edu",
    stat: "10 min to 80% charge",
    status: "breakthrough",
    imageColor: "#8b5cf6"
  },
  {
    id: "5",
    headline: "California mandates solar panels on all new warehouses",
    body: "Starting July 2025, all new commercial warehouses over 100,000 sq ft in California must install rooftop solar with battery storage. The regulation is expected to add 3.2 GW of solar capacity by 2030, enough to power 600,000 homes.",
    category: "policy",
    date: "2025-03-08",
    source: "CalMatters",
    sourceUrl: "https://calmatters.org",
    stat: "3.2 GW projected by 2030",
    status: "upcoming",
    imageColor: "#f59e0b"
  },
  {
    id: "6",
    headline: "Ocean plastic cleanup reaches 100,000 metric ton milestone",
    body: "The Ocean Cleanup project announced it has removed over 100,000 metric tons of plastic from the Great Pacific Garbage Patch since 2023. Their new System 004 vessels tripled collection efficiency, but critics note that most plastic still comes from land-based sources.",
    category: "oceans",
    date: "2025-03-05",
    source: "The Ocean Cleanup",
    sourceUrl: "https://theoceancleanup.com",
    stat: "100,000 tonnes removed",
    status: "milestone",
    imageColor: "#06b6d4"
  },
  {
    id: "7",
    headline: "UK heat pump installations surge 40% in Q1 2025",
    body: "Government data shows heat pump installations reached 60,000 in the first quarter, up 40% year-on-year. The surge is attributed to the Boiler Upgrade Scheme offering £7,500 grants. However, the UK still lags behind Sweden, where heat pumps are in 60% of homes.",
    category: "energy",
    date: "2025-03-03",
    source: "UK Gov",
    sourceUrl: "https://gov.uk",
    stat: "60,000 installed Q1",
    status: "growing",
    imageColor: "#ef4444"
  },
  {
    id: "8",
    headline: "AI data center emissions could triple by 2030, study warns",
    body: "A new analysis from the International Energy Agency projects that electricity consumption from AI data centers could reach 1,000 TWh by 2030, equivalent to Japan's entire power demand. Without aggressive efficiency improvements and renewable sourcing, associated CO2 emissions could triple from current levels.",
    category: "tech",
    date: "2025-02-28",
    source: "IEA",
    sourceUrl: "https://iea.org",
    stat: "1,000 TWh projected",
    status: "warning",
    imageColor: "#ec4899"
  },
  {
    id: "9",
    headline: "Coral reef restoration project shows 70% survival rate",
    body: "A five-year project in the Maldives using 'coral gardening' techniques reports a 70% survival rate for transplanted coral fragments. The method involves growing corals in underwater nurseries before outplanting them onto degraded reefs. Researchers warn that warming seas still pose an existential threat.",
    category: "oceans",
    date: "2025-02-25",
    source: "BBC",
    sourceUrl: "https://bbc.com",
    stat: "70% survival rate",
    status: "positive",
    imageColor: "#14b8a6"
  },
  {
    id: "10",
    headline: "India launches world's largest renewable energy park",
    body: "The Khavda Renewable Energy Park in Gujarat, covering 726 sq km, began partial operations this week. When fully completed by 2027, it will generate 30 GW of solar and wind power, making it the largest renewable energy installation on Earth.",
    category: "energy",
    date: "2025-02-22",
    source: "The Hindu",
    sourceUrl: "https://thehindu.com",
    stat: "30 GW capacity planned",
    status: "operational",
    imageColor: "#84cc16"
  },
  {
    id: "11",
    headline: "Methane emissions from livestock could be cut by 45% with feed additive",
    body: "A large-scale trial of a seaweed-based feed additive in New Zealand dairy herds reduced methane emissions by an average of 45% over six months. The additive is now being commercialized, with potential to cut global livestock methane by 1.5 billion tonnes CO2e annually.",
    category: "agriculture",
    date: "2025-02-18",
    source: "AgResearch",
    sourceUrl: "https://agresearch.co.nz",
    stat: "45% methane reduction",
    status: "breakthrough",
    imageColor: "#a855f7"
  },
  {
    id: "12",
    headline: "Arctic sea ice hits record low for February",
    body: "The National Snow and Ice Data Center reports Arctic sea ice extent reached 13.8 million sq km in February 2025, the lowest on record for that month. The previous record low was set in 2018. Scientists attribute the decline to unusually warm ocean temperatures and atmospheric patterns.",
    category: "climate",
    date: "2025-02-15",
    source: "NSIDC",
    sourceUrl: "https://nsidc.org",
    stat: "13.8M sq km (record low)",
    status: "critical",
    imageColor: "#6366f1"
  }
];

export const categories = [
  { key: "all", label: "All" },
  { key: "carbon", label: "Carbon" },
  { key: "policy", label: "Policy" },
  { key: "forests", label: "Forests" },
  { key: "tech", label: "Tech" },
  { key: "oceans", label: "Oceans" },
  { key: "energy", label: "Energy" },
  { key: "agriculture", label: "Agriculture" },
  { key: "climate", label: "Climate" }
];
