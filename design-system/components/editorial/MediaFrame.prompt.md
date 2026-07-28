One-sentence: every image slot in the system — pass `src` when a real asset exists, otherwise it renders an honest placeholder plate.

```jsx
<MediaFrame ratio="16 / 9" label="Case Study · Screen am POS" />
<MediaFrame src="/assets/foo.jpg" alt="Displaywand" ratio="3 / 2" />
```

Notes: radius is 2px (--radius-media) — images stay nearly square-cornered. No brand photo library exists yet; do not substitute stock imagery.
