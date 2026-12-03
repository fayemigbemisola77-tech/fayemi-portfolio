# FAYEMI.DEV — AI Automation Portfolio

Personal portfolio of AI automation and workflow engineering projects by Fayemi Oluwanifemi David.

## Recruiter access

- `Fayemi-Oluwanifemi-David-AI-Automation-CV.pdf` — downloadable PDF CV linked from the homepage and About page.

## Website pages

- `index.html` — Home and featured projects
- `projects.html` — Project catalogue
- `projects/` — Individual project case studies
- `about.html` — Background, education and toolkit
- `journal.html` — Build Journal
- `contact.html` — Contact information

## Featured projects

1. **AI Executive Business Assistant** — conversational AI connected to email, calendar and document knowledge tools.
2. **AI Lead Qualification & CRM** — webhook intake, structured AI lead assessment, Google Sheets recording and team notification/follow-up routing.
3. **AI Marketing Automation (NIFEXO)** — one brief generates three campaign variations, platform-specific copy, hashtags, an individual AI-generated image for each campaign, and a branded PDF report for Google Drive/Gmail delivery.

The portfolio contains ten project demonstrations in total. Individual case-study pages describe each project's scope and implementation.

## Marketing automation workflow

The NIFEXO marketing workflow uses an n8n form trigger to collect business name, industry, topic, target audience, tone, call to action, image style and delivery email. OpenAI generates three campaign variations, each with Instagram, Facebook, LinkedIn and X copy, 15 hashtags and an image prompt. The workflow splits the campaigns, generates an image for each one, converts the image response to a file, embeds it into an HTML report, converts the report to PDF, uploads the output to Google Drive and uses Gmail for delivery.

The workflow prepares content and reports; it does not publish posts to social platforms.

## Repository structure

```text
.
├── index.html
├── projects.html
├── about.html
├── journal.html
├── contact.html
├── styles.css
├── script.js
├── favicon.svg
├── projects/
│   ├── ai-executive-business-assistant.html
│   ├── ai-lead-qualification-crm.html
│   ├── ai-marketing-automation.html
│   └── ...other project pages
└── assets/
    ├── architecture/
    │   ├── 01-ai-executive-business-assistant.svg
    │   ├── 02-ai-lead-qualification-crm.svg
    │   └── 03-ai-marketing-automation.svg
    └── projects/
        └── ...existing project screenshots
```

## Deployment to GitHub Pages

1. Keep the repository's existing `assets/projects/` screenshots and all current project files.
2. Upload the updated files from this package into the matching locations in the repository root. Do not create an extra enclosing folder.
3. Allow the new `assets/architecture/` files and `assets/projects/marketing-automation/workflow.webp` to be added at their exact paths.
4. Commit to the `main` branch and wait for the GitHub Pages deployment workflow to complete.
5. Hard-refresh the published website after deployment.

This is a static HTML/CSS/JavaScript site. No build command or framework installation is required.

## Supporting marketing project files

- `projects/README-ai-marketing-automation.md` — project-specific technical documentation.

## Marketing workflow requirements (for the separate n8n workflow)

- n8n with the workflow's supported nodes
- OpenAI API credential for text and image generation
- Google Drive credential and destination folder
- Gmail credential
- The HTML-to-PDF community node used by the workflow

Configure credentials and destination resources in n8n before importing or running the workflow. Keep API keys and credentials out of this public repository.
