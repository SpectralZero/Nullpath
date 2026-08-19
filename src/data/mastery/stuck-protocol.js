// ============================================================
// NullPath Mastery Framework — "I'm Stuck" Protocol
// ============================================================

export default {
  id: 'stuck-protocol',
  name: '"I\'m Stuck" Protocol',
  icon: '🔄',
  status: 'active',
  description: 'What to do when you hit a wall. Systematic backtracking.',

  sections: [
    {
      title: 'Step 1: Re-Enumerate',
      content: `**90% of "stuck" = missed enumeration.**

- Rerun nmap with -p- (did you scan ALL ports?)
- Did you scan UDP? (nmap -sU --top-ports 50)
- Did you try different wordlists for directory brute-forcing?
- Did you check for virtual hosts? (ffuf -H "Host: FUZZ.target.htb")
- Did you read ALL source code? (JavaScript files, HTML comments)
- Did you check /robots.txt, /sitemap.xml, /.git?`,
    },
    {
      title: 'Step 2: Try Harder with What You Have',
      content: `- Try found credentials on EVERY service (password reuse is #1)
- Google every version number you found
- searchsploit every software name + version
- Read the tool output more carefully — did you miss a detail?
- Try harder wordlists: raft-large, directory-list-2.3-big
- Check for file extensions: .php, .asp, .aspx, .jsp, .html, .txt, .bak, .old`,
    },
    {
      title: 'Step 3: Change Your Perspective',
      content: `- Are you tunneling/pivoting and there's another network?
- Can you access a service you couldn't before? (localhost-only services)
- Is there something in a file you dismissed?
- Are there multiple users? Try lateral movement before privesc
- Check environment variables, connection strings, config files
- Read your own notes — you probably already found the answer`,
    },
    {
      title: 'Step 4: Step Back, Then Forward',
      content: `- Take a 15-minute break (seriously, it works)
- Write down exactly what you know and what you don't know
- Draw the attack path so far
- Ask: "If I were the box creator, what would the intended path be?"
- Check the HTB difficulty/OS/tags for hints about the domain
- Read a writeup for a SIMILAR machine (not the same one)`,
    },
  ],

  keyTakeaways: [
    'Stuck = missed enumeration (90% of the time)',
    'Try found credentials on every service',
    'Google every version number',
    'Change perspective — think like the box creator',
    'Take breaks — your subconscious keeps working',
  ],
};
