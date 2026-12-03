# Claude Code workspace instructions

Read and follow [`AGENTS.md`](AGENTS.md) and
[`skills/lab-navigator/SKILL.md`](skills/lab-navigator/SKILL.md) before guiding
a learner through these labs.

Treat short prompts (*"Start lab"*, *"Continue lab"*, *"Lab status"*,
*"Reset lab"*, *"Run Lab X.Y"*) and pasted chapter prompts as immediate triggers
for `lab-navigator`: open/link the active chapter Markdown guide so the learner
can read what each step does and which installed skills run, resume saved
progress across days/worktrees from `.lab-state.json` (with fallback
`~/.copilot/power-platform-cmr-labs-state.json`), resolve the learner's single
target environment and unmanaged solution (soft check on
`power-platform-router`, blocking only Production environments), delegate all
real implementation work to the installed official Power Platform, Dataverse,
Copilot Managed Runtime, and Copilot Studio skills, and after each verified
chapter always output the **full, personalized Copy Prompt** for the next
chapter (never an opaque `Next step` box). Always confirm before executing
`"Reset lab"` (*"Progress from labs will be removed."*).
