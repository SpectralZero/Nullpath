// ============================================================
// NullPath Mastery Framework — Hacker Mindset
// ============================================================

export default {
  id: 'mindset',
  name: 'Hacker Mindset',
  icon: '🧠',
  status: 'active',
  description: 'The mental models that separate script kiddies from operators.',

  sections: [
    {
      title: 'The Enumeration Loop',
      content: `The #1 rule: **Enumerate harder.** When you're stuck, you haven't enumerated enough. Every new piece of information should trigger new enumeration.

**The loop:**
1. Scan → Find open ports/services
2. Enumerate each service deeply
3. Research each version/technology
4. Find credentials or access
5. **New access = restart enumeration from the new perspective**

Most beginners fail because they run one nmap scan and try to exploit the first thing they see. Operators enumerate systematically and exhaustively.`,
    },
    {
      title: 'Think in Attack Chains',
      content: `No single vulnerability gives you root. You chain findings together:

- Port 80 → Directory bruteforce → Find /admin
- /admin → Default credentials → Access CMS
- CMS → File upload bypass → Webshell
- Webshell → LinPEAS → Writable cron job
- Cron job → Root

**Each step is individually simple. The skill is seeing the chain.**`,
    },
    {
      title: 'The "Why" Before the "How"',
      content: `Before running any tool, ask: **What am I looking for?**

Bad: "Let me run linpeas and see what pops up"
Good: "I need to find a way to escalate from www-data to root. Let me check: sudo permissions, SUID binaries, cron jobs, writable paths, kernel version."

**Understanding the attack surface is more valuable than knowing tool flags.**`,
    },
    {
      title: 'Document Everything',
      content: `Take notes during every box. Your notes are your second brain.

**For each machine document:**
- Every open port and service version
- Every credential found
- Every path attempted (and why it failed)
- The full attack chain that worked

You WILL see the same patterns again. Your notes become your personal playbook.`,
    },
  ],

  keyTakeaways: [
    'Enumerate deeper, not wider — exhaust each service before moving on',
    'Every new credential or access = restart enumeration',
    'Think in chains, not single exploits',
    'Know WHY you\'re running each tool',
    'Document everything — patterns repeat',
  ],
};
