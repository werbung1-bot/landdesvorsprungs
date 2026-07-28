One-sentence: focused task over the page — event registration, whitepaper download, podcast pitch.

```jsx
<Dialog open={open} title="Platz sichern" description="Vorsprung-Roundtable, 18. September, Wien."
  onClose={close} footer={<><Button variant="ghost" onClick={close}>Abbrechen</Button><Button>Anmelden</Button></>}>
  <Input label="E-Mail" type="email" />
</Dialog>
```

Notes: 8px radius (the only component above 5px), scrim at 62% ink, shadow-4. Positioned absolutely — the parent needs `position: relative`.
