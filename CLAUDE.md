# Claude Code workspace instructions

Read and follow [`AGENTS.md`](AGENTS.md) and
[`skills/lab-navigator/SKILL.md`](skills/lab-navigator/SKILL.md) before guiding
a learner through these labs.

Treat short prompts (*"Start lab"*, *"Lab status"*, *"Run Lab X.Y"*) and pasted
chapter prompts as immediate triggers for `lab-navigator`: open/link the active
chapter Markdown guide so the learner can read what each step does and which
installed skills run, resolve the learner's single target environment and
unmanaged solution (soft check on `power-platform-router`, blocking only
Production environments), delegate all real implementation work to the
installed official Power Platform, Dataverse, Copilot Managed Runtime, and
Copilot Studio skills, and after each verified chapter always output the
**full, personalized Copy Prompt** for the next chapter (never an opaque
`Next step` box).
