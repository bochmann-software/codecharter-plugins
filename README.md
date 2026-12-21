# CodeCharter plugins

[CodeCharter](https://codecharter.tools) keeps coding agents within your .NET architecture: architectural context before a change, deterministic rule checks with fix guidance after it. Nearly 250 built-in rules plus your own; the same rules in MCP, CLI and CI.

This repository packages the CodeCharter MCP server (`codecharter mcp`, stdio) for:

- Claude Code (plugin marketplace)
- Gemini CLI (extension)
- GitHub Copilot CLI (plugin)

It contains manifests and a short agent skill only, no product code. The plugins start the `codecharter` command, so the CLI must be installed.

## Prerequisites

```bash
dotnet tool install --global CodeCharter.Cli
codecharter login
```

A CodeCharter license is required; there is a free 30-day trial (see [codecharter.tools](https://codecharter.tools)). `codecharter mcp` exits with a license error without one.

## Install

### Claude Code

```text
/plugin marketplace add bochmann-software/codecharter-plugins
/plugin install codecharter@codecharter-tools
```

### Gemini CLI

```bash
gemini extensions install https://github.com/bochmann-software/codecharter-plugins
```

### GitHub Copilot CLI

```bash
copilot plugin marketplace add bochmann-software/codecharter-plugins
copilot plugin install codecharter@codecharter-tools
```

### VS Code / Copilot Chat

Add to `.vscode/mcp.json`:

```json
{
  "servers": {
    "codecharter": {
      "type": "stdio",
      "command": "codecharter",
      "args": ["mcp"]
    }
  }
}
```

### Other clients

```bash
codecharter mcp install --client <claude-code|claude-desktop|cursor|windsurf|gemini>
```

Any other MCP client can run `codecharter mcp` as a stdio server. The server is also listed in the [MCP Registry](https://registry.modelcontextprotocol.io) as `tools.codecharter/codecharter`.

### Without a global install

With the .NET 10 SDK you can run the tool without installing it: `dnx CodeCharter.Cli -- mcp`. This is not used as the plugin default, because the non-interactive confirmation prompt behaviour of `dnx` over piped stdio is not verified.

## What the agent gets

- Graph tools (`graph_neighborhood`, `graph_impact`, `graph_paths`, ...) for architectural context before a change.
- `analyze_diff`, `analyze_file`, `analyze_solution` and `run_coverage` for deterministic checks after it, with `explain_rule` for the fix guidance.
- Rule authoring tools to write your own rules.

The bundled skill (`plugins/codecharter/skills/codecharter`) and `GEMINI.md` tell the agent when to use them. Full tool reference: [MCP documentation](https://codecharter.tools/docs/en/cli/mcp).

## Support and legal

Support: support@codecharter.tools. [Privacy](https://codecharter.tools/docs/en/security/privacy), [Terms](https://codecharter.tools/agb). The manifests in this repository are MIT licensed; CodeCharter itself is licensed separately.
