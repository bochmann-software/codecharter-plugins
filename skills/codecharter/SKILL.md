---
name: codecharter
description: Use when changing .NET / C# code in a repository with CodeCharter. Get architectural context before a change, then run deterministic rule checks and coverage after it, and fix findings by the rule's intent.
---

# CodeCharter for .NET changes

CodeCharter keeps your changes within the architecture and rules of the repository. Use its MCP tools (server `codecharter`) around every change to .NET code.

## Before a change

- Use `graph_neighborhood` on the type you will touch to see its members, dependencies and dependents.
- Use `graph_impact` to see who depends on it, and `graph_paths` to check whether a dependency you plan to add would cross a layer boundary.
- Use `graph_overview`, `graph_hubs` and `graph_cycles` when the change spans namespaces or projects.

## After a change

1. Run `analyze_diff` with `include_context: true` on your changes (`git_ref` or `diff`). Fix every finding on lines you changed.
2. Run `run_coverage` and cover the changed lines.
3. For each finding, call `explain_rule` with its rule id and fix the cause the rule describes, following its recommendation.

## Rules

- Fix by the rule's intent. Never suppress a finding, disable a rule, add an exclude or edit `.codecharter/config.yml` to make a finding go away; if you believe a rule is wrong, say so and ask.
- Rebuilding code so it behaves the same but hides the finding is not a fix.
- Use `analyze_file` for fast feedback while editing and `analyze_solution` for a whole-solution check.
- Use `list_rules` / `search_rules` to find rules, and `get_authoring_docs`, `scaffold_rule`, `validate_rule`, `dry_run_rule` and `test_rule_spec` when asked to write a new rule.

Docs: https://codecharter.tools/docs/en/cli/mcp
