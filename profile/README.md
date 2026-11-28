<p align="center">
  <a href="https://ashlr.ai"><img src="https://raw.githubusercontent.com/ashlrai/.github/main/profile/assets/logos/ashlar-mark.png" alt="AshlrAI keystone logo" width="88" height="88"></a>
</p>

<h1 align="center">AshlrAI</h1>

<p align="center"><b>The open-source engineering fleet behind AshlrAI.</b><br>Run coding agents across your accounts, models, and machines, and use what each run teaches you to improve the next one.</p>

<p align="center">
  <a href="https://phm.dev">Phantom</a> &nbsp;·&nbsp;
  <a href="#the-open-source-ecosystem">Open-source tools</a> &nbsp;·&nbsp;
  <a href="#build-with-us-in-the-open">Community</a> &nbsp;·&nbsp;
  <a href="#digital-masonry-in-the-real-world">About AshlrAI</a>
</p>

## Phantom: build the open-source software factory

[**Phantom**](https://github.com/ashlrai/phantom) is an open-source engineering workbench with a bigger goal: **a fleet of coding agents that can run software delivery, improve the tools it uses, and share those improvements in the open.**

<a href="https://phm.dev"><img src="./assets/phantom-fleet-console.svg" alt="Illustrated Phantom console showing Claude Code, OpenAI Codex, Grok, Gemini, Devin, Cursor and Ollama alongside active tasks, quota and three workers." width="100%"></a>

<sub>Product illustration based on Phantom’s layout. Usage, reset clocks, and workloads are sample data. See actual UI captures below.</sub>

Coding agents are getting good at writing code. The hard part when you run a fleet is keeping the work moving: which machine has room, which account has quota, who owns the task, what to do when a session stops, and how to know a change is ready to ship. Phantom brings those decisions into one workbench instead of leaving them scattered across terminals, dashboards, and provider apps.

### Bring the agents and compute you already have

- **Connect computers.** Enroll laptops, desktops, and other eligible workers. See which machines are reachable, what they can run, and which are busy. A machine that stopped reporting should be shown as unknown, not counted as spare capacity.
- **Pool resources.** Bring together eligible subscription CLIs, API-backed models, cloud sessions, and local models. Work with Claude Code, Codex, Devin, Grokbot, and Cursor where the relevant integration supports it. An integration can be a worker, a handoff path, or a read-only signal, depending on the provider and setup.
- **Route and balance the work.** Match a task to a model and machine with the right capabilities, permissions, and capacity. The model router and resource load balancer make account limits, machine load, and job priority part of the decision. When a worker stops, the goal is to hand off from a verified checkpoint rather than begin the job again.
- **Let the fleet improve itself.** Collect what passed, what got blocked, and what had to be redone. Use that evidence to propose changes to prompts, tests, tooling, and Phantom itself. Review and verify those changes before shipping them, then measure whether they helped on the next run. The fleet can propose changes to its own code; it doesn’t expand its own authority.

We run AshlrAI’s own engineering work through Phantom. We want an agent-run engineering organization where people set the mission, choose what the system can use, and step in when it matters. The long-term vision goes beyond our own Macs: imagine thousands of contributors bringing an agent, a subscription, or some spare compute to a shared open-source backlog. If the fleet can turn each run into evidence that makes the next run better, everyone can build on those improvements. That scale is an ambition, not a claim about the network today.

**Start with one repo and the agents you already use.** Add a second machine or model lane when it helps. The companion tools below came out of the same workflow: credentials, identity, voice, Markdown, infrastructure, leaner tool calls, and more. Pick the ones you need; some are separately installed.

<p><a href="https://github.com/ashlrai/phantom"><img src="https://img.shields.io/github/stars/ashlrai/phantom?style=flat&amp;label=Stars&amp;color=3563e9" alt="Phantom GitHub stars"></a> &nbsp; <a href="https://phm.dev">Explore Phantom</a> &nbsp;·&nbsp; <a href="https://github.com/ashlrai/phantom/blob/master/docs/QUICKSTART.md">Quickstart</a> &nbsp;·&nbsp; <a href="https://github.com/ashlrai/phantom/blob/master/desktop/README.md#install">Desktop install</a> &nbsp;·&nbsp; <a href="https://github.com/ashlrai/phantom/blob/master/docs/RESOURCE-POOLS.md">Resource pools</a></p>

### From connected resources to reviewed changes

<img src="./assets/phantom-fleet-explained.svg" alt="Phantom connects subscription CLIs, APIs, cloud and local models, routes work to eligible workers, hands tasks off, verifies changes, and uses evidence to improve future runs." width="100%">

<sub>Provider marks identify their respective tools. What you can run depends on your setup and permissions. <a href="./assets/phantom-visual-credits.md">Visual credits</a>.</sub>

<details>
<summary>See the real product UI: Fleet and durable agent messages</summary>

The screenshots below were captured from the Phantom UI with isolated sample data.

<table><tr>
<td><a href="https://github.com/ashlrai/phantom/blob/master/docs/images/phantom-fleet-demo.png"><img src="https://raw.githubusercontent.com/ashlrai/phantom/master/docs/images/phantom-fleet-demo.png" width="480" alt="Fleet map captured in the Phantom console with fixture data"></a><br><strong>Fleet map</strong> · Nodes, lanes, and agent work.</td>
<td><a href="https://github.com/ashlrai/phantom/blob/master/docs/images/phantom-bus-demo.png"><img src="https://raw.githubusercontent.com/ashlrai/phantom/master/docs/images/phantom-bus-demo.png" width="480" alt="Durable agent messages captured in the Phantom console with fixture data"></a><br><strong>Agent bus</strong> · Task handoffs and durable coordination.</td>
</tr></table>

[Capture details](https://github.com/ashlrai/phantom/blob/master/docs/images/CAPTURES.md) · [Install Phantom](https://github.com/ashlrai/phantom/blob/master/docs/QUICKSTART.md)

</details>

## The open-source ecosystem

Projects are ordered by how they fit the Phantom workflow. Start with Phantom to coordinate the work. Add Phantom Secrets for credentials and Locus for account identity. Pick the other tools where they fit your workflow; they are not required to run Phantom.

<img src="./assets/ashlr-ecosystem-stars.svg" width="100%" alt="AshlrAI’s nine featured projects, grouped by role, with 52 total GitHub stars in the November 28, 2026 snapshot. Per-project live badges are below.">

<sub>Nov 28, 2026 GitHub search snapshot: 52 stars across the nine repositories below. This is a sum of repository counts, not unique people or a measure of usage. Live badges may differ. The project marks match the <a href="https://ashlr.ai">AshlrAI website carousel</a>.</sub>

<table>
<thead><tr><th>Logo</th><th align="left">Project · what it does</th><th align="left">Website</th><th>Live stars</th></tr></thead>
<tbody>
<tr><td align="center"><a href="https://github.com/ashlrai/phantom"><img src="./assets/ecosystem-logos/phantom-workbench-logo.svg" alt="Phantom visual" width="48"></a></td><td><strong>01 · <a href="https://github.com/ashlrai/phantom">Phantom</a></strong><br>Orchestrate work across enrolled coding agents, local models, and worker computers. See which workers can run a job, where work is blocked, and what evidence came back.</td><td><a href="https://phm.dev">phm.dev</a></td><td><a href="https://github.com/ashlrai/phantom"><img src="https://img.shields.io/github/stars/ashlrai/phantom?style=flat&amp;label=Stars&amp;color=3563e9" alt="Phantom GitHub stars"></a></td></tr>
<tr><td align="center"><a href="https://github.com/ashlrai/phantom-secrets"><img src="./assets/ecosystem-logos/phantom-logo.svg" alt="Phantom Secrets visual" width="48"></a></td><td><strong>02 · <a href="https://github.com/ashlrai/phantom-secrets">Phantom Secrets</a></strong><br>Let coding agents use supported APIs without putting raw provider keys in their context.</td><td><a href="https://phm.dev/secrets">phm.dev/secrets</a></td><td><a href="https://github.com/ashlrai/phantom-secrets"><img src="https://img.shields.io/github/stars/ashlrai/phantom-secrets?style=flat&amp;label=Stars&amp;color=3563e9" alt="Phantom Secrets GitHub stars"></a></td></tr>
<tr><td align="center"><a href="https://github.com/ashlrai/locus"><img src="./assets/ecosystem-logos/locus-logo.svg" alt="Locus visual" width="48"></a></td><td><strong>03 · <a href="https://github.com/ashlrai/locus">Locus</a></strong><br>Bind CLI and MCP tools to the intended account and tenant before an agent acts.</td><td><a href="https://github.com/ashlrai/locus#readme">Project docs</a></td><td><a href="https://github.com/ashlrai/locus"><img src="https://img.shields.io/github/stars/ashlrai/locus?style=flat&amp;label=Stars&amp;color=3563e9" alt="Locus GitHub stars"></a></td></tr>
<tr><td align="center"><a href="https://github.com/ashlrai/lexicon"><img src="./assets/ecosystem-logos/lexicon-logo.svg" alt="Lexicon visual" width="48"></a></td><td><strong>04 · <a href="https://github.com/ashlrai/lexicon">Lexicon</a></strong><br>Correct names and domain terms your voice tools keep getting wrong with one shared vocabulary.</td><td><a href="https://lexicon.ashlr.ai">lexicon.ashlr.ai</a></td><td><a href="https://github.com/ashlrai/lexicon"><img src="https://img.shields.io/github/stars/ashlrai/lexicon?style=flat&amp;label=Stars&amp;color=3563e9" alt="Lexicon GitHub stars"></a></td></tr>
<tr><td align="center"><a href="https://github.com/ashlrai/ashlr-md"><img src="./assets/ecosystem-logos/ashlr-md-logo.svg" alt="Ashlr MD visual" width="48"></a></td><td><strong>05 · <a href="https://github.com/ashlrai/ashlr-md">Ashlr MD</a></strong><br>Read, edit, and work with Markdown on macOS, Windows, and Linux, with on-device AI and MCP integration.</td><td><a href="https://md.ashlr.ai">md.ashlr.ai</a></td><td><a href="https://github.com/ashlrai/ashlr-md"><img src="https://img.shields.io/github/stars/ashlrai/ashlr-md?style=flat&amp;label=Stars&amp;color=3563e9" alt="Ashlr MD GitHub stars"></a></td></tr>
<tr><td align="center"><a href="https://github.com/ashlrai/ashlr-stack"><img src="./assets/ecosystem-logos/stack-logo.svg" alt="Ashlr Stack visual" width="48"></a></td><td><strong>06 · <a href="https://github.com/ashlrai/ashlr-stack">Ashlr Stack</a></strong><br>Provision and connect development services over CLI and MCP, with credentials handled through Phantom.</td><td><a href="https://stack.ashlr.ai">stack.ashlr.ai</a></td><td><a href="https://github.com/ashlrai/ashlr-stack"><img src="https://img.shields.io/github/stars/ashlrai/ashlr-stack?style=flat&amp;label=Stars&amp;color=3563e9" alt="Ashlr Stack GitHub stars"></a></td></tr>
<tr><td align="center"><a href="https://github.com/ashlrai/ashlr-plugin"><img src="./assets/ecosystem-logos/plugin-logo.svg" alt="Ashlr Plugin visual" width="48"></a></td><td><strong>07 · <a href="https://github.com/ashlrai/ashlr-plugin">Ashlr Plugin</a></strong><br>Replace verbose tool calls with compact ones in Claude Code and Codex, and see where context goes.</td><td><a href="https://plugin.ashlr.ai">plugin.ashlr.ai</a></td><td><a href="https://github.com/ashlrai/ashlr-plugin"><img src="https://img.shields.io/github/stars/ashlrai/ashlr-plugin?style=flat&amp;label=Stars&amp;color=3563e9" alt="Ashlr Plugin GitHub stars"></a></td></tr>
<tr><td align="center"><a href="https://github.com/ashlrai/binshield"><img src="./assets/ecosystem-logos/binshield-logo.svg" alt="BinShield visual" width="48"></a></td><td><strong>08 · <a href="https://github.com/ashlrai/binshield">BinShield</a></strong><br>Inspect npm install scripts and native package binaries in CI before they become part of your build.</td><td><a href="https://binshield.dev">binshield.dev</a></td><td><a href="https://github.com/ashlrai/binshield"><img src="https://img.shields.io/github/stars/ashlrai/binshield?style=flat&amp;label=Stars&amp;color=3563e9" alt="BinShield GitHub stars"></a></td></tr>
<tr><td align="center"><a href="https://github.com/ashlrai/morphkit"><img src="./assets/ecosystem-logos/morphkit-logo.svg" alt="Morphkit visual" width="48"></a></td><td><strong>09 · <a href="https://github.com/ashlrai/morphkit">Morphkit</a></strong><br>Turn React and TypeScript projects into native SwiftUI projects you can inspect and finish in Xcode.</td><td><a href="https://morphkit.dev">morphkit.dev</a></td><td><a href="https://github.com/ashlrai/morphkit"><img src="https://img.shields.io/github/stars/ashlrai/morphkit?style=flat&amp;label=Stars&amp;color=3563e9" alt="Morphkit GitHub stars"></a></td></tr>
</tbody>
</table>

**[Browse every public repository →](https://github.com/orgs/ashlrai/repositories?type=public)** &nbsp; · &nbsp; **[Developer tools →](https://ashlr.ai/developer-tools)**



### More tools from AshlrAI

- [AshlrCode](https://github.com/ashlrai/ashlrcode): a multi-provider terminal coding agent with saved sessions and MCP.
- [WebFetch](https://github.com/ashlrai/webfetch): image search with licensing and source metadata.
- [Core Efficiency](https://github.com/ashlrai/ashlr-core-efficiency): the compact tool primitives behind Ashlr Plugin.
- [Runbook](https://github.com/ashlrai/runbook-control-plane): an Apache-2.0 research prototype for reviewing proposed financial-agent actions against a written policy. It does not place orders.

## Build with us in the open

[**Join The Dev Shack on Discord →**](https://discord.gg/jBQrSU6XeD) · [**Star Phantom →**](https://github.com/ashlrai/phantom) · [**Find a first issue →**](https://github.com/ashlrai/phantom/labels/good%20first%20issue)

The Dev Shack is the developer community Alex Hollenbeck built around Weyv. We're inviting builders there to try the AshlrAI tools, compare setups, and help decide what to fix next. You don't need an extra machine, a paid model account, or a pull request to get involved.

| Start here | What helps |
| :--- | :--- |
| **Try one real task** | [Install Phantom](https://github.com/ashlrai/phantom/blob/master/docs/QUICKSTART.md) and run it on a repo you own. Tell us where the setup was unclear or what got stuck. |
| **Share what you learn** | Post in The Dev Shack or [open an issue](https://github.com/ashlrai/phantom/issues). Include your OS, provider, and the smallest safe reproduction. Leave out credentials and private code. |
| **Contribute or star a tool** | Pick a project above, star the repo if you use it, or send a small PR for a fix, test, or documentation improvement. |

## Digital Masonry, in the real world.

**AshlrAI is a forward-deployed software and AI engineering company.** We embed with enterprises, government contractors, and funded product teams to connect critical systems, automate the work between them, and ship production software they can operate and own. We build the open-source tools above for our own developers and improve them on the problems we run into doing that work.

Engagements run from executive discovery through custom build to embedded partnership, with named
delivery accountability, explicit controls, and client ownership. Three published examples:

- **[Cash Margin Partners](https://ashlr.ai/work/cash-margin-partners-platform)** — a multi-tenant
  retail platform connecting commerce, accounting, payments, forecasting, and inventory recovery.
  Five weeks from contract signature to production; the diagnostic engine launched with 269 passing
  specifications.
- **[hyrUP](https://ashlr.ai/work/hyrup-operating-intelligence)** — operating data connected into
  executive dashboards and comparative market intelligence, shaped around the questions leadership
  actually asks.
- **[JMU ETA & GCFE](https://ashlr.ai/work/jmu-eta-ai-education)** — guest instruction for two
  Entrepreneurship Through Acquisition cohorts on assessing AI opportunities and turning them into
  responsible implementation plans, taught from systems already in production.

**[See selected work →](https://ashlr.ai/work)**

## Work with us.

**Mason Wyatt**, **Mason Scofield**, and **Evan Deloria** lead AshlrAI, Inc., a Virginia
C-corporation incorporated March 2, 2026 and headquartered in Virginia, USA.

Have a hard engineering problem, an integration that keeps slipping, or a contribution in mind?
Issues and pull requests are welcome on every public repository above.

**[Talk to us](https://ashlr.ai/contact)** · [support@ashlr.ai](mailto:support@ashlr.ai) ·
[Meet the team](https://ashlr.ai/about) ·
[LinkedIn](https://www.linkedin.com/company/ashlrai/)

<p align="center"><sub>© 2026 AshlrAI, Inc. · Virginia, USA · Digital Masonry.</sub></p>

<!--
PINNED REPOSITORY STRATEGY
==========================
Review GitHub's six organization pins against the current product story: Phantom, Phantom Secrets,
AshlrCode, Morphkit, Locus and Lexicon. The profile and https://verse.ashlr.ai/ecosystem
link to these six; the page holds the dated counts. Pin changes happen separately in the
GitHub organization UI.
-->
