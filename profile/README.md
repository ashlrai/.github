<p align="center">
  <a href="https://ashlr.ai"><img src="https://raw.githubusercontent.com/ashlrai/.github/main/profile/assets/logos/ashlar-mark.png" alt="Ashlr.AI keystone logo" width="88" height="88"></a>
</p>

<h1 align="center">Ashlr.AI</h1>

<p align="center">
  <b>Forward-deployed software and AI engineering.</b><br>
  We embed with enterprise, government-contractor, and funded product teams to connect critical
  systems,<br>automate the work between them, and ship production software the organization can
  operate and own.
</p>

<p align="center">
  <a href="https://ashlr.ai">ashlr.ai</a> &nbsp;/&nbsp;
  <a href="https://ashlr.ai/work">Selected work</a> &nbsp;/&nbsp;
  <a href="https://ashlr.ai/developer-tools">Developer tools</a> &nbsp;/&nbsp;
  <a href="https://ashlr.ai/contact">Build with us</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/based_in-Virginia,_USA-1A2B3C?style=flat" alt="Based in Virginia, USA">
  <img src="https://img.shields.io/badge/engineering-US--based-2563EB?style=flat" alt="US-based engineering">
  <img src="https://img.shields.io/badge/open_source-MIT_unless_noted-2563EB?style=flat" alt="Open source, MIT unless noted">
</p>

---

The repositories here are the tools we build for ourselves, released as open source (MIT unless
noted) because the same problems show up in every engagement. Product work and client work inform each other: the tools
sharpen the systems we deliver, and real operating problems shape what we build next.

## Phantom: build the open-source software factory

[**Phantom**](https://github.com/ashlrai/phantom) is an open-source engineering workbench with a bigger goal: **a fleet of coding agents that can run software delivery, improve the tools it uses, and share those improvements in the open.**

<a href="https://phm.dev"><img src="./assets/phantom-fleet-workbench.webp" alt="Phantom Fleet interface illustration with resource usage bars, reset clocks, active sessions, work handoffs, and three connected computers." width="100%"></a>

<sub>Interface illustration based on today’s Phantom layout. Usage, reset clocks, jobs, machines, and capacity are sample data, not live telemetry or a release claim.</sub>

Coding agents are getting good at writing code. The hard part when you run a fleet is keeping the work moving: which machine has room, which account has quota, who owns the task, what to do when a session stops, and how to know a change is ready to ship. Phantom brings those decisions into one workbench instead of leaving them scattered across terminals, dashboards, and provider apps.

### Bring the agents and compute you already have

- **Connect computers.** Enroll laptops, desktops, and other eligible workers. See which machines are reachable, what they can run, and which are busy. A machine that stopped reporting should be shown as unknown, not counted as spare capacity.
- **Pool resources.** Bring together eligible subscription CLIs, API-backed models, cloud sessions, and local models. Work with Claude Code, Codex, Devin, Grokbot, and Cursor where the relevant integration supports it. An integration can be a worker, a handoff path, or a read-only signal, depending on the provider and setup.
- **Route and balance the work.** Match a task to a model and machine with the right capabilities, permissions, and capacity. The model router and resource load balancer make account limits, machine load, and job priority part of the decision. When a worker stops, the goal is to hand off from a verified checkpoint rather than begin the job again.
- **Let the fleet improve itself.** Collect what passed, what got blocked, and what had to be redone. Use that evidence to propose changes to prompts, tests, tooling, and Phantom itself. Review and verify those changes before shipping them, then measure whether they helped on the next run. The fleet can propose changes to its own code; it doesn’t expand its own authority.

We run AshlrAI’s own engineering work through Phantom. We want an agent-run engineering organization where people set the mission, choose what the system can use, and step in when it matters. The long-term vision goes beyond our own Macs: imagine thousands of contributors bringing an agent, a subscription, or some spare compute to a shared open-source backlog. If the fleet can turn each run into evidence that makes the next run better, everyone can build on those improvements. That scale is an ambition, not a claim about the network today.

**Start with one repo and the agents you already use.** Add a second machine or model lane when it helps. The companion tools below came out of the same workflow: credentials, identity, voice, Markdown, infrastructure, leaner tool calls, and more. Pick the ones you need; some are separately installed.

<p><a href="https://github.com/ashlrai/phantom"><img src="https://img.shields.io/github/stars/ashlrai/phantom?style=flat&amp;label=Stars&amp;color=3563e9" alt="Phantom GitHub stars"></a> &nbsp; <a href="https://phm.dev">Explore Phantom</a> &nbsp;·&nbsp; <a href="https://github.com/ashlrai/phantom/blob/master/docs/QUICKSTART.md">Quickstart</a> &nbsp;·&nbsp; <a href="https://github.com/ashlrai/phantom/blob/master/desktop/README.md#install">Desktop install</a> &nbsp;·&nbsp; <a href="https://github.com/ashlrai/phantom/blob/master/docs/RESOURCE-POOLS.md">Resource pools</a></p>

<img src="./assets/phantom-workflow.svg" alt="Phantom workflow: queue, route, run or hand off, verify and ship, then feed evidence back into the next improvement." width="100%">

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

Start with Phantom to coordinate the work. Add Phantom Secrets for credentials and Locus for account identity. Pick the other tools where they fit your workflow; they are not required to run Phantom.

<img src="./assets/ashlr-ecosystem-stars.svg" width="100%" alt="AshlrAI’s nine featured projects, grouped by role, with 52 total GitHub stars in the November 28, 2026 snapshot. Per-project live badges are below.">

<sub>Nov 28, 2026 GitHub search snapshot: 52 stars across the nine repositories below. This is a sum of repository counts, not unique people or a measure of usage. Live badges may differ. The project marks match the <a href="https://ashlr.ai">AshlrAI website carousel</a>.</sub>

<table>
<thead><tr><th>Logo</th><th align="left">Project · ordered by relevance to Phantom</th><th>GitHub stars</th></tr></thead>
<tbody>
<tr><td align="center"><a href="https://github.com/ashlrai/phantom"><img src="./assets/ecosystem-logos/phantom-workbench-logo.svg" alt="Phantom visual" width="48"></a></td><td><strong>01 · <a href="https://github.com/ashlrai/phantom">Phantom</a></strong><br>Orchestrate work across enrolled coding agents, local models, and worker Macs. Inspect queues, handoffs, and release evidence.<br><a href="https://phm.dev">Explore</a> &nbsp;·&nbsp; <a href="https://github.com/ashlrai/phantom">Open repo to star</a></td><td><a href="https://github.com/ashlrai/phantom"><img src="https://img.shields.io/github/stars/ashlrai/phantom?style=flat&amp;label=Stars&amp;color=3563e9" alt="Phantom GitHub stars"></a></td></tr>
<tr><td align="center"><a href="https://github.com/ashlrai/phantom-secrets"><img src="./assets/ecosystem-logos/phantom-logo.svg" alt="Phantom Secrets visual" width="48"></a></td><td><strong>02 · <a href="https://github.com/ashlrai/phantom-secrets">Phantom Secrets</a></strong><br>Let coding agents use supported APIs without putting raw provider keys in their context.<br><a href="https://phm.dev/secrets">Explore</a> &nbsp;·&nbsp; <a href="https://github.com/ashlrai/phantom-secrets">Open repo to star</a></td><td><a href="https://github.com/ashlrai/phantom-secrets"><img src="https://img.shields.io/github/stars/ashlrai/phantom-secrets?style=flat&amp;label=Stars&amp;color=3563e9" alt="Phantom Secrets GitHub stars"></a></td></tr>
<tr><td align="center"><a href="https://github.com/ashlrai/locus"><img src="./assets/ecosystem-logos/locus-logo.svg" alt="Locus visual" width="48"></a></td><td><strong>03 · <a href="https://github.com/ashlrai/locus">Locus</a></strong><br>Bind CLI and MCP tools to the intended account and tenant before an agent acts.<br><a href="https://github.com/ashlrai/locus#readme">Explore</a> &nbsp;·&nbsp; <a href="https://github.com/ashlrai/locus">Open repo to star</a></td><td><a href="https://github.com/ashlrai/locus"><img src="https://img.shields.io/github/stars/ashlrai/locus?style=flat&amp;label=Stars&amp;color=3563e9" alt="Locus GitHub stars"></a></td></tr>
<tr><td align="center"><a href="https://github.com/ashlrai/lexicon"><img src="./assets/ecosystem-logos/lexicon-logo.svg" alt="Lexicon visual" width="48"></a></td><td><strong>04 · <a href="https://github.com/ashlrai/lexicon">Lexicon</a></strong><br>Correct names and domain terms your voice tools keep getting wrong with one shared vocabulary.<br><a href="https://lexicon.ashlr.ai">Website</a> &nbsp;·&nbsp; <a href="https://github.com/ashlrai/lexicon">Open repo to star</a></td><td><a href="https://github.com/ashlrai/lexicon"><img src="https://img.shields.io/github/stars/ashlrai/lexicon?style=flat&amp;label=Stars&amp;color=3563e9" alt="Lexicon GitHub stars"></a></td></tr>
<tr><td align="center"><a href="https://github.com/ashlrai/ashlr-md"><img src="./assets/ecosystem-logos/ashlr-md-logo.svg" alt="Ashlr MD visual" width="48"></a></td><td><strong>05 · <a href="https://github.com/ashlrai/ashlr-md">Ashlr MD</a></strong><br>Read, edit, and work with Markdown on macOS, Windows, and Linux, with on-device AI and MCP integration.<br><a href="https://md.ashlr.ai">Website</a> &nbsp;·&nbsp; <a href="https://github.com/ashlrai/ashlr-md">Open repo to star</a></td><td><a href="https://github.com/ashlrai/ashlr-md"><img src="https://img.shields.io/github/stars/ashlrai/ashlr-md?style=flat&amp;label=Stars&amp;color=3563e9" alt="Ashlr MD GitHub stars"></a></td></tr>
<tr><td align="center"><a href="https://github.com/ashlrai/ashlr-stack"><img src="./assets/ecosystem-logos/stack-logo.svg" alt="Ashlr Stack visual" width="48"></a></td><td><strong>06 · <a href="https://github.com/ashlrai/ashlr-stack">Ashlr Stack</a></strong><br>Provision and connect development services over CLI and MCP, with credentials handled through Phantom.<br><a href="https://stack.ashlr.ai">Explore</a> &nbsp;·&nbsp; <a href="https://github.com/ashlrai/ashlr-stack">Open repo to star</a></td><td><a href="https://github.com/ashlrai/ashlr-stack"><img src="https://img.shields.io/github/stars/ashlrai/ashlr-stack?style=flat&amp;label=Stars&amp;color=3563e9" alt="Ashlr Stack GitHub stars"></a></td></tr>
<tr><td align="center"><a href="https://github.com/ashlrai/ashlr-plugin"><img src="./assets/ecosystem-logos/plugin-logo.svg" alt="Ashlr Plugin visual" width="48"></a></td><td><strong>07 · <a href="https://github.com/ashlrai/ashlr-plugin">Ashlr Plugin</a></strong><br>Replace verbose tool calls with compact ones in Claude Code and Codex, and see where context goes.<br><a href="https://plugin.ashlr.ai">Explore</a> &nbsp;·&nbsp; <a href="https://github.com/ashlrai/ashlr-plugin">Open repo to star</a></td><td><a href="https://github.com/ashlrai/ashlr-plugin"><img src="https://img.shields.io/github/stars/ashlrai/ashlr-plugin?style=flat&amp;label=Stars&amp;color=3563e9" alt="Ashlr Plugin GitHub stars"></a></td></tr>
<tr><td align="center"><a href="https://github.com/ashlrai/binshield"><img src="./assets/ecosystem-logos/binshield-logo.svg" alt="BinShield visual" width="48"></a></td><td><strong>08 · <a href="https://github.com/ashlrai/binshield">BinShield</a></strong><br>Inspect npm install scripts and native package binaries in CI before they become part of your build.<br><a href="https://binshield.dev">Explore</a> &nbsp;·&nbsp; <a href="https://github.com/ashlrai/binshield">Open repo to star</a></td><td><a href="https://github.com/ashlrai/binshield"><img src="https://img.shields.io/github/stars/ashlrai/binshield?style=flat&amp;label=Stars&amp;color=3563e9" alt="BinShield GitHub stars"></a></td></tr>
<tr><td align="center"><a href="https://github.com/ashlrai/morphkit"><img src="./assets/ecosystem-logos/morphkit-logo.svg" alt="Morphkit visual" width="48"></a></td><td><strong>09 · <a href="https://github.com/ashlrai/morphkit">Morphkit</a></strong><br>Turn React and TypeScript projects into native SwiftUI projects you can inspect and finish in Xcode.<br><a href="https://morphkit.dev">Explore</a> &nbsp;·&nbsp; <a href="https://github.com/ashlrai/morphkit">Open repo to star</a></td><td><a href="https://github.com/ashlrai/morphkit"><img src="https://img.shields.io/github/stars/ashlrai/morphkit?style=flat&amp;label=Stars&amp;color=3563e9" alt="Morphkit GitHub stars"></a></td></tr>
</tbody>
</table>

**[Browse every public repository →](https://github.com/orgs/ashlrai/repositories?type=public)** &nbsp; · &nbsp; **[Developer tools →](https://ashlr.ai/developer-tools)**

If a tool belongs in your workflow, open its repo and click **Star**. Contributions are welcome: file a specific issue, share a small reproduction, or open a pull request.

### More tools from AshlrAI

- [AshlrCode](https://github.com/ashlrai/ashlrcode): a multi-provider terminal coding agent with saved sessions and MCP.
- [WebFetch](https://github.com/ashlrai/webfetch): image search with licensing and source metadata.
- [Core Efficiency](https://github.com/ashlrai/ashlr-core-efficiency): the compact tool primitives behind Ashlr Plugin.
- [Runbook](https://github.com/ashlrai/runbook-control-plane): an Apache-2.0 research prototype for reviewing proposed financial-agent actions against a written policy. It does not place orders.

## Digital Masonry, in the real world.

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
