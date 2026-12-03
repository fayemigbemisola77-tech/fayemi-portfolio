# NIFEXO AI Marketing Automation

An n8n workflow demonstration that converts a submitted business brief into three campaign variations, generates one image per campaign, builds an image-embedded HTML report for each variation, converts each report to PDF, uploads the outputs to Google Drive and sends a delivery email through Gmail.

## Form inputs

- Business name
- Business industry
- Campaign topic
- Target audience
- Tone
- Call to action
- Image style
- Delivery email

## Processing flow

1. **On form submission** receives the campaign brief.
2. **Prepare Variables** maps the form values for downstream processing.
3. **Message a model** uses OpenAI GPT-4o mini to return three structured campaign variations.
4. **Code in JavaScript1** parses the JSON and creates an array of three campaign items.
5. **Split Out** processes each campaign separately.
6. **HTTP Request** sends the campaign image prompt to the OpenAI image-generation endpoint.
7. **Convert to File** converts the returned base64 image data into a binary file.
8. **Build HTML report** embeds that campaign's image into an HTML report alongside the four platform captions and hashtags.
9. **Convert HTML to PDF** creates the campaign PDF.
10. **Merge / Upload file / Merge1 / Send a message** coordinate Google Drive upload and Gmail delivery.

## Per-campaign output

- Campaign title and creative direction
- Instagram caption
- Facebook caption
- LinkedIn caption
- X caption
- 15 hashtags
- Individual AI-generated campaign image
- PDF report with the generated image embedded

One form submission therefore produces three campaign-specific reports.

## Integrations and requirements

- n8n
- OpenAI API credential (text generation and image generation)
- Google Drive credential and destination folder
- Gmail credential
- HTML-to-PDF community node used by this workflow

Set up credentials and the destination Drive folder in n8n. Never commit API keys, OAuth tokens, credential exports or private delivery data to GitHub.

## Scope

This workflow automates campaign preparation and report delivery. It does not directly publish posts to social media platforms. Review the generated copy and visuals before using them publicly.

## Portfolio media

- Workflow screenshot: `../assets/projects/marketing-automation/workflow.webp`
- Architecture diagram: `../assets/architecture/03-ai-marketing-automation.svg`
- Case study: `ai-marketing-automation.html`
