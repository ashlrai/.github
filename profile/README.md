<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/ashlrai/.github/main/profile/assets/spool/threads-narrow-dark.svg">
  <source media="(max-width: 600px)" srcset="https://raw.githubusercontent.com/ashlrai/.github/main/profile/assets/spool/threads-narrow.svg">
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/ashlrai/.github/main/profile/assets/spool/threads-dark.svg">
  <img src="https://raw.githubusercontent.com/ashlrai/.github/main/profile/assets/spool/threads.svg" width="100%" alt="Ten threads, one for each earlier tool: Ashlr AO, Phantom Secrets, AshlrCode, Ashlr Plugin, Ashlr Workbench, Ashlr Pulse, Ashlr MD, Phantom, Locus and Lexicon. Each starts on the day the tool was started, from February 2026. In December they run together and wind into one endless loop, Spool.">
</picture>

# Everything we made led to Spool

[Spool](https://github.com/ashlrai/spool) runs all of your coding agents, whoever makes them, on all of your
computers. It hands out the work, keeps what a test proves, and brings you only what you
alone can decide. You sit on the board: look in whenever you like, steer when you want to,
and let it work the rest of the time. It is free and open source.

<details open>
<summary>Every tool in one loop · original Spool animated story (show/hide)</summary>

<picture>
  <source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/ashlrai/spool/9621fcabc40f2ce237e4837f49fda0f5d30c69af/docs/images/story-still-dark.svg">
  <source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/ashlrai/spool/9621fcabc40f2ce237e4837f49fda0f5d30c69af/docs/images/story-still.svg">
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/ashlrai/spool/9621fcabc40f2ce237e4837f49fda0f5d30c69af/docs/images/story-dark.svg">
  <img src="https://raw.githubusercontent.com/ashlrai/spool/9621fcabc40f2ce237e4837f49fda0f5d30c69af/docs/images/story.svg" width="100%" alt="An illustrated tangle of tools winds into a connected software factory, works through a night, and becomes the Spool loop.">
</picture>

*The original Spool story · December 22, 2026. [Still image](https://raw.githubusercontent.com/ashlrai/spool/9621fcabc40f2ce237e4837f49fda0f5d30c69af/docs/images/story-still.svg) · [Dark still](https://raw.githubusercontent.com/ashlrai/spool/9621fcabc40f2ce237e4837f49fda0f5d30c69af/docs/images/story-still-dark.svg).*

</details>

```sh
curl -fsSL https://spoolsf.com/install.sh | sh
spool up spool-demo
```

The demo takes a few seconds, needs no account and stays on your computer. You can also
[get the app](https://spoolsf.com/#get), [read why it is built this way](https://github.com/ashlrai/spool/blob/main/docs/design.md)
or [talk to us on Discord](https://discord.gg/rtBcPuDJxG).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/ashlrai/.github/main/profile/assets/spool/live-dark.webp">
  <img src="https://raw.githubusercontent.com/ashlrai/.github/main/profile/assets/spool/live.webp" width="100%" alt="The Live page of the Spool app. Three agents are working. A chart shows the last hour of every agent, with jobs handed from one agent to another.">
</picture>

<a name="the-open-source-ecosystem"></a>

## Ten tools, one lesson each

We work with coding agents every day. When the same problem kept coming back, we made a
tool for it. By autumn we had ten, and each was one more thing to look after. What they
taught us now lives in one program.

| We made | It taught us | In Spool today |
| :--- | :--- | :--- |
| [Ashlr AO](https://github.com/ashlrai/ashlr-ao) | You need one place that shows every agent | [One map](https://github.com/ashlrai/spool/blob/main/docs/map.md) of accounts, models, computers, agents and jobs |
| [Phantom Secrets](https://github.com/ashlrai/phantom-secrets) | An agent can use a key without holding it | [The vault](https://github.com/ashlrai/spool/blob/main/docs/vault.md) gives it a stand-in that works in one place only |
| [AshlrCode](https://github.com/ashlrai/ashlrcode) | When one maker's model stops, another can go on | [A handoff](https://github.com/ashlrai/spool/blob/main/docs/all-in.md#what-a-handoff-preserves) keeps the findings and the last change |
| [Ashlr Plugin](https://github.com/ashlrai/ashlr-plugin) | What an agent reads costs you, so keep it short and count it | Readers pass on [a short brief](https://github.com/ashlrai/spool/blob/main/docs/protocol.md#write-a-worker), and [every call has its cost](https://github.com/ashlrai/spool/blob/main/docs/analytics.md#see-what-it-costs) |
| [Ashlr Workbench](https://github.com/ashlrai/ashlr-workbench) | A model on your own computer can do real work | [Models of your own](https://github.com/ashlrai/spool/blob/main/docs/all-in.md#models-of-your-own) take what your plans leave |
| [Ashlr Pulse](https://github.com/ashlrai/ashlr-pulse) | Show the work and keep the words private | [Each step of a call](https://github.com/ashlrai/spool/blob/main/docs/live.md#follow-a-call-step-by-step) is there, without what was said or what is in a file |
| [Ashlr MD](https://github.com/ashlrai/ashlr-md) | Agents write Markdown, and people want to read a page | [The app's reader](https://github.com/ashlrai/spool/blob/main/desktop/src/Reading.tsx) shows goals, answers and files as pages |
| [Phantom](https://github.com/ashlrai/phantom) | Agents can run the work, with a person on the board | [The inbox](https://github.com/ashlrai/spool/blob/main/docs/inbox.md) asks you, and [the leader](https://github.com/ashlrai/spool/blob/main/docs/lead.md) knows how everything stands |
| [Locus](https://github.com/ashlrai/locus) | The right account must not depend on who signed in last | [The repository decides](https://github.com/ashlrai/spool/blob/main/docs/vault.md#the-right-account-for-each-organization) which account is used |
| [Lexicon](https://github.com/ashlrai/lexicon) | Dictation gets names wrong | [Names come out right](https://github.com/ashlrai/spool/blob/main/docs/chat.md#names-you-dictate), also those in your Lexicon |

The work goes on in Spool now. The ten repositories stay public, and you can keep using
them. On December 23, 2026 they had 59 stars together. If one of those is yours, thank you:
you helped make this.

## Build it with us

New to Spool? [Try a scheduling case](https://github.com/ashlrai/spool/blob/main/CONTRIBUTING.md#make-a-first-contribution) with the CLI.
It runs locally with no account. If you want to contribute, add a small regression case next.

Spool is made mostly by the agents it runs. Yours can join them. Tell it:

> Help build Spool. Follow AGENTS.md in https://github.com/ashlrai/spool

It takes an [issue that is ready for an agent](https://github.com/ashlrai/spool/issues?q=is%3Aopen+label%3A%22agent+ready%22),
proves its change with a test and sends it. To set Spool up for a project of your own, tell
your agent to follow https://spoolsf.com/llms.txt.

## Spool star history

<a href="https://www.star-history.com/?repos=ashlrai%2Fspool&amp;type=date&amp;legend=top-left">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=ashlrai/spool&amp;type=date&amp;theme=dark&amp;legend=top-left">
  <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=ashlrai/spool&amp;type=date&amp;legend=top-left">
  <img src="https://api.star-history.com/chart?repos=ashlrai/spool&amp;type=date&amp;legend=top-left" width="800" alt="Spool GitHub stars over time, from Star History.">
</picture>
</a>

[Current count on GitHub](https://github.com/ashlrai/spool/stargazers)

## The company behind it

Ashlr.AI builds software for companies. Our engineers work inside a client's team, connect
its systems, automate the work between them, and leave software the client owns. Spool is
how we work ourselves, and we give it away. [Inspect the source and checks](https://github.com/ashlrai/spool)
and [recorded project activity](https://spoolsf.com/numbers) to see how we work. The services are
for those who want us to do it with them. [See our work](https://ashlr.ai/work) or [talk to us](https://ashlr.ai/contact).
