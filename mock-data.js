// Dedicated Data for Part II (20-Clue Crosswords) & Part III (15 Lab Essay Prompts)
const EVONSKI_MOCK = {
  "crosswords": {
    "mixed": {
      "title": "Set A — Mixed Ch. 3 & Ch. 4",
      "subtitle": "20 Core System Admin & Management Terms (1 pt each)",
      "rows": 13,
      "cols": 13,
      "clues": [
        {
          "num": 1,
          "dir": "down",
          "row": 0,
          "col": 4,
          "answer": "CUPS",
          "clue": "Linux/UNIX print server managed with lpadmin and lpstat"
        },
        {
          "num": 2,
          "dir": "across",
          "row": 2,
          "col": 2,
          "answer": "DEPOT",
          "clue": "Central vetted software store preventing unsafe ad-hoc installs"
        },
        {
          "num": 3,
          "dir": "down",
          "row": 2,
          "col": 6,
          "answer": "TRAP",
          "clue": "Unsolicited SNMP alert sent by a managed agent to UDP port 162"
        },
        {
          "num": 4,
          "dir": "across",
          "row": 3,
          "col": 6,
          "answer": "RAID",
          "clue": "Disk array redundancy that prevents downtime but is NOT a backup"
        },
        {
          "num": 5,
          "dir": "down",
          "row": 3,
          "col": 9,
          "answer": "DMARC",
          "clue": "Email authentication policy aligning SPF and DKIM via DNS TXT"
        },
        {
          "num": 6,
          "dir": "down",
          "row": 3,
          "col": 11,
          "answer": "CHECKSUM",
          "clue": "File hash audit verifying binaries were not altered with logic bombs"
        },
        {
          "num": 7,
          "dir": "across",
          "row": 5,
          "col": 3,
          "answer": "IMAP",
          "clue": "Email client protocol syncing server folders over port 143/993"
        },
        {
          "num": 7,
          "dir": "down",
          "row": 5,
          "col": 3,
          "answer": "IMPACT",
          "clue": "Priority matrix axis weighed against Effort when ranking IT projects"
        },
        {
          "num": 8,
          "dir": "across",
          "row": 5,
          "col": 8,
          "answer": "SAGE",
          "clue": "System administrators guild known for SA job level and ethics guides"
        },
        {
          "num": 9,
          "dir": "down",
          "row": 6,
          "col": 0,
          "answer": "RSYNC",
          "clue": "Efficient differential file-transfer tool for UNIX backups"
        },
        {
          "num": 10,
          "dir": "down",
          "row": 6,
          "col": 7,
          "answer": "RTO",
          "clue": "Maximum tolerable downtime to restore a service after outage"
        },
        {
          "num": 11,
          "dir": "across",
          "row": 7,
          "col": 0,
          "answer": "SMTP",
          "clue": "Mail transfer protocol listening on TCP port 25"
        },
        {
          "num": 12,
          "dir": "down",
          "row": 7,
          "col": 5,
          "answer": "CRON",
          "clue": "Scheduled task daemon running automated nightly UNIX jobs"
        },
        {
          "num": 13,
          "dir": "across",
          "row": 8,
          "col": 5,
          "answer": "RPO",
          "clue": "Maximum acceptable age of data lost during a failure (time)"
        },
        {
          "num": 14,
          "dir": "across",
          "row": 8,
          "col": 10,
          "answer": "SSH",
          "clue": "Encrypted remote shell hardened with ed25519 keys and no root login"
        },
        {
          "num": 15,
          "dir": "across",
          "row": 9,
          "col": 3,
          "answer": "CTO",
          "clue": "Executive who tends to see IT infrastructure as a strategic investment"
        },
        {
          "num": 16,
          "dir": "across",
          "row": 10,
          "col": 5,
          "answer": "NAS",
          "clue": "Shared file-level storage using NFS or SMB protocols"
        },
        {
          "num": 17,
          "dir": "down",
          "row": 10,
          "col": 7,
          "answer": "SAN",
          "clue": "High-speed Fibre Channel or iSCSI block storage network"
        },
        {
          "num": 18,
          "dir": "across",
          "row": 10,
          "col": 9,
          "answer": "SNMP",
          "clue": "Monitoring protocol using UDP 161 GET/SET and UDP 162 TRAP"
        },
        {
          "num": 19,
          "dir": "across",
          "row": 12,
          "col": 5,
          "answer": "VPN",
          "clue": "Encrypted tunnel requiring MFA for remote network access"
        }
      ]
    },
    "ch3": {
      "title": "Set B — Chapter 3: Providing Services",
      "subtitle": "20 Protocols, Ports, Commands & Services Terms (1 pt each)",
      "rows": 12,
      "cols": 11,
      "clues": [
        {
          "num": 1,
          "dir": "down",
          "row": 0,
          "col": 0,
          "answer": "RTO",
          "clue": "Target downtime limit for restoring a service after disruption"
        },
        {
          "num": 2,
          "dir": "across",
          "row": 0,
          "col": 2,
          "answer": "TLS",
          "clue": "Encryption protocol whose certificate expiry must be actively monitored"
        },
        {
          "num": 2,
          "dir": "down",
          "row": 0,
          "col": 2,
          "answer": "TRAP",
          "clue": "SNMP asynchronous alert sent on UDP port 162"
        },
        {
          "num": 3,
          "dir": "down",
          "row": 0,
          "col": 4,
          "answer": "SAN",
          "clue": "Dedicated high-speed block storage network using Fibre Channel or iSCSI"
        },
        {
          "num": 4,
          "dir": "across",
          "row": 0,
          "col": 7,
          "answer": "POP",
          "clue": "Legacy mail retrieval protocol using port 110 or 995"
        },
        {
          "num": 5,
          "dir": "down",
          "row": 0,
          "col": 8,
          "answer": "OWASP",
          "clue": "Security project publishing the Top 10 web application risks"
        },
        {
          "num": 6,
          "dir": "across",
          "row": 1,
          "col": 0,
          "answer": "TAR",
          "clue": "Classic UNIX command for creating and extracting archive bundles"
        },
        {
          "num": 7,
          "dir": "down",
          "row": 1,
          "col": 6,
          "answer": "SMTP",
          "clue": "Protocol on TCP port 25 for server-to-server mail relay"
        },
        {
          "num": 8,
          "dir": "across",
          "row": 2,
          "col": 6,
          "answer": "MFA",
          "clue": "Strong second verification factor required for remote VPN login"
        },
        {
          "num": 9,
          "dir": "across",
          "row": 3,
          "col": 1,
          "answer": "RPO",
          "clue": "NIST SP 800-34 metric for maximum tolerable data loss measured in time"
        },
        {
          "num": 10,
          "dir": "down",
          "row": 3,
          "col": 3,
          "answer": "OID",
          "clue": "Unique dotted numeric address for a managed SNMP variable"
        },
        {
          "num": 11,
          "dir": "across",
          "row": 3,
          "col": 8,
          "answer": "SPF",
          "clue": "DNS TXT record RFC 7208 listing authorized sending mail IPs"
        },
        {
          "num": 12,
          "dir": "down",
          "row": 4,
          "col": 0,
          "answer": "CRON",
          "clue": "UNIX job scheduler (e.g., 0 23 * * 5 for weekly Friday backups)"
        },
        {
          "num": 13,
          "dir": "across",
          "row": 4,
          "col": 3,
          "answer": "IMAP",
          "clue": "Mail access protocol on port 143/993 that syncs folders on the server"
        },
        {
          "num": 14,
          "dir": "across",
          "row": 5,
          "col": 0,
          "answer": "RAID",
          "clue": "Disk redundancy technology that improves availability, NOT a backup"
        },
        {
          "num": 15,
          "dir": "down",
          "row": 5,
          "col": 7,
          "answer": "WBADMIN",
          "clue": "Built-in Windows command-line utility for system state backups"
        },
        {
          "num": 16,
          "dir": "across",
          "row": 6,
          "col": 5,
          "answer": "MIB",
          "clue": "Hierarchical database of SNMP monitored objects"
        },
        {
          "num": 16,
          "dir": "down",
          "row": 6,
          "col": 5,
          "answer": "MSI",
          "clue": "Windows Installer package format deployed silently via AD Group Policy"
        },
        {
          "num": 17,
          "dir": "across",
          "row": 7,
          "col": 0,
          "answer": "NAGIOS",
          "clue": "Classic active service monitoring system using master and plugins"
        },
        {
          "num": 18,
          "dir": "across",
          "row": 11,
          "col": 2,
          "answer": "STAGING",
          "clue": "Pre-production web environment matching live config for final QA"
        }
      ]
    },
    "ch4": {
      "title": "Set C — Chapter 4: Management Practices",
      "subtitle": "20 Leadership, Org, Hiring & Firing Terms (1 pt each)",
      "rows": 13,
      "cols": 13,
      "clues": [
        {
          "num": 1,
          "dir": "down",
          "row": 0,
          "col": 4,
          "answer": "DOLE",
          "clue": "Philippine department issuing DO 147-15 governing just-cause termination notice"
        },
        {
          "num": 2,
          "dir": "down",
          "row": 0,
          "col": 11,
          "answer": "SILENCE",
          "clue": "Powerful negotiation tool: pausing calmly after an offer to let the other side speak"
        },
        {
          "num": 3,
          "dir": "across",
          "row": 1,
          "col": 0,
          "answer": "RATIO",
          "clue": "Staffing metric comparing users to SAs (e.g., 500:1 campus, 20:1 tech)"
        },
        {
          "num": 4,
          "dir": "down",
          "row": 1,
          "col": 2,
          "answer": "TRUST",
          "clue": "Foundation required for a nontechnical manager to empower technical staff"
        },
        {
          "num": 5,
          "dir": "down",
          "row": 1,
          "col": 9,
          "answer": "HIRING",
          "clue": "Two-step talent process: Identifying candidates (harder) and persuading them"
        },
        {
          "num": 6,
          "dir": "across",
          "row": 2,
          "col": 4,
          "answer": "LDAP",
          "clue": "Central directory service paired with AD for single-point account lockouts"
        },
        {
          "num": 7,
          "dir": "down",
          "row": 2,
          "col": 6,
          "answer": "ADVOCATE",
          "clue": "Proactive System ____ who fixes chronic slowness before users complain"
        },
        {
          "num": 8,
          "dir": "across",
          "row": 3,
          "col": 0,
          "answer": "FLUKE",
          "clue": "What an unrepeatable ad-hoc Day-1 success really is without process"
        },
        {
          "num": 9,
          "dir": "across",
          "row": 4,
          "col": 6,
          "answer": "VISION",
          "clue": "Long-term 5-year architectural roadmap covering 3-5 year hardware lifecycles"
        },
        {
          "num": 10,
          "dir": "across",
          "row": 5,
          "col": 1,
          "answer": "CTO",
          "clue": "Executive who typically treats IT as a strategic investment"
        },
        {
          "num": 10,
          "dir": "down",
          "row": 5,
          "col": 1,
          "answer": "CFO",
          "clue": "Finance executive who often views IT primarily as an expense to trim"
        },
        {
          "num": 11,
          "dir": "across",
          "row": 6,
          "col": 5,
          "answer": "ICING",
          "clue": "Low-urgency engineering project treated as bonus \"____ on the cake\""
        },
        {
          "num": 12,
          "dir": "down",
          "row": 6,
          "col": 8,
          "answer": "NOTICE",
          "clue": "Twin-____ Rule under PH Labor Code Art. 297 requiring two written notices and a hearing"
        },
        {
          "num": 13,
          "dir": "across",
          "row": 7,
          "col": 0,
          "answer": "FOCUS",
          "clue": "Daily time-management discipline protecting deep work from interruptions"
        },
        {
          "num": 14,
          "dir": "down",
          "row": 7,
          "col": 2,
          "answer": "CLERK",
          "clue": "Reactive System ____ role that merely fulfills requests without improving root causes"
        },
        {
          "num": 15,
          "dir": "down",
          "row": 7,
          "col": 4,
          "answer": "SPOC",
          "clue": "Abbreviation for Single Point of Contact between SAs and external departments"
        },
        {
          "num": 16,
          "dir": "down",
          "row": 7,
          "col": 10,
          "answer": "MORALE",
          "clue": "Team spirit and motivation a technical manager must protect alongside priorities"
        },
        {
          "num": 17,
          "dir": "across",
          "row": 9,
          "col": 1,
          "answer": "REVOKE",
          "clue": "Action required immediately for a departing SA VPN client certificate"
        },
        {
          "num": 18,
          "dir": "across",
          "row": 10,
          "col": 8,
          "answer": "COACH",
          "clue": "Tactful approach for handling chronic time-wasters rather than snapping"
        },
        {
          "num": 19,
          "dir": "across",
          "row": 11,
          "col": 5,
          "answer": "SAGE",
          "clue": "Professional organization whose booklet defines SA job descriptions and levels"
        }
      ]
    }
  },
  "labEssays": [
    {
      "id": 1,
      "topic": "ch3-1",
      "title": "3.1 — Active Service Monitoring & Alert Escalation Lab",
      "prompt": "A critical web/database host stops responding at 2:14 AM, but users notice before IT does. Explain how to transition from reactive waiting to active monitoring: specify which CLI checks and SNMP ports/modes you configure, the 4 requirements for good alerting, and the 3-step escalation timing.",
      "rubric": [
        "Identifies active end-to-end checks (`ping`, `nc -zv`, `systemctl status`, `snmpget`) and SNMP UDP 161 (GET/SET) vs UDP 162 (TRAP) with SNMPv3",
        "States the 4 alerting requirements (accurate/actionable, severity tiers, right recipient/on-call rotation, no alert fatigue/deduplication) plus metamonitoring",
        "Explains central master + remote data gatherers architecture and standard escalation windows (15 min -> 1 hr -> 4 hr)"
      ],
      "modelAnswer": "Follow the SA maxim: monitor actively so IT learns of outages before customers do. Configure a central monitoring master (e.g., Nagios/Zabbix/Prometheus) polling remote data gatherers, plus metamonitoring so another host alerts if the monitor dies. Verify network reachability (`ping`), open TCP sockets (`nc -zv host 443`), service state (`systemctl status httpd`), and metrics via SNMPv3 (`snmpget`) using MIB/OID over UDP 161 while receiving asynchronous alerts on UDP 162 TRAP. Alerts must follow 4 rules: clear severity, actionable context, routed to the active on-call engineer, and deduplicated against fatigue — escalating at 15 min (primary), 1 hr (secondary), and 4 hr (management)."
    },
    {
      "id": 2,
      "topic": "ch3-2",
      "title": "3.2 — Enterprise Email Flow & Anti-Spoofing Hardening Lab",
      "prompt": "Design an enterprise mail system that replaces fragmented desktop mailers and stops external attackers from spoofing your domain. Diagram the MUA -> MTA -> MDA flow with standard ports, and show how you deploy and verify SPF, DKIM, and DMARC in DNS.",
      "rubric": [
        "Correctly traces MUA -> MTA -> MDA and cites SMTP (25), Submission (587/465), and IMAP (143/993) or POP3 (110/995)",
        "Explains single-namespace consolidation, disabling open relays, avoiding direct desktop delivery, and RA 10173 data privacy compliance",
        "Defines SPF (RFC 7208), DKIM (RFC 6376), DMARC (RFC 7489 starting safely with `p=none`), MX records, and verification with `dig +short TXT`"
      ],
      "modelAnswer": "Standardize on one unified email namespace with zero open relays and no direct desktop delivery (also protecting personal data under RA 10173). Users send from an MUA on Submission port 587/465 (TLS) to an MTA, which relays server-to-server via SMTP TCP 25 after looking up the recipient MX record, delivering via the MDA to mailbox storage read over IMAP (143/993) or POP3 (110/995) — plus S/MIME for end-to-end signing/encryption. Prevent spoofing by publishing DNS TXT records: SPF (RFC 7208) listing authorized sending IPs, DKIM (RFC 6376) public keys signing headers, and DMARC (RFC 7489) deployed initially with `p=none` for monitoring before quarantine/reject. Verify DNS propagation with `dig +short TXT example.com` and `dig +short TXT _dmarc.example.com`."
    },
    {
      "id": 3,
      "topic": "ch3-3",
      "title": "3.3 — Centralized CUPS Print Architecture & Security Lab",
      "prompt": "Your office suffers from rogue desk printers, toner waste, and lost print jobs whenever a workstation reboots. Outline how to centralize printing on Linux (`lpadmin`) and Windows (`Add-Printer`), add spooler redundancy, and curb paper/confidentiality abuse.",
      "rubric": [
        "Replaces peer-to-peer desk printing with centralized network queues, adding a second spooler for failover/redundancy",
        "Provides accurate CUPS (`lpadmin -p ... -m everywhere`, `lpstat -p`, `lp -d`, `cancel -a`) and Windows (`Add-Printer`) or SNMP monitoring commands",
        "Addresses green/security policies: default duplex printing, toxic toner recycling, shredders beside printers, and clear policy + peer pressure against abuse"
      ],
      "modelAnswer": "Eliminate uncontrolled desk printers and peer-to-peer queues by routing all jobs through a centralized print server funnel, backed by a second spooler for failover. On Linux/CUPS, provision an IPP Everywhere queue using `lpadmin -p office-prt -E -v ipp://10.0.2.50/ipp/print -m everywhere`, check status with `lpstat -p`, submit with `lp -d`, and clear stuck queues with `cancel -a`. On Windows, register queues via PowerShell `Add-Printer` and monitor toner/jam alerts via SNMP. Enforce the 6 policy elements: standard hardware/supplies, default duplex printing, responsible toxic toner disposal, shredders adjacent to shared printers for confidential output, and published quota policy backed by peer accountability."
    },
    {
      "id": 4,
      "topic": "ch3-4",
      "title": "3.4 — Storage Architecture, RAID Sizing & Linux Disk Lab",
      "prompt": "Compare DAS, NAS, and SAN for a growing application server, inspect why RAID cannot replace backups, and write the Linux workflow to verify an attached drive, examine RAID state, format with ext4, and check capacity usage.",
      "rubric": [
        "Distinguishes DAS vs NAS (file-level NFS/SMB) vs SAN (block-level Fibre Channel/iSCSI presenting a LUN), and separates Disk -> RAID -> Volume -> Filesystem layers",
        "Explains RAID trade-offs (0/1/5/6/10, hot spare), why an 8-drive array multiplies hardware failure risk 8x, the 40-60%/yr access density gap, and why RAID != backup",
        "Gives valid Linux commands: `lsblk`, `cat /proc/mdstat` (or `mdadm --detail`), `mkfs.ext4`, `df -h`, and `du -sh`"
      ],
      "modelAnswer": "Storage spans four distinct layers: physical Disk -> RAID -> logical Volume -> Filesystem (`ext4`, `XFS`, `NTFS`). Choose DAS for direct local storage, NAS when multiple hosts share files over NFS or SMB, and SAN when servers require dedicated low-latency block devices (LUNs) over Fibre Channel or iSCSI. Remember that placing 8 drives in a chassis yields 8x the drive failure probability; use RAID 1/5/6/10 with hot spares for uptime (noting access-density gaps when capacity grows 40-60% yearly faster than IOPS), and supplement with CDP or snapshots where needed — never treat RAID as a backup because deletions/corruption replicate instantly. On Linux, identify disks with `lsblk`, check software RAID with `cat /proc/mdstat` or `mdadm --detail /dev/md0`, create a filesystem via `mkfs.ext4 /dev/md0`, and monitor usage with `df -h` and `du -sh`."
    },
    {
      "id": 5,
      "topic": "ch3-5",
      "title": "3.5 — Backup Strategy, RPO/RTO & Cron Automation Lab",
      "prompt": "Management asks for a disaster-proof backup plan after an accidental database wipe. Define RPO and RTO (NIST SP 800-34), compare Full/Incremental/Differential trade-offs (including day-11 crossover logic), apply the 3-2-1+ rule, and configure an automated Friday 11:00 PM `rsync`/`tar` cron job.",
      "rubric": [
        "States the ultimate goal of backups is RESTORE (not backing up), defines RPO (max tolerable data age lost) and RTO (max downtime to restore) per NIST SP 800-34, and stresses native DB tools + requester verification",
        "Accurately contrasts Full vs Incremental vs Differential backups (e.g., 4 GB + 5%/day growing past 49 GB by Day 11 vs 168 GB fulls) and cites the 3-2-1 rule + offline/immutable copy + fire drills",
        "Writes a valid cron expression (`0 23 * * 5`) running `rsync`/`tar` (and notes Windows `wbadmin`), emphasizing regular restore testing"
      ],
      "modelAnswer": "The true goal of any backup system is reliable, verified **restore**. Under NIST SP 800-34, set RPO (maximum tolerable data loss in time) and RTO (maximum acceptable recovery downtime) first. Combine periodic Full backups with fast Incremental (smallest daily writes, slower restore chain) or Differential (larger cumulative deltas that stabilize vs repeated Fulls — e.g., 4 GB + 5%/day stays smaller at ~49 GB vs ~168 GB until crossover) backups, always using native database dump/snapshot tools rather than raw open files. Follow the 3-2-1 rule (3 copies, 2 media types, 1 offsite) plus an offline/immutable copy against ransomware, verify any restore requester identity, and run periodic fire drills. Automate Friday 11:00 PM sync in cron with `0 23 * * 5 rsync -az /srv/data/ /backup/srv/` (or archive with `tar -czf`, and `wbadmin` on Windows)."
    },
    {
      "id": 6,
      "topic": "ch3-6",
      "title": "3.6 — Zero-Trust Remote Access & SSH Hardening Lab",
      "prompt": "Remote developers have started opening TCP port 3389 directly to the Internet and running unauthorized tunnels. Explain why IT must provide safe remote access before users improvise, list NIST SP 800-46 remote access models, and give exact SSH/VPN hardening steps.",
      "rubric": [
        "Explains why SAs must offer vetted remote access first (otherwise users build insecure DIY tunnels) and lists NIST SP 800-46 types (VPN tunneling, web portals, RDP/VNC gateways, direct HTTPS apps)",
        "States key perimeter rules: never expose raw RDP 3389 externally, require VPN + MFA + central authentication DB, and never outsource core authentication",
        "Specifies SSH hardening settings (`ed25519` keys, `PasswordAuthentication no`, `PermitRootLogin no`) and dual-NIC perimeter bridging controls"
      ],
      "modelAnswer": "If IT fails to provide usable remote access under a written policy, users will invent shadow IT workarounds that punch holes through the firewall. Replace exposed RDP (port 3389) immediately with an approved NIST SP 800-46 model: encrypted VPN tunneling, an authenticated application portal, brokered RDP/VNC jump gateway, or direct TLS/HTTPS SaaS. Enforce Multi-Factor Authentication (MFA) integrated with your single internal authentication database (never outsource authentication externally), guard against dual-homed perimeter bridging, and disable split risks where unapproved. For UNIX administration, enforce SSH key pairs (`ssh-keygen -t ed25519`) and edit `/etc/ssh/sshd_config` to set `PasswordAuthentication no` and `PermitRootLogin no` before reloading `sshd`."
    },
    {
      "id": 7,
      "topic": "ch3-7",
      "title": "3.7 — Cross-Platform Software Depot & Version Rollback Lab",
      "prompt": "Developers break production machines by compiling random binaries locally and overwriting old Python versions. Design a 5-step centralized Software Depot supporting side-by-side versions and clean instant rollbacks on both UNIX (`/sw/bin`) and Windows AD.",
      "rubric": [
        "Explains depot benefits (consistency, licensing/audit compliance, faster rebuilds, security) and restricting upload contributors to stop Trojan horse packages",
        "Describes the 5-step deployment workflow plus side-by-side version directories to allow rapid rollback",
        "Demonstrates UNIX symlink switching (`ln -sfn`) in `/sw/bin` and Windows `.MSI` silent deployment via Active Directory Group Policy (`\\\\fileserver\\depot\\app.msi`), mentioning native package managers (`apt`/`dnf`/`winget`)"
      ],
      "modelAnswer": "A centralized software depot gives consistent builds, clean licensing audits, fast workstation provisioning, and rollback safety. Strictly restrict who can publish packages to prevent Trojan horses, and organize software in a 5-step lifecycle (request -> vet/package -> test -> publish -> maintain) with side-by-side version folders (e.g., `/sw/app-2.1` and `/sw/app-2.2`). On UNIX, maintain stable paths under `/sw/bin` using atomic symlinks (`ln -sfn /sw/app-2.2/bin/tool /sw/bin/tool`) for one-command upgrades or rollbacks alongside `apt`/`dnf`/`yum`. On Windows, package tools cleanly as `.MSI` installers stored on a read-only share (`\\\\fileserver\\depot\\app.msi`) and push/update them automatically via Active Directory Group Policy or `winget`."
    },
    {
      "id": 8,
      "topic": "ch3-8",
      "title": "3.8 — Resilient Web Services, VirtualHosts & OWASP Top 10 Lab",
      "prompt": "A public web portal suffers downtime during traffic spikes and bad config pushes. Trace the full request path from browser to database, configure an Apache Name-based VirtualHost safely, contrast vertical vs horizontal scaling, and list key OWASP 2025 + staging safeguards.",
      "rubric": [
        "Traces Browser -> DNS -> Web Server -> App Server -> Database, separates Webmaster (content) vs Web SA (infra/security), and checks HTTP 404/500, latency, TLS expiry, and log disk space",
        "Shows Apache VirtualHost workflow (`a2ensite`, `apache2ctl configtest`, `systemctl reload apache2`) or IIS bindings plus TLS via Let's Encrypt",
        "Contrasts Horizontal scaling (load-balanced identical nodes + session state) vs Vertical tiering (splitting web/app/DB layers), Enforces Dev -> Staging -> Prod pipeline, and references OWASP Top 10:2025 controls"
      ],
      "modelAnswer": "Web delivery follows Browser -> DNS -> Web Server -> App Server -> Database, separating Webmaster content duties from Web SA infrastructure uptime and security. Serve multiple domains safely via Apache Name-based VirtualHosts (or IIS site bindings): enable with `sudo a2ensite site.conf`, validate syntax via `sudo apache2ctl configtest` BEFORE reloading (`sudo systemctl reload apache2`), automate TLS with Let's Encrypt, and actively monitor HTTP 404/500 rates, latency, cert expiration, and disk space filled by logs. Use a strict Dev -> Staging -> Prod pipeline (with a Web Council for multi-group governance or 3rd-party hosting when demand outpaces staff), scale Horizontally (load balancer + session management across clones) or Vertically (isolating Web, App, and DB tiers), and mitigate OWASP Top 10:2025 threats (Broken Access Control, Injection, Misconfiguration, etc.)."
    },
    {
      "id": 9,
      "topic": "ch4-1",
      "title": "4.1 — SA Team Sizing, Org Alignment & Outsourcing Lab",
      "prompt": "A fast-growing 400-person software firm currently has only 1 overworked SA and wants to outsource everything to cut costs. Evaluate staffing ratios, explain CTO vs CFO IT mindsets, structure centralized vs distributed support across the 4 work types, and compare contractors vs consultants.",
      "rubric": [
        "Identifies minimum 2 SAs requirement (backup/bus factor) and appropriate staffing ratios (500+:1 campus, 60-20:1 high-tech, 50-5:1 software dev) using the 6 sizing factors",
        "Contrasts CTO (strategic investment) vs CFO/COO (cost/facilities expense) and assigns the 4 work types (centralize infra + Tier-1 helpdesk; distribute local customer support; protect deployment from maintenance)",
        "Explains outsourcing limits (loss of institutional knowledge, external lock-in) and distinguishes contractors (temporary extra hands) from consultants (\"short-term help grows long-term skills\")"
      ],
      "modelAnswer": "One SA creates an unacceptable single point of failure — establish a minimum of 2 SAs so backup coverage exists. At 400 software developers (50-5:1 dev ratio, compared to 60-20:1 high-tech and 500+:1 campus), the team is severely understaffed based on complexity, criticality, automation level, and growth rate. Bridge executive perspective gaps by showing a CFO/COO (who see IT as an expense) the CTO view (IT as a revenue-protecting investment). Centralize shared infrastructure, standards, and Tier-1 helpdesk while distributing customer-facing support; shield Deployment projects and senior Generalist Design work from constant Maintenance interruptions. Avoid blind full outsourcing that surrenders institutional memory; use contractors for short-term labor surges and consultants specifically when \"short-term help grows long-term skills.\""
    },
    {
      "id": 10,
      "topic": "ch4-2",
      "title": "4.2 — Day-1 Onboarding, System Advocate & Visibility Paradox Lab",
      "prompt": "New hires wait a week for laptops, and executives want to cut IT budgets because \"nothing ever breaks.\" Diagnose the \"fluke\" onboarding problem, contrast System Clerk vs System Advocate thinking, and explain the Visibility Paradox + 6 ways to build positive IT visibility.",
      "rubric": [
        "Designs repeatable Day-1 onboarding (PC + accounts + orientation + getting-started docs ready before arrival) instead of relying on heroic \"flukes\" — treating users as \"customers\" with respectful service attitude",
        "Contrasts System Clerk (reactive ticket-closer) vs System Advocate (fixes chronic issues proactively, e.g., slow PCs) and automates via the 3-step progression (do manually -> automate exact steps -> improve)",
        "Explains the Visibility Paradox (excellent uptime makes SAs invisible) and selects concrete visibility builders (proactive status updates, brown-bag demos, walking around, fast executive summaries putting key sentence first)"
      ],
      "modelAnswer": "Treating Day-1 workstation setup as an improvised scramble means even an on-time delivery is a \"fluke,\" not a process. Build a checklist so every new customer (never call them \"users\" disrespectfully — attitude is #1) arrives on Day 1 to a working PC, active accounts, orientation, and getting-started docs. Operate as a **System Advocate** rather than a reactive **System Clerk**: prioritize Emergencies -> Quick fixes -> Longer projects, investigate chronic complaints like slow PCs globally, and automate in 3 steps (manual first -> automate exact proven process -> optimize). Because great stability triggers the **Visibility Paradox** (\"everything works, what do we pay IT for?\"), build visibility with concise status emails (put the key sentence first), regular management walk-arounds, uptime metrics, and user lunch-and-learns."
    },
    {
      "id": 11,
      "topic": "ch4-3",
      "title": "4.3 — Interruptions, Active Listening & Win-Win Negotiation Lab",
      "prompt": "A senior SA is burning out from constant Slack walk-ups, feels unappreciated by a manager, and needs to negotiate training budget and on-call relief. Outline 4 time-management fixes, craft an Assertive `I feel` + Active Listening response, and walk through the 5-step negotiation framework.",
      "rubric": [
        "Applies SA time techniques: ONE follow-through organizer, monthly goals, 5-min morning plan, handle paper once, protected focus blocks, daily tasks first, and precompiled routine decisions — plus tactfully coaching time-wasters",
        "Writes an assertive non-blaming `I feel [soft emotion] when you [action]` statement and uses Active Listening (Mirroring, Summary, Reflection)",
        "Outlines the 5-step win-win negotiation approach (incl. using strategic silence, 1-day tutorials for skills vs week conferences for vision, and managing your manager/awards wall)"
      ],
      "modelAnswer": "Combat interruption-driven burnout by consolidating every commitment into ONE organizer, setting monthly goals, running a 5-minute morning plan, handling paper/tickets once, finishing daily maintenance early, and reserving protected Focus blocks (tactfully coaching repeat time-wasters while staying patient with bureaucrats). In conflict, avoid blaming \"you\" statements and instead use: `\"I feel overwhelmed when emergency deploys bypass our freeze window without warning\"` paired with Active Listening — Mirroring key phrases, Summarizing requirements, and Reflecting the speaker's concern. When requesting a 1-day technical tutorial (skills) or weeklong conference (vision) plus on-call relief, follow the 5 negotiation steps toward a Win-Win outcome, present business value calmly, and use strategic **silence** after stating your proposal rather than undercutting yourself."
    },
    {
      "id": 12,
      "topic": "ch4-4",
      "title": "4.4 — Technical Management, Impact-Effort Matrix & Architecture Strategy Lab",
      "prompt": "Newly promoted from senior SA to IT Manager, you have 6 competing projects and a team blaming junior engineers externally when outages happen. Define your dual manager duties, show how to rank projects using the Impact–Effort Matrix, and apply the Buy-Integrate-Glue-Build philosophy.",
      "rubric": [
        "Explains the dual technical manager role (managing priorities, resources, and morale; accepting blame externally while coaching privately; setting 5-yr career paths)",
        "Translates requests into business terms (cost, risk, time, service quality with graphs/numbers) and plots projects on the 1-4 Impact-Effort quadrants (high impact + low effort first)",
        "Explains Buy -> Integrate -> Glue -> Build priority and reserving low-urgency cool tech projects as \"icing on the cake\""
      ],
      "modelAnswer": "A Technical Manager remains technically grounded while owning three management pillars: **priorities, resources, and team morale**. Always accept blame externally to shield your team while conducting blameless postmortems and coaching privately, and map 5-year career paths for growth. Speak to executives in business terms — cost, risk, time, and service quality backed by clear trend graphs — and score work on the 1–4 **Impact–Effort Matrix** so High-Impact / Low-Effort quick wins execute before High-Effort marathons. Follow **Buy -> Integrate -> Glue -> Build** so SAs spend energy on core business value rather than reinventing commercial tools, keeping speculative low-urgency engineering toys strictly as \"icing on the cake.\""
    },
    {
      "id": 13,
      "topic": "ch4-5",
      "title": "4.5 — Succeeding as a Nontechnical Manager of SAs Lab",
      "prompt": "A nontechnical director takes over an infrastructure group and starts micromanaging firewall rules while cutting training funds during budget season. Explain how a nontechnical manager succeeds (\"Share direction, empower how\"), build a 1-year budget plan and 5-year hardware roadmap, and establish a SPOC.",
      "rubric": [
        "Establishes mutual trust/respect, shields SAs from politics, bridges the business/tech language gap, and practices quarterly \"Share direction, empower how\" instead of micromanaging",
        "Describes advancing 1-year plans with senior SA cost estimates, securing budget in advance, preserving professional development (#1 SA satisfaction driver), and aligning a 5-year vision to 3-5 year hardware lifecycles",
        "Defines the Single Point of Contact (SPOC) governance model cleanly so SAs do not receive conflicting ad-hoc orders from other managers"
      ],
      "modelAnswer": "A nontechnical manager succeeds through mutual trust, political shielding, and translating between executive goals and engineering realities — never by dictating technical commands. Hold quarterly alignment reviews centered on **\"Share direction, empower how\"**: state business outcomes clearly and let SAs architect the implementation. Draft a 1-year operational plan with senior SAs providing realistic cost estimates funded in advance, protect professional development budgets (the #1 driver of SA job satisfaction), and anchor a 5-year strategic vision around 3–5 year hardware replacement lifecycles. Finally, establish a clear Single Point of Contact (SPOC) so outside departments cannot bypass prioritization."
    },
    {
      "id": 14,
      "topic": "ch4-6",
      "title": "4.6 — Writing a Job Description & Running Structured SA Interviews Lab",
      "prompt": "Your team lost two SAs (\"People take jobs for money, leave bad managers\"). Design a two-part Job Description vs Job Ad for a senior generalist SA, explain \"Hire Skill vs Hire Person,\" and write both a Follow-Up technical probe (starting from `ping 8.8.8.8` / backups) and a Behavioral question.",
      "rubric": [
        "Separates the 2-part JD (responsibilities + required skills, top priorities first, essential vs desired) from a Job Ad (+ contact info) and references SAGE skill-level benchmarks",
        "Contrasts tactical \"Hire Skill\" vs senior \"Hire Person\" (intelligence, creativity, culture fit; 1 nearly overqualified SA > 2 unmotivated hires) + fast referral hiring",
        "Demonstrates Technical Follow-Up probing (\"why?\" / \"what if?\" after `ping 8.8.8.8` fails/succeeds to test DNS/routing, or backup requirements) and Behavioral questioning (past actions predict future behavior)"
      ],
      "modelAnswer": "Remember that people join for pay but leave bad managers. Draft a sharp two-part Job Description listing Responsibilities and Required Skills (most important first, separating essential from desired, benchmarked via SAGE levels) — and add clear contact details when turning it into a Job Ad. For junior tactical openings, \"Hire Skill\"; for senior SAs, **\"Hire Person\"** (intelligence, ethics, adaptability — 1 nearly overqualified engineer beats 2 unmotivated hires) and move fast on employee referrals. In technical interviews, use the **Follow-Up secret**: ask a baseline question like testing connectivity via `ping 8.8.8.8` or designing a backup script, then keep asking \"why?\" and \"what if DNS fails while IP pings work?\" or \"did you verify requirements/RTO first?\". Pair with Behavioral prompts (\"Tell me about a time an outage conflicted with an executive deadline\") since past actions predict future habits."
    },
    {
      "id": 15,
      "topic": "ch4-7",
      "title": "4.7 — Legally Compliant Termination & Zero-Gap Access Revocation Lab",
      "prompt": "An admin with root access and VPN certificates must be dismissed for just cause. Outline the 5-step SA termination sequence, explain the Philippine Labor Code Art. 297 / DOLE DO 147-15 Twin-Notice Rule, and give exact AD/Linux commands to lock access immediately without deleting audit history.",
      "rubric": [
        "Follows the 5-step process starting with #1 HR policy compliance, exact-moment access revocation on a need-to-know basis, using the new-hire checklist in reverse, and checking all 3 access tiers (Physical/Remote/Service)",
        "Explains the Twin-Notice Rule under PH Labor Code Art. 297 / DOLE DO 147-15 (1st written notice -> hearing/opportunity to explain -> 2nd notice of decision)",
        "Applies \"Disable, do not delete\" via single AD/LDAP directory (`Disable-ADAccount`, `Get-ADUser -Properties MemberOf`, `usermod -L -e 1`, `pkill -KILL -u`), revokes VPN certs, rotates ALL shared admin passwords, and audits checksums/hashes against back doors/logic bombs"
      ],
      "modelAnswer": "Follow the 5-step termination workflow starting #1 with HR and legal policy compliance. In the Philippines, honor the **Twin-Notice Rule** under PH Labor Code Art. 297 and DOLE DO 147-15: issue the 1st written charge notice, grant a meaningful opportunity to be heard/respond, then issue the 2nd notice of termination. Keep termination plans strictly need-to-know and execute access revocation at the **exact moment** the employee is informed, walking all 3 tiers (Physical badges/keys, Remote VPN certs, Service/Server accounts) using the new-hire provisioning checklist in reverse. Follow **\"Disable, do not delete\"** in your central AD/LDAP store (`Get-ADUser alice -Properties MemberOf`, `Disable-ADAccount -Identity alice`; on Linux `usermod -L -e 1 alice` and `pkill -KILL -u alice`), revoke VPN client certificates, change ALL shared root/admin passwords, and audit file checksums/hashes against history to catch back doors or logic bombs."
    }
  ]
};
