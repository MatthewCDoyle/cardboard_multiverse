/**
 * src/components/DevDashboard/tabs/SEOOverview.jsx
 * ============================================================================
 * Dev dashboard tab for on-page SEO health metrics.
 * Displays SEO score breakdown, top performers, and articles needing work.
 */

import React, { useEffect, useState } from 'react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from '../styles.module.css';

const GRADE_COLORS = {
  'A': '#047857',
  'B': '#059669',
  'C': '#f59e0b',
  'D': '#dc2626',
};

export default function SEOOverview() {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSeoMetrics = async () => {
      try {
        setLoading(true);
        const baseUrl = useBaseUrl('/');
        const response = await fetch(`${baseUrl}seo-metrics.json`);
        if (!response.ok) throw new Error('Failed to load SEO metrics');
        const data = await response.json();
        setReport(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSeoMetrics();
  }, []);

  if (loading) return <div className={styles.message}>Loading SEO metrics...</div>;
  if (error) return <div className={styles.message}>Error: {error}</div>;
  if (!report) return <div className={styles.message}>No SEO data available</div>;

  const gradeData = Object.entries(report.summary.gradeDistribution).map(([grade, count]) => ({
    name: `Grade ${grade}`,
    value: count,
  }));

  const issueData = Object.entries(report.commonIssues)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 8)
    .map(([issue, count]) => ({
      name: issue.replace(/([A-Z])/g, ' $1').trim(),
      count: count,
    }));

  return (
    <div className={styles.section}>
      <h2>SEO Overview</h2>
      
      {/* Summary Stats */}
      <div className={styles.statGrid}>
        <div className={styles.statCard}>
          <div className={styles.statValue} style={{ color: 'var(--cm-ebay-purple)' }}>
            {report.summary.averageScore}%
          </div>
          <div className={styles.statLabel}>Average SEO Score</div>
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
          <div className={styles.statLabel}>Needing Improvement</div>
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
                  return <Cell key={entry.name} fill={GRADE_COLORS[grade]} />;
                })}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Common Issues */}
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Most Common Issues</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={issueData} layout="vertical" margin={{ left: 150, right: 20 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" allowDecimals={false} />
              <YAxis type="category" dataKey="name" width={150} tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="count" fill="var(--cm-ebay-gold)" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Performers */}
      <div className={styles.card}>
        <h3 className={styles.cardTitle}>✓ Top Performers (A Grade)</h3>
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
                <td>{a.seoHealth.percent}%</td>
                <td style={{ textAlign: 'center', fontWeight: 'bold', color: GRADE_COLORS[a.seoHealth.grade] }}>
                  {a.seoHealth.grade}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Needs Work */}
      <div className={styles.card}>
        <h3 className={styles.cardTitle}>⚠ Needs Improvement</h3>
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
                <td>{a.seoHealth.percent}%</td>
                <td style={{ textAlign: 'center', fontWeight: 'bold', color: GRADE_COLORS[a.seoHealth.grade] }}>
                  {a.seoHealth.grade}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Detailed Breakdown */}
      <div className={styles.card}>
        <h3 className={styles.cardTitle}>All Articles - Detailed Scores</h3>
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
                  <td>{a.seoHealth.percent}%</td>
                  <td style={{ textAlign: 'center', fontWeight: 'bold', color: GRADE_COLORS[a.seoHealth.grade] }}>
                    {a.seoHealth.grade}
                  </td>
                  <td>{a.seoHealth.score}/{a.seoHealth.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Footer */}
      <div style={{ marginTop: '2rem', fontSize: '0.85rem', color: 'var(--cm-text-muted)' }}>
        Last updated: {new Date(report.generatedAt).toLocaleString()}
      </div>
    </div>
  );
}
