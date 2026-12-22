---
title: "Guardrails before features: what I learned building our first internal agents"
summary: "We built our first internal AI agents with the rules written down first. Here's what that looked like, and what I'd do differently."
date: "2026-12-22"
published: false
---

<!--
DRAFT, written by Claude from our conversation, for Ollie to rewrite in his own words.
Keep it generic: no internal names, systems, channels or figures.
Set `published: true` in the frontmatter when it's ready. The Notes link then appears in the header.
-->

Earlier this year we started building internal AI agents at Octopus Electroverse. The first was a Slack assistant that engineers can ask about issues, errors and documentation. The second writes a weekly round-up of what the team has shipped.

The technology was the easy bit. The harder question was: *what should this thing be allowed to do?*

## Write the rules down first

Before adding any new connection, we wrote down what we called "red lines". These are short, plain rules that every change has to respect. A few of them:

- **The agent can only do what you can do.** Each person signs in to each tool themselves, so the agent never has more access than the person asking.
- **Read-only by default.** Where an agent can write, it can create and update, but never delete or merge.
- **Personal data stays out.** Text is cleaned of personal details before it reaches a model.
- **Scheduled jobs can't be talked into anything.** Anything that runs on a timer is read-only, because it reads text written by other people.
- **Every rule has a test.** If a guardrail isn't tested, it doesn't exist.

## Make it part of the normal process

The rules only work if people use them. So they live in the repository, next to the code, and every pull request has a short section asking: does this change any risk, and does it respect the red lines?

That's turned governance from a document nobody reads into a habit. Other engineers now add new connections themselves, and the rules come along for free.

## What I'd do differently

- **Plan for evaluation earlier.** We test the guardrails, but not yet how *good* the answers are. That's next.
- **Keep an audit trail from day one.** Tracing tells you what happened; a proper audit log tells you who asked for what, and why.
- **Spend more time with the people using it.** The most useful changes came from watching how people actually asked for help, not from what we assumed they'd want.

## The takeaway

If you're starting with AI agents, start with the rules, not the features. Short, plain, tested, and part of how the team already works. It's slower for the first week and much faster after that.
