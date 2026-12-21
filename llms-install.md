# Installing the CodeCharter MCP server (for AI agents)

These steps let an agent such as Cline set up the CodeCharter MCP server without help.

## 1. Check the prerequisite

The server ships in the .NET global tool `CodeCharter.Cli`, which needs the .NET SDK 8.0 or later.

```bash
dotnet --version
```

If the command is missing, ask the user to install the .NET SDK from https://dot.net and stop.

## 2. Install the CLI

```bash
dotnet tool install --global CodeCharter.Cli
```

If it is already installed, run `dotnet tool update --global CodeCharter.Cli` instead. Make sure `codecharter --version` works afterwards; on a fresh install the .NET tools folder (`~/.dotnet/tools`) may have to be added to `PATH` and the terminal restarted.

## 3. Sign in

```bash
codecharter login
```

This opens a browser sign-in. The user must complete it; a free 30-day trial starts on the first sign-in. Never ask the user for a password or token in chat. In CI or headless setups the user can point `CODECHARTER_LICENSE` to a license file downloaded from https://codecharter.tools instead.

## 4. Register the MCP server

Add this entry to the MCP settings of the client (for Cline: `cline_mcp_settings.json`):

```json
{
  "mcpServers": {
    "codecharter": {
      "command": "codecharter",
      "args": ["mcp"],
      "disabled": false
    }
  }
}
```

The server speaks MCP over stdio and needs no environment variables when the user is signed in.

## 5. Verify

Ask the server for its tools. A working setup lists tools such as `analyze_diff`, `analyze_file`, `graph_neighborhood` and `explain_rule`. If the server exits with a license error, step 3 is not done.

## Using it

Open a folder that contains a .NET solution (`.sln`, `.slnx`) or project. Before a change, use `graph_neighborhood` or `graph_impact` for architectural context; after a change, run `analyze_diff` with `git_ref: "main..HEAD"` and fix the findings by the rule's intent (`explain_rule` gives the guidance).

Documentation: https://codecharter.tools/docs/en/cli/mcp
