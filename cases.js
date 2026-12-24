/* PROJECTS AND CASE STUDIES
   Each block appears in the opening line, the scrolling scene, the case study list and the skills section.
   To add one, copy a block, paste it after the last one and change the text. Six fits the first screen best.
   id      short name for the link, lowercase with hyphens
   area    one or two short words, used in the opening line and the scene
   title   short and plain. A title written as two sentences ("You choose... I automate...") goes on two lines
   status  "Live" or "In progress". Anything that isn't "Live" is labelled wherever its pitch appears
   result  one short line for the list
   role    one sentence on what you did yourself, first in the case study
   summary the pitch: what someone gets, in one line
   before  the pain: ["Short version", "One or two sentences"]
   after   the promise and the proof, in the same shape. Only use numbers you can explain
   skill   what it took from you: ["Ability", "How you used it"]. Keep company details out
   steps   the idea in a few steps, not the exact setup: ["Name", "What it does"]
   skills  must match the words in the skills section of index.html
   card    what the card shows in the scene: [top line, content, bottom line]
   link    optional button in the case study: ["Button text", "https://..."]
   image   optional screenshot, for example "images/scoring.png" (hide private data first) */
window.CASES = [
  {
    id: "localization", area: "Localization", title: "You choose the languages. I automate the rest.", status: "Live", result: "Two days, not two weeks",
    role: "I built this workflow and run it alone, including the code and the connections between tools.",
    summary: "Launch in every language you need in two days, not two weeks.",
    before: ["About 2 weeks", "Every launch sat waiting for localization, and one tone never suited every audience."],
    after: ["About 2 days", "Campaigns take about 80% less time and cost about 70% less. It’s live in eight languages today, and new ones are added when they’re needed."],
    skill: [["Prompt design", "I wrote instructions that change with the audience and the type of content."], ["Quality control", "I added an AI reviewer that scores every draft, and a step that fixes what it finds."], ["Ownership", "I run it on my own, across product, email, help and video."]],
    steps: [["Write", "Drafts each language in the right tone, with approved terms."], ["Score", "An AI reviewer checks the draft."], ["Fix", "Improves it using the reviewer’s feedback."], ["Publish", "Sends the final version live."]],
    tools: ["n8n", "LLMs", "JavaScript", "APIs", "Lokalise", "WordPress", "Sanity"],
    skills: ["Workflow automation", "n8n", "LLM workflows", "Prompt engineering", "AI scoring", "Claude", "Gemini", "Stakeholder management", "Cross-functional delivery", "Process design", "Quality assurance", "Terminology management", "Documentation", "JavaScript", "API integrations", "Reporting and dashboards", "Google Sheets", "Excel", "Pendo", "Customer.io", "Slack", "Lokalise", "WordPress", "Sanity", "Figma", "Google Workspace", "Canva", "Veed"],
    card: ["One message", "<p>Tu pedido está listo.</p><p class='q'>Your order is ready.</p>", "Localized, scored and fixed by AI"], image: ""
  },
  {
    id: "customer-health", area: "Customer health", title: "Knowing which customers need help", status: "Live", result: "One clear score, every week",
    role: "I designed and built the workflow myself, including the code and the connections between tools.",
    summary: "Start every week knowing which customers need attention.",
    before: ["Three places to check", "The signs that a customer is struggling are scattered across the CRM, call notes and product data, so they’re easy to miss."],
    after: ["One score", "Every customer is scored the same way, every week, so the team knows where to look first."],
    skill: [["Making sense of messy data", "I brought scattered information together, then cleaned and checked it before scoring."], ["Fair scoring", "I set one list of criteria, so every customer is judged the same way."], ["Technical build", "I combined SQL, Python and AI, so written notes count as well as numbers."]],
    steps: [["Collect", "Brings the signals into one place."], ["Read", "AI reads the notes beside the numbers."], ["Score", "Judges every customer on the same criteria."], ["Refresh", "Updates the score each week."]],
    tools: ["n8n", "LLMs", "SQL", "Python", "Zoho CRM", "Pendo"],
    skills: ["Workflow automation", "n8n", "Zapier", "LLM workflows", "Prompt engineering", "AI scoring", "Claude", "Gemini", "Stakeholder management", "Cross-functional delivery", "Process design", "ClickUp", "SQL", "Python", "API integrations", "Data migration", "Data validation", "Data transformation", "Reporting and dashboards", "Google Sheets", "Excel", "Zoho CRM", "Pendo", "Slack"],
    card: ["Customer health, this week", "<div class='mv'><b>72</b><ul class='bars'><li style='--v:62%'>CRM history</li><li style='--v:70%'>Call notes</li><li style='--v:80%'>Product activity</li></ul></div>", "Three sources, one score"], image: ""
  },
  {
    id: "call-notes", area: "Call notes", title: "Call notes that file themselves", status: "Live", result: "The CRM, updated during the call",
    role: "I designed and built the workflow myself, including the code and the connections between tools.",
    summary: "Hang up, and the CRM is already up to date.",
    before: ["Typed up later", "Someone has to update the CRM by hand after every call. It’s easy to put off, so records go out of date."],
    after: ["Done on the call", "A complete record by the time the call ends, and a reminder to customers while there’s still time to join."],
    skill: [["Designing for busy people", "I put the questions in Slack, so they can be answered during the call."], ["Planning for what goes wrong", "I covered no-shows too, with a reminder and a second check."], ["Reliable data", "I made sure answers are checked before they reach the CRM."]],
    steps: [["Ask", "Slack checks in during the call."], ["Remind", "A customer who hasn’t joined gets an email."], ["Summarize", "AI turns quick notes into a short summary."], ["Update", "The CRM record is filled in."]],
    tools: ["n8n", "LLMs", "JavaScript", "APIs", "Slack", "Zoho CRM", "Email"],
    skills: ["Workflow automation", "n8n", "Make", "LLM workflows", "Email automation", "Claude", "Gemini", "Stakeholder management", "Cross-functional delivery", "Process design", "Documentation", "JavaScript", "API integrations", "Data validation", "Google Sheets", "Excel", "Zoho CRM", "Customer.io", "Slack"],
    card: ["Slack, during the call", "<p>Has the customer joined?</p><div class='pl'><i>Yes, they’re here</i><i>Not yet</i></div>", "The answer goes straight to the CRM"], image: ""
  },
  {
    id: "ai-writing", area: "AI writing", title: "One tone of voice for every AI draft", status: "Live", result: "Every draft in one voice",
    role: "I improved the prompts for each type of content, using feedback on the drafts.",
    summary: "Every blog and customer story starts in your brand’s voice.",
    before: ["A new tone every time", "AI writes a draft in minutes, but the tone and message drift from one piece to the next."],
    after: ["One voice", "Blogs and customer stories each have their own prompt, so every draft starts with the right tone and message."],
    skill: [["Brand sense", "I put the tone and message into words, so a draft can be checked against them."], ["Prompt design", "I wrote a separate prompt for each type of content."], ["Improving with feedback", "I used comments on real drafts to make the prompts better."]],
    steps: [["Define", "Sets out the tone and message."], ["Prompt", "Turns them into clear instructions for AI."], ["Review", "Checks each draft."], ["Refine", "Improves the prompt using feedback."]],
    tools: ["Claude", "ChatGPT", "Gemini", "n8n"],
    skills: ["n8n", "LLM workflows", "Prompt engineering", "Claude", "ChatGPT", "Gemini", "Stakeholder management", "Cross-functional delivery", "Process design", "Quality assurance", "Documentation", "API integrations", "Google Workspace"],
    card: ["Customer story, first draft", "<p>A draft that sounds like the brand.</p><div class='sk'><i></i><i></i><i></i></div>", "A prompt for each type of content"], image: ""
  },
  {
    id: "reporting", area: "Reporting", title: "Reports nobody has to build", status: "Live", result: "No more asking for updates",
    role: "I built the automations myself, including the connections between the tools.",
    summary: "Stop asking for updates. The report is already there.",
    before: ["Ask around", "Finding out where work stood meant asking someone, then putting the report together by hand."],
    after: ["Already there", "Usage, emails, accounts and localization report themselves, so teams see what’s waiting and act on it."],
    skill: [["Connecting tools", "I brought four separate tools into one automatic process."], ["Data skills", "I used SQL, Python and JavaScript to clean, check and shape the numbers."], ["Knowing what matters", "I built the reports around what’s done and what’s waiting, so teams can act."]],
    steps: [["Connect", "Reads from each tool."], ["Check", "Sorts what’s done from what’s waiting."], ["Report", "Creates the report and shares it with the team."], ["Act", "The team decides what’s next."]],
    tools: ["n8n", "SQL", "Python", "Pendo", "Customer.io", "Zoho CRM", "Slack", "Lokalise"],
    skills: ["Workflow automation", "n8n", "Cursor", "Cross-functional delivery", "Process design", "SQL", "Python", "JavaScript", "API integrations", "Data validation", "Data transformation", "Reporting and dashboards", "Google Sheets", "Excel", "Zoho CRM", "Pendo", "Customer.io", "Slack", "Lokalise"],
    card: ["Progress report", "<ul class='bars wide'><li style='--v:80%'>Usage</li><li style='--v:65%'>Emails</li><li style='--v:45%'>Accounts</li></ul>", "Created automatically"], image: ""
  },
  {
    id: "team-training", area: "Team training", title: "Teaching teams to use AI workflows", status: "Live", result: "A demo, a walkthrough and a playbook",
    role: "I made the demos, walkthroughs and playbooks, and used the feedback to improve the workflows.",
    summary: "New workflows come with a demo, a walkthrough and a playbook.",
    before: ["New and unfamiliar", "Even a great workflow saves no time if the team doesn’t know how to use it."],
    after: ["Ready to use", "Teams see it, try it step by step and keep a guide to come back to. Their feedback shapes the next version."],
    skill: [["Explaining simply", "I turned technical workflows into demos and guides that teams can follow."], ["Leading change", "I took teams through each new way of working, step by step."], ["Listening", "I used their feedback to decide what to improve next."]],
    steps: [["Demo", "Shows teams what the workflow does."], ["Walk through", "Takes them through it step by step."], ["Write down", "Leaves a playbook they can come back to."], ["Listen", "Uses their feedback to improve the workflow."]],
    tools: ["n8n", "Claude", "Slack", "Google Workspace", "Canva"],
    skills: ["n8n", "Claude", "Stakeholder management", "Cross-functional delivery", "Process design", "Change management", "Documentation", "Training and demos", "Slack", "Google Workspace", "Canva"],
    card: ["Rolling out a new workflow", "<ul class='tk'><li>Watch the demo</li><li>Follow the walkthrough</li><li>Keep the playbook</li></ul>", "Built, then taught"], image: ""
  }
];

/* MORE PROJECTS
   Shown in their own section after the case studies.
   To add one, copy a block, paste it below and change the text. Leave the list empty to hide the section.
   Add an id, role, summary, before, after, skill and steps to give a project its own "Read more".
   link is optional: ["Link text", "https://..."] */
window.OTHER = [
  {
    id: "website-updates", title: "One edit updates every language", where: "Websites", status: "Live",
    text: "Change a page in English and the other languages follow, checked before they go live.",
    role: "I built the localization part and sent each page back to Sanity in the right format. A teammate handled sending the content in.",
    summary: "Change one page, and every language keeps up.",
    before: ["Days per page", "Updating a single page in every language used to take days."],
    after: ["One edit", "Change the English page and the other languages follow, scored and checked before visitors see them."],
    skill: [["Teamwork", "We split the work clearly: my teammate managed the content going in, and I managed the localization and sending it back."], ["Getting the format right", "I made sure every localized page went back in the format the website needs."], ["Quality control", "We made sure every page is scored and checked before it goes live."]],
    steps: [["Edit", "Someone changes the English page."], ["Localize", "The other languages are drafted."], ["Check", "Each page is scored and checked."], ["Publish", "The finished pages go live."]],
    tools: ["n8n", "LLMs", "AI scoring", "API integrations", "Sanity"]
  },
  {
    id: "localization-in-chat", title: "Localization without leaving the chat", where: "Claude", status: "Live",
    text: "Ask in a chat and the message goes through the full workflow, with approved terms and quality checks.",
    role: "I built the connection between the chat and the localization workflow myself.",
    summary: "Ask in plain words. Get a localized message that’s already been checked.",
    before: ["Fast, but unchecked", "A quick translation from a chatbot doesn’t know the approved terms, and nobody checks it."],
    after: ["Fast and checked", "The same chat now sends the message through the full workflow, then brings back the result."],
    skill: [["Making it easy to use", "I put the workflow in a chat, so there’s nothing new to learn."], ["Connecting systems", "I linked the AI assistant to the workflow behind it."], ["Consistent quality", "I kept the same terms and checks, wherever the request comes from."]],
    steps: [["Ask", "Someone asks for a message in another language."], ["Send", "The message goes to the full workflow."], ["Check", "It gets the approved terms and quality checks."], ["Return", "The result comes back to the chat."]],
    tools: ["Claude", "n8n", "APIs"]
  },
  { title: "Who to call first, from messy sales data", where: "Personal project", text: "A dashboard that cleans CRM files, ranks accounts and shows which deals have stalled. The data is made up.", tools: ["JavaScript", "Claude Code"], link: ["Open the live dashboard", "https://charvibhargava.github.io/gtm-signal-desk/"] },
  { title: "Motion effects in one command", where: "Personal project", text: "Adds any of 44 effects to a talking clip, timed to the words.", tools: ["Claude Code", "Python", "Remotion"] }
];
