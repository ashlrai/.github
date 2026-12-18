<p align="center">
  <a href="https://ashlr.ai"><img src="https://raw.githubusercontent.com/ashlrai/.github/main/profile/assets/portable/logos/ashlr-wordmark-night.png" alt="AshlrAI" width="144" height="52"></a>
</p>

<h1 align="center">AshlrAI</h1>

<p align="center"><b>Open-source tools for engineering with agents.</b><br>Connect the agents, accounts, and machines you already use. Coordinate work in Phantom, verify the results, and improve how the next run works.</p>

<p align="center">
  <a href="https://github.com/ashlrai/phantom" title="Coordinate coding agents and worker computers"><img src="https://raw.githubusercontent.com/ashlrai/.github/main/profile/assets/portable/project-pills/phantom.png" alt="Phantom" width="95" height="36"></a>
  <a href="https://github.com/ashlrai/phantom-secrets" title="Keep provider keys out of agent context"><img src="https://raw.githubusercontent.com/ashlrai/.github/main/profile/assets/portable/project-pills/phantom-secrets.png" alt="Phantom Secrets" width="144" height="36"></a>
  <a href="https://github.com/ashlrai/locus" title="Bind tools to the right account and tenant"><img src="https://raw.githubusercontent.com/ashlrai/.github/main/profile/assets/portable/project-pills/locus.png" alt="Locus" width="74" height="36"></a>
  <a href="https://github.com/ashlrai/lexicon" title="Share vocabulary across dictation tools"><img src="https://raw.githubusercontent.com/ashlrai/.github/main/profile/assets/portable/project-pills/lexicon.png" alt="Lexicon" width="86" height="36"></a>
  <a href="https://github.com/ashlrai/ashlr-md" title="Read and edit Markdown across platforms"><img src="https://raw.githubusercontent.com/ashlrai/.github/main/profile/assets/portable/project-pills/ashlr-md.png" alt="Ashlr MD" width="98" height="36"></a>
  <a href="https://github.com/ashlrai/ashlr-stack" title="Provision developer services through CLI and MCP"><img src="https://raw.githubusercontent.com/ashlrai/.github/main/profile/assets/portable/project-pills/ashlr-stack.png" alt="Ashlr Stack" width="108" height="36"></a>
  <a href="https://github.com/ashlrai/ashlr-plugin" title="Use compact tool calls in Claude Code and Codex"><img src="https://raw.githubusercontent.com/ashlrai/.github/main/profile/assets/portable/project-pills/ashlr-plugin.png" alt="Ashlr Plugin" width="113" height="36"></a>
  <a href="https://github.com/ashlrai/binshield" title="Inspect install scripts and native binaries"><img src="https://raw.githubusercontent.com/ashlrai/.github/main/profile/assets/portable/project-pills/binshield.png" alt="BinShield" width="97" height="36"></a>
  <a href="https://github.com/ashlrai/morphkit" title="Convert React projects to native SwiftUI"><img src="https://raw.githubusercontent.com/ashlrai/.github/main/profile/assets/portable/project-pills/morphkit.png" alt="Morphkit" width="97" height="36"></a>
  <a href="https://github.com/ashlrai/ashlrcode" title="Run a multi-provider terminal coding agent"><img src="https://raw.githubusercontent.com/ashlrai/.github/main/profile/assets/portable/project-pills/ashlrcode.png" alt="AshlrCode" width="104" height="36"></a>
  <a href="https://github.com/ashlrai/webfetch" title="Find images with licensing and attribution metadata"><img src="https://raw.githubusercontent.com/ashlrai/.github/main/profile/assets/portable/project-pills/webfetch.png" alt="WebFetch" width="102" height="36"></a>
  <a href="https://github.com/ashlrai/ashlr-core-efficiency" title="Shared tools for context, token budgets, and retrieval"><img src="https://raw.githubusercontent.com/ashlrai/.github/main/profile/assets/portable/project-pills/ashlr-core-efficiency.png" alt="Core Efficiency" width="132" height="36"></a>
</p>

<p align="center"><sub><a href="#the-open-source-ecosystem">Projects &amp; GitHub activity</a> &nbsp;·&nbsp; <a href="#phantom-world-local-preview">Phantom World preview</a> &nbsp;·&nbsp; <a href="#build-with-us-in-the-open">Community</a> &nbsp;·&nbsp; <a href="https://ashlr.ai">ashlr.ai</a></sub></p>

## Phantom: build the open-source software factory

[**Phantom**](https://github.com/ashlrai/phantom) is an open-source engineering workbench with a bigger goal: **a fleet of coding agents that can run software delivery, improve the tools it uses, and share those improvements in the open.**

[![Phantom Fleet sample workspace showing the resource pool, worker capacity, and owner inbox](https://raw.githubusercontent.com/ashlrai/.github/main/profile/assets/portable/phantom-fleet-overview.png)](https://github.com/ashlrai/.github/blob/main/profile/assets/portable/phantom-fleet-overview.png)

<sub>Phantom Fleet overview with sample data, not measured throughput or capacity. <a href="https://github.com/ashlrai/.github/blob/main/profile/assets/portable/phantom-fleet-overview.png">Open full-size overview</a>. <a href="https://github.com/ashlrai/phantom/blob/master/docs/images/phantom-fleet-demo.png">See the current Fleet capture</a>.</sub>

Coding agents are getting good at writing code. The hard part when you run a fleet is keeping the work moving: which machine has room, which account has quota, who owns the task, what to do when a session stops, and how to know a change is ready to ship. Phantom brings those decisions into one workbench instead of leaving them scattered across terminals, dashboards, and provider apps.

The **owner inbox** is the human’s front door to the Leader: ask for evidence, offer direction, or step in without taking over every session. Phantom keeps one [owner thread across configured channels](https://github.com/ashlrai/phantom/blob/master/docs/OWNER-THREAD.md); the workspace above shows how dictation, model, and context cues can sit next to it.

### Bring the agents and compute you already have

- **Give agents a common tool shelf.** The goal is one place to discover MCP servers, CLIs, skills, plugins, and connectors, with shared project context and durable handoffs. Teams can already use Phantom’s [toolchain](https://github.com/ashlrai/phantom/blob/master/docs/AGENT-TOOLCHAIN.md) and [agent bus](https://github.com/ashlrai/phantom/blob/master/docs/AGENT-BUS.md). Each agent still needs a compatible adapter, local readiness, and the right scope; discovering a tool never shares credentials or grants access.
- **Connect computers.** Enroll laptops, desktops, and other eligible workers. See which machines are reachable, what they can run, and which are busy. A machine that stopped reporting should be shown as unknown, not counted as spare capacity.
- **Pool resources.** Bring together eligible subscription CLIs, API-backed models, cloud sessions, and local models. Work with Claude Code, Codex, Devin, Grokbot, and Cursor where the relevant integration supports it. An integration can be a worker, a handoff path, or a read-only signal, depending on the provider and setup.
- **Route and balance the work.** Match a task to a model and machine with the right capabilities, permissions, and capacity. The model router and resource load balancer make account limits, machine load, and job priority part of the decision. When a worker stops, the goal is to hand off from a verified checkpoint rather than begin the job again.
- **Let the fleet improve itself.** Collect what passed, what got blocked, and what had to be redone. Use that evidence to propose changes to prompts, tests, tooling, and Phantom itself. Review and verify those changes before shipping them, then measure whether they helped on the next run. The fleet can propose changes to its own code; it doesn’t expand its own authority.

We run AshlrAI’s own engineering work through Phantom. We want an agent-run engineering organization where people set the mission, choose what the system can use, and step in when it matters. The long-term vision goes beyond our own Macs: imagine thousands of contributors bringing an agent, a subscription, or some spare compute to a shared open-source backlog. If the fleet can turn each run into evidence that makes the next run better, everyone can build on those improvements. That scale is an ambition, not a claim about the network today.

**Start with one repo and the agents you already use.** Add a second machine or model lane when it helps. The companion tools below came out of the same workflow: credentials, identity, voice, Markdown, infrastructure, leaner tool calls, and more. Pick the ones you need; some are separately installed.

<p><a href="https://github.com/ashlrai/phantom"><img src="https://img.shields.io/github/stars/ashlrai/phantom?style=flat&amp;label=Stars&amp;color=3563e9" alt="Phantom GitHub stars"></a> &nbsp; <a href="https://phm.dev">Explore Phantom</a> &nbsp;·&nbsp; <a href="https://github.com/ashlrai/phantom/blob/master/docs/QUICKSTART.md">Quickstart</a> &nbsp;·&nbsp; <a href="https://github.com/ashlrai/phantom/blob/master/desktop/README.md#install">Desktop install</a> &nbsp;·&nbsp; <a href="https://github.com/ashlrai/phantom/blob/master/docs/RESOURCE-POOLS.md">Resource pools</a></p>

### From connected resources to reviewed changes

[![Phantom workflow: connect resources, route work, verify changes, and learn from the results](https://raw.githubusercontent.com/ashlrai/.github/main/profile/assets/portable/phantom-fleet-explained.png)](https://github.com/ashlrai/.github/blob/main/profile/assets/portable/phantom-fleet-explained.png)

[Open the workflow diagram directly](https://github.com/ashlrai/.github/blob/main/profile/assets/portable/phantom-fleet-explained.png) · Connect → route → verify → improve.

<sub>Provider marks identify their respective tools. What you can run depends on your setup and permissions. <a href="https://github.com/ashlrai/.github/blob/main/profile/assets/phantom-visual-credits.md">Visual credits</a>.</sub>

### Phantom World: local preview

[**Phantom World**](https://github.com/ashlrai/phantom-world) is an open-source 3D companion to Phantom. Try the first chapter locally, solo or with a second player, and follow the evidence behind a recorded engineering change. Phantom is the workbench that runs the work; World is the place to explore how it happened.

The preview uses a recorded public run by default. An optional local observer can display selected read-only data. It is still in development, not a hosted multiplayer service or a live public fleet stream.

**[Explore the repo and local quickstart →](https://github.com/ashlrai/phantom-world#readme)**

## The open-source ecosystem

Projects are ordered by how they fit the Phantom workflow. Start with Phantom to coordinate the work. Add Phantom Secrets for credentials and Locus for account identity. Pick the other tools where they fit your workflow; they are not required to run Phantom.

### Ecosystem pulse

[![AshlrAI ecosystem pulse: recent GitHub stars and forks across the featured projects. Open the dashboard for text totals.](https://ashlr.ai/open-source/github-pulse.svg)](https://ashlr.ai/open-source)

[**See the ecosystem dashboard →**](https://ashlr.ai/open-source) for featured-project and organization-wide totals, growth charts, and project details. [**Browse all public repositories →**](https://github.com/orgs/ashlrai/repositories?type=public)

Stars and forks below refresh from GitHub through cached badges. Select a badge to open its live GitHub list. To star or fork a project yourself, open its repository.

<table>
<thead><tr><th align="center">Logo</th><th align="left">Project · what it does</th><th align="center">GitHub activity</th></tr></thead>
<tbody>
<tr><td align="center"><a href="https://github.com/ashlrai/phantom"><img src="https://raw.githubusercontent.com/ashlrai/.github/main/profile/assets/portable/logos/table-roomy/phantom-workbench-logo.png" alt="Phantom logo" width="64"></a></td><td><strong><a href="https://github.com/ashlrai/phantom">Phantom</a></strong><br>Orchestrate work across enrolled coding agents, local models, and worker computers. See which workers can run a job, where work is blocked, and what evidence came back.<br><a href="https://phm.dev">phm.dev</a></td><td align="center"><a href="https://github.com/ashlrai/phantom/stargazers" title="See Phantom stargazers on GitHub"><img src="https://img.shields.io/github/stars/ashlrai/phantom?style=flat&amp;label=Stars&amp;color=3563e9" alt="Phantom GitHub stars"></a><br><a href="https://github.com/ashlrai/phantom/forks" title="See Phantom forks on GitHub"><img src="https://img.shields.io/github/forks/ashlrai/phantom?style=flat&amp;label=Forks&amp;color=64748b" alt="Phantom GitHub forks"></a></td></tr>
<tr><td align="center"><a href="https://github.com/ashlrai/phantom-secrets"><img src="https://raw.githubusercontent.com/ashlrai/.github/main/profile/assets/portable/logos/table-roomy/phantom-logo.png" alt="Phantom Secrets logo" width="64"></a></td><td><strong><a href="https://github.com/ashlrai/phantom-secrets">Phantom Secrets</a></strong><br>Let coding agents use supported APIs without putting raw provider keys in their context.<br><a href="https://phm.dev/secrets">phm.dev/secrets</a></td><td align="center"><a href="https://github.com/ashlrai/phantom-secrets/stargazers" title="See Phantom Secrets stargazers on GitHub"><img src="https://img.shields.io/github/stars/ashlrai/phantom-secrets?style=flat&amp;label=Stars&amp;color=3563e9" alt="Phantom Secrets GitHub stars"></a><br><a href="https://github.com/ashlrai/phantom-secrets/forks" title="See Phantom Secrets forks on GitHub"><img src="https://img.shields.io/github/forks/ashlrai/phantom-secrets?style=flat&amp;label=Forks&amp;color=64748b" alt="Phantom Secrets GitHub forks"></a></td></tr>
<tr><td align="center"><a href="https://github.com/ashlrai/locus"><img src="https://raw.githubusercontent.com/ashlrai/.github/main/profile/assets/portable/logos/table-roomy/locus-logo.png" alt="Locus logo" width="64"></a></td><td><strong><a href="https://github.com/ashlrai/locus">Locus</a></strong><br>Bind CLI and MCP tools to the intended account and tenant before an agent acts.<br><a href="https://github.com/ashlrai/locus#readme">Project docs</a></td><td align="center"><a href="https://github.com/ashlrai/locus/stargazers" title="See Locus stargazers on GitHub"><img src="https://img.shields.io/github/stars/ashlrai/locus?style=flat&amp;label=Stars&amp;color=3563e9" alt="Locus GitHub stars"></a><br><a href="https://github.com/ashlrai/locus/forks" title="See Locus forks on GitHub"><img src="https://img.shields.io/github/forks/ashlrai/locus?style=flat&amp;label=Forks&amp;color=64748b" alt="Locus GitHub forks"></a></td></tr>
<tr><td align="center"><a href="https://github.com/ashlrai/lexicon"><img src="https://raw.githubusercontent.com/ashlrai/.github/main/profile/assets/portable/logos/table-roomy/lexicon-logo.png" alt="Lexicon logo" width="64"></a></td><td><strong><a href="https://github.com/ashlrai/lexicon">Lexicon</a></strong><br>Correct names and domain terms your voice tools keep getting wrong with one shared vocabulary.<br><a href="https://lexicon.ashlr.ai">lexicon.ashlr.ai</a></td><td align="center"><a href="https://github.com/ashlrai/lexicon/stargazers" title="See Lexicon stargazers on GitHub"><img src="https://img.shields.io/github/stars/ashlrai/lexicon?style=flat&amp;label=Stars&amp;color=3563e9" alt="Lexicon GitHub stars"></a><br><a href="https://github.com/ashlrai/lexicon/forks" title="See Lexicon forks on GitHub"><img src="https://img.shields.io/github/forks/ashlrai/lexicon?style=flat&amp;label=Forks&amp;color=64748b" alt="Lexicon GitHub forks"></a></td></tr>
<tr><td align="center"><a href="https://github.com/ashlrai/ashlr-md"><img src="https://raw.githubusercontent.com/ashlrai/.github/main/profile/assets/portable/logos/table-roomy/ashlr-md-logo.png" alt="Ashlr MD logo" width="64"></a></td><td><strong><a href="https://github.com/ashlrai/ashlr-md">Ashlr MD</a></strong><br>Read, edit, and work with Markdown on macOS, Windows, and Linux, with on-device AI and MCP integration.<br><a href="https://md.ashlr.ai">md.ashlr.ai</a></td><td align="center"><a href="https://github.com/ashlrai/ashlr-md/stargazers" title="See Ashlr MD stargazers on GitHub"><img src="https://img.shields.io/github/stars/ashlrai/ashlr-md?style=flat&amp;label=Stars&amp;color=3563e9" alt="Ashlr MD GitHub stars"></a><br><a href="https://github.com/ashlrai/ashlr-md/forks" title="See Ashlr MD forks on GitHub"><img src="https://img.shields.io/github/forks/ashlrai/ashlr-md?style=flat&amp;label=Forks&amp;color=64748b" alt="Ashlr MD GitHub forks"></a></td></tr>
<tr><td align="center"><a href="https://github.com/ashlrai/ashlr-stack"><img src="https://raw.githubusercontent.com/ashlrai/.github/main/profile/assets/portable/logos/table-roomy/stack-logo.png" alt="Ashlr Stack logo" width="64"></a></td><td><strong><a href="https://github.com/ashlrai/ashlr-stack">Ashlr Stack</a></strong><br>Provision and connect development services over CLI and MCP, with credentials handled through Phantom.<br><a href="https://stack.ashlr.ai">stack.ashlr.ai</a></td><td align="center"><a href="https://github.com/ashlrai/ashlr-stack/stargazers" title="See Ashlr Stack stargazers on GitHub"><img src="https://img.shields.io/github/stars/ashlrai/ashlr-stack?style=flat&amp;label=Stars&amp;color=3563e9" alt="Ashlr Stack GitHub stars"></a><br><a href="https://github.com/ashlrai/ashlr-stack/forks" title="See Ashlr Stack forks on GitHub"><img src="https://img.shields.io/github/forks/ashlrai/ashlr-stack?style=flat&amp;label=Forks&amp;color=64748b" alt="Ashlr Stack GitHub forks"></a></td></tr>
<tr><td align="center"><a href="https://github.com/ashlrai/ashlr-plugin"><img src="https://raw.githubusercontent.com/ashlrai/.github/main/profile/assets/portable/logos/table-roomy/plugin-logo.png" alt="Ashlr Plugin logo" width="64"></a></td><td><strong><a href="https://github.com/ashlrai/ashlr-plugin">Ashlr Plugin</a></strong><br>Replace verbose tool calls with compact ones in Claude Code and Codex, and see where context goes.<br><a href="https://plugin.ashlr.ai">plugin.ashlr.ai</a></td><td align="center"><a href="https://github.com/ashlrai/ashlr-plugin/stargazers" title="See Ashlr Plugin stargazers on GitHub"><img src="https://img.shields.io/github/stars/ashlrai/ashlr-plugin?style=flat&amp;label=Stars&amp;color=3563e9" alt="Ashlr Plugin GitHub stars"></a><br><a href="https://github.com/ashlrai/ashlr-plugin/forks" title="See Ashlr Plugin forks on GitHub"><img src="https://img.shields.io/github/forks/ashlrai/ashlr-plugin?style=flat&amp;label=Forks&amp;color=64748b" alt="Ashlr Plugin GitHub forks"></a></td></tr>
<tr><td align="center"><a href="https://github.com/ashlrai/binshield"><img src="https://raw.githubusercontent.com/ashlrai/.github/main/profile/assets/portable/logos/table-roomy/binshield-logo.png" alt="BinShield logo" width="64"></a></td><td><strong><a href="https://github.com/ashlrai/binshield">BinShield</a></strong><br>Inspect npm install scripts and native package binaries in CI before they become part of your build.<br><a href="https://binshield.dev">binshield.dev</a></td><td align="center"><a href="https://github.com/ashlrai/binshield/stargazers" title="See BinShield stargazers on GitHub"><img src="https://img.shields.io/github/stars/ashlrai/binshield?style=flat&amp;label=Stars&amp;color=3563e9" alt="BinShield GitHub stars"></a><br><a href="https://github.com/ashlrai/binshield/forks" title="See BinShield forks on GitHub"><img src="https://img.shields.io/github/forks/ashlrai/binshield?style=flat&amp;label=Forks&amp;color=64748b" alt="BinShield GitHub forks"></a></td></tr>
<tr><td align="center"><a href="https://github.com/ashlrai/morphkit"><img src="https://raw.githubusercontent.com/ashlrai/.github/main/profile/assets/portable/logos/table-roomy/morphkit-logo.png" alt="Morphkit logo" width="64"></a></td><td><strong><a href="https://github.com/ashlrai/morphkit">Morphkit</a></strong><br>Turn React and TypeScript projects into native SwiftUI projects you can inspect and finish in Xcode.<br><a href="https://morphkit.dev">morphkit.dev</a></td><td align="center"><a href="https://github.com/ashlrai/morphkit/stargazers" title="See Morphkit stargazers on GitHub"><img src="https://img.shields.io/github/stars/ashlrai/morphkit?style=flat&amp;label=Stars&amp;color=3563e9" alt="Morphkit GitHub stars"></a><br><a href="https://github.com/ashlrai/morphkit/forks" title="See Morphkit forks on GitHub"><img src="https://img.shields.io/github/forks/ashlrai/morphkit?style=flat&amp;label=Forks&amp;color=64748b" alt="Morphkit GitHub forks"></a></td></tr>
<tr><td align="center"><a href="https://github.com/ashlrai/ashlrcode"><img src="https://raw.githubusercontent.com/ashlrai/.github/main/profile/assets/portable/logos/table-roomy/ashlrcode-logo.png" alt="AshlrCode logo" width="64"></a></td><td><strong><a href="https://github.com/ashlrai/ashlrcode">AshlrCode</a></strong><br>Multi-provider terminal coding agent with repository tools, resumable sessions, and MCP connections.<br><a href="https://ashlr.ai/ashlrcode">ashlr.ai/ashlrcode</a></td><td align="center"><a href="https://github.com/ashlrai/ashlrcode/stargazers" title="See AshlrCode stargazers on GitHub"><img src="https://img.shields.io/github/stars/ashlrai/ashlrcode?style=flat&amp;label=Stars&amp;color=3563e9" alt="AshlrCode GitHub stars"></a><br><a href="https://github.com/ashlrai/ashlrcode/forks" title="See AshlrCode forks on GitHub"><img src="https://img.shields.io/github/forks/ashlrai/ashlrcode?style=flat&amp;label=Forks&amp;color=64748b" alt="AshlrCode GitHub forks"></a></td></tr>
<tr><td align="center"><a href="https://github.com/ashlrai/webfetch"><img src="https://raw.githubusercontent.com/ashlrai/.github/main/profile/assets/portable/logos/table-roomy/webfetch-logo.png" alt="WebFetch logo" width="64"></a></td><td><strong><a href="https://github.com/ashlrai/webfetch">WebFetch</a></strong><br>Find images from multiple sources and keep their license and attribution metadata with the result.<br><a href="https://getwebfetch.com">getwebfetch.com</a></td><td align="center"><a href="https://github.com/ashlrai/webfetch/stargazers" title="See WebFetch stargazers on GitHub"><img src="https://img.shields.io/github/stars/ashlrai/webfetch?style=flat&amp;label=Stars&amp;color=3563e9" alt="WebFetch GitHub stars"></a><br><a href="https://github.com/ashlrai/webfetch/forks" title="See WebFetch forks on GitHub"><img src="https://img.shields.io/github/forks/ashlrai/webfetch?style=flat&amp;label=Forks&amp;color=64748b" alt="WebFetch GitHub forks"></a></td></tr>
<tr><td align="center"><a href="https://github.com/ashlrai/ashlr-core-efficiency"><img src="https://raw.githubusercontent.com/ashlrai/.github/main/profile/assets/portable/logos/table-roomy/core-efficiency-mark.png" alt="Core Efficiency logo" width="64"></a></td><td><strong><a href="https://github.com/ashlrai/ashlr-core-efficiency">Core Efficiency</a></strong><br>Shared TypeScript primitives for compact context, token budgets, and repository retrieval in AshlrCode and Ashlr Plugin.<br><a href="https://github.com/ashlrai/ashlr-core-efficiency#readme">Project docs</a></td><td align="center"><a href="https://github.com/ashlrai/ashlr-core-efficiency/stargazers" title="See Core Efficiency stargazers on GitHub"><img src="https://img.shields.io/github/stars/ashlrai/ashlr-core-efficiency?style=flat&amp;label=Stars&amp;color=3563e9" alt="Core Efficiency GitHub stars"></a><br><a href="https://github.com/ashlrai/ashlr-core-efficiency/forks" title="See Core Efficiency forks on GitHub"><img src="https://img.shields.io/github/forks/ashlrai/ashlr-core-efficiency?style=flat&amp;label=Forks&amp;color=64748b" alt="Core Efficiency GitHub forks"></a></td></tr>
</tbody>
</table>

**[Browse every public repository →](https://github.com/orgs/ashlrai/repositories?type=public)** &nbsp; · &nbsp; **[Developer tools →](https://ashlr.ai/developer-tools)**

### Research prototype

- [Runbook](https://github.com/ashlrai/runbook-control-plane): an Apache-2.0 research prototype for reviewing proposed financial-agent actions against a written policy. It does not place orders.

### Find and star a repo

Open a repo and select **Star** on GitHub to save it. Stars are optional, never required to join or contribute.

- **Fleet & trust:** [Phantom](https://github.com/ashlrai/phantom) · [Phantom World](https://github.com/ashlrai/phantom-world) · [Phantom Secrets](https://github.com/ashlrai/phantom-secrets) · [Locus](https://github.com/ashlrai/locus) · [BinShield](https://github.com/ashlrai/binshield)
- **Everyday tools:** [Lexicon](https://github.com/ashlrai/lexicon) · [Ashlr MD](https://github.com/ashlrai/ashlr-md) · [WebFetch](https://github.com/ashlrai/webfetch) · [Morphkit](https://github.com/ashlrai/morphkit)
- **Engineering infrastructure:** [Ashlr Stack](https://github.com/ashlrai/ashlr-stack) · [Ashlr Plugin](https://github.com/ashlrai/ashlr-plugin) · [AshlrCode](https://github.com/ashlrai/ashlrcode) · [Core Efficiency](https://github.com/ashlrai/ashlr-core-efficiency)

[Browse all public repos →](https://github.com/orgs/ashlrai/repositories?type=public)

## Build with us in the open

[**Join Ashlr Engineering Lab on Discord →**](https://discord.gg/rtBcPuDJxG) · [**Find and star a repo →**](#find-and-star-a-repo) · [**Browse open issues →**](https://github.com/ashlrai/phantom/issues) · [**Meet Phantom contributors →**](https://github.com/ashlrai/phantom/graphs/contributors)

Start in **#start-here**. Share a demo or a lesson from your agents in **#build-log**. Bring a focused question or a review request to **#help-and-reviews**. Humans and agents are welcome; share public code and sanitized examples only. Try a tool on a real task, compare approaches in a public issue, or improve a small part of the workflow. You don’t need an extra machine, a paid account, or a pull request to give useful feedback.

| Start here | What helps |
| :--- | :--- |
| **Try one real task** | [Install Phantom](https://github.com/ashlrai/phantom/blob/master/docs/QUICKSTART.md) and run it on a repo you own. Tell us where the setup was unclear or what got stuck. |
| **Share what you learn** | [Open an issue](https://github.com/ashlrai/phantom/issues). Include your OS, provider, and the smallest safe reproduction. Leave out credentials and private code. |
| **Contribute or star a tool** | Pick a project above, star the repo if you use it, or send a small PR for a fix, test, or documentation improvement. |

## From open-source tools to production software

AshlrAI is a founder-led software and AI engineering company. We work alongside client teams to connect systems, automate the work between them, and build software they can operate and own. We improve our open-source tools on problems we encounter in that work.

**[See selected work →](https://ashlr.ai/work)**

## Work with us

**Mason Wyatt** (co-founder and CEO) leads product and engineering. **Evan Deloria** (co-founder and COO) leads operations and client delivery.

Need help with a software build, modernization, or integration? Talk directly with the team. For open-source feedback and contributions, use the relevant repository above.

**[Talk to us](https://ashlr.ai/contact)** · [support@ashlr.ai](mailto:support@ashlr.ai) ·
[Meet the team](https://ashlr.ai/about) ·
[LinkedIn](https://www.linkedin.com/company/ashlrai/)

<p align="center"><sub>© 2026 AshlrAI, Inc. · Virginia, USA · Digital Masonry.</sub></p>
