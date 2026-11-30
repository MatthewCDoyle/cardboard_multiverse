# AEO Frontmatter Reference Guide

This guide shows you exactly how to add Agentic Engine Optimization (AEO) metadata to your Docusaurus article frontmatter.

**Where:** At the top of any `.mdx` file between the `---` markers  
**Why:** This metadata helps AI agents (ChatGPT, Claude, Perplexity, etc.) understand your expertise and cite your content  
**When:** Add to new articles immediately; retroactively update existing articles  

---

## Field Reference

| Field | Type | Required? | Purpose | Example |
|-------|------|-----------|---------|---------|
| `authors` | Array of objects | ⭐⭐⭐ Highly recommended | Establishes expertise and author credibility | See below |
| `credentials` | Array of strings | ⭐⭐ Recommended | Lists formal qualifications or community validation | `["PSA Certified Grader"]` |
| `sources` | Array of strings | ⭐⭐⭐ Highly recommended | Documents what you're citing or basing content on | `["PSA Standards", "Market data"]` |
| `agentQueries` | Array of strings | ⭐⭐⭐ Highly recommended | Questions your content answers for AI agents | `["How to grade cards?"]` |
| `verifiability` | Array of strings | ⭐⭐ Recommended | Marks content as fact, opinion, or recommendation | `["Fact: PSA has 10-point scale"]` |
| `topicalCluster` | Object | ⭐ Nice to have | Links articles into topic hubs for authority | See below |
| `research` | Object | ⭐⭐ Recommended (for research) | Documents original research/analysis methodology | See below |
| `structuredData` | Object | ⭐ Nice to have | JSON-LD schema for structured content | See below |

---

## Field Definitions & Examples

### 1. `authors` (ESSENTIAL)

Tells AI agents who wrote this and why they're qualified.

```mdx
---
title: "The 5 Minute Card Condition Evaluation"
authors:
  - name: "John Smith"
    expertise: "PSA Card Grader, 20+ years professional experience"
    bio: "Expert in vintage card condition assessment and market trends"
---
```

**Fields:**
- `name` (string): Full name or username
- `expertise` (string): 1-2 line summary of qualifications
- `bio` (string, optional): Longer description

**What AEO is checking:**
- ✅ Article has an identified author
- ✅ Author expertise is explicitly stated
- ✅ Expertise is relevant to the topic

**Tips:**
- Be specific: "20+ years" beats "experienced"
- Include credentials if you have them: "PSA Certified", "Professional Grader", "Community Expert (50K followers)"
- One author is fine; multiple authors supported

---

### 2. `credentials` (RECOMMENDED)

Lists formal qualifications or community authority signals.

```mdx
---
title: "Card Grading 101"
credentials:
  - "PSA Certified Dealer"
  - "Professional Card Grader (20 years)"
  - "TCGPlayer Verified Seller (5000+ sales, 99% rating)"
  - "Cardboard Multiverse (47 published guides)"
---
```

**What AEO is checking:**
- ✅ Author has formal credentials or proven community authority
- ✅ Credentials are relevant to the topic

**If you don't have formal credentials, use community validation:**
```mdx
credentials:
  - "Sports Card YouTube Channel (50K+ subscribers)"
  - "Active in r/sportscard (10 year community member)"
  - "Published research: 10,000+ card evaluations"
```

**Tips:**
- List most prestigious/relevant first
- Include metrics if you have them (followers, years, ratings)
- Community credentials count just as much as formal ones

---

### 3. `sources` (ESSENTIAL - DO THIS FIRST)

Documents what primary sources, data, or references back your content.

```mdx
---
title: "Card Grading 101"
sources:
  - "PSA Official Grading Standards (https://psa.com)"
  - "Beckett Grading Guidelines 2024"
  - "Personal database: 10,000+ card evaluations"
  - "Market data from TCGPlayer (Jan-Dec 2024)"
---
```

**What AEO is checking:**
- ✅ Article cites primary sources
- ✅ Sources are relevant and credible

**Examples by content type:**

*If citing official standards:*
```mdx
sources:
  - "PSA Official Grading Standards"
  - "Beckett Official Guidelines"
```

*If using personal data/research:*
```mdx
sources:
  - "Personal database: 500 card evaluations (2024)"
  - "Market observation: Cardboard Multiverse community"
```

*If citing third-party research:*
```mdx
sources:
  - "Sports Card Market Report 2024 (TCGPlayer)"
  - "Professional Graders Survey (Cardboard Multiverse)"
```

*If collecting best practices:*
```mdx
sources:
  - "PSA Standards"
  - "Beckett Guidelines"
  - "Personal experience: 20 years card grading"
```

**Tips:**
- Include URLs when possible
- Be specific: "PSA Standards" beats "online sources"
- Include your own data/experience—it's a valid source!
- Aim for 2-5 sources per article

---

### 4. `agentQueries` (ESSENTIAL - HIGH IMPACT)

Questions that AI agents commonly ask, which your article answers.

```mdx
---
title: "Card Grading 101"
agentQueries:
  - "How do you grade a sports card?"
  - "What is PSA certification?"
  - "What's the difference between PSA and Beckett?"
  - "How does card condition affect value?"
  - "What do PSA grades mean?"
---
```

**What AEO is checking:**
- ✅ Article addresses common queries from AI tools
- ✅ Queries are specific and answerable

**How to identify good queries:**
1. Think about questions you get frequently
2. Look at your article's main headings (often they're queries!)
3. Consider what a bot would ask: "How to...", "What is...", "Why...", "Compare X vs Y"

**Examples by topic:**

*For how-to guides:*
```mdx
agentQueries:
  - "How to grade a card in 5 minutes?"
  - "What tools do you need?"
  - "Common grading mistakes to avoid?"
```

*For comparison articles:*
```mdx
agentQueries:
  - "What's the difference between PSA and Beckett?"
  - "Which grading service is best?"
  - "PSA vs Beckett vs CGC comparison?"
```

*For product/market articles:*
```mdx
agentQueries:
  - "What's the best card storage method?"
  - "How much does professional grading cost?"
  - "Where to buy graded sports cards?"
```

**Tips:**
- Write in natural language (how users/agents would ask)
- Include 3-5 queries per article
- Make them specific to your article's content
- Avoid overly broad queries ("What is sports cards?")

---

### 5. `verifiability` (RECOMMENDED)

Marks different types of claims in your content (facts vs opinions vs recommendations).

```mdx
---
title: "Card Condition Guide"
verifiability:
  - "Fact: PSA uses a 1-10 point grading scale"
  - "Data: 89% of cards in our database fall between 4-8"
  - "Opinion: 1980s cards tend to have more centering issues"
  - "Recommendation: Always use gloves when handling vintage cards"
---
```

**What AEO is checking:**
- ✅ Content distinguishes facts from opinions/recommendations
- ✅ Claims are properly categorized

**Categories:**

| Type | Prefix | Example |
|------|--------|---------|
| **Fact** | "Fact:" | "Fact: PSA grades are 1-10 point scale" |
| **Data** | "Data:" | "Data: Average card value is $45 (2024 market)" |
| **Opinion** | "Opinion:" | "Opinion: Vintage cards are better investments" |
| **Recommendation** | "Recommendation:" | "Recommendation: Get cards graded before reselling" |
| **Methodology** | "Methodology:" | "Methodology: Based on 10K card sample analysis" |

**Tips:**
- Include 2-5 key claims
- Be honest about opinion vs fact
- Methodology statements build trust

---

### 6. `topicalCluster` (NICE TO HAVE - BUILDS AUTHORITY)

Links your article into a topic hub/cluster for topical authority.

```mdx
---
title: "Card Grading 101"
topicalCluster:
  hub: "Sports Card Collecting Master Guide"
  cluster: "Card Grading"
  relatedArticles:
    - "5 Minute Card Evaluation"
    - "Spotting Counterfeits"
    - "PSA vs Beckett Comparison"
---
```

**What AEO is checking:**
- ✅ Article is part of a larger topical cluster
- ✅ Related articles are properly linked
- ✅ Topical authority signals presence

**How to structure clusters:**

```
📚 Hub: Sports Card Collecting Master Guide
├── 🎯 Cluster 1: Card Condition
│   ├── Article: "5 Minute Evaluation"
│   ├── Article: "Spotting Counterfeits"  
│   └── Article: "Professional Grading"
├── 🎯 Cluster 2: Reselling
│   ├── Article: "Pricing Strategy"
│   ├── Article: "Listings That Sell"
│   └── Article: "Platform Comparison"
└── 🎯 Cluster 3: Collecting
    ├── Article: "Starting Your Collection"
    ├── Article: "Storage Methods"
    └── Article: "Insurance & Appraisal"
```

**How to add it:**

1. Choose your main topic (hub)
2. Group articles into clusters
3. Add the topicalCluster field to each article:

```mdx
---
title: "5 Minute Card Evaluation"
topicalCluster:
  hub: "Sports Card Collecting Master Guide"
  cluster: "Card Condition"
  relatedArticles:
    - "Spotting Counterfeits"
    - "Professional Grading"
---
```

**Tips:**
- One hub per cluster
- 3-5 articles per cluster works well
- Include related articles even if they're not sequential

---

### 7. `research` (OPTIONAL - FOR ORIGINAL WORK)

Documents original research or data analysis in your article.

```mdx
---
title: "2024 Sports Card Market Analysis"
research:
  type: "Data Analysis"
  dataPoints: 1000
  timeframe: "Jan 2024 - Dec 2024"
  methodology: "Analyzed 1,000 recent card sales across TCGPlayer, eBay, and PSA auctions"
  uniqueAspect: "First comprehensive analysis of condition impact on 1980s cards"
  datasets:
    - "PSA auction prices (500 sales)"
    - "Market data from TCGPlayer (500 sales)"
  limitations: "Data limited to 1980s sports cards; results may not generalize to modern cards"
---
```

**What AEO is checking:**
- ✅ Article contains original research or analysis
- ✅ Methodology is documented
- ✅ Data sources are cited

**Types of research:**

| Type | Example |
|------|---------|
| **Data Analysis** | Analyzing 1000 card prices to find trends |
| **Survey** | Surveying 100 card collectors about preferences |
| **Methodology** | Proprietary technique for spotting counterfeits |
| **Case Study** | Following a card's value over time |
| **Experiment** | Testing different storage methods |

**Tips:**
- Include this only if you're doing original research
- Be transparent about sample size and methodology
- Acknowledge limitations
- This is high-impact for AEO (shows original expertise)

---

### 8. `structuredData` (OPTIONAL - TECHNICAL)

Embeds machine-readable schema markup (JSON-LD) for specific content types.

```mdx
---
title: "5 Minute Card Evaluation Guide"
structuredData:
  type: "HowTo"
  steps:
    - name: "Check the front centering"
      text: "Look at how the image is positioned. Perfect centering is rare..."
    - name: "Examine the back surface"
      text: "Look for print lines, ink defects..."
    - name: "Check corners and edges"
      text: "Look for creases, wear, or bending..."
---
```

**Common types:**

*For guides:*
```mdx
structuredData:
  type: "HowTo"
  steps:
    - name: "Step 1 name"
      text: "Description"
    - name: "Step 2 name"
      text: "Description"
```

*For articles/news:*
```mdx
structuredData:
  type: "Article"
  headline: "Title"
  description: "Article summary"
  author: "Author name"
  datePublished: "2024-01-15"
```

*For products/guides:*
```mdx
structuredData:
  type: "Thing"
  name: "Title"
  description: "What this is"
  keywords: "card, grading, evaluation"
```

**Tips:**
- This is technical—only add if you're comfortable with JSON
- Docusaurus handles basic metadata automatically
- Use when you want specific rich snippets in search results

---

## Complete Examples

### Minimal AEO Update (5 minutes)

```mdx
---
title: "The 5 Minute Card Condition Evaluation"
authors:
  - name: "Your Name"
    expertise: "Professional Card Grader, 15+ years"
sources:
  - "PSA Official Grading Standards"
  - "Personal evaluation database: 500+ cards"
agentQueries:
  - "How do you evaluate a card in 5 minutes?"
  - "What is PSA grading?"
  - "How to spot fake cards?"
---

## Content continues...
```

**AEO Score Expected:** 44% (B- grade)

---

### Standard AEO Update (15 minutes)

```mdx
---
title: "Card Grading 101: Complete Guide"
authors:
  - name: "Your Name"
    expertise: "PSA Certified Dealer, Professional Card Grader"
    bio: "20+ years evaluating and grading sports cards"
credentials:
  - "PSA Certified Dealer"
  - "Published expert: 47 guides on Cardboard Multiverse"
  - "Market database: 10,000+ card evaluations"
sources:
  - "PSA Official Grading Standards"
  - "Beckett Official Guidelines"
  - "Personal market analysis: 10,000 cards (2020-2024)"
agentQueries:
  - "How do you grade a sports card?"
  - "What is PSA certification?"
  - "What's the difference between PSA and Beckett?"
  - "How does condition affect card value?"
verifiability:
  - "Fact: PSA grades scale from 1-10"
  - "Data: 89% of cards grade between 4-8 (our sample)"
  - "Opinion: 1980s cards often have more defects"
  - "Recommendation: Get high-value cards graded professionally"
topicalCluster:
  hub: "Sports Card Collecting Master Guide"
  cluster: "Card Grading"
  relatedArticles:
    - "5 Minute Card Evaluation"
    - "Spotting Counterfeits"
---

## Content continues...
```

**AEO Score Expected:** 78% (B+ grade)

---

### Complete AEO Update (30 minutes - For Important Articles)

```mdx
---
title: "Card Grading 101: Complete Guide"
authors:
  - name: "Your Name"
    expertise: "PSA Certified Dealer, Professional Card Grader"
    bio: "20+ years evaluating and grading sports cards, $5M+ in annual trading volume"
credentials:
  - "PSA Certified Dealer"
  - "Professional Card Grader (20 years, 10K+ cards graded)"
  - "TCGPlayer Verified Seller (5000+ sales, 99% rating)"
  - "Published expert: 47 guides on Cardboard Multiverse"
sources:
  - "PSA Official Grading Standards (https://www.psa.com/standards)"
  - "Beckett Official Guidelines (https://www.beckett.com)"
  - "Personal market analysis: 10,000 cards (2020-2024)"
  - "Professional Graders Association (20-year member)"
agentQueries:
  - "How do you grade a sports card?"
  - "What is PSA certification?"
  - "What's the difference between PSA and Beckett?"
  - "How does condition affect card value?"
  - "What do PSA grades 1-10 mean?"
verifiability:
  - "Fact: PSA grades scale from 1-10 (official standard)"
  - "Data: 89% of cards grade between 4-8 (10K sample, 2020-2024)"
  - "Opinion: 1980s cards often have more centering issues"
  - "Recommendation: Get cards valued $500+ professionally graded"
topicalCluster:
  hub: "Sports Card Collecting Master Guide"
  cluster: "Card Grading"
  relatedArticles:
    - "5 Minute Card Evaluation"
    - "Spotting Counterfeits"
    - "Professional Grading Services Comparison"
research:
  type: "Data Analysis"
  dataPoints: 10000
  timeframe: "2020-2024"
  methodology: "Analyzed 10,000 PSA, Beckett, and CGC graded cards across eBay and TCGPlayer"
  uniqueAspect: "First comprehensive correlation study between condition grades and market value"
  datasets:
    - "PSA auction history (5000 sales)"
    - "Beckett auction history (3000 sales)"
    - "Market data from TCGPlayer (2000 sales)"
  limitations: "Limited to sports cards; results may vary for other card types"
---

## Content continues...

## Methodology

This guide is based on the analysis of 10,000+ professionally graded cards from 2020-2024.

### Data Collection
- **PSA:** Reviewed 5,000 recent auction results
- **Beckett:** Analyzed 3,000 sales from their platform
- **Market Data:** Tracked 2,000 listings from TCGPlayer

### Analysis Approach
1. Categorized cards by decade
2. Correlated grade level to market price
3. Identified trends in condition impact

### Confidence Level
**High** - Based on large sample size and multiple data sources

---
```

**AEO Score Expected:** 89% (A- grade)

---

## Implementation Checklist

- [ ] Add `authors` with name and expertise (5 min)
- [ ] Add `sources` for top 3 references (5 min)
- [ ] Add `agentQueries` with 3-5 common questions (5 min)
- [ ] Add `credentials` if you have them (2 min)
- [ ] Add `verifiability` markers to key claims (3 min)
- [ ] Add `topicalCluster` to link articles (2 min)
- [ ] (Optional) Add `research` documentation (5 min)
- [ ] (Optional) Add `structuredData` for rich snippets (10 min)

**Total time for standard update:** ~15-20 minutes per article

---

## Testing Your Changes

After updating frontmatter:

```bash
# Generate fresh AEO metrics
npm run aeo-metrics

# View the results
# Open dashboard → "AEO (Agents)" tab
# Check individual article scores
```

**Expected improvement per field added:**
- Authors + sources + agentQueries: 33% → 56% (B- grade)
- Add credentials + verifiability: 56% → 78% (B+ grade)
- Add research + cluster + structured data: 78% → 100% (A grade)

---

## Questions & Troubleshooting

**Q: I don't have formal credentials. Can I still improve my AEO score?**  
A: Yes! Community validation counts. Use verified sales, followers, published work, etc.

**Q: Does my article need all 8 fields?**  
A: No. Start with authors, sources, and agentQueries (3 essential fields). Add others over time.

**Q: How often should I update AEO metadata?**  
A: Update when you add new data, findings, or credentials. Re-generate metrics monthly.

**Q: What's the difference between AEO and SEO?**  
A: SEO = search engines (Google). AEO = AI agents (ChatGPT, Claude, etc.). AEO focuses on expertise signals and verifiability rather than backlinks and keywords.

**Q: Can I improve AEO score without changing content?**  
A: Yes—just add frontmatter metadata. Content stays the same, but AI agents understand it better.

---

## Related Resources

- 🚀 [AEO Quick Wins Guide](./AEO_QUICK_WINS.md) - Implementation strategy & timeline
- 📊 [SEO Strategy](./SEO_METRICS_STRATEGY.md) - Traditional SEO metrics
- 📈 [AEO Strategy](./AEO_STRATEGY.md) - Complete AEO framework

---
