One-sentence: the standard call-to-action button — Signalrot for the single primary action per view, ink outline for secondary.

```jsx
<Button variant="primary" size="md" iconRight={<Icon name="arrow-right" size={16} />}>Zum Report</Button>
<Button variant="secondary">Alle Themen</Button>
<Button variant="inverse">Newsletter abonnieren</Button>
```

Notes: never place two primary buttons side by side. `link` drops padding and underlines — use inside prose. Press state scales to 0.985; hover darkens (rot-600), never lightens.
