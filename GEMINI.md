# CodeCharter

When changing .NET / C# code, use the `codecharter` MCP tools:

- Before a change: `graph_neighborhood` and `graph_impact` on the types you touch; `graph_paths` to check a new dependency against layer boundaries.
- After a change: `analyze_diff` with `include_context: true`, then `run_coverage`. Fix every finding on changed lines; call `explain_rule` for the rule's intent and recommendation.
- Never suppress a finding, disable a rule or edit `.codecharter/config.yml` to silence it. If a rule seems wrong, say so and ask.

Docs: https://codecharter.tools/docs/en/cli/mcp
