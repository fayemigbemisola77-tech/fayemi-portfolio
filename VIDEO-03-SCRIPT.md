# Video 03 — NIFEXO AI Marketing Automation

**Target length:** 2:45–3:00  
**Format:** Screen recording with AI voice-over  
**Recording rule:** Use a successful test execution and sample business data. Keep API credentials, private email addresses, and personal information off-screen.

## Scene 1 — Introduction (0:00–0:15)
**Show:** Full n8n workflow, zoomed out to show the complete pipeline.

**Voice-over:**  
"Creating consistent social media campaigns takes time, especially when businesses need content for multiple platforms. NIFEXO AI Marketing Automation turns a single business brief into three campaign concepts, each with its own AI-generated visual and PDF report."

## Scene 2 — Campaign brief (0:15–0:40)
**Show:** Open the form. Highlight Business Name, Business Industry, Topic, Target Audience, Tone, CTA, Image Style, and the email field. Submit a prepared test brief.

**Voice-over:**  
"It starts with a simple form. The business provides its industry, campaign topic, target audience, preferred tone, call to action, image style, and delivery email. These details give the AI the context it needs to prepare relevant campaign content."

## Scene 3 — Three campaign variations (0:40–1:10)
**Show:** Open the OpenAI model execution, then the JavaScript parsing output and Split Out node. Highlight the three campaign objects and their captions and hashtags.

**Voice-over:**  
"OpenAI processes the brief and generates three different campaign variations. Each one includes a title, captions tailored for Instagram, Facebook, LinkedIn, and X, fifteen hashtags, and a prompt for its campaign image. The workflow then separates the campaigns so each can be processed individually."

## Scene 4 — Image generation (1:10–1:35)
**Show:** HTTP Request image-generation step, Convert to File node, and the three generated image outputs.

**Voice-over:**  
"For every campaign, the system sends its image prompt to an image-generation endpoint. The returned image data is converted into a file, giving each campaign its own visual asset rather than reusing one image across all three reports."

## Scene 5 — Image-embedded PDF reports (1:35–2:10)
**Show:** Build HTML report node, highlight the image data URI and campaign content, show Convert HTML to PDF, then open one completed PDF. If possible, briefly show all three PDFs.

**Voice-over:**  
"Next, the workflow builds a styled HTML report. It embeds the generated image directly alongside that campaign's title, platform-specific captions, and hashtags. The HTML is then converted into a PDF, creating a separate, organised report for each campaign."

## Scene 6 — Google Drive and Gmail delivery (2:10–2:40)
**Show:** Merge, Google Drive Upload file, Merge1, and Gmail Send a message. Show a successful test delivery and the report links or attachments without exposing private details.

**Voice-over:**  
"The PDF reports are uploaded to Google Drive, then prepared for delivery through Gmail using the email address submitted in the form. This brings campaign generation, visual creation, report preparation, and delivery into one automated workflow."

## Scene 7 — Closing (2:40–2:55)
**Show:** Return to the full workflow. Hold on the complete system for a few seconds.

**Voice-over:**  
"Built with n8n, OpenAI, JavaScript, Google Drive, and Gmail, NIFEXO demonstrates how AI can streamline the preparation of social media campaigns, from the first brief to the final PDF reports. The content is ready for review and publishing by the business."

## Editing notes

- Use quick, clean zooms on the form fields, three campaign outputs, generated images, PDF preview, and delivery nodes.
- Keep node names readable; avoid leaving the entire workflow too zoomed out for long sections.
- Use one consistent sample business and campaign brief throughout the recording.
- Show the image inside the PDF, not only as a separate generated image.
- Do not say the workflow automatically publishes posts to social platforms; it prepares content and reports for the business to review and publish.
- Do not show API keys, OAuth credentials, private email addresses, or personal customer data.
