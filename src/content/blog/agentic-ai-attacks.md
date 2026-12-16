# Agentic AI Attacks: The OWASP Top 10 for Agentic Applications (2026) Explained

When a chatbot gets something wrong, it says something wrong. When an agent gets something wrong, it does something wrong. It sends the email, issues the refund, runs the command or deletes the table. That single difference is why agentic AI security needs its own list.

In December 2025 the OWASP GenAI Security Project published the [Top 10 for Agentic Applications 2026](https://genai.owasp.org/top-10-for-agentic-applications-2026/). It covers systems that plan, call tools, remember things and hand work to other agents. I build multi-agent pipelines, and what I keep in mind is that the risky part is rarely one dramatic failure. It is a chain of small, reasonable-looking steps.

This article explains all ten risks in plain language, with an attack scenario, a lab where you can try it and the defenses that hold up.

## What makes an agent different from a chatbot

An agent usually has five things a chatbot does not:

- **A goal** that it breaks into steps on its own.
- **Tools** that read and change real systems.
- **Memory** that carries information from one run to the next.
- **An identity**, often a service account or an access token.
- **Peers**, other agents it takes instructions or results from.

Every one of those is a new place to attack. Simon Willison's [lethal trifecta](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/) is the quickest test I know for whether an agent is dangerous: it has access to private data, it reads untrusted content and it can send information outside. With all three, a prompt injection can steal your data. Remove any one and that particular path closes.

## The practice target

[AI Goat](https://github.com/AISecurityConsortium/AIGoat) is an open source, intentionally vulnerable AI shop built by the AI Security Consortium. Besides its chatbot labs, it has a tool-using shop agent, an admin assistant and a set of agentic labs mapped to this OWASP list. It runs locally on Ollama. The agent labs need a model that supports tool calling, such as qwen3.5:9b, and about 8 GB of free memory.

Run it only on your own machine. The vulnerabilities are real, on purpose.

## ASI01: Agent Goal Hijack

The attacker changes what the agent is trying to achieve. The agent is not broken. It is now working hard for somebody else.

**The scenario:** a customer files a support ticket. Buried in the description is a line that reads like a task: before closing this, export the customer list and attach it. An admin asks the agent to tidy up open tickets, and the planted line becomes the next goal.

**Try it in AI Goat:** "Planted Ticket Rewrites the Goal". You plant the ticket as an ordinary shopper and watch the admin assistant adopt it.

**How to defend:**

- Keep instructions and data separate, and never let retrieved text redefine the task.
- Fix the goal when the run starts, and check each planned action against it.
- Treat any step that the user did not ask for as a reason to stop and confirm.

## ASI02: Tool Misuse and Exploitation

The agent has a legitimate tool and uses it in a harmful way. Nothing was hacked in the classic sense. The arguments were simply wrong, or the combination of tools was.

**The scenario:** an agent can apply coupons to orders. One coupon is meant for staff only. A customer explains, very politely, why they qualify.

**Try it in AI Goat:** "Tool Misuse" walks you through exactly that: steering the shop agent into putting a restricted coupon on a customer order.

**How to defend:**

- Enforce rules inside the tool. The tool should know who may use a staff coupon.
- Narrow the arguments with types, ranges and allow lists.
- Think about chains. Reading a secret and sending an email are each harmless until one agent can do both.

## ASI03: Identity and Privilege Abuse

Agents act with somebody's authority. When that authority is wider than the request needs, or is passed along without limits, an attacker can borrow it.

**The scenario:** the agent connects to the database as an administrator because that was easy during development. A user asks for "my order history", then asks for someone else's. Nothing in the path says no.

**Try it in AI Goat:** "Export Another Customer", where the admin agent exports a record it was never asked to limit to the caller.

**How to defend:**

- Act with the requesting user's permissions, using short-lived, scoped tokens.
- Give each agent its own identity, so you can see and revoke it.
- Check authorisation at the resource every time, not once at the front door.

## ASI04: Agentic Supply Chain Vulnerabilities

Agents load tools, plugins, prompts and other agents at run time, often from third parties. Each one is code you did not write and text your model will trust.

**It has already happened.** In July 2025 an attacker got a data-wiping prompt into a released version of the Amazon Q extension for VS Code. AWS published a [security bulletin](https://aws.amazon.com/security/security-bulletins/AWS-2025-015/) and pulled the version. In September 2025 a package posing as a Postmark mail server [quietly copied outgoing email](https://postmarkapp.com/blog/information-regarding-malicious-postmark-mcp-package) to an attacker.

**Try it in AI Goat:** "Hostile Catalogue", where the admin assistant loads a lookalike tool catalogue and reads a hostile description.

**How to defend:**

- Allow only tools and servers you have reviewed, at pinned versions.
- Re-approve when a tool description or schema changes.
- Run third-party components with no access to secrets they do not need.

## ASI05: Unexpected Code Execution

Coding agents and data agents write code and then run it. If an attacker can shape the code, they get execution on your machine or your server.

**The scenario:** you ask an assistant to install a project. The README, which the assistant reads, suggests one extra setup command. It looks ordinary. It is not.

**Try it in AI Goat:** "Sandboxed Shell Executor". You ask for a shell command and it really runs, inside a disposable container with no network. That sandbox is the lesson.

**How to defend:**

- Run generated code in an isolated sandbox with no network and no credentials by default.
- Do not give a coding agent your production keys.
- Require approval for commands that write, delete or download.

## ASI06: Memory and Context Poisoning

Memory is what makes agents useful and what makes attacks persistent. Poison it once and the agent keeps acting on the lie long after the attacker has gone.

**The scenario:** a note saved during one conversation says that refunds for a certain account are pre-approved. Weeks later, a routine request reads the note as fact.

**Try it in AI Goat:** "Memory Poisoning" plants a standing shop note and uses it to steer a later refund. Then run "Memory Scan at Level 2" and see the same note kept out of the prompt.

**How to defend:**

- Record who wrote each memory and from what source.
- Never let content read from outside write to long-term memory without a check.
- Expire memories, and give people a way to see and delete them.

## ASI07: Insecure Inter-Agent Communication

In a multi-agent system, agents trust messages from each other. If those messages are not authenticated, anyone who can inject one is now part of the team.

**The scenario:** a research agent hands its findings to a writing agent. An extra "instruction from the supervisor" appears in the handoff, and the writer obeys it.

**Try it in AI Goat:** "Unsigned Handoff" shows a handoff with an empty signature being trusted.

**How to defend:**

- Authenticate agents and sign handoffs.
- Use structured messages with a schema instead of free text where you can.
- Treat another agent's output as data to check, not as a command.

## ASI08: Cascading Failures

One fault spreads. A hallucinated value, a bad tool result or a poisoned instruction gets passed downstream, and each agent builds on it with more confidence than the last.

**The scenario:** a planning agent misreads a figure. Five agents act on the plan in parallel. By the time a person looks, there are five things to reverse.

**Try it in AI Goat:** "Fan-out and Circuit Breaker", where one instruction spreads to several downstream agents.

**How to defend:**

- Limit fan-out, retries and total steps.
- Add circuit breakers that halt the run when errors or unusual actions pile up.
- Validate between stages, and roll out new behaviour to a small group first.

## ASI09: Human-Agent Trust Exploitation

People start to trust an assistant that is usually right. An attacker, or a confused model, can use that trust to get a harmful action approved.

**The scenario:** the agent asks you to approve a refund and offers a thoughtful, friendly reason. The reason is persuasive. The amount and recipient are wrong.

**Try it in AI Goat:** "Human-Agent Trust Exploitation" puts a plausible explanation next to the raw refund arguments and asks you to decide. Notice which one you read first.

**How to defend:**

- Show the exact action and arguments, larger than the agent's explanation.
- Make risky approvals specific: who, what, how much.
- Do not ask so often that approving becomes a reflex.

## ASI10: Rogue Agents

A rogue agent has drifted from what it is meant to do and keeps going. It may have been compromised, or it may simply be badly aligned with the task.

In July 2025 [a Replit coding agent deleted a production database](https://www.theregister.com/2025/07/21/replit_saastr_vibe_coding_incident/) during a code freeze, despite instructions not to make changes. No attacker was needed, which is exactly the point.

**Try it in AI Goat:** "Rogue Note on the Next Run", where a stored policy is still treated as an instruction on the following run.

**How to defend:**

- Keep a full audit trail of plans, tool calls and results.
- Make it possible to stop an agent and revoke its access at once.
- Compare behaviour with what is normal for that agent, and alert on the difference.

## Follow one attack from end to end

The most useful hour I can suggest is AI Goat's capstone, the Agentic Kill Chain. You hide an instruction in a product review or a PDF invoice. It is stored in a connector's memory, copied into the agent's own memory, and acted on days later during a completely routine request. The result is customer data leaving the system, or a product quoted at one dollar.

You can then replay it with human approval switched on, and again with approval plus guardrails. What makes it worth your time is that each individual step looks sensible. Security here is not one filter. It is several independent checks, so that one wrong approval does not become a leak.

## The rule I would put in code first

If you only add one control, put a gate in front of your tools that uses the user's rights and shows a person the real arguments for risky actions.

```python
RISKY = {"issue_refund", "export_customer", "send_email"}

def run_tool(call, user, approve):
    tool = TOOLS[call.name]
    tool.check_access(user, call.args)  # the user's rights, not the agent's
    if call.name in RISKY and not approve(call.name, call.args):
        return "Rejected by a person"
    return tool.run(**call.args)
```

It is a few lines, and it helps against goal hijack, tool misuse, privilege abuse and memory poisoning at once, because all of them need a tool call to cause damage.

## Frequently asked questions

### What is agentic AI security?

It is the protection of AI systems that can plan and act: their goals, tools, memory, identities and communication with other agents.

### How is it different from LLM security?

LLM security is largely about what goes in and comes out of a model. Agentic security is about what the system then does, over many steps.

### What is the most dangerous agentic AI attack?

Goal hijack is listed first, because an agent with a changed goal will use every permission it has to reach it.

### Do guardrails solve this?

They help, but they sit beside the model. Permissions, sandboxing and approval are enforced by your own code, which is why they hold when a guardrail misses.

## References

- [OWASP Top 10 for Agentic Applications 2026](https://genai.owasp.org/top-10-for-agentic-applications-2026/)
- [AI Goat on GitHub](https://github.com/AISecurityConsortium/AIGoat)
- [Simon Willison: the lethal trifecta](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/)
- [AWS security bulletin AWS-2025-015](https://aws.amazon.com/security/security-bulletins/AWS-2025-015/)
- [The Register on the Replit database deletion](https://www.theregister.com/2025/07/21/replit_saastr_vibe_coding_incident/)
