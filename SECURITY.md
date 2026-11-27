# Privacy boundary

Only public descriptions, input collection and tool routing belong here. All full workflow prompts and proprietary reference guides must remain in your separate private backend repository. A private MCP endpoint does not prevent prompt extraction through generated output; keep secrets out of prompts and test the model.

Do not upload the parent workspace or reuse its Git history for this public repository. `.gitignore` cannot remove previously committed content. Before first publication, review staged files and run the public validator. If secrets were ever committed, revoke them and clean history before release. This exported folder starts without a `.git` directory.

Do not add model API keys, bearer tokens, OAuth secrets, real resumes, voice profiles or story banks. An MCP URL is public connection metadata; credentials belong in supported secure client and server configuration. The validator checks known file boundaries and signatures, not every possible form of sensitive content. Review all changes.
