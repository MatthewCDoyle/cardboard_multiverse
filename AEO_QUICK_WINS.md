# AEO Quick Wins: Improving AI Agent Readiness

Your baseline AEO score is **0% (D grade)** across all 47 articles. This is expected because we haven't yet added AEO-specific metadata to your frontmatter. The good news is that **9 of these improvements are straightforward** and can be implemented immediately.

## Why AEO Matters

Agentic Engine Optimization (AEO) is about making your content discoverable and useful to **AI agents, LLMs, and automated research tools**. These bots now drive significant traffic to websites and influence whether your expertise shows up in AI-generated responses.

---

## 9 AEO Checks (What We're Measuring)

| Check | Current Status | Difficulty | Impact |
|-------|-----------------|-----------|--------|
| 1. Author Expertise Documented | ❌ 0/47 | ⭐ Easy | ⭐⭐⭐ High |
| 2. Credentials or Certifications | ❌ 0/47 | ⭐⭐ Medium | ⭐⭐ Medium |
| 3. Primary Sources Cited | ❌ 0/47 | ⭐ Easy | ⭐⭐⭐ High |
| 4. Research/Data Documentation | ❌ 0/47 | ⭐⭐ Medium | ⭐⭐ Medium |
| 5. Original Research/Analysis | ❌ 0/47 | ⭐⭐ Medium | ⭐⭐ Medium |
| 6. Topical Authority (Hub+Cluster) | ❌ 0/47 | ⭐⭐⭐ Hard | ⭐⭐⭐ High |
| 7. Structured Data (Schema/JSON-LD) | ❌ 0/47 | ⭐⭐⭐ Hard | ⭐⭐ Medium |
| 8. AI Agent Queries Addressed | ❌ 0/47 | ⭐ Easy | ⭐⭐⭐ High |
| 9. Confidence/Verifiability Levels | ❌ 0/47 | ⭐ Easy | ⭐ Medium |

---

## Week 1: Quick Wins (Target: 25-50% Average Score)

### #1: Document Author Expertise (EASIEST - Do This First)

**What it checks:** Does your article specify who wrote it and their qualifications?

**How to add it:**
Add this to any article's frontmatter:

```mdx
---
title: "The 5 Minute Card Condition Evaluation"
authors:
  - name: "John Smith"
    expertise: "PSA Card Grader (20+ years), Sports Card Collector"
    bio: "Expert in vintage card condition assessment"
---
```

**Why it matters:** AI agents look for author credibility signals. If you're the expert writing these articles, the system needs to know.

**Expected improvement:** +1 point per article (3-5% improvement)

---

### #2: Add Primary Sources (HIGH IMPACT - Easy)

**What it checks:** Does your content cite primary references or data sources?

**How to add it:**
Add this to frontmatter:

```mdx
---
title: "The 5 Minute Card Condition Evaluation"
sources:
  - "PSA Grading Standards Official Guide"
  - "Beckett Grading Guidelines 2024"
  - "TCGPlayer Market Data 2024"
  - "Personal evaluation database (1000+ cards)"
---
```

**Or cite within your content:**
```mdx
According to [PSA's official grading standards](https://www.psa.com/standards), 
a "NM-MT" card must have...
```

**Why it matters:** AI models heavily weight content that cites its sources. It's a verifiability signal.

**Expected improvement:** +1 point per article (3-5% improvement)

---

### #3: Add Agent Query Optimization (HIGH IMPACT - Easy)

**What it checks:** Does your content address queries that AI agents typically ask?

**How to add it:**
Add this to frontmatter:

```mdx
---
title: "The 5 Minute Card Condition Evaluation"
agentQueries:
  - "How do you evaluate sports card condition?"
  - "What is PSA grading?"
  - "How to spot counterfeit cards"
  - "Card wear patterns guide"
  - "Professional vs casual evaluation"
---
```

**Or structure content to answer these directly:**
```mdx
# Common Questions AI Agents Ask

## What is the fastest way to evaluate a card?
Answer: Use the 5-minute method...

## How do you spot a counterfeit?
Answer: Look for...
```

**Why it matters:** AI agents search for content that directly answers specific questions. This metadata helps.

**Expected improvement:** +1 point per article (3-5% improvement)

---

### #4: Add Verifiability Markers (EASY)

**What it checks:** Does content specify confidence levels or indicate when something is an opinion vs fact?

**How to add it:**
Use these markers in your content:

```mdx
---
title: "The 5 Minute Card Condition Evaluation"
verifiability:
  - "Fact: PSA has 4 official grades (NM-MT, NM, EX-MT, EX)"
  - "Data: Based on 10,000+ graded cards in our database"
  - "Opinion: Cards from 1980s often have more defects (based on market observation)"
  - "Recommendation: Always use official graders for high-value cards"
---
```

**Why it matters:** AI agents distinguish facts from opinions. This clarity helps them use your content appropriately.

**Expected improvement:** +1 point per article (3-5% improvement)

---

## Week 2: Medium Difficulty (Target: 50-75% Average Score)

### #5: Create Topical Authority Clusters

**What it checks:** Do you have multiple interlinked articles covering one topic deeply?

**Example for Sports Cards:**
- **Hub:** "Complete Guide to Sports Card Collecting" (master article)
  - **Cluster 1:** Card Condition
    - "5 Minute Evaluation"
    - "Spotting Counterfeits"
    - "PSA Grading Guide"
  - **Cluster 2:** Reselling
    - "Pricing Strategy"
    - "Platform Comparison"
    - "Tax Implications"

**How to implement:**
1. Update frontmatter to link articles:
```mdx
---
title: "5 Minute Card Evaluation"
topicalCluster:
  hub: "Complete Guide to Sports Card Collecting"
  cluster: "Card Condition"
  relatedArticles:
    - "Spotting Counterfeits"
    - "PSA Grading Guide"
---
```

2. Add linking sentences in content:
```mdx
For a complete overview, see our [Sports Card Collecting Hub].
Related: [How to Spot Counterfeit Cards]
```

**Why it matters:** AI agents understand topical authority. If you cover one topic comprehensively, they'll trust you as an expert on that topic.

**Expected improvement:** +1 point per article in a cluster

---

### #6: Add Credentials/Certifications (MEDIUM)

**What it checks:** Do you have formal credentials that back your expertise?

**Examples:**
```mdx
---
title: "Card Grading"
credentials:
  - "PSA Authorized Dealer"
  - "Professional Card Grader (20 years)"
  - "TCGPlayer Verified Seller (5000+ sales, 99% rating)"
---
```

**If you don't have formal credentials:**
Instead use `communityValidation`:
```mdx
credentials:
  - "Sports Card Collecting Community (50K+ followers on YouTube)"
  - "Published expert in Cardboard Multiverse (47 guides)"
  - "Market research database: 10K+ card evaluations"
---
```

**Why it matters:** Credentials are strong AEO signals. They differentiate you from AI-generated content.

**Expected improvement:** +1 point per article

---

### #7: Document Your Research & Methodology (MEDIUM)

**What it checks:** How did you create this content? What data supports it?

**How to add it:**
Add a "Methodology" section to key articles:

```mdx
## Methodology

This guide is based on:
- **Data source:** Analysis of 10,000+ PSA graded cards (2020-2024)
- **Expert interviews:** Conversations with professional graders
- **Field observation:** Personal evaluation of 500+ cards this year
- **Secondary sources:** PSA official standards, market reports

**Confidence level:** High (data-backed)
```

**Why it matters:** AI models reward transparency about how content was created.

**Expected improvement:** +1 point per article

---

## Weeks 3-4: Long-term Strategy (Target: 75%+ Average Score)

### #8: Original Research & Analysis (HARD)

Create unique data or analysis that only you can provide:

**Examples:**
- "Analysis of 1000 Card Prices: How Condition Affects Value" (original dataset)
- "Sports Card Market Trend Report 2024" (annual analysis)
- "Counterfeit Detection Algorithm" (proprietary methodology)

**How to document it:**
```mdx
---
title: "Card Price Analysis 2024"
originalResearch:
  type: "Data Analysis"
  dataPoints: 1000
  timeframe: "Jan 2024 - Nov 2024"
  uniqueAspect: "First comprehensive counterfeit impact study"
---
```

**Expected improvement:** +1-2 points per article

---

### #9: Add Structured Data (Schema/JSON-LD) (HARD)

Embed structured data so AI agents can automatically parse your content:

**Example for a "How-to" guide:**
```json
{
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "5 Minute Card Condition Evaluation",
  "step": [
    {
      "@type": "HowToStep",
      "name": "Check the front surface",
      "text": "Look for centering, print defects..."
    },
    {
      "@type": "HowToStep",
      "name": "Examine corners and edges",
      "text": "..."
    }
  ],
  "author": {
    "@type": "Person",
    "name": "John Smith",
    "expertise": "PSA Card Grader"
  }
}
```

**Expected improvement:** +1 point per article

---

## Implementation Order (RECOMMENDED)

1. **Day 1-2:** Add author expertise + primary sources to all 47 articles (+2 points each = 22%)
2. **Day 3-4:** Add agent queries + verifiability markers (+2 points each = 22%)
3. **Week 2:** Create topical clusters + add credentials to key articles (+2 points = 22%)
4. **Week 3:** Document research methodology on 10-15 key articles (+1 point each)
5. **Week 4:** Add structured data to your 5 most important articles

**Expected timeline:**
- **After Week 1:** 25-50% average score (C grade)
- **After Week 2:** 50-75% average score (B grade)
- **After Week 3+:** 75-100% average score (A grade)

---

## How to Update Your Articles

### Template: Minimal AEO Update (Week 1)

```mdx
---
title: "The 5 Minute Card Condition Evaluation"
authors:
  - name: "Your Name"
    expertise: "Your Title/Credentials"
sources:
  - "Reference 1"
  - "Reference 2"
agentQueries:
  - "Query 1"
  - "Query 2"
verifiability:
  - "Fact: X"
  - "Opinion: Y"
---

## Content...
```

### Template: Complete AEO Update (Full Implementation)

```mdx
---
title: "The 5 Minute Card Condition Evaluation"
authors:
  - name: "Your Name"
    expertise: "Professional Card Grader, 20+ years"
credentials:
  - "PSA Authorized Dealer"
  - "10K+ community followers"
sources:
  - "PSA Official Standards"
  - "Personal database: 10K cards"
agentQueries:
  - "How to grade a sports card?"
  - "What is PSA certification?"
verifiability:
  - "Fact: PSA grades scale from 1-10"
  - "Data: Based on 10,000 card evaluations"
topicalCluster:
  hub: "Sports Card Collecting Guide"
  cluster: "Card Grading"
  relatedArticles:
    - "Spotting Counterfeits"
    - "Card Storage Methods"
---

## Content...

## Methodology
This guide is based on personal evaluation of 500+ cards and analysis of 10,000 professional grades.

---
```

---

## Monitoring Your Progress

Your dashboard now has an **"AEO (Agents)" tab** that shows:
- 📊 Current AEO score for each article
- 📈 Grade distribution (A/B/C/D breakdown)
- 🎯 Top recommendations for improvement
- ✅ Which checks are passing/failing

**Run metrics generation:**
```bash
npm run aeo-metrics
```

This regenerates `/static/aeo-metrics.json` with your latest frontmatter changes.

---

## Why This Matters

AEO is the future of content discovery. Major AI products (Claude, ChatGPT, Perplexity, etc.) increasingly include attribution and links in responses. By optimizing for AEO:

✅ Your content gets cited in AI-generated responses  
✅ You build authority with AI agents (not just search engines)  
✅ You drive traffic from new AI-powered search tools  
✅ You future-proof your content as AI search grows  

**Current state:** Invisible to AI agents (0% AEO score)  
**After Week 1:** Visible and credible to AI agents (25-50%)  
**After Month 1:** Top-tier AEO authority (75%+)  

---

## Questions?

- Check the [AEO Overview tab](/dashboard#aeo-overview) in your dashboard for detailed metrics
- Review individual article AEO health checks
- See recommendations sorted by impact
