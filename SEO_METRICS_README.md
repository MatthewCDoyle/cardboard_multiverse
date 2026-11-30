# SEO Metrics System - Implementation Guide

## Quick Start

The SEO Overview tab is now integrated into the Dev Dashboard at `/dev-dashboard#seo-overview`.

### Running SEO Metrics Generation

Metrics are generated automatically on `npm start`:

```bash
npm start  # Runs: npm run build-report && npm run seo-metrics
```

Or manually:

```bash
npm run seo-metrics
```

This generates `/static/seo-metrics.json` with comprehensive on-page SEO analysis.

---

## What Gets Measured

### 1. **Title Length** ✅
- **Optimal**: 30-60 characters
- **Why**: Google typically displays 50-60 chars. Too short wastes space, too long gets truncated
- **Impact on Search**: Proper title length improves CTR by ~15-20%

### 2. **Meta Description Length** ✅
- **Optimal**: 120-160 characters
- **Why**: Google mobile shows ~120 chars, desktop ~155-160 chars
- **Impact on Search**: Good descriptions boost CTR by 20-30%

### 3. **Primary Keyword** ✅
- **Required**: Must be present
- **Why**: Helps search engines understand article focus
- **Impact on Search**: Core ranking signal for target keyword

### 4. **Secondary Keywords** ✅
- **Optimal**: 2-4 keywords
- **Why**: Provides context and helps rank for related searches
- **Impact on Search**: Improves long-tail visibility

### 5. **Target Audience (Persona)** ✅
- **Required**: Must be specified
- **Why**: Helps tailor content and understand intent
- **Impact on Content**: Improves relevance matching

### 6. **Content Type** ✅
- **Options**: howto, guide, reference, blog, course
- **Why**: Search engines understand content intent better
- **Impact on Search**: Affects snippet type (featured snippet, etc.)

### 7. **Content Freshness** ✅
- **Optimal**: Updated within 90 days
- **Why**: Signals active, maintained content
- **Impact on Search**: Evergreen content needs periodic updates

### 8. **Published Status** ✅
- **Required**: Article must be published
- **Why**: Drafts don't get crawled/indexed
- **Impact on Search**: Only published content contributes to rankings

---

## SEO Score Grades

| Grade | Range | Meaning | Action |
|-------|-------|---------|--------|
| **A** | 90-100% | Excellent | Monitor for freshness |
| **B** | 75-89% | Good | Minor improvements needed |
| **C** | 60-74% | Fair | Multiple improvements recommended |
| **D** | 0-59% | Poor | Immediate action required |

---

## Current Status

As of last run:

```
Total Articles:        47
Average SEO Score:     61% (C Grade)
Grade A (90-100%):     0 articles
Grade B (75-89%):      10 articles  
Grade C (60-74%):      22 articles
Grade D (0-59%):       15 articles
```

**Top Issues by Frequency:**
1. `contentFreshness` - Articles needing updates (many last updated 100+ days ago)
2. `publishStatus` - Articles still in draft status
3. `titleLength` - Some titles too short or missing
4. `descriptionLength` - Some descriptions need adjustment

---

## How to Improve Your Score

### For Each Article in `/docs/articles/`

1. **Check Title Length** (target: 50-60 chars)
   ```yaml
   title: "Your Article Title Here"  # Should be 30-60 characters
   ```

2. **Add/Improve Meta Description** (target: 120-160 chars)
   ```yaml
   seo:
     title_tag: "Article Title (up to 60 chars)"
     meta_description: "Compelling description of the article, 120-160 characters. It should answer what the reader will learn."
   ```

3. **Define Primary Keyword** (1 main keyword phrase)
   ```yaml
   seo:
     primary_keyword: "how to grade sports cards"
   ```

4. **Add Secondary Keywords** (2-4 supporting keywords)
   ```yaml
   seo:
     secondary_keywords:
       - "card grading guide"
       - "PSA grading tutorial"
       - "sports card quality"
   ```

5. **Ensure Content Type is Set**
   ```yaml
   contentType: "howto"  # or: guide, reference, blog, course
   ```

6. **Assign Target Persona**
   ```yaml
   persona:
     primary: "Prospector"  # or: Historian, Completist, Analyst, Opportunist
   ```

7. **Publish the Article**
   ```yaml
   status: "published"  # Change from "draft"
   ```

8. **Keep Content Fresh**
   - Update `updatedAt` when you make significant changes
   - Aim to review content every 90 days
   ```yaml
   updatedAt: "2026-11-30"
   ```

---

## Dashboard UI

### Tabs Available

1. **Dashboard** - Frontmatter schema coverage (existing)
2. **SEO Overview** - On-page SEO metrics (NEW)
3. **Content Design System** - Design reference (existing)

### SEO Overview Displays

```
┌─────────────────────────────────────────────────────────┐
│                   SEO Overview                          │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Average Score: 61%  │  Total Articles: 47 │  Needs Work: 15
│                                                         │
│  ┌──────────────────┐    ┌──────────────────┐          │
│  │ Grade Distribution│    │  Most Common Issues
│  │                  │    │                  │          │
│  │  [Pie Chart]     │    │  [Bar Chart]     │          │
│  │  A: 0            │    │  Content Freshness│         │
│  │  B: 10           │    │  Publish Status  │          │
│  │  C: 22           │    │  Title Length    │          │
│  │  D: 15           │    │  ...             │          │
│  └──────────────────┘    └──────────────────┘          │
│                                                         │
│  Top Performers (A Grade)                              │
│  ┌─────────────────────────────────────────────────┐  │
│  │ Article | Score | Grade                         │  │
│  │ ------- | ----- | -----                         │  │
│  │ Article 1 | 95% | A                            │  │
│  │ Article 2 | 92% | A                            │  │
│  └─────────────────────────────────────────────────┘  │
│                                                         │
│  Needs Improvement                                      │
│  ┌─────────────────────────────────────────────────┐  │
│  │ Article | Score | Grade                         │  │
│  │ ------- | ----- | -----                         │  │
│  │ Article 1 | 45% | D                            │  │
│  │ Article 2 | 52% | D                            │  │
│  └─────────────────────────────────────────────────┘  │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

## File Structure

```
scripts/
  └─ generate-seo-metrics.mjs      ← Analyzes article frontmatter
                                     Outputs: static/seo-metrics.json

src/components/DevDashboard/
  ├─ index.jsx                     ← Main dashboard (updated with SEO tab)
  ├─ tabs/
  │  └─ SEOOverview.jsx            ← SEO metrics display component
  └─ styles.module.css             ← Dashboard styling

static/
  └─ seo-metrics.json              ← Generated metrics (not committed)
```

---

## Future Enhancements (Phase 2+)

### Real-Time Search Performance
- **Google Search Console Integration**: Impressions, clicks, CTR by article
- **Google Analytics**: Organic traffic, user engagement
- **Data freshness**: 24-48 hour cache

### Technical SEO
- **Lighthouse**: Performance scores, Core Web Vitals
- **Crawl analysis**: Broken links, duplicate content
- **Mobile optimization**: Mobile-friendliness checks

### Implementation Priority
1. ✅ **Phase 1 (Done)**: On-page SEO metrics
2. ⬜ **Phase 2 (Ready)**: Google Search Console API
3. ⬜ **Phase 3 (Ready)**: Google Analytics 4
4. ⬜ **Phase 4 (Ready)**: Lighthouse CI

See `/home/codespace/.copilot/session-state/8ab0cb74-aa1a-4590-990b-b26763ea6d60/files/SEO_METRICS_STRATEGY.md` for detailed roadmap.

---

## Commands Reference

```bash
# Generate only SEO metrics
npm run seo-metrics

# Generate only build report (frontmatter schema)
npm run build-report

# Generate both (runs before dev server)
npm start

# Full production build
npm run build
```

---

## Questions & Troubleshooting

**Q: Where do I see the SEO metrics?**  
A: Visit `/dev-dashboard#seo-overview` while dev server is running.

**Q: When are metrics updated?**  
A: Automatically on `npm start`. Manually run `npm run seo-metrics` to regenerate.

**Q: How is the score calculated?**  
A: 8 checks performed per article. Score = checks passed / total checks * 100%

**Q: Why is my article showing Draft status?**  
A: Check frontmatter: `status: "published"` (not "draft")

**Q: How often should I update content?**  
A: Aim to review within 90 days. Update `updatedAt` when you make changes.

---

## Related Files

- Dashboard config: [`dashboard.config.mjs`](../dashboard.config.mjs)
- Build report generator: [`scripts/generate-build-report.mjs`](scripts/generate-build-report.mjs)
- SEO metrics generator: [`scripts/generate-seo-metrics.mjs`](scripts/generate-seo-metrics.mjs) (new)
- SEO overview component: [`src/components/DevDashboard/tabs/SEOOverview.jsx`](src/components/DevDashboard/tabs/SEOOverview.jsx) (new)

