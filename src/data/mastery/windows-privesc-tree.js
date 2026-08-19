// ============================================================
// NullPath Mastery — Windows PrivEsc Decision Tree
// ============================================================
export default {
  id: 'windows-privesc-tree', name: 'Windows PrivEsc Decision Tree', icon: '🌲', status: 'active',
  description: 'Visual flowchart: whoami /priv → services → registry → potato.',
  sections: [
    { title: 'Step 1: whoami /priv', content: `\`\`\`cmd\nwhoami /priv\nwhoami /groups\n\`\`\`\n\n- **SeImpersonatePrivilege** → Potato attacks (JuicyPotato, PrintSpoofer, GodPotato)\n- **SeBackupPrivilege** → Read any file (SAM, SYSTEM hives)\n- **SeRestorePrivilege** → Write any file\n- **SeDebugPrivilege** → Dump LSASS\n- **SeTakeOwnershipPrivilege** → Take ownership of any object` },
    { title: 'Step 2: Service Misconfigurations', content: `\`\`\`cmd\nsc query state= all\nicacls \"C:\\Path\\to\\service.exe\"\n\`\`\`\n\n- **Unquoted service path** → Place binary in gap\n- **Writable service binary** → Replace with payload\n- **Writable service config** → Change binPath\n- **Insecure service permissions** → Reconfigure with sc.exe` },
    { title: 'Step 3: Stored Credentials', content: `\`\`\`cmd\ncmdkey /list\nreg query \"HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Winlogon\"\ndir /s /b C:\\*.txt C:\\*.ini C:\\*.xml 2>nul | findstr /i password\n\`\`\`\n\n- Saved credentials → runas /savecred\n- AutoLogon credentials in registry\n- Configuration files with plaintext passwords\n- PowerShell history: %APPDATA%\\PSReadLine\\ConsoleHost_history.txt` },
    { title: 'Step 4: Registry & AlwaysInstallElevated', content: `\`\`\`cmd\nreg query HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\Installer /v AlwaysInstallElevated\nreg query HKCU\\SOFTWARE\\Policies\\Microsoft\\Windows\\Installer /v AlwaysInstallElevated\n\`\`\`\n\n- Both set to 1? → msfvenom .msi payload → SYSTEM\n- Also check scheduled tasks: schtasks /query /fo LIST /v` },
    { title: 'Step 5: Kernel Exploits', content: `\`\`\`cmd\nsysteminfo > systeminfo.txt\n\`\`\`\n\n- Transfer to attacker → python3 wes.py systeminfo.txt -e\n- Or use: windows-exploit-suggester\n- **Potato attacks are the most common Windows privesc on HTB**` },
  ],
  keyTakeaways: ['whoami /priv is ALWAYS step 1 on Windows', 'SeImpersonatePrivilege = Potato = SYSTEM', 'Check PowerShell history for passwords', 'Services are the #1 misconfiguration vector'],
};
