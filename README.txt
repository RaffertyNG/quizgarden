# QuizGarden — English Learning Workspace

## Included files
- `index.html`: main app
- `css/style.css`: interface styles
- `js/database.js`: IndexedDB storage
- `js/app.js`: app logic
- `QuizGarden-Question-Template.xlsx`: import template (provided separately)

## Run
1. Extract the ZIP to a normal folder, e.g. `D:\English\QuizGarden`.
2. Open `index.html` in Microsoft Edge.
3. The app stores data in the browser's IndexedDB for the local file origin.
4. To import XLSX, the browser must be connected to the internet on first load because SheetJS is loaded from jsDelivr CDN.

## XLSX format
The workbook needs `Quizzes` and `Questions` sheets. See the supplied template's `Instructions` sheet.

## Important
- Export JSON backups regularly. Browser profile cleanup or clearing site data can remove local data.
- Import merges by ID. Existing IDs are updated; new IDs are added; missing IDs are retained.
- Current question type is MCQ with exactly four options.
- This is a first working MVP. Test it with the included sample data before importing a large bank.


AUDIO FEEDBACK
Place these two MP3 files in the same folder as index.html:
- quizgarden-correct.mp3
- quizgarden-incorrect.mp3
They play when an answer is selected in Practice mode. Test mode does not reveal correctness immediately, so it does not play answer feedback sounds.
