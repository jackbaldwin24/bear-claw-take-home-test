
# 🧩 Job Record – UI Take‑Home (React + TypeScript + Vite)

![App Preview](./screenshot.png)


A focused front‑end implementation of a recruiting **Job Record** screen. The goal was to demonstrate clean component structure and thoughtful UX  while keeping the footprint small enough to review quickly.

---

## 🎯 Highlights

- **Single‑page workflow** powered by React Router (Details / Descriptions / Notes).
- **Header** with inline title editing, milestone stepper, action menu, and snapshot controls (status, open/closed, published, priority).
- **Consistent “card” layout** for every section in Details (company/contact, people, compensation, locations, dates, etc.).
- **Description editors** reuse the same rich text component inline and on the dedicated Descriptions tab.
- **Mock actions**: Save returns to Home, Cancel prompts before discarding changes (no persistence by design).
- **Data sourced from JSON** files under `src/data`, kept fully in memory.

---

## 🧠 Stack & Tooling

- React 19 + TypeScript
- Vite 7 (dev server + build)
- Material UI (component primitives) with light custom styling in `src/index.css`
- React Router for nested routes

> ⚠️ Vite now targets Node **20.19+** (or 22.12+). Earlier Node 20 releases will warn/fail during build.

---

## ▶️ Run Locally

```bash
# install dependencies
npm install

# start dev server (http://localhost:5173)
npm run dev

# type-check + bundle
npm run build

# preview the production build
npm run preview
```

---

## 🗂️ Project Structure

```
src/
  components/
    header/
      Header.tsx
      Milestones.tsx
      Snapshot.tsx
      Tabs.tsx
    overview/
      Details.tsx            # orchestrates the 3-column grid
      cards/
        CompanyContactCard.tsx
        PeopleCard.tsx
        RequirementsCard.tsx
        CompensationCard.tsx
        LocationsCard.tsx
        LinksCard.tsx
        DatesCard.tsx
    description/
      DescriptionPanel.tsx
      DescriptionSplitView.tsx
      RichTextEditor.tsx
    notes/Notes.tsx
  data/
    job.one-location.json
    job.multiple-locations.json
    companies.json
    common-benefits.json
  pages/
    Home.tsx                 # job picker
    JobPage.tsx              # main experience
  App.tsx
  main.tsx
```

---

## 📄 Data Sources

- `job.one-location.json` / `job.multiple-locations.json` – mock job records (details, descriptions, notes, dates, status flags).
- `companies.json` – companies with per-company contacts to drive the linked dropdowns.
- `common-benefits.json` – options for the multi-select autocomplete in Compensation.

All edits stay local to component state; refreshing resets to the JSON defaults.

---

## 🚀 Future Enhancements

- Persist data (mock API or local storage) + optimistic updates.
- Add validation / inline error states to the forms.
- Expand unit tests + a11y regression tests.
- Dark mode + richer theming on top of the existing `theme.ts`.

---

## 📎 Design Reference

[Bear Claw – Job Record Mockup (Figma)](https://www.figma.com/design/QTGV1gETRABDmAa4ANmLIM/Bear-Claw---Job-Record-Mockup?node-id=0-1&t=RdTv4hRNlC1G2wP5-1)

I iterate fastest in code, so the implementation includes polish (spacing, interactions, dialogs) that go beyond the static mock.

---

## License

MIT — for the purposes of this take‑home project.
