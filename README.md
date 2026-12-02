# NIFEXO — AI Marketing Automation

**Portfolio owner:** Fayemi Oluwanifemi David  
**Portfolio:** FAYEMI.DEV  
**Workflow platform:** n8n  
**Project type:** AI-assisted social media campaign generation and report delivery

## Overview

NIFEXO AI Marketing Automation turns one business brief into three distinct social media campaign variations. Each variation includes platform-specific captions, 15 hashtags, an AI-generated image, and an individual PDF report with that image embedded in the report. The resulting PDF files are uploaded to Google Drive and delivered through Gmail.

This is an independent portfolio project demonstration, not a paid client deployment. The workflow has been tested by its builder. The exported workflow file is a configuration snapshot; credentials and deployment settings remain specific to the target n8n instance.

## What it does

- Collects a structured marketing brief through an n8n form.
- Uses OpenAI GPT-4o-mini to generate three different campaign concepts.
- Produces captions for Instagram, Facebook, LinkedIn, and X (Twitter) for each campaign.
- Requests exactly 15 hashtags and an image prompt for each campaign.
- Generates a separate image for each campaign through an OpenAI image-generation API request.
- Converts the returned Base64 image data into a file.
- Builds an HTML report that embeds the campaign image and includes the campaign copy and hashtags.
- Converts each HTML report into its own PDF.
- Uploads the PDFs to Google Drive and sends a Gmail delivery email to the address submitted in the form.

## Form inputs

| Field | Purpose |
|---|---|
| Business Name | Identifies the business represented in the campaign |
| Business Industry | Gives the model industry context |
| Topic | Defines the subject or announcement for the campaign |
| Target Audience | Describes the intended audience |
| Tone | Sets the writing style (for example, professional, friendly, luxury, funny, inspirational, or sales-focused) |
| CTA | Specifies the desired call to action |
| Image Style | Guides the visual direction |
| Your email | Receives the campaign report delivery message |

## Workflow architecture

1. **On form submission** — captures the business and campaign details.
2. **Prepare Variables** — maps the submitted values for downstream use.
3. **Message a model** — sends the brief to OpenAI GPT-4o-mini and requests three structured campaign objects.
4. **Code in JavaScript1** — parses the JSON response and creates a `campaigns` array containing the three variations.
5. **Split Out** — turns the campaign array into individual items so each campaign can be processed separately.
6. **HTTP Request** — sends the current campaign's `image_prompt` to the OpenAI image-generation endpoint.
7. **Convert to File** — converts the returned Base64 image data into a binary file.
8. **Build HTML report** — builds a styled HTML report and embeds the generated image as a Base64 data URI. It includes the campaign title, Instagram, Facebook, LinkedIn and X captions, and hashtags.
9. **Convert HTML to PDF** — converts the HTML report into a PDF file named from the campaign title.
10. **Merge → Upload file** — prepares the PDF output and uploads the file to the configured Google Drive folder.
11. **Merge1 → Send a message** — combines the Drive and PDF outputs for the delivery step, then sends the Gmail message to the email supplied in the form.

See [`assets/architecture/03-ai-marketing-automation.svg`](assets/architecture/03-ai-marketing-automation.svg) for the visual architecture.

## Technology stack

- **n8n** — form intake, orchestration, item splitting, merging, and integrations.
- **OpenAI GPT-4o-mini** — structured campaign copy generation.
- **OpenAI image-generation API** — campaign-specific visual generation.
- **JavaScript** — JSON parsing, item preparation, HTML construction, and filename creation.
- **HTML/CSS** — layout and styling of the campaign report.
- **HTML-to-PDF integration** — converts each HTML report into a PDF file.
- **Google Drive** — stores generated PDF reports.
- **Gmail** — delivers the completed campaign package.

## Output

A single form submission produces three campaign variations and, in the tested workflow, three corresponding image-embedded PDF reports. Each report contains one campaign's title, platform-specific captions, hashtags, and generated visual. The PDFs are uploaded to the configured Google Drive folder and made available through the Gmail delivery step.

## Scope and limitations

- The workflow prepares content for publishing; it does **not** automatically publish posts to Instagram, Facebook, LinkedIn, or X.
- AI-generated copy and images should be reviewed for factual accuracy, brand fit, rights, and platform requirements before use.
- Campaign performance, reach, engagement, conversion, and time-saved metrics are not measured by this workflow.
- API credentials and OAuth connections must be configured securely inside n8n. Never commit API keys, OAuth tokens, private customer data, or credential exports to GitHub.

## Setup notes

1. Import the NIFEXO-branded workflow JSON into your n8n instance, or apply the branding changes to your existing workflow.
2. Configure an OpenAI API credential with access to the text and image-generation endpoints used by the workflow.
3. Configure Google Drive OAuth2 and Gmail OAuth2 credentials.
4. Confirm the target Google Drive folder and the email field mapping for your own environment.
5. Submit a test brief and verify the three campaign items, three generated images, image-embedded PDF reports, Drive uploads, and Gmail delivery.
6. Activate/publish the workflow only when you are ready to accept form submissions.

## Repository contents

- `README.md` — this project documentation.
- `ai-marketing-automation.html` — updated FAYEMI.DEV project case-study page.
- `index.html` — updated homepage flagship-project description.
- `assets/projects/marketing-automation/workflow.png` — latest workflow screenshot supplied for the project.
- `assets/architecture/03-ai-marketing-automation.svg` — updated architecture diagram.
- `workflow/NIFEXO-AI-Marketing-Automation.json` — NIFEXO-branded workflow export.

## Portfolio presentation

FAYEMI.DEV is the personal portfolio. NIFEXO is the product/business identity used inside the automation experience and its generated deliverables.
