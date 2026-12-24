/* PROJECTS AND CASE STUDIES
   Each block appears in the opening line, the scrolling scene, the case study list and the skills section.
   To add one, copy a block, paste it after the last one and change the text.
   id      short name for the link, lowercase with hyphens
   area    one or two short words, used in the opening line and the scene
   result  one short line for the list; outcome is the longer version
   role    one sentence on what you did yourself, shown in the case study
   spec    four short answers: what it starts with, reads, decides and delivers
   steps   each step: ["Name", "What it does"]
   skills  must match the words in the skills section of index.html
   card    what the card shows in the scene: [top line, content, bottom line]
   board   what it was before and what it is now, up to 12 letters each (used by the flip board version)
   image   optional screenshot, for example "images/scoring.png" (hide private data first) */
window.CASES = [
  {
    id: "localization", area: "Localization", title: "Localization in eight languages", status: "Live", result: "About two weeks down to two days",
    summary: "One system translates, checks and publishes product, email, help and website content.",
    role: "I run localization on my own and built this workflow myself, including the code and API connections.",
    problem: "Every launch waited on translation, and one tone never suited everyone. In German, property hosts are addressed informally and hotels formally.",
    outcome: "Campaigns that took about two weeks now reach every language in two days, at about 70% lower cost per campaign. The workflow runs 25 to 30 times a day.",
    board: ["2 weeks", "2 days"],
    spec: ["New or changed English content", "Audience, content type and approved terms", "An AI reviewer scores every draft", "Published content in eight languages"],
    steps: [["Read", "Picks up new or changed English content."], ["Prompt", "Chooses instructions for the audience and content type."], ["Glossary", "Loads the approved terms."], ["Translate", "Writes the first draft."], ["Score", "An AI reviewer checks the draft."], ["Fix", "Edits the draft using the reviewer’s feedback."], ["Publish", "Sends the final version live."]],
    tools: ["n8n", "LLMs", "JavaScript", "APIs", "Lokalise", "WordPress", "Sanity"],
    skills: ["Workflow automation", "n8n", "LLM workflows", "Prompt engineering", "AI scoring", "Claude", "Gemini", "Stakeholder management", "Cross-functional delivery", "Process design", "Quality assurance", "Terminology management", "Documentation", "JavaScript", "API integrations", "Reporting and dashboards", "Google Sheets", "Excel", "Pendo", "Customer.io", "Slack", "Lokalise", "WordPress", "Sanity", "Figma", "Google Workspace", "Canva", "Veed"],
    card: ["Email to a property host", "<p>Deine Preise sind fertig.</p><p class='q'>Your prices are ready.</p>", "Translated, scored and fixed by AI"], image: ""
  },
  {
    id: "account-health", area: "Account health", title: "Weekly account health score", status: "Live", result: "One weekly view of every account",
    summary: "Three scattered sources become one comparable score for every account.",
    role: "I designed and built the workflow myself, including the code and API connections.",
    problem: "Signs that an account needed attention were spread across the CRM, consultants’ notes and product analytics.",
    outcome: "The business operations team has a consistent weekly view of every account, scored against the same criteria.",
    board: ["3 sources", "1 score"],
    spec: ["A schedule, once a week", "Zoho history and notes, Pendo activity", "AI scores each account on the same criteria", "One comparable score per account"],
    steps: [["Collect", "Pulls account history and consultants’ notes from Zoho."], ["Measure", "Adds product activity from Pendo."], ["Read", "AI reads the notes beside the numbers."], ["Score", "Every account is judged on the same criteria."], ["Refresh", "The score updates each week."]],
    tools: ["n8n", "LLMs", "SQL", "Python", "Zoho CRM", "Pendo"],
    skills: ["Workflow automation", "n8n", "Zapier", "LLM workflows", "Prompt engineering", "AI scoring", "Claude", "Gemini", "Stakeholder management", "Cross-functional delivery", "Process design", "ClickUp", "SQL", "Python", "API integrations", "Data migration", "Data validation", "Data transformation", "Reporting and dashboards", "Google Sheets", "Excel", "Zoho CRM", "Pendo", "Slack"],
    card: ["Account health, this week", "<div class='mv'><b>72</b><ul class='bars'><li style='--v:62%'>CRM history</li><li style='--v:70%'>Consultants’ notes</li><li style='--v:80%'>Product activity</li></ul></div>", "Three sources, one score"], image: ""
  },
  {
    id: "onboarding-calls", area: "Customer onboarding", title: "Onboarding call updates", status: "In progress", result: "In progress",
    summary: "Consultants answer in Slack during the call, and the CRM fills itself in.",
    role: "I’m designing and building the workflow myself, including the code and API connections.",
    problem: "Consultants update the CRM by hand after each onboarding call. It is easy to put off, so records go out of date.",
    outcome: "Still being built. The aim is a complete record by the end of the call, and a reminder to customers while there is still time to join.",
    board: ["By hand", "In the call"],
    spec: ["Minute 11 of an onboarding call", "The consultant’s reply in Slack", "Whether to remind the customer and ask again", "Up-to-date notes and call details in Zoho"],
    steps: [["Wait", "Lets the call run until minute 11."], ["Ask", "Slack asks whether the customer has joined."], ["Remind", "If not, the customer gets an email."], ["Ask again", "Slack checks once more 10 minutes later."], ["Fill in", "The consultant completes a short Slack form, including whether this was an onboarding call."], ["Summarize", "AI turns the consultant’s notes into a short summary."], ["Update", "Zoho gets the notes, onboarding SC, onboarding call and meeting notes."]],
    tools: ["n8n", "LLMs", "JavaScript", "APIs", "Slack", "Zoho CRM", "Email"],
    skills: ["Workflow automation", "n8n", "Make", "LLM workflows", "Email automation", "Claude", "Gemini", "Stakeholder management", "Cross-functional delivery", "Process design", "Documentation", "JavaScript", "API integrations", "Data validation", "Google Sheets", "Excel", "Zoho CRM", "Customer.io", "Slack"],
    card: ["Slack, minute 11 of the call", "<p>Has the customer joined?</p><div class='pl'><i>Yes, they’re here</i><i>Not yet</i></div>", "The answer goes straight to the CRM"], image: ""
  },
  {
    id: "content-prompts", area: "Prompt design", title: "Prompts for blogs and customer stories", status: "Live", result: "Drafts in one consistent tone",
    summary: "Better prompts, so AI drafts of blogs and customer stories sound like the same company.",
    role: "I improved the prompts for each type of content, using feedback on the drafts.",
    problem: "AI can write a draft quickly, but tone and messaging drift from one piece to the next.",
    outcome: "Blogs and customer stories start from prompts designed for each type, which keeps tone and messaging consistent.",
    board: ["Many tones", "One tone"],
    spec: ["A blog or customer story to write", "The tone and messaging it needs", "The right prompt for that type of content", "A draft that’s consistent with the rest"],
    steps: [["Define", "Sets out the tone and messaging each type needs."], ["Prompt", "Turns that into a prompt for blogs and one for customer stories."], ["Review", "Drafts are checked for tone and messaging."], ["Refine", "The prompts are improved using feedback."]],
    tools: ["Claude", "ChatGPT", "Gemini", "n8n"],
    skills: ["n8n", "LLM workflows", "Prompt engineering", "Claude", "ChatGPT", "Gemini", "Stakeholder management", "Cross-functional delivery", "Process design", "Quality assurance", "Documentation", "API integrations", "Google Workspace"],
    card: ["Customer story, first draft", "<p>A draft that sounds like us.</p><div class='sk'><i></i><i></i><i></i></div>", "A prompt for each type of content"], image: ""
  },
  {
    id: "progress-reports", area: "Reporting", title: "Usage, email and account reports", status: "Live", result: "Status without having to ask",
    summary: "Automatic reports on usage, emails, accounts and translations.",
    role: "I built the automations myself, including the connections between the tools.",
    problem: "Finding out where a piece of work stood meant asking someone, and putting reports together by hand.",
    outcome: "Teams can see where things stand without asking, and nobody has to put the reports together by hand.",
    board: ["Ask around", "Automatic"],
    spec: ["Data in Pendo, Customer.io, Zoho and Lokalise", "Product usage, emails, accounts and translation progress", "What’s up to date and what’s still waiting", "Automatic reports, with translation progress posted in Slack"],
    steps: [["Usage", "Reads product usage from Pendo."], ["Emails", "Counts how many emails in Customer.io are updated and how many aren’t."], ["Accounts", "Pulls account data from Zoho."], ["Translations", "Checks progress in Lokalise."], ["Report", "Creates the reports automatically and posts translation progress in Slack."], ["Act", "Teams see what’s waiting and decide what’s next."]],
    tools: ["n8n", "SQL", "Python", "Pendo", "Customer.io", "Zoho CRM", "Slack", "Lokalise"],
    skills: ["Workflow automation", "n8n", "Cursor", "Cross-functional delivery", "Process design", "SQL", "Python", "JavaScript", "API integrations", "Data validation", "Data transformation", "Reporting and dashboards", "Google Sheets", "Excel", "Zoho CRM", "Pendo", "Customer.io", "Slack", "Lokalise"],
    card: ["Progress report", "<ul class='bars wide'><li style='--v:80%'>Usage</li><li style='--v:65%'>Emails</li><li style='--v:45%'>Accounts</li></ul>", "Created automatically"], image: ""
  },
  {
    id: "team-adoption", area: "Team adoption", title: "Getting teams to use AI workflows", status: "Live", result: "Demos, walkthroughs and playbooks",
    summary: "The part after building: making sure people can use what was built.",
    role: "I made the demos, walkthroughs and playbooks, and used the feedback to improve the workflows.",
    problem: "A workflow only saves time if the team it was built for actually uses it.",
    outcome: "Teams across the company have demos, walkthroughs and playbooks to work from, and their feedback shapes the next version.",
    board: ["Just built", "Taught"],
    spec: ["A workflow that’s ready to share", "What each team needs from it", "How to teach it", "Demos, walkthroughs and playbooks"],
    steps: [["Demo", "Shows teams what the workflow does."], ["Walk through", "Takes them through it step by step."], ["Write down", "Leaves a playbook they can come back to."], ["Listen", "Uses their feedback to improve the workflow."]],
    tools: ["n8n", "Claude", "Slack", "Google Workspace", "Canva"],
    skills: ["n8n", "Claude", "Stakeholder management", "Cross-functional delivery", "Process design", "Change management", "Documentation", "Training and demos", "Slack", "Google Workspace", "Canva"],
    card: ["Rolling out a new workflow", "<ul class='tk'><li>Watch the demo</li><li>Follow the walkthrough</li><li>Keep the playbook</li></ul>", "Built, then taught"], image: ""
  }
];

/* OTHER PROJECTS
   Shown in their own section after the case studies.
   To add one, copy a line, paste it below and change the text. Leave the list empty to hide the section. */
window.OTHER = [
  { title: "Website updates in every language", where: "PriceLabs", text: "Change a page in English and the other languages follow. A single page used to take days.", tools: "n8n, LLMs, AI scoring, API integrations, Data validation, Documentation, Sanity" },
  { title: "Translation inside Claude", where: "PriceLabs", text: "Ask for a translation in a chat and it goes through the full localization workflow, with approved terms and quality checks.", tools: "Claude, n8n, APIs" },
  { title: "Motion effects for video", where: "Personal project", text: "One command adds any of 44 motion effects to a talking clip. It cuts out the speaker, follows their face and times the effect to their words.", tools: "Claude Code, Python, Remotion" }
];
