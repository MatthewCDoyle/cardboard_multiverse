/**
 * src/components/DevDashboard/ContentDesignSystem.jsx
 * ============================================================================
 * Dev-only reference for how Cardboard Multiverse content is structured,
 * tagged and styled. Mirrors the article brief schema applied to every file
 * in docs/articles and the tokens in src/css/custom.css.
 */

import React from 'react';
import { Callout } from '@site/src/components/ui/callout';
import styles from './designSystem.module.css';

const COLOR_TOKENS = [
  { name: 'Brand primary', token: '--cm-brand-primary', hex: '#6f2dbd', use: 'Links, buttons, key figures' },
  { name: 'Brand primary (strong)', token: '--cm-brand-primary-strong', hex: '#5a189a', use: 'Hover and pressed states' },
  { name: 'Brand accent', token: '--cm-brand-accent', hex: '#b185db', use: 'Highlights, secondary emphasis' },
  { name: 'Brand accent (strong)', token: '--cm-brand-accent-strong', hex: '#8f5ad6', use: 'Dark-mode primary' },
  { name: 'Text primary', token: '--cm-text-primary', hex: '#191919', use: 'Body copy and headings' },
  { name: 'Text muted', token: '--cm-text-muted', hex: '#5c5f62', use: 'Captions, metadata, subtitles' },
  { name: 'Surface', token: '--cm-surface', hex: '#ffffff', use: 'Cards and panels' },
  { name: 'Surface soft', token: '--cm-surface-soft', hex: '#f7f8fa', use: 'Page sections, hero gradients' },
  { name: 'Border', token: '--cm-border', hex: '#d9d9d9', use: 'Card and table outlines' },
  { name: 'Header / footer', token: '--cm-header-footer-bg', hex: '#f9f1e9', use: 'Navbar and footer background' },
  // eBay Storefront Palette
  { name: 'eBay Dark', token: '--cm-ebay-dark', hex: '#181818', use: 'Primary dark accents, text overlays' },
  { name: 'eBay Dark Secondary', token: '--cm-ebay-dark-secondary', hex: '#363933', use: 'Secondary dark elements' },
  { name: 'eBay Dark Tertiary', token: '--cm-ebay-dark-tertiary', hex: '#343531', use: 'Tertiary dark elements' },
  { name: 'eBay Gray', token: '--cm-ebay-gray', hex: '#848484', use: 'Borders, dividers, secondary text' },
  { name: 'eBay Purple', token: '--cm-ebay-purple', hex: '#8b71a2', use: 'Accent highlights, interactive elements' },
  { name: 'eBay Tan', token: '--cm-ebay-tan', hex: '#d4c5a9', use: 'Warm background, card accents' },
  { name: 'eBay Gold', token: '--cm-ebay-gold', hex: '#c9a961', use: 'Premium highlights, badges' },
];

const CALLOUTS = [
  { type: 'info', when: 'Context the reader should know but can act without.' },
  { type: 'tip', when: 'A shortcut or best practice that improves the outcome.' },
  { type: 'warning', when: 'A costly mistake or a rule with exceptions.' },
  { type: 'error', when: 'A hard stop: scams, authenticity risk, irreversible loss.' },
];

const PILLARS = [
  { name: 'Quality', persona: 'Prospector', cta: "Collector's Edge ($39.99)", focus: 'Grading, condition, population data' },
  { name: 'Strategy', persona: 'Analyst', cta: 'Newsletter Collector tier ($14.99/mo)', focus: 'Market timing, valuation, sourcing' },
  { name: 'Minimalism', persona: 'Opportunist', cta: 'Advanced Inventory Mgmt ($29.99)', focus: 'Selling, inventory, lean operations' },
  { name: 'Culture', persona: 'Historian / Completist', cta: 'Essential 50 (free)', focus: 'History, players, set guides, community' },
];

const PERSONAS = [
  { name: 'Historian', note: 'Cares about era, context and why a card matters.' },
  { name: 'Completist', note: 'Builds full sets and player collections.' },
  { name: 'Analyst', note: 'Wants data, math and repeatable evaluation.' },
  { name: 'Prospector', note: 'Hunts undervalued rookies and arbitrage.' },
  { name: 'Opportunist', note: 'Buys and flips quickly; values speed and margin.' },
];

const CONTENT_TYPES = [
  { name: 'howto', use: 'Step-by-step process with a clear outcome.' },
  { name: 'guide', use: 'Broader orientation across a topic.' },
  { name: 'reference', use: 'Lookup material: tables, appendices, comparisons.' },
  { name: 'blog', use: 'Opinion, analysis and market commentary.' },
  { name: 'course', use: 'Companion to a paid product or multi-part tool.' },
];

const FUNNEL = [
  { name: 'awareness', use: 'Brings in new readers; lead with the problem.' },
  { name: 'education', use: 'Teaches the method; default for most articles.' },
  { name: 'conversion', use: 'Points the reader to a product; CTA is the end of the article.' },
];

const SCHEMA = [
  { group: 'Identity', field: 'catalog_id', rule: 'Catalog number such as "#1". New articles take the next free number.' },
  { group: 'Identity', field: 'pillar', rule: 'Quality | Strategy | Minimalism | Culture.' },
  { group: 'Identity', field: 'status / catalog_status', rule: 'status is draft or published (site workflow). catalog_status is catalog, expansion or new.' },
  { group: 'SEO', field: 'seo.title_tag', rule: '60 characters or fewer. No "| Cardboard Multiverse" suffix except on hub pages.' },
  { group: 'SEO', field: 'seo.meta_description', rule: '120 to 160 characters.' },
  { group: 'SEO', field: 'seo.primary_keyword', rule: 'One term the title and H1 are built around. Never shared with another article.' },
  { group: 'SEO', field: 'seo.secondary_keywords', rule: '2 to 4 supporting terms.' },
  { group: 'Persona', field: 'persona.primary / secondary', rule: 'Historian | Completist | Analyst | Prospector | Opportunist. Secondary is optional.' },
  { group: 'Persona', field: 'persona.mindset_layer', rule: 'The Collector | The Business Owner | n/a. Tag only when the article speaks to that transformation.' },
  { group: 'Persona', field: 'persona.strategy_endstate', rule: 'Velocity Flipper | Legacy Investor | n/a.' },
  { group: 'Linking', field: 'linking.links_to / linked_from', rule: 'Article IDs this piece links out to and should be linked from.' },
  { group: 'Linking', field: 'linking.hub', rule: 'The pillar hub page this article rolls up to.' },
  { group: 'CTA', field: 'cta.product', rule: 'Essential 50 (free) | Collector\'s Edge ($39.99) | Advanced Inventory Mgmt ($29.99) | Newsletter Collector tier ($14.99/mo).' },
  { group: 'CTA', field: 'cta.override_reason', rule: 'Required only when the CTA differs from the pillar default.' },
  { group: 'Cannibalization', field: 'cannibalization_check', rule: 'duplicate_risk_with lists competing article IDs. Fill resolution (merge | cross-link | differentiate) only when it is non-empty.' },
  { group: 'Refresh', field: 'refresh', rule: 'review_cadence is 90 days | annual | none. next_review_trigger names the event that forces an early review.' },
  { group: 'Social', field: 'social', rule: 'twitter_pillar: Cultural Commentary | Market Intelligence | Product Showcase | Educational Content | Community Building. twitter_day: Monday to Thursday or weekend.' },
];

const KNOWN_PAIRS = [
  { pair: '#3 / #10, #2 / #6, #7 / #17, #48 / #54', resolution: 'Merge or cross-link per the full plan' },
  { pair: '#21 / #50, #45 / #50 / #51', resolution: 'Cross-link, do not merge' },
];

function Section({ title, intro, children }) {
  return (
    <section className={styles.section}>
      <h2>{title}</h2>
      {intro ? <p className={styles.intro}>{intro}</p> : null}
      {children}
    </section>
  );
}

function Table({ columns, rows }) {
  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key}>{column.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              {columns.map((column) => (
                <td key={column.key}>{column.render ? column.render(row) : row[column.key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ContentDesignSystem() {
  return (
    <div className={styles.designSystem}>
      <p className={styles.lead}>
        The shared rules for writing, tagging and styling Cardboard Multiverse articles. Every file in{' '}
        <code>docs/articles</code> carries the schema below.
      </p>

      <Section title="Color" intro="Defined in src/css/custom.css. Always reference the CSS variable, not the hex.">
        <div className={styles.swatchGrid}>
          {COLOR_TOKENS.map((color) => (
            <div key={color.token} className={styles.swatch}>
              <div className={styles.swatchColor} style={{ background: color.hex }} />
              <div className={styles.swatchBody}>
                <strong>{color.name}</strong>
                <code>{color.token}</code>
                <span>{color.hex}</span>
                <span className={styles.muted}>{color.use}</span>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Content pillars" intro="Each article belongs to one pillar. The pillar sets the default persona, CTA and hub page.">
        <Table
          columns={[
            { key: 'name', label: 'Pillar', render: (row) => <strong>{row.name}</strong> },
            { key: 'focus', label: 'Covers' },
            { key: 'persona', label: 'Default persona' },
            { key: 'cta', label: 'Default CTA' },
          ]}
          rows={PILLARS}
        />
      </Section>

      <Section title="Personas">
        <div className={styles.chipGrid}>
          {PERSONAS.map((persona) => (
            <div key={persona.name} className={styles.chipCard}>
              <strong>{persona.name}</strong>
              <span>{persona.note}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Content types and funnel stage" intro="Used in the contentType and funnel frontmatter fields.">
        <div className={styles.twoCol}>
          <Table
            columns={[
              { key: 'name', label: 'contentType', render: (row) => <code>{row.name}</code> },
              { key: 'use', label: 'Use for' },
            ]}
            rows={CONTENT_TYPES}
          />
          <Table
            columns={[
              { key: 'name', label: 'funnel', render: (row) => <code>{row.name}</code> },
              { key: 'use', label: 'Role' },
            ]}
            rows={FUNNEL}
          />
        </div>
      </Section>

      <Section title="Frontmatter schema" intro="Field rules for the article brief. Fields that do not apply stay in place with an empty value or n/a.">
        <Table
          columns={[
            { key: 'group', label: 'Group' },
            { key: 'field', label: 'Field', render: (row) => <code>{row.field}</code> },
            { key: 'rule', label: 'Rule' },
          ]}
          rows={SCHEMA}
        />
      </Section>

      <Section title="Cannibalization pairs" intro="Known overlaps that already have a resolution.">
        <Table
          columns={[
            { key: 'pair', label: 'Article IDs' },
            { key: 'resolution', label: 'Resolution' },
          ]}
          rows={KNOWN_PAIRS}
        />
      </Section>

      <Section title="Callouts" intro="Import with import { Callout } from '@site/src/components/ui/callout'. Use sparingly, one idea per callout.">
        {CALLOUTS.map((callout) => (
          <div key={callout.type} className={styles.calloutRow}>
            <code>{`<Callout type="${callout.type}">`}</code>
            <Callout type={callout.type}>{callout.when}</Callout>
          </div>
        ))}
      </Section>

      <Section title="Article structure" intro="The pattern the existing articles follow.">
        <ul className={styles.rules}>
          <li>The frontmatter title is the H1. Do not repeat it in the body; start body headings at H2.</li>
          <li>Lead with the problem or thesis in the first paragraph, then move to the method.</li>
          <li>Use H2 for major sections. Prefix sequences with <code>Step 1:</code> or <code>A.</code>, <code>B.</code>.</li>
          <li>Separate major sections with a <code>---</code> rule.</li>
          <li>Label options in bold (<strong>Option A:</strong>) and keep each option to a short paragraph.</li>
          <li>Build the H1 and title tag around the primary keyword; keep one primary keyword per article.</li>
          <li>End with the CTA that matches <code>cta.product</code>, plus links from <code>linking.links_to</code>.</li>
        </ul>
      </Section>

      <Section title="Refresh and social cadence">
        <ul className={styles.rules}>
          <li>Default <code>refresh.review_cadence</code> is <code>none</code>. Use <code>90 days</code> only for fast-moving market content (currently #20 and #25).</li>
          <li>Set <code>next_review_trigger</code> to the event that should prompt an early review, such as a licensing announcement.</li>
          <li>Pick one <code>social.twitter_pillar</code> and one <code>social.twitter_day</code> per article so the weekly schedule stays balanced.</li>
        </ul>
      </Section>
    </div>
  );
}
