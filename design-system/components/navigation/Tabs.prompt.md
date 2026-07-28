One-sentence: switches between views inside one page (Magazin sections, Podcast/Netzwerk lists).

```jsx
<Tabs items={[{value:"alle",label:"Alle",count:128},{value:"retail",label:"Retail"}]} value={tab} onChange={setTab} />
<Tabs variant="pill" items={["Digital","Vor Ort"]} value={mode} onChange={setMode} />
```

Notes: the active underline is rot-500, 2px. Pill variant for secondary filtering only.
