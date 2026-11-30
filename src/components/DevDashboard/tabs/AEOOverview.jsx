/**
 * src/components/DevDashboard/tabs/AEOOverview.jsx
 * ============================================================================
 * Dev dashboard tab for Agentic Engine Optimization (AEO) metrics.
 * Shows expertise signals, source quality, and AI agent readiness.
 */

import React, { useEffect, useState } from 'react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from '../styles.module.css';

const GRADE_COLORS = {
  'A': '#059669',
  'B': '#3b82f6',
  'C': '#f59e0b',
  'D': '#dc2626',
};

export default function AEOOverview() {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAEOMetrics = async () => {
      try {
        setLoading(true);
        const baseUrl = useBaseUrl('/');
        const response = await fetch(`${baseUrl}aeo-metrics.json`);
        if (!response.ok) throw new Error('Failed to load AEO metrics');
        const data = await response.json();
        setReport(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAEOMetrics();
  }, []);

  if (loading) return <div className={styles.message}>Loading AEO metrics...</div>;
  if (error) return <div className={styles.message}>Error: {error}</div>;
  if (!report) return <div className={styles.message}>No AEO data available</div>;

  const gradeData = Object.entries(report.summary.gradeDistribution).map(([grade, count]) => ({
    name: `Grade ${grade}`,
    value: count,
  }));

  const issueData = Object.entries(report.commonIssues)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 7)
    .map(([issue, count]) => ({
      name: issue.replace(/([A-Z])/g, ' $1').replace('aEO', 'AEO').trim(),
      count: count,
    }));

  const recommendationData = report.recommendations.slice(0, 5).map(rec => ({
    name: rec.issue.replace(/([A-Z])/g, ' $1').trim(),
    impact: rec.fixValue * rec.countAffected,
  }));

  return (
    <div className={styles.section}>
      <h2>Agentic Engine Optimization (AEO)</h2>
      <p className={styles.subtitle}>
        Optimize for AI agents and LLM-based discovery. Measured at {new Date(report.generatedAt).toLocaleString()}
      </p>
      
      {/* Summary Stats */}
      <div className={styles.statGrid}>
        <div className={styles.statCard}>
          <div className={styles.statValue} style={{ color: 'var(--cm-ebay-purple)' }}>
            {report.summary.averageScore}%
          </div>
          <div className={styles.statLabel}>Average AEO Score</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statValue} style={{ color: 'var(--cm-ebay-purple)' }}>
            {report.summary.totalArticles}
          </div>
          <div className={styles.statLabel}>Articles Analyzed</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statValue} style={{ color: 'var(--cm-ebay-gold)' }}>
            {report.summary.articlesNeedingWork}
          </div>
          <div className={styles.statLabel}>Needs Agent Optimization</div>
        </div>
      </div>

      {/* Grade Distribution */}
      <div className={styles.cardGrid}>
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Grade Distribution</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={gradeData}
                dataKey="value"
                nameKey="name"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={2}
              >
                {gradeData.map(entry => {
                  const grade = entry.name.split(' ')[1];
                  return <Cell key={entry.name} fill={GRADE_COLORS[grade] || '#6b7280'} />;
                })}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Most Common Issues */}
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Most Common AEO Gaps</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={issueData} layout="vertical" margin={{ left: 140, right: 20 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" allowDecimals={false} />
              <YAxis type="category" dataKey="name" width={140} tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="count" fill="var(--cm-ebay-gold)" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Recommendations */}
      <div className={styles.card}>
        <h3 className={styles.cardTitle}>📈 Highest Impact Improvements</h3>
        <div style={{ padding: '1rem 0' }}>
          {report.recommendations.slice(0, 5).map((rec, idx) => (
            <div key={rec.issue} style={{ marginBottom: '1rem', paddingBottom: '1rem', borderBottom: idx < 4 ? '1px solid var(--cm-border)' : 'none' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <strong>{idx + 1}. {rec.action}</strong>
                <span style={{ color: 'var(--cm-ebay-gold)', fontWeight: 'bold' }}>+{rec.fixValue} pts × {rec.countAffected}</span>
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--cm-text-muted)' }}>
                Impact: {rec.impact > 50 ? '🔴 Very High' : rec.impact > 30 ? '🟠 High' : '🟡 Medium'} 
                ({rec.countAffected} articles affected)
              </div>
              <div className={styles.progressTrack} style={{ marginTop: '0.5rem' }}>
                <div
                  className={styles.progressFill}
                  style={{ width: `${Math.min(100, rec.impact)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Performers */}
      <div className={styles.card}>
        <h3 className={styles.cardTitle}>✓ Agent-Ready Articles (A Grade)</h3>
        {report.topPerformers.length === 0 ? (
          <p style={{ color: 'var(--cm-text-muted)', fontStyle: 'italic' }}>
            No A-grade articles yet. Start with quick wins: add author expertise and primary sources.
          </p>
        ) : (
          <table className={styles.articleTable}>
            <thead>
              <tr>
                <th>Article</th>
                <th>Score</th>
                <th style={{ width: '120px' }}>Grade</th>
              </tr>
            </thead>
            <tbody>
              {report.topPerformers.map(a => (
                <tr key={a.file}>
                  <td>
                    <div>{a.title}</div>
                    <div className={styles.fileName}>{a.file}</div>
                  </td>
                  <td>{a.aeoHealth.percent}%</td>
                  <td style={{ textAlign: 'center', fontWeight: 'bold', color: GRADE_COLORS[a.aeoHealth.grade] }}>
                    {a.aeoHealth.grade}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Needs Work */}
      <div className={styles.card}>
        <h3 className={styles.cardTitle}>⚠ Needs Agent Optimization</h3>
        <table className={styles.articleTable}>
          <thead>
            <tr>
              <th>Article</th>
              <th>Score</th>
              <th style={{ width: '120px' }}>Grade</th>
            </tr>
          </thead>
          <tbody>
            {report.needsWork.map(a => (
              <tr key={a.file}>
                <td>
                  <div>{a.title}</div>
                  <div className={styles.fileName}>{a.file}</div>
                </td>
                <td>{a.aeoHealth.percent}%</td>
                <td style={{ textAlign: 'center', fontWeight: 'bold', color: GRADE_COLORS[a.aeoHealth.grade] }}>
                  {a.aeoHealth.grade}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Detailed Breakdown */}
      <div className={styles.card}>
        <h3 className={styles.cardTitle}>All Articles - AEO Scores</h3>
        <div className={styles.articleTableWrap}>
          <table className={styles.articleTable}>
            <thead>
              <tr>
                <th>Article</th>
                <th>Score</th>
                <th>Grade</th>
                <th>Checks Passed</th>
              </tr>
            </thead>
            <tbody>
              {report.articles.map(a => (
                <tr key={a.file}>
                  <td>
                    <div>{a.title}</div>
                    <div className={styles.fileName}>{a.file}</div>
                  </td>
                  <td>{a.aeoHealth.percent}%</td>
                  <td style={{ textAlign: 'center', fontWeight: 'bold', color: GRADE_COLORS[a.aeoHealth.grade] }}>
                    {a.aeoHealth.grade}
                  </td>
                  <td>{a.aeoHealth.score}/{a.aeoHealth.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* AEO Explanation */}
      <div className={styles.card}>
        <h3 className={styles.cardTitle}>About AEO (Agentic Engine Optimization)</h3>
        <div style={{ lineHeight: '1.6', color: 'var(--cm-text-primary)' }}>
          <p>
            AEO optimizes your content for AI agents and LLM-based discovery tools (Claude, ChatGPT, Perplexity, etc.)
            rather than traditional search engines. As more users rely on AI agents for research, being cited by these
            tools becomes critical for discoverability and authority.
          </p>
          <p><strong>Key AEO Signals:</strong></p>
          <ul style={{ marginLeft: '1.5rem' }}>
            <li><strong>Expertise Signals:</strong> Author credentials and experience documented</li>
            <li><strong>Primary Sources:</strong> Citations to original data, not just other articles</li>
            <li><strong>Data Documentation:</strong> Methodology, sample sizes, and confidence levels explained</li>
            <li><strong>Topical Authority:</strong> Hub pages + related articles showing deep expertise</li>
            <li><strong>Structured Data:</strong> Schema markup for machine readability</li>
            <li><strong>Query Coverage:</strong> Addressing common questions AI agents are asked</li>
            <li><strong>Verifiability:</strong> Claims with citations and confidence levels</li>
          </ul>
          <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--cm-text-muted)' }}>
            💡 Tip: AEO improvements also boost traditional SEO. The best practices overlap significantly.
          </p>
        </div>
      </div>

      {/* Footer */}
      <div style={{ marginTop: '2rem', fontSize: '0.85rem', color: 'var(--cm-text-muted)' }}>
        Last updated: {new Date(report.generatedAt).toLocaleString()}
        <br />
        📖 Read more: Check AEO_STRATEGY.md in session files for complete optimization guide
      </div>
    </div>
  );
}
