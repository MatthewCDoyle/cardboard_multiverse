/**
 * scripts/generate-aeo-metrics.mjs
 * ============================================================================
 * Analyzes Agentic Engine Optimization (AEO) for AI agent discoverability.
 * Checks for expertise signals, source quality, topical authority, etc.
 * Complements traditional SEO with agent-specific optimizations.
 */

import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const DOCS_DIR = path.join(process.cwd(), 'docs', 'articles');
const OUT_FILE = path.join(process.cwd(), 'static', 'aeo-metrics.json');

/**
 * Calculate AEO score for a single article
 * Returns object with score breakdown and overall percentage
 */
function analyzeAEOHealth(article, allArticles) {
  const checks = {};
  let passedCount = 0;
  let totalCount = 0;

  // Check 1: Author Expertise Signals
  const hasAuthor = !!article.author;
  const hasExpertise = article.aeo?.author_expertise?.years_in_hobby || 
                       article.aeo?.author_expertise?.expertise_areas ||
                       article.aeo?.author_expertise?.known_for;
  checks.authorExpertise = {
    name: 'Author Expertise Documented',
    value: hasAuthor && hasExpertise ? 'Yes' : 'No',
    passed: hasAuthor && hasExpertise,
    message: hasAuthor && hasExpertise 
      ? `Author: ${article.author}` 
      : 'Missing author info or expertise',
  };
  if (checks.authorExpertise.passed) passedCount++;
  totalCount++;

  // Check 2: Credentials Listed
  const hasCredentials = article.aeo?.author_expertise?.certifications?.length > 0;
  checks.credentials = {
    name: 'Credentials or Certifications',
    value: article.aeo?.author_expertise?.certifications?.length || 0,
    passed: hasCredentials,
    message: hasCredentials 
      ? `${article.aeo.author_expertise.certifications.length} credential(s)` 
      : 'No credentials listed',
  };
  if (checks.credentials.passed) passedCount++;
  totalCount++;

  // Check 3: Primary Source Citations
  const hasPrimarySources = article.aeo?.primary_sources?.length > 0;
  checks.primarySources = {
    name: 'Primary Sources Cited',
    value: article.aeo?.primary_sources?.length || 0,
    passed: hasPrimarySources,
    message: hasPrimarySources 
      ? `${article.aeo.primary_sources.length} primary source(s)` 
      : 'No primary sources documented',
  };
  if (checks.primarySources.passed) passedCount++;
  totalCount++;

  // Check 4: Data Documentation
  const hasDataDocs = article.aeo?.research_methodology || 
                      article.aeo?.data_sources ||
                      article.aeo?.dataset_size;
  checks.dataDocumentation = {
    name: 'Research/Data Documentation',
    value: hasDataDocs ? 'Yes' : 'No',
    passed: hasDataDocs,
    message: hasDataDocs 
      ? 'Methodology/data documented' 
      : 'Missing methodology documentation',
  };
  if (checks.dataDocumentation.passed) passedCount++;
  totalCount++;

  // Check 5: Original Research
  const isOriginalResearch = article.aeo?.is_original_research || 
                            article.aeo?.original_data_analysis;
  checks.originalResearch = {
    name: 'Original Research/Analysis',
    value: isOriginalResearch ? 'Yes' : 'No',
    passed: isOriginalResearch,
    message: isOriginalResearch 
      ? 'Contains original analysis' 
      : 'Compilation or curation only',
  };
  if (checks.originalResearch.passed) passedCount++;
  totalCount++;

  // Check 6: Topical Hub Participation
  const topicalCluster = article.topical_cluster || article.aeo?.topical_cluster;
  const relatedArticles = topicalCluster 
    ? allArticles.filter(a => a.topical_cluster === topicalCluster).length 
    : 0;
  const hasTopicalAuthority = relatedArticles >= 3;
  checks.topicalAuthority = {
    name: 'Topical Authority (Hub + Cluster)',
    value: relatedArticles,
    passed: hasTopicalAuthority,
    message: relatedArticles >= 3 
      ? `${relatedArticles} articles in topical cluster` 
      : relatedArticles > 0
        ? `${relatedArticles} related articles (need 3+)`
        : 'Not part of topical cluster',
  };
  if (checks.topicalAuthority.passed) passedCount++;
  totalCount++;

  // Check 7: Structured Data/Schema
  const hasSchema = article.aeo?.schema_markup || 
                   article.aeo?.json_ld ||
                   article.structured_data;
  checks.structuredData = {
    name: 'Structured Data (Schema/JSON-LD)',
    value: hasSchema ? 'Yes' : 'No',
    passed: hasSchema,
    message: hasSchema 
      ? 'Schema markup present' 
      : 'No structured data markup',
  };
  if (checks.structuredData.passed) passedCount++;
  totalCount++;

  // Check 8: Common Agent Queries
  const hasCommonQueries = article.aeo?.common_agent_queries?.length > 0;
  checks.agentQueries = {
    name: 'Common AI Agent Queries Addressed',
    value: article.aeo?.common_agent_queries?.length || 0,
    passed: hasCommonQueries,
    message: hasCommonQueries 
      ? `${article.aeo.common_agent_queries.length} common query(ies)` 
      : 'No agent queries documented',
  };
  if (checks.agentQueries.passed) passedCount++;
  totalCount++;

  // Check 9: Confidence/Verifiability Levels
  const hasVerifiability = article.aeo?.confidence_level || 
                          article.aeo?.data_confidence ||
                          article.aeo?.claim_verification;
  checks.verifiability = {
    name: 'Confidence/Verifiability Levels',
    value: article.aeo?.confidence_level || 'Not specified',
    passed: hasVerifiability,
    message: hasVerifiability 
      ? `Confidence level: ${article.aeo.confidence_level || 'Specified'}` 
      : 'No verifiability markers',
  };
  if (checks.verifiability.passed) passedCount++;
  totalCount++;

  const scorePercent = Math.round((passedCount / totalCount) * 100);
  const scoreGrade = scorePercent >= 85 ? 'A' : scorePercent >= 70 ? 'B' : scorePercent >= 50 ? 'C' : 'D';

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
    const { data } = matter(raw);
    
    return {
      file,
      title: data.title || file,
      author: data.author,
      aeo: data.aeo || {},
      topical_cluster: data.topical_cluster,
      status: data.status,
      updatedAt: data.updatedAt,
    };
  });
}

/**
 * Generate comprehensive AEO report
 */
function generateAEOReport() {
  const articles = readArticles();
  
  const analyzed = articles.map(article => ({
    file: article.file,
    title: article.title,
    aeoHealth: analyzeAEOHealth(article, articles),
  }));

  // Calculate overall statistics
  const totalScore = analyzed.reduce((sum, a) => sum + a.aeoHealth.percent, 0);
  const avgScore = Math.round(totalScore / analyzed.length);
  const gradeDistribution = analyzed.reduce((acc, a) => {
    acc[a.aeoHealth.grade] = (acc[a.aeoHealth.grade] || 0) + 1;
    return acc;
  }, {});

  // Top and bottom performers
  const topPerformers = analyzed
    .sort((a, b) => b.aeoHealth.percent - a.aeoHealth.percent)
    .slice(0, 5);

  const needsWork = analyzed
    .sort((a, b) => a.aeoHealth.percent - b.aeoHealth.percent)
    .slice(0, 5);

  // Common issues
  const commonIssues = {};
  analyzed.forEach(a => {
    Object.entries(a.aeoHealth.checks).forEach(([key, check]) => {
      if (!check.passed) {
        commonIssues[key] = (commonIssues[key] || 0) + 1;
      }
    });
  });

  // Impact recommendations
  const recommendations = [
    {
      issue: 'authorExpertise',
      impact: 'High',
      countAffected: commonIssues.authorExpertise || 0,
      fixValue: 15,
      action: 'Add author expertise signals to frontmatter'
    },
    {
      issue: 'primarySources',
      impact: 'Very High',
      countAffected: commonIssues.primarySources || 0,
      fixValue: 20,
      action: 'Document and cite primary data sources'
    },
    {
      issue: 'dataDocumentation',
      impact: 'Very High',
      countAffected: commonIssues.dataDocumentation || 0,
      fixValue: 18,
      action: 'Explain research methodology and datasets'
    },
    {
      issue: 'topicalAuthority',
      impact: 'High',
      countAffected: commonIssues.topicalAuthority || 0,
      fixValue: 20,
      action: 'Create topical hub pages and link clusters'
    },
    {
      issue: 'structuredData',
      impact: 'Medium',
      countAffected: commonIssues.structuredData || 0,
      fixValue: 10,
      action: 'Add schema markup/JSON-LD to articles'
    },
    {
      issue: 'agentQueries',
      impact: 'High',
      countAffected: commonIssues.agentQueries || 0,
      fixValue: 15,
      action: 'Document and answer common agent queries'
    },
  ].sort((a, b) => (b.countAffected * b.fixValue) - (a.countAffected * a.fixValue));

  const report = {
    generatedAt: new Date().toISOString(),
    summary: {
      totalArticles: analyzed.length,
      averageScore: avgScore,
      gradeDistribution: gradeDistribution,
      articlesNeedingWork: needsWork.length,
      averageGrade: Math.round(avgScore / 25) >= 3 ? 'D' : Math.round(avgScore / 25) >= 2 ? 'C' : 'B',
    },
    articles: analyzed.sort((a, b) => b.aeoHealth.percent - a.aeoHealth.percent),
    topPerformers: topPerformers,
    needsWork: needsWork,
    commonIssues: commonIssues,
    recommendations: recommendations,
  };

  return report;
}

// Generate and write report
const report = generateAEOReport();
fs.writeFileSync(OUT_FILE, JSON.stringify(report, null, 2));
console.log(`✓ AEO metrics generated: ${OUT_FILE}`);
console.log(`  Average AEO Score: ${report.summary.averageScore}%`);
console.log(`  Grade Distribution:`, report.summary.gradeDistribution);
console.log(`  Top Improvement: ${report.recommendations[0].action}`);
