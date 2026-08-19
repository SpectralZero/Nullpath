// ============================================================
// NullPath Mastery — Linux PrivEsc Decision Tree
// ============================================================
export default {
  id: 'linux-privesc-tree', name: 'Linux PrivEsc Decision Tree', icon: '🌳', status: 'active',
  description: 'Visual flowchart: sudo -l → SUID → cron → capabilities → kernel.',
  sections: [
    { title: 'Step 1: sudo -l', content: `**Always check first.** If you can run anything as root:\n\n\`\`\`bash\nsudo -l\n\`\`\`\n\n- Check GTFOBins for every binary listed\n- NOPASSWD = instant escalation\n- env_keep += LD_PRELOAD → shared library hijack\n- (user) /bin/bash → sudo -u user /bin/bash` },
    { title: 'Step 2: SUID Binaries', content: `\`\`\`bash\nfind / -perm -4000 -type f 2>/dev/null\n\`\`\`\n\n- Compare against GTFOBins SUID list\n- Custom SUID binaries are almost always exploitable\n- Check if they call other binaries without full path (PATH hijack)` },
    { title: 'Step 3: Cron Jobs', content: `\`\`\`bash\ncat /etc/crontab\nls -la /etc/cron.d/\npspy64  # monitor for hidden cron jobs\n\`\`\`\n\n- Writable cron script? → Replace with reverse shell\n- Wildcard in cron command? → Wildcard injection\n- Relative path in cron? → PATH hijack` },
    { title: 'Step 4: Capabilities', content: `\`\`\`bash\ngetcap -r / 2>/dev/null\n\`\`\`\n\n- cap_setuid → instant root (python, perl, etc.)\n- cap_net_raw → packet capture\n- cap_dac_read_search → read any file` },
    { title: 'Step 5: Writable Files & Services', content: `- /etc/passwd writable? → Add root user\n- Writable service config? → Modify to run as root\n- Writable /etc/shadow? → Replace root hash\n- .service files writable? → systemctl privilege escalation\n- Docker group? → Mount host filesystem` },
    { title: 'Step 6: Kernel Exploits (Last Resort)', content: `\`\`\`bash\nuname -a\ncat /etc/os-release\nsearchsploit linux kernel VERSION\n\`\`\`\n\n- DirtyPipe (5.8-5.16), DirtyCow (2.6.22-4.8.3)\n- **Only use kernel exploits as last resort** — they can crash the target` },
  ],
  keyTakeaways: ['sudo -l is ALWAYS step 1', 'GTFOBins is your bible for SUID/sudo', 'pspy reveals hidden cron jobs', 'Kernel exploits = last resort'],
};
