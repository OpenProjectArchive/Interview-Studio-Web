# Interview Studio

**English** · [한국어](README.ko.md)

Practice PhD and industry interviews a few questions a day, in English or Korean.

**[Start practicing →](https://openprojectarchive.github.io/Interview-Studio-Web/)** · [Browse questions](https://openprojectarchive.github.io/Interview-Studio-Web/#bank)

No account or installation required. Open the site and start with six questions a day.

## Your first practice session

1. Open **[Today](https://openprojectarchive.github.io/Interview-Studio-Web/#today)** and expand **Setup → Change**. Choose your track (PhD or Industry), market, fields, and daily goal.
2. Read a question and answer out loud before opening the notes.
3. Jot down the outline of your answer, then select **Show the notes** to compare your approach with the suggested structure and follow-up questions.
4. Rate your answer **Again**, **Hard**, **Good**, or **Easy**. The app schedules your next review based on your rating.
5. Come back for your next session. Questions you find difficult return sooner.

## Find what you need

| Page or control | What you can do |
| --- | --- |
| **Today** | Practice your daily set and review questions that are due. |
| **Question bank** | Search questions, filter the collection, save questions, and practice a specific one. |
| **Pipeline** | Track applications, interview stages, deadlines, and next steps. |
| **Progress** | Review your activity and weak areas, and back up or restore your data. |
| **Ko / En** | Switch the interface language. New visitors start in English; your choice is remembered. |
| **Theme** | Cycle through automatic, light, and dark appearance. |

The question bank covers research, fit, behavioral and technical interviews across nine fields: ML/AI, neuroscience and biosignals, computer science, data science, statistics and biostatistics, clinical AI, robotics and control, HCI and user research, and hardware and embedded systems.

## Keep your progress

Your answers, review schedule, saved questions, and applications are stored in **this browser on this device**. They do not automatically sync across devices or browsers. Clearing site data can remove them.

- **Back up:** Open **Progress → Back up your progress → Copy progress** and save the copied text somewhere private.
- **Move or restore:** On the destination browser, open **Progress**, paste your backup into **Paste to restore**, and click the matching button. Restoring replaces the current record, so copy it first if you need to keep it.

## Available on the live site

Question practice, notes, self-rating, scheduled reviews, application tracking, and backups work without an API key.

AI feedback, AI posting analysis/question generation, and text-to-speech require the Claude artifact runtime. These controls are hidden on the GitHub Pages site.

## Run locally

For developers: install Node.js 22 or later, then run:

```sh
npm ci
npm run build
node scripts/serve.mjs
```

Open http://localhost:4321. After editing the source, run `npm run build` again. Run `npm run typecheck` for a separate type check.

## Deployment and license

Pushing to `main` runs the build and deploys to GitHub Pages automatically. In repository **Settings → Pages**, the publishing source is **GitHub Actions**. Follow deployments in [Actions](https://github.com/OpenProjectArchive/Interview-Studio-Web/actions).

See [LICENSE](LICENSE) for the repository license.
