// ============================================================
// NullPath Mastery — Hard Machine Archetypes
// ============================================================
export default {
  id: 'hard-archetypes', name: 'Hard Machine Archetypes', icon: '🎯', status: 'active',
  description: '10 patterns that repeat across Hard/Insane HTB machines.',
  sections: [
    { title: '1. The Custom Web App', content: `A custom web application with a subtle vulnerability (SSTI, deserialization, race condition, business logic flaw). No public CVE — you must understand the vulnerability class and craft the exploit manually.\n\n**Key skill:** Code review, understanding vulnerability classes beyond SQLi/XSS.` },
    { title: '2. The Chain Machine', content: `No single hard vulnerability. Instead, 4-5 easy steps that chain together. Each step gives you a small piece (a credential, a new port, a config detail) that unlocks the next.\n\n**Key skill:** Patience, thorough enumeration at each stage, note-taking.` },
    { title: '3. The Pivot Box', content: `Multiple network interfaces. Foothold on the public interface, but the target is on an internal network. Requires tunneling/pivoting skills.\n\n**Key skill:** Chisel, Ligolo-ng, proxychains, SSH tunneling.` },
    { title: '4. The Active Directory Forest', content: `Multi-domain AD environment with trusts. Requires understanding of cross-domain attacks, SID history, and trust abuse.\n\n**Key skill:** BloodHound cross-domain analysis, trust exploitation.` },
    { title: '5. The Container Escape', content: `Foothold in a Docker/Kubernetes container. Must escape to the host system. Requires understanding of container security boundaries.\n\n**Key skill:** Docker socket mount, capability abuse, kernel exploits from container.` },
    { title: '6. The Binary Challenge', content: `A custom binary with a vulnerability (buffer overflow, format string, heap exploitation). Requires reverse engineering and exploit development.\n\n**Key skill:** Ghidra, GDB+pwndbg, pwntools, ROP chains.` },
    { title: '7. The API Machine', content: `REST/GraphQL API with authentication bypass, IDOR, or mass assignment vulnerabilities. No traditional web UI.\n\n**Key skill:** Burp Suite, API enumeration, JWT attacks, GraphQL introspection.` },
    { title: '8. The Crypto Box', content: `Cryptographic implementation with a flaw: weak RNG, ECB mode, padding oracle, or custom cipher. Must understand the math to exploit.\n\n**Key skill:** Understanding cryptographic primitives and their failure modes.` },
    { title: '9. The CI/CD Pipeline', content: `Jenkins, GitLab, or GitHub Actions with pipeline poisoning. Inject code into build process to escalate.\n\n**Key skill:** Understanding CI/CD systems, YAML injection, environment variable abuse.` },
    { title: '10. The Cloud-Integrated Box', content: `AWS/Azure/GCP metadata, IAM misconfigurations, or cloud service exploitation via SSRF or exposed credentials.\n\n**Key skill:** Cloud IAM, metadata endpoints, cloud CLI tools.` },
  ],
  keyTakeaways: ['Recognize the archetype early — it guides your approach', 'Hard boxes test depth, not breadth', 'Custom exploitation requires understanding the vulnerability class', 'Pivoting and AD skills separate Medium from Hard solvers'],
};
