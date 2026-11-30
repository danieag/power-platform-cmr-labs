# Claude Code workspace instructions

Read and follow [`AGENTS.md`](AGENTS.md) and
[`skills/lab-navigator/SKILL.md`](skills/lab-navigator/SKILL.md) before guiding
a learner through these labs.

Treat short prompts (*"Start lab"*, *"Next step"*, *"Continue lab"*, *"Lab
status"*, *"Run Lab X.Y"*) as immediate triggers for `lab-navigator`: read
`.lab-state.json` (if present), resolve the learner's single saved environment
alias and unmanaged solution via `power-platform-router`, and delegate all real
implementation work to the installed official Power Platform, Dataverse,
Copilot Managed Runtime, and Copilot Studio skills.
