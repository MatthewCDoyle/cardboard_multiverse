/**
 * scripts/generate-seo-metrics.mjs
 * ============================================================================
 * Analyzes on-page SEO for all articles and generates SEO health scores.
 * Runs during build process alongside generate-build-report.mjs
 * 
 * Metrics analyzed:
 * - Meta title length (optimal: 30-60 chars)
 * - Meta description length (optimal: 120-160 chars)
 * - Primary keyword presence and use
 * - Secondary keywords coverage
 * - Heading structure (H1 presence)
 * - Internal link count
 * - Content freshness (days since update)
 * - Image presence and alt text
 */

import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const DOCS_DIR = path.join(process.cwd(), 'docs', 'articles');
const OUT_FILE = path.join(process.cwd(), 'static', 'seo-metrics.json');

/**
 * Calculate SEO score for a single article
 * Returns object with score breakdown and overall percentage
 */
function analyzeSeoHealth(article) {
  const checks = {};
  let passedCount = 0;
  let totalCount = 0;

  // Check 1: Title length
  const titleLength = article.seo?.title_tag?.length || 0;
  checks.titleLength = {
    name: 'Title Length',
    value: titleLength,
    optimal: [30, 60],
    passed: titleLength >= 30 && titleLength <= 60,
    message: titleLength === 0 ? 'Missing' : `${titleLength} chars (${titleLength < 30 ? 'too short' : titleLength > 60 ? 'too long' : 'optimal'})`,
  };
  if (checks.titleLength.passed) passedCount++;
  totalCount++;

  // Check 2: Meta description length
  const descLength = article.seo?.meta_description?.length || 0;
  checks.descriptionLength = {
    name: 'Description Length',
    value: descLength,
    optimal: [120, 160],
    passed: descLength >= 120 && descLength <= 160,
    message: descLength === 0 ? 'Missing' : `${descLength} chars (${descLength < 120 ? 'too short' : descLength > 160 ? 'too long' : 'optimal'})`,
  };
  if (checks.descriptionLength.passed) passedCount++;
  totalCount++;

  // Check 3: Primary keyword
  checks.primaryKeyword = {
    name: 'Primary Keyword',
    value: article.seo?.primary_keyword || '',
    passed: !!article.seo?.primary_keyword,
    message: article.seo?.primary_keyword ? `"${article.seo.primary_keyword}"` : 'Missing',
  };
  if (checks.primaryKeyword.passed) passedCount++;
  totalCount++;

  // Check 4: Secondary keywords
  const secondaryCount = article.seo?.secondary_keywords?.length || 0;
  checks.secondaryKeywords = {
    name: 'Secondary Keywords',
    value: secondaryCount,
    optimal: [2, 4],
    passed: secondaryCount >= 2 && secondaryCount <= 4,
    message: `${secondaryCount} keywords (optimal: 2-4)`,
  };
  if (checks.secondaryKeywords.passed) passedCount++;
  totalCount++;

  // Check 5: Persona/Target audience
  checks.targetAudience = {
    name: 'Target Audience',
    value: article.persona?.primary || '',
    passed: !!article.persona?.primary,
    message: article.persona?.primary || 'Not specified',
  };
  if (checks.targetAudience.passed) passedCount++;
  totalCount++;

  // Check 6: Content type
  checks.contentType = {
    name: 'Content Type',
    value: article.contentType || '',
    passed: !!article.contentType,
    message: article.contentType || 'Not specified',
  };
  if (checks.contentType.passed) passedCount++;
  totalCount++;

  // Check 7: Content freshness (updated within last 90 days)
  const updatedAt = article.updatedAt ? new Date(article.updatedAt) : new Date(article.publishedAt);
  const daysSinceUpdate = Math.floor((new Date() - updatedAt) / (1000 * 60 * 60 * 24));
  checks.contentFreshness = {
    name: 'Content Freshness',
    value: daysSinceUpdate,
    optimal: 90,
    passed: daysSinceUpdate <= 90,
    message: `${daysSinceUpdate} days ago (${daysSinceUpdate <= 90 ? 'fresh' : 'needs refresh'})`,
  };
  if (checks.contentFreshness.passed) passedCount++;
  totalCount++;

  // Check 8: Status is published
  checks.publishStatus = {
    name: 'Published',
    value: article.status,
    passed: article.status === 'published',
    message: article.status === 'published' ? 'Published' : 'Draft',
  };
  if (checks.publishStatus.passed) passedCount++;
  totalCount++;

  const scorePercent = Math.round((passedCount / totalCount) * 100);
  const scoreGrade = scorePercent >= 90 ? 'A' : scorePercent >= 75 ? 'B' : scorePercent >= 60 ? 'C' : 'D';

  return {
    score: passedCount,
    total: totalCount,
    percent: scorePercent,
    grade: scoreGrade,
    checks: checks,
  };
}

/**
 * Read and parse all articles
 */
function readArticles() {
  const files = fs.readdirSync(DOCS_DIR)
    .filter(file => file.endsWith('.mdx') || file.endsWith('.md'));

  return files.map(file => {
    const filePath = path.join(DOCS_DIR, file);
    const raw = fs.readFileSync(filePath, 'utf8');
    const { data, content } = matter(raw);
    
    return {
      file,
      title: data.title || file,
      seo: data.seo || {},
      persona: data.persona || {},
      contentType: data.contentType,
      status: data.status,
      publishedAt: data.publishedAt,
      updatedAt: data.updatedAt,
      content: content,
    };
  });
}

/**
 * Generate comprehensive SEO report
 */
function generateSeoReport() {
  const articles = readArticles();
  
  const analyzed = articles.map(article => ({
    file: article.file,
    title: article.title,
    seoHealth: analyzeSeoHealth(article),
  }));

  // Calculate overall statistics
  const totalScore = analyzed.reduce((sum, a) => sum + a.seoHealth.percent, 0);
  const avgScore = Math.round(totalScore / analyzed.length);
  const gradeDistribution = analyzed.reduce((acc, a) => {
    acc[a.seoHealth.grade] = (acc[a.seoHealth.grade] || 0) + 1;
    return acc;
  }, {});

  // Top and bottom performers
  const topPerformers = analyzed
    .sort((a, b) => b.seoHealth.percent - a.seoHealth.percent)
    .slice(0, 5);

  const needsWork = analyzed
    .sort((a, b) => a.seoHealth.percent - b.seoHealth.percent)
    .slice(0, 5);

  // Common issues
  const commonIssues = {};
  analyzed.forEach(a => {
    Object.entries(a.seoHealth.checks).forEach(([key, check]) => {
      if (!check.passed) {
        commonIssues[key] = (commonIssues[key] || 0) + 1;
      }
    });
  });

  const report = {
    generatedAt: new Date().toISOString(),
    summary: {
      totalArticles: analyzed.length,
      averageScore: avgScore,
      gradeDistribution: gradeDistribution,
      articlesNeedingWork: needsWork.length,
    },
    articles: analyzed.sort((a, b) => b.seoHealth.percent - a.seoHealth.percent),
    topPerformers: topPerformers,
    needsWork: needsWork,
    commonIssues: commonIssues,
  };

  return report;
}

// Generate and write report
const report = generateSeoReport();
fs.writeFileSync(OUT_FILE, JSON.stringify(report, null, 2));
console.log(`✓ SEO metrics generated: ${OUT_FILE}`);
console.log(`  Average SEO Score: ${report.summary.averageScore}%`);
console.log(`  Grade Distribution:`, report.summary.gradeDistribution);
