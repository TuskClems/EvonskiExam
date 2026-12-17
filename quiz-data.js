// System & Network Administration — Complete Exam Bank, Flashcards, Reviewer & Glossary
// Sources: Chapter 3 Providing Services.pdf (114 pages) & Chapter 4 Management Practices.pdf (88 pages)

const EVONSKI_DATA = {
  meta: {
    title: "System & Network Admin — Ch. 3 & 4",
    subtitle: "190 Questions (MCQ, Mod. T/F, ID, T/F) • 60 Cards • 100 Terms",
    sources: [
      "Chapter 3 Providing Services.pdf (114 pages)",
      "Chapter 4 Management Practices.pdf (88 pages)"
    ]
  },

  topics: [
    { id: "ch3-1", name: "3.1: Service Monitoring", short: "3.1: Monitoring", chapter: "Ch 3" },
    { id: "ch3-2", name: "3.2: Email Service", short: "3.2: Email", chapter: "Ch 3" },
    { id: "ch3-3", name: "3.3: Print Service", short: "3.3: Print", chapter: "Ch 3" },
    { id: "ch3-4", name: "3.4: Data Storage", short: "3.4: Data Storage", chapter: "Ch 3" },
    { id: "ch3-5", name: "3.5: Backup and Restore", short: "3.5: Backup & Restore", chapter: "Ch 3" },
    { id: "ch3-6", name: "3.6: Remote Access Service", short: "3.6: Remote Access", chapter: "Ch 3" },
    { id: "ch3-7", name: "3.7: Software Depot Service", short: "3.7: Software Depot", chapter: "Ch 3" },
    { id: "ch3-8", name: "3.8: Web Services", short: "3.8: Web Services", chapter: "Ch 3" },
    { id: "ch4-1", name: "4.1: Organizational Structures", short: "4.1: Org Structures", chapter: "Ch 4" },
    { id: "ch4-2", name: "4.2: Perception and Visibility", short: "4.2: Perception & Visibility", chapter: "Ch 4" },
    { id: "ch4-3", name: "4.3: Being Happy", short: "4.3: Being Happy", chapter: "Ch 4" },
    { id: "ch4-4", name: "4.4: Guide for Technical Managers", short: "4.4: Tech Managers", chapter: "Ch 4" },
    { id: "ch4-5", name: "4.5: Guide for Nontechnical Managers", short: "4.5: Nontech Managers", chapter: "Ch 4" },
    { id: "ch4-6", name: "4.6: Hiring System Administrators", short: "4.6: Hiring SAs", chapter: "Ch 4" },
    { id: "ch4-7", name: "4.7: Firing System Administrators", short: "4.7: Firing SAs", chapter: "Ch 4" }
  ],

  questions: [
    // ==================== 3.1: SERVICE MONITORING (Q1–Q10) ====================
    {
      id: 1,
      topic: "ch3-1",
      type: "mcq",
      question: "Which maxim from Limoncelli, Hogan & Chalup opens Chapter 3 Lesson 1 (Service Monitoring)?",
      choices: [
        "Nothing deserves the name service until it is monitored.",
        "Always wait for users to report outages first.",
        "Backup speed is more important than restore speed.",
        "Complexity always improves reliability."
      ],
      answer: 0,
      explanation: "Ch. 3 Lesson 1 opens with the maxim: 'Nothing deserves the name service until it is monitored.'"
    },
    {
      id: 2,
      topic: "ch3-1",
      type: "mcq",
      question: "Which of the following is NOT one of the four purposes of monitoring systems?",
      choices: [
        "Detect failures and fix them before customers notice",
        "Identify where a problem really started",
        "Predict trends early and show team achievements",
        "Replace the need for an escalation policy or on-call staff"
      ],
      answer: 3,
      explanation: "Monitoring serves four purposes: (1) Detect and fix, (2) Find the source, (3) Predict and avoid, and (4) Show achievements. It still depends on alerting and escalation to humans."
    },
    {
      id: 3,
      topic: "ch3-1",
      type: "mcq",
      question: "How does Historical Monitoring (§22.1.1) differ from Real-Time Monitoring (§22.1.2)?",
      choices: [
        "Historical monitoring requires zero disk space, while Real-Time monitoring deletes all logs every 5 minutes",
        "Historical monitoring replaces customer service, while Real-Time monitoring replaces backups",
        "Historical monitoring polls at intervals, condenses older data into averages, and supports capacity planning; Real-Time monitoring checks current availability and pushes alerts via traps",
        "Historical monitoring uses UDP 162 traps exclusively, while Real-Time monitoring only stores yearly graphs"
      ],
      answer: 2,
      explanation: "Historical monitoring collects and condenses time-series metrics for capacity planning and trends; Real-Time monitoring polls hosts/ports and receives traps to trigger immediate alerts."
    },
    {
      id: 4,
      topic: "ch3-1",
      type: "mcq",
      question: "In SNMP (Simple Network Management Protocol), which ports are used for Manager-initiated GET/SET polling versus Agent-initiated TRAP alerts?",
      choices: [
        "TCP 25 for GET/SET; TCP 587 for TRAP",
        "UDP 161 for GET/SET; UDP 162 for TRAP",
        "UDP 110 for GET/SET; UDP 143 for TRAP",
        "UDP 161 for TRAP; UDP 162 for GET/SET"
      ],
      answer: 1,
      explanation: "SNMP uses UDP port 161 for manager-initiated GET/SET requests and UDP port 162 for agent-initiated TRAP push notifications."
    },
    {
      id: 5,
      topic: "ch3-1",
      type: "mcq",
      question: "What are the two major security best practices for SNMP highlighted in Lesson 1?",
      choices: [
        "Run SNMP only on desktop printers without passwords",
        "Use SNMPv3 (authentication & encryption) and never leave the default 'public' community string on production devices",
        "Use SNMPv1 everywhere and share the 'public' string with customers",
        "Disable OIDs in the MIB and run traps over unencrypted HTTP"
      ],
      answer: 1,
      explanation: "SNMPv3 adds authentication and encryption, and SNMP community strings act like passwords—never leave 'public' enabled in production."
    },
    {
      id: 6,
      topic: "ch3-1",
      type: "mcq",
      question: "Which command checks whether an SMTP port (port 25) is open on `mail.example.edu`?",
      choices: [
        "nc -zv mail.example.edu 25",
        "snmpget -v2c -c public 10.0.0.1 sysUpTime.0",
        "df -h mail.example.edu",
        "ping -c 4 mail.example.edu"
      ],
      answer: 0,
      explanation: "`nc -zv mail.example.edu 25` tests whether TCP port 25 is open and listening."
    },
    {
      id: 7,
      topic: "ch3-1",
      type: "tf",
      question: "True or False: The alerting mechanism should send email alerts through the very same mail server it monitors so everything stays on one machine.",
      choices: ["True", "False"],
      answer: 1,
      explanation: "False! An alerting mechanism MUST be independent of the systems it monitors—otherwise, when the mail server crashes, no email alert can be delivered."
    },
    {
      id: 8,
      topic: "ch3-1",
      type: "mcq",
      question: "What is the purpose of an Escalation Policy (§22.1.2.3) in service monitoring?",
      choices: [
        "To increase alert noise so staff check every minor warning",
        "To disable SNMP traps during business hours",
        "To automatically format disks after 15 minutes of downtime",
        "To define a written timeline for escalating unresolved alerts (e.g., on-call SA → backup SA after 15 min → team lead after 1 hr → manager & customers after 4 hrs)"
      ],
      answer: 3,
      explanation: "An escalation policy is a written rule specifying how long an issue may persist before escalating from on-call SA to backup SA, team lead, and manager."
    },
    {
      id: 9,
      topic: "ch3-1",
      type: "mcq",
      question: "What are the two critical rules when implementing an Active Monitoring System (§22.1.2.4) that automatically fixes problems?",
      choices: [
        "Delete the monitoring database weekly, and disable escalation",
        "Restart every server on the network once an hour",
        "Log every automated action for human review, and automate only well-understood fixes",
        "Hide automated fixes from logs, and automate experimental fixes first"
      ],
      answer: 2,
      explanation: "Active monitoring must log every action for later human review and automate only well-understood problems (wrong auto-fixes can mask root causes)."
    },
    {
      id: 10,
      topic: "ch3-1",
      type: "mcq",
      question: "What is 'Metamonitoring' (§22.2.7), and why do sites often need it?",
      choices: [
        "Using Prometheus solely for printer toner levels",
        "Replacing end-to-end tests with simple ICMP ping checks",
        "Monitoring the monitoring system itself with a separate check so a dead master monitor does not create false silence",
        "Storing 10 years of raw packet captures on tape"
      ],
      answer: 2,
      explanation: "Metamonitoring watches the monitoring master itself ('If no alert in 3 days, is the monitor dead?'), while local data gatherers help scale polling across campuses."
    },

    // ==================== 3.2: EMAIL SERVICE (Q11–Q20) ====================
    {
      id: 11,
      topic: "ch3-2",
      type: "mcq",
      question: "Which sequence correctly traces how an email travels from sender to recipient (§23.1.4)?",
      choices: [
        "MTA (sender) → MUA (relay) → SMTP 110 → MDA (recipient)",
        "MUA (sender) → MTA (relay/transport) → Spam/Virus Filter → MDA (delivery & store) → MUA (recipient via IMAP/POP3)",
        "MDA (sender) → POP3 → MUA (relay) → DNS → MTA (recipient)",
        "MUA (sender) → SAN → IMAP → SPF → MUA (recipient)"
      ],
      answer: 1,
      explanation: "Sender's MUA submits to an MTA (port 587), MTAs relay via port 25 through spam/virus filters, the MDA delivers to the mailbox store, and the recipient's MUA reads via IMAP or POP3."
    },
    {
      id: 12,
      topic: "ch3-2",
      type: "mcq",
      question: "Which email ports match Server-to-Server Relay, Client Outgoing Submission (STARTTLS), and Secure IMAP respectively?",
      choices: [
        "SMTP 25 (relay), Submission 587 (client outgoing), IMAPS 993 (secure IMAP)",
        "SMTP 110 (relay), Submission 143 (client outgoing), IMAPS 25 (secure IMAP)",
        "SMTP 995 (relay), Submission 465 (IMAP), POP3 587 (relay)",
        "SMTP 161 (relay), Submission 162 (client outgoing), IMAPS 3389"
      ],
      answer: 0,
      explanation: "Port 25 = server-to-server SMTP relay; 587 (STARTTLS) or 465 (implicit TLS) = client submission; 143/993 = IMAP; 110/995 = POP3."
    },
    {
      id: 13,
      topic: "ch3-2",
      type: "mcq",
      question: "How does IMAP differ from POP3 for end users?",
      choices: [
        "IMAP downloads and deletes mail from the server; POP3 keeps everything synced across phones and laptops",
        "IMAP is only for sending mail; POP3 is only for filtering spam",
        "Both protocols use port 25 exclusively",
        "IMAP keeps messages on the server and syncs across multiple devices; POP3 downloads messages to one device and usually removes them from the server"
      ],
      answer: 3,
      explanation: "IMAP (ports 143/993) keeps messages on the server so multiple devices stay in sync; POP3 (ports 110/995) downloads mail to a single device."
    },
    {
      id: 14,
      topic: "ch3-2",
      type: "mcq",
      question: "Which Philippine law must an organization's email privacy policy comply with (overseen by the National Privacy Commission)?",
      choices: [
        "RA 8484 (Access Devices Regulation Act)",
        "RA 9710 (Magna Carta of Women)",
        "RA 4200 (Anti-Wiretapping Act)",
        "RA 10173 (Data Privacy Act of 2012)"
      ],
      answer: 3,
      explanation: "Ch. 3 Lesson 2 cites RA 10173 (Data Privacy Act of 2012), requiring clear email privacy policies acknowledged by every employee."
    },
    {
      id: 15,
      topic: "ch3-2",
      type: "tf",
      question: "True or False: When an employee leaves an organization, their old email address should quickly be reassigned to the next new hire to save namespace entries.",
      choices: ["True", "False"],
      answer: 1,
      explanation: "False! Email namespace best practice (§23.1.2) is to use ONE internal/external namespace, make addresses unique, and NEVER reuse old addresses."
    },
    {
      id: 16,
      topic: "ch3-2",
      type: "mcq",
      question: "Why should email NEVER be delivered directly to desktop machines (§23.1.4)?",
      choices: [
        "Desktops block all DNS MX lookups",
        "Desktops automatically act as open relays",
        "Desktop machines lack reliable backups and uninterrupted power",
        "Desktops cannot run TCP/IP protocols"
      ],
      answer: 2,
      explanation: "Desktop computers lack reliable power and backups; centralizing mail delivery onto dedicated servers improves reliability and keeps the architecture simple."
    },
    {
      id: 17,
      topic: "ch3-2",
      type: "mcq",
      question: "Which three email authentication mechanisms are published as DNS TXT records to prevent domain spoofing?",
      choices: [
        "S/MIME (desktop certs), IMAP (sync), and POP3 (download)",
        "SPF (authorized sending servers), DKIM (cryptographic integrity signature), and DMARC (policy on failure: none, quarantine, reject)",
        "SNMP (polling), RAID (mirroring), and CUPS (spooling)",
        "NFS (file sharing), SMB (Windows share), and iSCSI (block LUNs)"
      ],
      answer: 1,
      explanation: "SPF (RFC 7208), DKIM (RFC 6376), and DMARC (RFC 7489) work together as DNS TXT records to verify authorized senders, message integrity, and enforcement policy."
    },
    {
      id: 18,
      topic: "ch3-2",
      type: "mcq",
      question: "What is the recommended DMARC rollout best practice before enforcing `p=quarantine` or `p=reject`?",
      choices: [
        "Start DMARC with `p=none`, review aggregate reports, and then tighten the policy",
        "Immediately set `p=reject` without checking SPF or DKIM",
        "Delete the domain's MX records first",
        "Configure an open SMTP relay for testing"
      ],
      answer: 0,
      explanation: "Starting DMARC with `p=none` allows administrators to monitor reports (`rua=`) and fix legitimate senders before enforcing `quarantine` or `reject`."
    },
    {
      id: 19,
      topic: "ch3-2",
      type: "mcq",
      question: "Which DNS record type tells external mail servers which host receives incoming mail for your domain?",
      choices: [
        "MX record",
        "PTR record",
        "CNAME record",
        "SRV record"
      ],
      answer: 0,
      explanation: "MX (Mail Exchanger) records tell the world which mail server(s) receive email for a domain (and multiple MX records provide redundancy)."
    },
    {
      id: 20,
      topic: "ch3-2",
      type: "tf",
      question: "True or False: Running an open SMTP relay on an Internet-facing mail server helps reliability and is encouraged for large organizations.",
      choices: ["True", "False"],
      answer: 1,
      explanation: "False! Internet-facing relays are major attack targets—administrators must patch them and NEVER run an open relay (which spammers abuse)."
    },

    // ==================== 3.3: PRINT SERVICE (Q21–Q30) ====================
    {
      id: 21,
      topic: "ch3-3",
      type: "mcq",
      question: "What is the main trade-off between Decentralized printing (a printer on every desk) and Centralized printing (shared floor/hallway printers)?",
      choices: [
        "Decentralized is cheaper per page; Centralized requires every user to buy their own toner",
        "Decentralized requires a central spooler; Centralized uses peer-to-peer USB cables",
        "Both have identical hardware and maintenance costs",
        "Decentralized is convenient for users but very expensive with many supplies/models; Centralized lowers cost per page and simplifies maintenance/monitoring, though users walk farther"
      ],
      answer: 3,
      explanation: "Centralized shared printers reduce cost per page, supplies variety, and support overhead, while decentralized desk printers maximize convenience at high cost."
    },
    {
      id: 22,
      topic: "ch3-3",
      type: "mcq",
      question: "Which SIX elements belong in a Print Architecture Policy (§24.1.2)?",
      choices: [
        "RAID 0, RAID 1, RAID 5, RAID 6, RAID 10, and Hot Spare",
        "Request, Evaluate, Package, Publish, Announce, and Retire",
        "Centralization, Spooling, Maintenance, Accounting, Supplies, and Standards",
        "SPF, DKIM, DMARC, MX, IMAP, and POP3"
      ],
      answer: 2,
      explanation: "Print Architecture Policy covers six elements: Centralization, Spooling, Maintenance, Accounting, Supplies, and Standards."
    },
    {
      id: 23,
      topic: "ch3-3",
      type: "mcq",
      question: "How does a 'Central Funnel' print architecture improve on 'Peer-to-Peer' printing, and what is its main weak point?",
      choices: [
        "Peer-to-Peer makes tracking rogue jobs easy, while Central Funnel cannot count pages",
        "Central Funnel routes jobs through a print server for single-point driver updates, quotas/billing, and smart routing; its weak point is a single point of failure, mitigated by a second spooler",
        "Peer-to-Peer supports quotas and smart routing, while Central Funnel updates every desktop driver manually",
        "Central Funnel eliminates print servers completely, while Peer-to-Peer requires two spoolers"
      ],
      answer: 1,
      explanation: "Central Funnel uses a print server (spooler) for centralized driver management, accounting/quotas, and smart routing, adding a second spooler to remove the single point of failure."
    },
    {
      id: 24,
      topic: "ch3-3",
      type: "mcq",
      question: "In the CUPS lab command `sudo lpadmin -p LAB-PRN1 -E -v ipp://192.168.1.50/ipp/print -m everywhere`, what does `-m everywhere` do?",
      choices: [
        "Forces single-sided printing on every tray",
        "Uses IPP Everywhere (driverless printing), avoiding vendor-specific drivers for modern printers",
        "Installs the printer on every Windows workstation over SMB",
        "Deletes all queued print jobs across the campus"
      ],
      answer: 1,
      explanation: "`-m everywhere` configures CUPS with IPP Everywhere so modern printers work without vendor-specific driver files."
    },
    {
      id: 25,
      topic: "ch3-3",
      type: "mcq",
      question: "Which command lists printers in Linux CUPS, and which PowerShell cmdlet adds a shared print-server printer on Windows?",
      choices: [
        "`lpstat -p` on Linux; `Add-Printer -ConnectionName \"\\\\printsrv\\LAB-PRN1\"` on Windows",
        "`cancel -a` on Linux; `Get-Volume` on Windows",
        "`lsblk` on Linux; `Disable-ADAccount` on Windows",
        "`nc -zv` on Linux; `wbadmin` on Windows"
      ],
      answer: 0,
      explanation: "`lpstat -p` lists CUPS printers (`lp -d` prints, `cancel -a` clears queue), and `Add-Printer -ConnectionName` connects Windows clients."
    },
    {
      id: 26,
      topic: "ch3-3",
      type: "tf",
      question: "True or False: Physically labeling every printer with its network name on the printer itself is part of good customer documentation.",
      choices: ["True", "False"],
      answer: 0,
      explanation: "True! Lesson 3 (§24.1.4) recommends documenting how to print, where printers are, and physically labeling each printer with its name."
    },
    {
      id: 27,
      topic: "ch3-3",
      type: "mcq",
      question: "Which protocol is commonly used to monitor printer status (paper, toner, jams, and errors)?",
      choices: [
        "POP3",
        "iSCSI",
        "SSH",
        "SNMP"
      ],
      answer: 3,
      explanation: "Printers are commonly monitored via SNMP for paper, toner levels, jams, and hardware errors."
    },
    {
      id: 28,
      topic: "ch3-3",
      type: "mcq",
      question: "What environmental and safety practices are recommended for print services (§24.1.6, §24.2)?",
      choices: [
        "Disable print preview so pages print faster",
        "Leave confidential grade sheets on shared hallway trays",
        "Default to duplex (double-sided) printing, recycle toxic toner cartridges, and shred confidential printouts (grades, passwords, personal data)",
        "Throw empty toner cartridges in regular trash and default to single-sided color printing"
      ],
      answer: 2,
      explanation: "Lesson 3 stresses duplex defaults, print preview, recycling toxic toner cartridges ('A page not printed is best'), and shredding confidential output."
    },
    {
      id: 29,
      topic: "ch3-3",
      type: "mcq",
      question: "Why should trained clerical staff—rather than random end users—refill paper/toner and clear jams (§24.2)?",
      choices: [
        "Clerical staff rewrite CUPS source code during refills",
        "Only clerical staff can see printer labels",
        "Trained staff handle supplies safely and avoid damaging internal printer parts",
        "End users are forbidden from picking up their own printed pages"
      ],
      answer: 2,
      explanation: "Dedicated clerical support prevents broken parts and messy toner spills caused by untrained users."
    },
    {
      id: 30,
      topic: "ch3-3",
      type: "tf",
      question: "True or False: Printer abuse (such as printing personal books on office printers) should be addressed purely with technical locks, because policy and peer pressure never help.",
      choices: ["True", "False"],
      answer: 1,
      explanation: "False! Lesson 3 (§24.2) explicitly notes: 'Address printer abuse with policy and peer pressure — technology alone cannot solve social problems.'"
    },

    // ==================== 3.4: DATA STORAGE (Q31–Q40) ====================
    {
      id: 31,
      topic: "ch3-4",
      type: "mcq",
      question: "Which statement accurately differentiates DAS, NAS, and SAN (§25.1.1)?",
      choices: [
        "NAS uses iSCSI block storage exclusively, while SAN uses NFS file shares",
        "DAS connects directly to one server by cable; NAS shares files/folders over a normal LAN via NFS or SMB/CIFS; SAN provides block storage (LUNs) over a dedicated high-speed network via Fibre Channel or iSCSI",
        "DAS uses Fibre Channel across campuses; NAS provides raw unformatted LUNs; SAN shares home folders over Wi-Fi",
        "DAS is cloud-only; NAS is USB thumb drives; SAN is a print spooler"
      ],
      answer: 1,
      explanation: "DAS = direct cable to one server; NAS = file server over LAN (NFS/SMB); SAN = dedicated low-latency storage network delivering raw block LUNs (Fibre Channel/iSCSI)."
    },
    {
      id: 32,
      topic: "ch3-4",
      type: "mcq",
      question: "Which RAID level matches the phrase 'RAID 0 gives zero help' and why?",
      choices: [
        "RAID 0 (striping), because it has no redundancy—if a single disk dies, the entire striped dataset is lost",
        "RAID 1 (mirroring), because it loses half the disks' usable capacity",
        "RAID 6 (double parity), because it only survives zero failures",
        "RAID 10 (mirrored stripes), because it is the slowest level"
      ],
      answer: 0,
      explanation: "RAID 0 stripes data for speed with zero fault tolerance: losing one disk destroys the entire volume."
    },
    {
      id: 33,
      topic: "ch3-4",
      type: "mcq",
      question: "Compare RAID 1, RAID 5, RAID 6, and RAID 10:",
      choices: [
        "RAID 1 survives 2 disk failures; RAID 5 uses 2 disks; RAID 6 is striping without parity; RAID 10 is the cheapest",
        "RAID 5 has faster writes than RAID 0; RAID 10 survives zero failures; RAID 1 uses distributed parity",
        "RAID 6 uses 1 disk; RAID 10 is identical to RAID 0",
        "RAID 1 mirrors 2 disks (50% overhead); RAID 5 uses distributed parity (min 3 disks, survives 1 failure); RAID 6 uses double parity (survives 2 failures); RAID 10 uses mirrored stripes (min 4 disks, best reliability, most expensive)"
      ],
      answer: 3,
      explanation: "Table 25.1 & §25.1.1.2: RAID 1 = mirroring; RAID 5 = single distributed parity (min 3 disks); RAID 6 = double parity (2 failures); RAID 10 = mirrored stripes (min 4 disks, best reliability, highest cost)."
    },
    {
      id: 34,
      topic: "ch3-4",
      type: "tf",
      question: "True or False: Configuring RAID 10 or RAID 6 eliminates the need for backups because RAID protects against accidental deletion, ransomware, and fire.",
      choices: ["True", "False"],
      answer: 1,
      explanation: "False! RAID is NOT a backup—it only protects against physical disk failure, NOT accidental deletion, malware/ransomware, fire, or theft."
    },
    {
      id: 35,
      topic: "ch3-4",
      type: "mcq",
      question: "What is a 'hot spare' in a RAID array?",
      choices: [
        "A cloud backup copy kept in another city",
        "A heated server rack cooling fan",
        "A second network card used only for printing",
        "An extra unused disk already installed that automatically takes over and rebuilds when an active disk fails"
      ],
      answer: 3,
      explanation: "A hot spare sits idle inside the array and automatically begins rebuilding as soon as an active drive fails."
    },
    {
      id: 36,
      topic: "ch3-4",
      type: "mcq",
      question: "In the five steps to manage storage (§25.1.2), what should SAs do FIRST when assessing needs?",
      choices: [
        "Delete old user files without notice to free space",
        "Move all databases onto desktop hard drives",
        "Talk to each department first about their needs, THEN measure current usage",
        "Buy the cheapest NAS boxes before asking anyone"
      ],
      answer: 2,
      explanation: "Step 1 of managing storage (§25.1.2): Talk to each department first about needs, THEN measure current usage."
    },
    {
      id: 37,
      topic: "ch3-4",
      type: "mcq",
      question: "Why does Lesson 4 warn that 'with 8 drives, a failure is 8 times as likely'?",
      choices: [
        "Eight drives reduce storage capacity below a single drive",
        "Every additional drive multiplies the chance that at least one drive will fail, making monitoring, spares, and backups essential",
        "Having 8 drives disables all filesystems like ext4 and NTFS",
        "RAID controllers overheat whenever more than 2 drives are connected"
      ],
      answer: 1,
      explanation: "Disks fail eventually; increasing drive count increases aggregate failure probability, underscoring the need for RAID, spares, monitoring, and backups."
    },
    {
      id: 38,
      topic: "ch3-4",
      type: "mcq",
      question: "Which Linux command creates a RAID 1 software array `/dev/md0` from `/dev/sdb` and `/dev/sdc`, and which file watches its rebuild progress?",
      choices: [
        "`mdadm --create /dev/md0 --level=1 --raid-devices=2 /dev/sdb /dev/sdc` and `/proc/mdstat`",
        "`mkfs.ext4 /dev/sdb` and `/etc/ssh/sshd_config`",
        "`df -h` and `/var/log/mail`",
        "`lsblk` and `/sw/bin`"
      ],
      answer: 0,
      explanation: "`mdadm --create ... --level=1` builds the RAID 1 device, and `cat /proc/mdstat` monitors synchronization status."
    },
    {
      id: 39,
      topic: "ch3-4",
      type: "mcq",
      question: "What is the 'access density gap' (§25.2)?",
      choices: [
        "Disk capacity grows 40–60% per year while disk access speed improves much more slowly",
        "SAN switches cost 50% less than desktop SSDs",
        "Users delete 40–60% of their emails every semester",
        "Network cables lose half their bandwidth every year"
      ],
      answer: 0,
      explanation: "Disk capacity expands 40–60% annually, far outpacing improvements in rotational/access speed (creating performance bottlenecks on high-capacity drives)."
    },
    {
      id: 40,
      topic: "ch3-4",
      type: "mcq",
      question: "What does Continuous Data Protection (CDP) provide (§25.2)?",
      choices: [
        "Automatically shrinks PDF files before printing",
        "Blocks spam emails before they reach an MTA",
        "Encrypts SNMPv1 community strings",
        "Records every storage change so data can be rolled back to any exact point in time"
      ],
      answer: 3,
      explanation: "CDP captures every write/change continuously, enabling point-in-time recovery to virtually any second."
    },

    // ==================== 3.5: BACKUP AND RESTORE (Q41–Q50) ====================
    {
      id: 41,
      topic: "ch3-5",
      type: "mcq",
      question: "According to Lesson 5 (Ch. 26), what is the true goal of a backup system?",
      choices: [
        "Keeping backups exclusively on the same disk as production data",
        "Running manual copies only after a server crashes",
        "The RESTORE—design the system starting from the restores you need",
        "Writing as many tapes per week as possible"
      ],
      answer: 2,
      explanation: "'The goal is the RESTORE. Backups are a necessary evil. Design the system by starting from the restores you need.'"
    },
    {
      id: 42,
      topic: "ch3-5",
      type: "mcq",
      question: "What are the THREE primary reasons for restores (§26.1.1–26.1.2)?",
      choices: [
        "Hiring SAs, firing SAs, and quarterly staff meetings",
        "Accidental deletion, disk failure, and archival (legal/finance)",
        "Faster printing, lower electricity bills, and software licensing",
        "Email spam filtering, SNMP polling, and DNS routing"
      ],
      answer: 1,
      explanation: "The three reasons for restores are (1) accidental deletion, (2) disk failure, and (3) archival needs (e.g., quarterly/yearly legal/financial snapshots)."
    },
    {
      id: 43,
      topic: "ch3-5",
      type: "mcq",
      question: "In NIST SP 800-34 Rev. 1, how do RPO and RTO differ?",
      choices: [
        "Both terms measure network latency on a SAN",
        "RPO (Recovery Point Objective) = maximum acceptable age/amount of data lost; RTO (Recovery Time Objective) = maximum acceptable downtime before service is restored",
        "RPO = maximum downtime allowed; RTO = maximum tape capacity",
        "RPO = speed of a full backup; RTO = number of offsite copies"
      ],
      answer: 1,
      explanation: "Timeline: [Last good backup] <--- RPO ---> [Disaster] <--- RTO ---> [Service restored]. RPO governs data loss; RTO governs recovery duration."
    },
    {
      id: 44,
      topic: "ch3-5",
      type: "mcq",
      question: "Compare Full, Incremental, and Differential backups on restore speed and required media:",
      choices: [
        "Full: fastest restore (last full only); Incremental: slowest restore (last full + EVERY incremental since); Differential: medium restore (last full + latest differential only)",
        "Incremental: fastest restore (only latest incremental needed); Full: slowest restore; Differential: needs every daily backup",
        "Differential: needs only itself without a full backup; Incremental: uses the most storage",
        "Full and Incremental take identical backup time and storage"
      ],
      answer: 0,
      explanation: "Full restores fastest from 1 set; Incremental backs up fastest/smallest but restores slowest (needs full + every incremental); Differential needs full + only the latest differential."
    },
    {
      id: 45,
      topic: "ch3-5",
      type: "mcq",
      question: "In the textbook's backup cycle example (4 GB partition, 5% daily change, full Friday + incrementals Sun–Thu), why shouldn't incrementals run indefinitely without another full backup?",
      choices: [
        "Tape drives stop accepting writes after 7 days",
        "Differential backups overwrite the operating system on day 11",
        "Cron jobs cannot run more than once a month",
        "By day 11, cumulative daily incrementals would exceed the size of a fresh full backup (and restores grow dangerously long)"
      ],
      answer: 3,
      explanation: "Table 26.1 shows a 7-day cycle uses 49 GB vs. 168 GB for daily fulls, and by day 11 cumulative incrementals would exceed a new full backup."
    },
    {
      id: 46,
      topic: "ch3-5",
      type: "mcq",
      question: "What is the CISA '3-2-1 Backup Rule' (and its modern ransomware addition)?",
      choices: [
        "3 full backups per hour, 2 local USB drives, 1 email attachment",
        "3 RAID levels, 2 network cards, 1 UPS",
        "3 copies of data, on 2 different media types, with 1 copy offsite—plus an offline or immutable copy for ransomware resilience",
        "3 servers, 2 admins, 1 password shared on a whiteboard"
      ],
      answer: 2,
      explanation: "3-2-1 = 3 copies (1 primary + 2 backups), 2 media types, 1 offsite, plus an offline/immutable copy to survive ransomware."
    },
    {
      id: 47,
      topic: "ch3-5",
      type: "mcq",
      question: "Why must backups be secured as strictly as production servers and requesters verified before restoring (§26.1.8)?",
      choices: [
        "Verification speeds up `tar` compression",
        "End users prefer public read access to all backup tapes",
        "Backups hold all organizational data—an unauthorized restore or stolen backup leaks confidential information",
        "Production servers do not contain user data"
      ],
      answer: 2,
      explanation: "Restored files may be confidential, and backups contain all enterprise data, so access control and requester verification are mandatory."
    },
    {
      id: 48,
      topic: "ch3-5",
      type: "mcq",
      question: "What does the crontab line `0 23 * * 5 /usr/local/bin/backup-home.sh` do?",
      choices: [
        "Restores `/home` automatically every Sunday at midnight",
        "Runs the backup script every Friday at 11:00 PM (23:00)",
        "Runs the backup script at 5:00 AM on the 23rd of every month",
        "Runs the backup script every 23 minutes on weekdays"
      ],
      answer: 1,
      explanation: "Cron fields: minute `0`, hour `23` (11 PM), any day-of-month `*`, any month `*`, day-of-week `5` (Friday)."
    },
    {
      id: 49,
      topic: "ch3-5",
      type: "tf",
      question: "True or False: Performing periodic 'fire drills'—restoring a random file to a separate folder—proves the backup system actually works before a real disaster hits.",
      choices: ["True", "False"],
      answer: 0,
      explanation: "True! Untested backups are a major risk; fire drills verify media integrity, inventory accuracy, and restore procedures."
    },
    {
      id: 50,
      topic: "ch3-5",
      type: "mcq",
      question: "How should live databases be backed up (§26.2)?",
      choices: [
        "Using the database's own native backup tools or consistent snapshots rather than copying open raw files blindly",
        "Simply running `cp` while users are actively writing transactions",
        "Turning off RAID 1 before every backup",
        "Emailing the `.db` file to all customers"
      ],
      answer: 0,
      explanation: "Databases hold open, changing transactions in memory/logs, so use the database's native backup utilities or atomic snapshots."
    },

    // ==================== 3.6: REMOTE ACCESS SERVICE (Q51–Q60) ====================
    {
      id: 51,
      topic: "ch3-6",
      type: "mcq",
      question: "Why must the SA team proactively provide a managed remote access service (§27.1)?",
      choices: [
        "Because remote access completely replaces internal LANs",
        "Because remote users never need technical support",
        "To let external vendors manage all user passwords",
        "If SAs don't provide remote access, customers will build their own, which will be less secure and less managed"
      ],
      answer: 3,
      explanation: "Core maxim of Lesson 6: if SAs don't offer a secure, managed remote access option, users invent insecure workarounds (shadow IT)."
    },
    {
      id: 52,
      topic: "ch3-6",
      type: "tf",
      question: "True or False: SAs should deploy VPN technology first and write the Remote Access Policy only after users ask for rules.",
      choices: ["True", "False"],
      answer: 1,
      explanation: "False! 'Policy first, technology second' (§27.1.2): the Remote Access Policy must be written and agreed to BEFORE granting remote access."
    },
    {
      id: 53,
      topic: "ch3-6",
      type: "mcq",
      question: "Which FOUR types of remote access solutions are defined in NIST SP 800-46 Rev. 2?",
      choices: [
        "SNMP, SMTP, IMAP, and POP3",
        "DAS, NAS, SAN, and CDP",
        "Full, Incremental, Differential, and Archival",
        "Tunneling (VPN), Portals, Remote desktop (RDP/VNC), and Direct application access (e.g., webmail over HTTPS)"
      ],
      answer: 3,
      explanation: "NIST SP 800-46 Rev. 2 categorizes remote access into Tunneling (VPN), Portals, Remote desktop, and Direct application access."
    },
    {
      id: 54,
      topic: "ch3-6",
      type: "mcq",
      question: "When outsourcing remote connectivity to an ISP/provider, which component must an organization NEVER outsource (§27.1.5)?",
      choices: [
        "Regional Wi-Fi/cellular transport",
        "Physical fiber cabling",
        "Authentication — always keep authentication in-house",
        "Internet bandwidth provisioning"
      ],
      answer: 2,
      explanation: "CRITICAL RULE (§27.1.5): You may outsource access transport, but NEVER outsource authentication—keep central authentication in-house for auditing and instant revocation."
    },
    {
      id: 55,
      topic: "ch3-6",
      type: "mcq",
      question: "Trace the correct path of a secure corporate VPN connection (§27.1.6–27.1.7):",
      choices: [
        "Internal server → ISP open relay → remote client's local printer",
        "Remote VPN client → encrypted tunnel over Internet → VPN gateway/firewall → gateway checks login + MFA against central auth server → allowed traffic reaches internal servers",
        "Remote browser → unencrypted HTTP → internal database → central auth server → ISP router",
        "Remote client → exposed port 3389 RDP directly on internal PC → external firewall"
      ],
      answer: 1,
      explanation: "Traffic travels in an encrypted tunnel to the perimeter VPN gateway, which verifies login + MFA via the central authentication server before permitting internal access."
    },
    {
      id: 56,
      topic: "ch3-6",
      type: "mcq",
      question: "What is the 'perimeter bridging' risk in remote access (§27.1.7)?",
      choices: [
        "A misconfigured remote host (connected to both the Internet and internal network) can accidentally bridge attackers directly inside the perimeter",
        "Using a second print spooler slows down Wi-Fi",
        "Using SSH key pairs locks out local console users",
        "Enabling MFA increases VPN tunnel encryption overhead"
      ],
      answer: 0,
      explanation: "Protect the perimeter: a misconfigured or dual-homed remote host can bridge the internal network directly to the open Internet."
    },
    {
      id: 57,
      topic: "ch3-6",
      type: "mcq",
      question: "In `/etc/ssh/sshd_config`, what do `PasswordAuthentication no` and `PermitRootLogin no` enforce?",
      choices: [
        "Disable password-based SSH logins (requiring SSH keys like Ed25519) and block direct root logins over SSH",
        "Allow everyone to log in as root without passwords",
        "Open TCP port 3389 directly to the public Internet",
        "Enable Telnet fallback on port 23"
      ],
      answer: 0,
      explanation: "Hardening SSH disables password guessing and direct root login, relying on key-based authentication (`ssh-keygen -t ed25519`) and non-root accounts."
    },
    {
      id: 58,
      topic: "ch3-6",
      type: "tf",
      question: "True or False: Windows Remote Desktop (RDP, port 3389) should never be exposed directly to the Internet; it should only be reachable via VPN or trusted networks.",
      choices: ["True", "False"],
      answer: 0,
      explanation: "True! Exposing port 3389 directly to the Internet is a classic breach vector; restrict RDP and SSH behind VPN/trusted networks with MFA."
    },
    {
      id: 59,
      topic: "ch3-6",
      type: "mcq",
      question: "Why should all remote access methods share ONE central authentication database (§27.1.6)?",
      choices: [
        "It allows employees to reuse former staff email addresses",
        "It removes the need for a VPN gateway",
        "It lets users install unauthorized software",
        "It simplifies auditing, enforces consistent MFA, and gives one place to disable access immediately when someone leaves"
      ],
      answer: 3,
      explanation: "A single central auth DB (e.g., AD/LDAP) enables uniform access control, auditing, MFA, and instant revocation on termination."
    },
    {
      id: 60,
      topic: "ch3-6",
      type: "mcq",
      question: "Why should an organization limit the number of remote access technologies it supports (§27.2)?",
      choices: [
        "Because VPN gateways can only hold 10 accounts",
        "To prevent staff from working from home",
        "Supporting too many different technologies drives up support complexity and costs",
        "Because NIST SP 800-46 limits companies to one remote user"
      ],
      answer: 2,
      explanation: "Standardizing on a small, well-supported set of remote access technologies controls support costs and improves security."
    },

    // ==================== 3.7: SOFTWARE DEPOT SERVICE (Q61–Q70) ====================
    {
      id: 61,
      topic: "ch3-7",
      type: "mcq",
      question: "What is a Software Depot (§28.1.1), and how does it benefit an organization?",
      choices: [
        "A public torrent mirror for unlicensed commercial games",
        "A central library of approved, tested software that avoids duplicate effort, saves bandwidth, keeps versions consistent, tracks licenses, provides a trusted source, and speeds new-machine setup",
        "A physical storeroom for broken keyboards and old CRT monitors",
        "A mail relay that filters spam from external senders"
      ],
      answer: 1,
      explanation: "A software depot finds, packages, tests, and distributes approved software centrally—saving effort/bandwidth and ensuring consistency, license compliance, and security."
    },
    {
      id: 62,
      topic: "ch3-7",
      type: "mcq",
      question: "Why must a Software Depot Policy strictly restrict who may contribute packages (§28.1.3)?",
      choices: [
        "To stop Group Policy from installing `.MSI` files",
        "Otherwise an attacker or careless user could plant a Trojan horse under a familiar program name",
        "Because only two packages can ever be stored in one directory",
        "So users are forced to compile every app from source"
      ],
      answer: 1,
      explanation: "Strict contributor control prevents malicious packages (Trojan horses) or untested software from poisoning the trusted depot."
    },
    {
      id: 63,
      topic: "ch3-7",
      type: "mcq",
      question: "What is the correct 5-step process for adding software to a depot (§28.1.4–28.1.5)?",
      choices: [
        "Request → Evaluate (licensing/security/need) → Package & test → Publish (with version) → Announce & document",
        "Publish → Announce → Request → Delete old versions → Test in production",
        "Download from random site → Email `.EXE` → Bypass testing → Grant admin rights",
        "Install on CEO's PC → Copy to USB → Rename symlink → Archive tape"
      ],
      answer: 0,
      explanation: "The 5-step depot workflow is: (1) Request, (2) Evaluate, (3) Package & test, (4) Publish, and (5) Announce."
    },
    {
      id: 64,
      topic: "ch3-7",
      type: "mcq",
      question: "How does a classic UNIX/Linux Software Depot differ from a Windows Software Depot (§28.1.6)?",
      choices: [
        "UNIX/Linux uses `.MSI` packages via Group Policy; Windows runs apps directly from `/sw/bin` symlinks",
        "UNIX/Linux cannot run two versions of a tool side-by-side; Windows relies strictly on symlinks",
        "Both platforms only support manual CD-ROM installation",
        "UNIX/Linux depots run software directly from versioned network directories using symlinks (e.g., `/sw/bin`); Windows depots store `.MSI`/`.EXE` installers pushed/installed locally onto each PC"
      ],
      answer: 3,
      explanation: "UNIX/Linux depots execute directly from versioned directories via symlinks (`PATH`), while Windows depots host installers installed locally (often via AD Group Policy)."
    },
    {
      id: 65,
      topic: "ch3-7",
      type: "mcq",
      question: "In a UNIX/Linux depot, what does `ln -sfn ../perl-5.10.0/bin/perl /sw/bin/perl` accomplish?",
      choices: [
        "Deletes all earlier versions of Perl permanently",
        "Creates an Apache virtual host configuration",
        "Switches the default version (or rolls back) cleanly by updating the symbolic link in `/sw/bin` while keeping multiple versions side-by-side",
        "Formats `/sw/bin` as an ext4 RAID array"
      ],
      answer: 2,
      explanation: "Updating the symlink changes the default version or rolls back instantly without breaking users who invoke a specific versioned directory."
    },
    {
      id: 66,
      topic: "ch3-7",
      type: "mcq",
      question: "Which command-line tools manage modern software packages on Ubuntu/Debian Linux, RHEL/Fedora Linux, and Windows respectively?",
      choices: [
        "`nc` (Ubuntu), `dig` (RHEL), and `mstsc` (Windows)",
        "`a2ensite` (Ubuntu), `cron` (RHEL), and `tar` (Windows)",
        "`apt` (Ubuntu/Debian), `dnf`/`yum` (RHEL/Fedora), and `winget` (Windows)",
        "`mdadm` (Ubuntu), `wbadmin` (RHEL), and `lpstat` (Windows)"
      ],
      answer: 2,
      explanation: "Modern depot tools: `apt` on Debian/Ubuntu, `dnf`/`yum` on RHEL/Fedora, and `winget` (plus AD Group Policy `.MSI` deployment) on Windows."
    },
    {
      id: 67,
      topic: "ch3-7",
      type: "tf",
      question: "True or False: Active Directory Group Policy Software Installation requires `.MSI` packages hosted on a network share (e.g., `\\\\fileserver\\depot\\app.msi`) readable by domain computers.",
      choices: ["True", "False"],
      answer: 0,
      explanation: "True! AD Group Policy deploys `.MSI` packages via a UNC share path readable by the target computer accounts."
    },
    {
      id: 68,
      topic: "ch3-7",
      type: "mcq",
      question: "Why might users need multiple versions of the same software tool in a depot at the same time (§28.1.2)?",
      choices: [
        "Because Windows `.MSI` installers cannot overwrite older files",
        "During migrations or coursework when different projects/scripts depend on older and newer compiler or runtime versions simultaneously",
        "Because every PC can only execute software from a different subnet",
        "To intentionally cause version conflicts across labs"
      ],
      answer: 1,
      explanation: "Users often need side-by-side versions (e.g., two compilers or runtimes) while migrating code without breaking existing work."
    },
    {
      id: 69,
      topic: "ch3-7",
      type: "mcq",
      question: "In 'The Icing' (§28.2), how can an administrator handle host-specific config files or slow network links for popular depot packages?",
      choices: [
        "Symlink a config file to a local per-host file, and replicate popular packages locally to local disks for speed",
        "Force every host in the building to share one read-only IP address",
        "Remove all commercial license servers",
        "Disable caching and download from the Internet on every launch"
      ],
      answer: 0,
      explanation: "Host-specific configs can symlink to a local file, and popular packages can be replicated onto local disks for faster access."
    },
    {
      id: 70,
      topic: "ch3-7",
      type: "tf",
      question: "True or False: When setting up a software depot, administrators should skip talking to customers and guess which packages are needed.",
      choices: ["True", "False"],
      answer: 1,
      explanation: "False! Lesson 7 (§28.1.2) emphasizes: 'Ask the customers before building' to identify needed tools, versions, and OS requirements."
    },

    // ==================== 3.8: WEB SERVICES (Q71–Q80) ====================
    {
      id: 71,
      topic: "ch3-8",
      type: "mcq",
      question: "Which sequence shows what happens when a user enters a URL in a browser (§29.1.1, §29.1.4)?",
      choices: [
        "Browser → Database → DNS server → Print spooler → Web server",
        "Application → DNS server → Browser → Mail relay → Firewall",
        "Web server → Browser → iSCSI LUN → Application",
        "Browser → DNS server (resolves name to IP) → Web server (receives HTTPS request) → Application (runs code) → Database (returns data; page assembled and sent back)"
      ],
      answer: 3,
      explanation: "DNS resolves the domain name to an IP, the web server accepts the HTTP/HTTPS request, hands dynamic work to the app, which queries the database and returns the assembled page."
    },
    {
      id: 72,
      topic: "ch3-8",
      type: "mcq",
      question: "How does the role of a 'Webmaster' differ from a 'Web System Administrator' (§29.1.2)?",
      choices: [
        "The Webmaster patches the Linux kernel; the Web SA writes marketing articles and approves photos",
        "The Webmaster manages DNS and RAID; the Web SA edits HTML typos",
        "Both roles are identical and must be performed by the same person",
        "The Webmaster manages site CONTENT and policy (like a newspaper editor); the Web SA manages the MACHINERY (servers, security, scaling, monitoring) and must not be a content bottleneck"
      ],
      answer: 3,
      explanation: "'SAs run the machinery; content owners run the content.' SAs should never become a bottleneck for routine content updates."
    },
    {
      id: 73,
      topic: "ch3-8",
      type: "mcq",
      question: "In Apache, what allows hosting multiple domain names on one server, and what is the Windows IIS equivalent?",
      choices: [
        "DMARC TXT records in Apache; 'Group Policy' in IIS",
        "Symbolic links in `/sw/bin` in Apache; 'wbadmin' in IIS",
        "Name-based virtual hosting (`<VirtualHost *:80>` + `ServerName`) in Apache; 'Site bindings' in Windows IIS",
        "IP-only RAID striping in Apache; 'Storage Spaces' in IIS"
      ],
      answer: 2,
      explanation: "Apache uses Name-based VirtualHosts (`a2ensite`, `apache2ctl configtest`, `systemctl reload apache2`); IIS uses Site bindings."
    },
    {
      id: 74,
      topic: "ch3-8",
      type: "mcq",
      question: "Which web-specific metrics should be monitored beyond basic ping checks (§29.1.5)?",
      choices: [
        "Only workstation mouse clicks",
        "HTTP error codes (404, 500), page response time, request volume, TLS certificate expiry dates, and disk space for logs",
        "Only toner levels and paper tray capacity",
        "Only POP3 download sizes"
      ],
      answer: 1,
      explanation: "Web monitoring tracks HTTP 404/500 errors, page latency, request rates, TLS cert expiration dates, and log disk usage."
    },
    {
      id: 75,
      topic: "ch3-8",
      type: "mcq",
      question: "In Limoncelli's Chapter 29 framing, how do Horizontal Scaling and Vertical Scaling differ for web services (§29.1.6)?",
      choices: [
        "Horizontal scaling replicates identical web servers behind round-robin DNS or a load balancer (requiring shared session handling); Vertical scaling separates the web, application, and database layers onto specialized tiers",
        "Horizontal scaling separates web/app/DB layers; Vertical scaling adds more identical front-end servers",
        "Horizontal scaling uses one big server; Vertical scaling uses one static HTML file",
        "Neither approach requires managing session data"
      ],
      answer: 0,
      explanation: "Ch. 29 specifically defines Horizontal = replicating identical servers (load balancer/round-robin DNS, shared sessions) and Vertical = separating layers (web, app, database)."
    },
    {
      id: 76,
      topic: "ch3-8",
      type: "mcq",
      question: "In the OWASP Top 10:2025 web application security risks (Page 109), what are A01, A02, and A03?",
      choices: [
        "A01: Broken Access Control; A02: Security Misconfiguration; A03: Software Supply Chain Failures",
        "A01: Injection; A02: Broken Auth; A03: Hardware Failure",
        "A01: Spam Relay; A02: Tape Loss; A03: Printer Jam",
        "A01: XSS only; A02: DNS Timeout; A03: RAID 0"
      ],
      answer: 0,
      explanation: "OWASP Top 10:2025 begins with A01 Broken Access Control, A02 Security Misconfiguration, A03 Software Supply Chain Failures, A04 Cryptographic Failures, A05 Injection."
    },
    {
      id: 77,
      topic: "ch3-8",
      type: "mcq",
      question: "Which three identical servers make up the Web Production Process for high-visibility websites (§29.1.9.4)?",
      choices: [
        "Backup → Archive → Tape Vault",
        "SMTP Relay → MDA → POP3",
        "Peer-to-Peer → Print Spooler → Shredder",
        "Development (authors build/edit) → Staging/Test (changes reviewed & tested) → Production (approved changes live)"
      ],
      answer: 3,
      explanation: "High-visibility web publishing flows through three identical environments: Development → Staging/Test → Production."
    },
    {
      id: 78,
      topic: "ch3-8",
      type: "tf",
      question: "True or False: Let's Encrypt provides free TLS certificates so websites can serve encrypted HTTPS traffic.",
      choices: ["True", "False"],
      answer: 0,
      explanation: "True! Lesson 8 (§29.1.7) specifically highlights HTTPS/TLS encryption using free certificates from Let's Encrypt."
    },
    {
      id: 79,
      topic: "ch3-8",
      type: "mcq",
      question: "Who owns web content and the change-control process in a well-run organization (§29.1.8–29.1.9)?",
      choices: [
        "Any student or visitor can edit production HTML files directly",
        "Changes go straight to production without review",
        "Content belongs to creating groups (e.g., PR, departments), guided by a stakeholder web council and designated webmasters who own change-control",
        "System administrators must personally write and approve every departmental announcement"
      ],
      answer: 2,
      explanation: "Content belongs to creating groups; a web council of stakeholders and webmasters owns the change-control process so SAs aren't a bottleneck."
    },
    {
      id: 80,
      topic: "ch3-8",
      type: "mcq",
      question: "What is a key disadvantage of Third-Party Web Hosting (§29.2.1) compared to self-hosting?",
      choices: [
        "Users cannot open hosted sites in standard web browsers",
        "Concerns over data control, dependence on provider security/terms, staff reluctance to let go, and needing unified login across hosted and local systems",
        "The SA team has to install more power and cooling in the local server room",
        "Third-party hosts never include backups or monitoring"
      ],
      answer: 1,
      explanation: "Third-party hosting removes local hardware/power/cooling overhead, but introduces data-control, vendor-dependence, and unified-login challenges."
    },

    // ==================== 4.1: ORGANIZATIONAL STRUCTURES (Q81–Q90) ====================
    {
      id: 81,
      topic: "ch4-1",
      type: "mcq",
      question: "In sizing an SA team (§30.1.1), which problem is MORE common, and what is an overly large team often a sign of?",
      choices: [
        "Every company needs at least 1 SA per 5 users regardless of work type",
        "Too small is more common (causing unreliable infrastructure and poor service); too large is often a sign of missing skills—fix with training or consultants before hiring",
        "Too large is more common; too small is fixed by cutting budgets further",
        "Too small always means overpaid staff; too large improves communication"
      ],
      answer: 1,
      explanation: "SA teams are more often understaffed (seen as a cost center). An oversized, struggling team usually lacks skills—solve via training or consultants before adding headcount."
    },
    {
      id: 82,
      topic: "ch4-1",
      type: "mcq",
      question: "Why does Lesson 1 state 'There is no magic ratio' for customers-per-SA, and what is the minimum rule?",
      choices: [
        "Ratios vary widely (500+:1 on a campus, 60:1–20:1 in high-tech, 50:1–5:1 in software dev), and every organization needs at least TWO SAs or a backup for a lone SA",
        "Because every organization requires exactly 100:1 by law, and 1 SA with no backup is ideal",
        "Because university campuses require 5:1 while software teams need 500:1",
        "Because ticket systems automatically replace backup SAs"
      ],
      answer: 0,
      explanation: "Ratios depend on complexity, criticality, and work type; minimum rule is at least 2 SAs (or a reliable backup when a lone SA is sick/on leave)."
    },
    {
      id: 83,
      topic: "ch4-1",
      type: "mcq",
      question: "What are the SIX factors that decide SA team size (§30.1.1)?",
      choices: [
        "SPF, DKIM, DMARC, MX, SLA, and RTO",
        "Salary, Location, Office size, Printer count, Age, and Gender",
        "Physical, Remote, Service, Hardware, Software, and Network",
        "People & machines, Complexity, Type of work, Service levels, Criticality, and Where time goes (measured via surveys/ticket system)"
      ],
      answer: 3,
      explanation: "The 6 sizing factors are: people/machines, complexity, type of work, service levels, criticality, and where time actually goes."
    },
    {
      id: 84,
      topic: "ch4-1",
      type: "mcq",
      question: "How does IT's reporting chain (CTO vs. CFO/COO) affect how IT is viewed (§30.1.3)?",
      choices: [
        "Reporting to the CTO groups IT with janitorial facilities",
        "The reporting chain has zero effect on IT budgets",
        "Reporting to the CTO treats IT as an INVESTMENT linked to profits; reporting to the CFO/COO often treats IT as a COST to reduce (often grouped with facilities)",
        "Reporting to the CFO doubles IT budgets automatically, while reporting to the CTO cuts funding"
      ],
      answer: 2,
      explanation: "Under a CTO, IT is seen as a profit-driving investment; under a CFO/COO, IT is frequently treated as an overhead cost to minimize."
    },
    {
      id: 85,
      topic: "ch4-1",
      type: "mcq",
      question: "In the four kinds of SA work (§30.1.4), why must 'Deployment' staff be protected from urgent support requests?",
      choices: [
        "Because senior generalists forbid them from reading tickets",
        "Because urgent requests are handled only by outside vendors",
        "So implementers can actually finish building new services without getting constantly pulled into firefighting",
        "Because deployment staff do not have login accounts"
      ],
      answer: 2,
      explanation: "The four kinds of work are Maintenance/support, Deployment (protected from urgent interruptions to build new services), Design (architects), and Senior generalists (end-to-end integrators)."
    },
    {
      id: 86,
      topic: "ch4-1",
      type: "mcq",
      question: "Which SA functions should be CENTRALIZED versus DISTRIBUTED (§30.1.5–30.1.7)?",
      choices: [
        "Distribute the helpdesk phone numbers so every floor has a different one",
        "Centralize Infrastructure teams (auth, email, DNS, network, security) and First-Tier Helpdesk; Distribute Customer Support close to each department/college",
        "Centralize departmental customer support; Distribute DNS, authentication, and security policies to every desk",
        "Centralize nothing; every college should run its own authentication and email server"
      ],
      answer: 1,
      explanation: "Infrastructure and Tier-1 Helpdesk need consistency and centralization; customer support benefits from being embedded close to each department."
    },
    {
      id: 87,
      topic: "ch4-1",
      type: "mcq",
      question: "What is the difference between Consultants and Contractors, and what is the key principle for using them (§30.2.1)?",
      choices: [
        "Consultants are experts for a specific project; Contractors add extra hands. Principle: 'Short-term help should grow long-term skills'—involve permanent SAs rather than leaving them only maintenance",
        "Consultants handle basic helpdesk tickets; Contractors serve as permanent CTOs",
        "Outsource all interesting projects so permanent SAs only do tedious work",
        "Consultants and Contractors must never work alongside in-house SAs"
      ],
      answer: 0,
      explanation: "Consultants bring specialized project expertise; Contractors add capacity. Let permanent SAs participate and learn—never relegate in-house staff strictly to boring maintenance."
    },
    {
      id: 88,
      topic: "ch4-1",
      type: "tf",
      question: "True or False: A disadvantage of outsourcing the SA function (§30.1.8) is that contract changes cost extra and knowledge of the environment leaves with the vendor.",
      choices: ["True", "False"],
      answer: 0,
      explanation: "True! Outsourcing offers single-contract management and specialist access, but reduces flexibility for unusual/urgent requests and risks losing institutional knowledge."
    },
    {
      id: 89,
      topic: "ch4-1",
      type: "mcq",
      question: "In Sample Organizational Structures (§30.3), what characterizes a Medium company, an E-commerce site, and a University?",
      choices: [
        "Medium: no ticket system needed; E-commerce: internal printers come before checkout servers; University: unlimited funding",
        "Small company: 50 specialized architects; Medium: 1 lone SA; University: zero centralization",
        "E-commerce merges site operations and desktop helpdesk under facilities",
        "Medium: dedicated helpdesk before 1,000 employees; E-commerce: revenue systems always come first; University: tight budgets, centralize despite departmental 'fiefdoms'"
      ],
      answer: 3,
      explanation: "§30.3: Small = 1–2 SAs + ticket system; Medium = dedicated helpdesk before 1,000 staff; E-commerce = revenue systems first; University = tight budgets & departmental fiefdoms."
    },
    {
      id: 90,
      topic: "ch4-1",
      type: "mcq",
      question: "What THREE questions must every SA funding model (centralized vs. decentralized) answer (§30.1.2)?",
      choices: [
        "Who compiles? Who prints? Who shreds?",
        "What is RPO? What is RTO? What is RAID?",
        "Who is hired? Who is fired? Who is promoted?",
        "Who pays? How does it scale? What do customers get?"
      ],
      answer: 3,
      explanation: "Every funding model must clearly answer: (1) Who pays?, (2) How does it scale when groups grow?, and (3) What services/SLAs do customers get?"
    },

    // ==================== 4.2: PERCEPTION AND VISIBILITY (Q91–Q100) ====================
    {
      id: 91,
      topic: "ch4-2",
      type: "mcq",
      question: "How are 'Perception' and 'Visibility' contrasted in Lesson 2 (Ch. 31)?",
      choices: [
        "Perception applies only to managers; Visibility applies only to printers",
        "Both terms mean waiting silently in the server room",
        "Perception = Quality (HOW people see you—skilled, respectful); Visibility = Quantity (HOW MUCH people see of you)",
        "Perception = Quantity of tickets closed; Visibility = Quality of cables"
      ],
      answer: 2,
      explanation: "Perception is the quality of how customers view the SA team; Visibility is how much people see the team's work."
    },
    {
      id: 92,
      topic: "ch4-2",
      type: "mcq",
      question: "Why is it critical that a new employee has their computer and ALL accounts ready on Day One (§31.1.1)?",
      choices: [
        "So SAs never have to meet the new employee",
        "'Day one shapes every day after'—a bad start is hard to recover from, whereas a good start makes any later mistake look like a fluke",
        "Because new hires are required to write all documentation on Day One",
        "Because HR deletes accounts if they are not used in the first hour"
      ],
      answer: 1,
      explanation: "First impressions stick: coordinating HR, managers, and SAs so accounts, PC, orientation, and 'getting started' docs are ready on day one builds lasting trust."
    },
    {
      id: 93,
      topic: "ch4-2",
      type: "mcq",
      question: "What is identified as the TOP attitude problem among system administrators (§31.1.2)?",
      choices: [
        "Disrespect for the people they serve (calling them 'users' with contempt instead of treating them as 'customers')",
        "Writing emails that are too short",
        "Monitoring servers every 5 minutes",
        "Using checklists during offboarding"
      ],
      answer: 0,
      explanation: "Disrespect for customers is the #1 attitude problem; saying 'customers' reminds SAs they serve people, and there are 'no stupid questions.'"
    },
    {
      id: 94,
      topic: "ch4-2",
      type: "mcq",
      question: "According to Lesson 2 (§31.1.3), in what order should an SA align priorities with customer expectations ('small things fast, big things in reasonable time')?",
      choices: [
        "1. Emergencies (critical server down) → 2. Quick requests (password resets) → 3. Longer requests (new PC/service in a day or two)",
        "1. Longer requests → 2. Quick requests → 3. Emergencies",
        "1. Quick requests → 2. Longer requests → 3. Emergencies",
        "Strict FIFO order regardless of urgency or size"
      ],
      answer: 0,
      explanation: "Handle emergencies exclusively first, knock out quick requests quickly (as customers expect), and deliver bigger projects within a reasonable timeframe."
    },
    {
      id: 95,
      topic: "ch4-2",
      type: "mcq",
      question: "In the 'My Computer Is Slow' example (§31.1.4.2), how does a System Advocate act differently from a System Clerk?",
      choices: [
        "The Clerk asks why the user needs it; the Advocate ignores the ticket",
        "The Clerk automates the task; the Advocate refuses to talk to customers",
        "Both simply swap the network card without measuring",
        "The Clerk blindly installs a faster NIC as told (fixing nothing); the Advocate measures to find the real bottleneck (e.g., low RAM or failing disk) and solves the actual problem"
      ],
      answer: 3,
      explanation: "A System Clerk is reactive and literal; a System Advocate is proactive, investigates the true underlying need, and earns trust by solving the real cause."
    },
    {
      id: 96,
      topic: "ch4-2",
      type: "mcq",
      question: "What is the correct 3-Step Rule for automating a process (§31.1.4.3)?",
      choices: [
        "1. Outsource the process → 2. Delete documentation → 3. Automate alerts",
        "1. Automate random steps → 2. Ask users to debug → 3. Never document",
        "1. Do the entire process manually first → 2. Automate exactly those steps → 3. Only then improve and add features",
        "1. Add complex features first → 2. Write code before understanding the process → 3. Skip manual testing"
      ],
      answer: 2,
      explanation: "'Do it by hand first, then automate': manual execution reveals edge cases before automation, and improvements come only after exact replication works."
    },
    {
      id: 97,
      topic: "ch4-2",
      type: "tf",
      question: "True or False: The 'SA Visibility Paradox' (§31.2) means that achieving 100% uptime for months is automatically celebrated by everyone without SAs doing anything.",
      choices: ["True", "False"],
      answer: 1,
      explanation: "False! 100% uptime is invisible—customers notice SAs mostly when things break, so SAs must deliberately build positive visibility."
    },
    {
      id: 98,
      topic: "ch4-2",
      type: "mcq",
      question: "Which of the following are effective ways to increase positive SA visibility (§31.2.1–31.2.7)?",
      choices: [
        "Causing small outages on purpose so users remember the SA team",
        "Status web page with a timestamp, regular management 1-on-1s, physical visibility of frontline staff, well-planned town halls, concise newsletters, and having lunch with customers",
        "Hiding in the basement data center and refusing meetings",
        "Sending 5-page technical jargon emails every morning"
      ],
      answer: 1,
      explanation: "The 6 visibility builders are: timestamped status page, management 1-on-1s, physical visibility, town halls, simple newsletters, and lunch with customers."
    },
    {
      id: 99,
      topic: "ch4-2",
      type: "mcq",
      question: "When writing maintenance/announcement email to all customers (§31.2.6), where must the most important information go?",
      choices: [
        "Only sent after the outage has already started",
        "In the FIRST sentence ('Short, clear, first sentence first'), stating what, when, who is affected, what improves, and a contact",
        "At the very bottom after technical router logs",
        "Inside an attached `.zip` file"
      ],
      answer: 1,
      explanation: "Most people only read the beginning—put the key info in the first sentence, keep it brief, and include what/when/who/benefit/contact."
    },
    {
      id: 100,
      topic: "ch4-2",
      type: "tf",
      question: "True or False: Turning quick, common requests into self-service web pages frees SA time for higher-value advocacy work.",
      choices: ["True", "False"],
      answer: 0,
      explanation: "True! Automating repetitive tasks and providing self-service portals reduces interruptions and frees time for proactive advocacy."
    },

    // ==================== 4.3: BEING HAPPY (Q101–Q110) ====================
    {
      id: 101,
      topic: "ch4-3",
      type: "mcq",
      question: "What does 'Follow-Through' (§32.1.1) mean, and what simple habit supports it?",
      choices: [
        "Completing what you committed to do ('Do what you said you would do')—using ONE organizer for to-do lists/appointments and recording every promise immediately",
        "Keeping five separate sticky-note pads on different desks",
        "Always saying yes to every task without writing anything down",
        "Working 16-hour days without breaks"
      ],
      answer: 0,
      explanation: "Nothing frustrates customers more than dropped requests; keep ONE written/electronic organizer, log every commitment immediately, and review daily."
    },
    {
      id: 102,
      topic: "ch4-3",
      type: "mcq",
      question: "Why is time management especially difficult for system administrators (§32.1.2)?",
      choices: [
        "SAs have no daily tasks or schedules",
        "Computers require manual rebooting every 10 minutes",
        "Managers forbid SAs from planning their day",
        "The job is driven by constant interruptions—other people's requests based on their priorities, while customers judge what you accomplish rather than hours worked"
      ],
      answer: 3,
      explanation: "Interruption-driven work pulls SAs off plan; 'Work smarter, not harder' focuses on accomplishments rather than sheer hours."
    },
    {
      id: 103,
      topic: "ch4-3",
      type: "mcq",
      question: "Which of the following are among the SIX time management techniques in Lesson 3 (§32.1.2.2–32.1.2.7)?",
      choices: [
        "Keep 40 unrelated tabs open on screen to multitask",
        "Wait for human time wasters to stop on their own without coaching",
        "Write monthly goals ('fix the leak, not just mop the floor'), spend 5 minutes each morning planning, handle paper once, stay focused, do daily tasks first, and precompile decisions",
        "Handle every email five times, skip daily planning, and delay daily tasks until midnight"
      ],
      answer: 2,
      explanation: "The 6 techniques: monthly goals, 5-min morning plan, handle paper once, stay focused, daily tasks first, and precompile decisions."
    },
    {
      id: 104,
      topic: "ch4-3",
      type: "mcq",
      question: "What is the proper formula and emotional tone for an 'I Statement' (§32.1.3.1)?",
      choices: [
        "`Everyone thinks you are wrong`—avoiding personal pronouns",
        "`Fix this immediately`—omitting any description of feelings or impact",
        "`I feel [emotion] when you [action]`—expressing a soft emotion (like worry or frustration) rather than anger so listeners do not become defensive",
        "`You always [blame]`—expressing loud anger to assert authority"
      ],
      answer: 2,
      explanation: "I statements focus on specific actions and soft emotions ('I feel frustrated when...') so others can respond constructively instead of getting defensive."
    },
    {
      id: 105,
      topic: "ch4-3",
      type: "mcq",
      question: "What are the THREE tools of Active Listening (§32.1.3.2)?",
      choices: [
        "Buying, Integrating, and Gluing",
        "Mirroring (repeat in your own words), Summary statements (summarize group agreement), and Reflection (name the feeling to calm an emotional person)",
        "Interrupting, Lecturing, and Ignoring",
        "Emailing, Texting, and Ticket closing"
      ],
      answer: 1,
      explanation: "The 3 active listening tools are Mirroring ('So you are saying...'), Summary statements, and Reflection ('You sound frustrated')."
    },
    {
      id: 106,
      topic: "ch4-3",
      type: "mcq",
      question: "In Professional Development (§32.1.4), how do one-day tutorials compare to week-long conferences?",
      choices: [
        "One-day tutorials build tactical skills; week-long conferences build strategic vision",
        "One-day tutorials build strategic vision; week-long conferences are only for nontechnical managers",
        "Neither helps in a fast-changing field",
        "Both strictly teach office etiquette"
      ],
      answer: 0,
      explanation: "Tutorials sharpen immediate tactical skills, while week-long conferences expose SAs to peers and broader strategic vision."
    },
    {
      id: 107,
      topic: "ch4-3",
      type: "mcq",
      question: "In the 5 steps to Learn to Negotiate (§32.2.1), why should you aim for win-win and use silence after making an offer?",
      choices: [
        "You should crush the vendor so they go bankrupt, and talk nonstop so they cannot think",
        "Negotiation only happens after you have already signed the contract",
        "Start with the hardest points first and reveal all secrets immediately",
        "A vendor hurt by a bad deal gives poor service later, and waiting in silence after an offer often prompts concessions"
      ],
      answer: 3,
      explanation: "5 negotiation steps: aim for win-win, recognize you're negotiating before signing, plan (must-have/give-up/secret), agree on easy points first, and use silence."
    },
    {
      id: 108,
      topic: "ch4-3",
      type: "tf",
      question: "True or False: According to Lesson 3 (§32.2.2), money is a longer-lasting job motivator than helping people, and the technical work matters more to happiness than your manager.",
      choices: ["True", "False"],
      answer: 1,
      explanation: "False! Helping people is a lasting motivator while money only lasts a while, AND your manager affects how you feel MORE than the work itself."
    },
    {
      id: 109,
      topic: "ch4-3",
      type: "mcq",
      question: "What does 'Managing Your Manager' (§32.2.3) recommend?",
      choices: [
        "Hide outages from your manager until customers complain to the CEO",
        "Ignore your manager's goals and focus solely on pet projects",
        "Wait until annual reviews to mention major roadblocks",
        "Learn your manager's priorities, report progress and problems early, and make your manager look good so they support you"
      ],
      answer: 3,
      explanation: "'Pay attention to her priorities so she pays attention to yours'—inform early, align with their goals, and keep an 'awards wall' of thank-you notes."
    },
    {
      id: 110,
      topic: "ch4-3",
      type: "tf",
      question: "True or False: Being asked to become a manager is a compliment, but an SA may choose to stay on the technical path after discussing career goals with their manager.",
      choices: ["True", "False"],
      answer: 0,
      explanation: "True! Staying technical (§32.1.5) is a valid, respected career path."
    },

    // ==================== 4.4: GUIDE FOR TECHNICAL MANAGERS (Q111–Q120) ====================
    {
      id: 111,
      topic: "ch4-4",
      type: "mcq",
      question: "What is the dual role of a Technical Manager, and what is their PRIMARY responsibility (§33.1, §33.3)?",
      choices: [
        "Dual role: HR lawyer + accountant; Primary responsibility: avoid talking to customers",
        "Dual role: PR editor + receptionist; Primary responsibility: minimize training budgets",
        "Dual role: senior SA (mentoring/tech resource) + manager (budgets/contracts/alignment); Primary responsibility: communicate priorities, provide resources, and keep morale high",
        "Dual role: helpdesk clerk + vendor; Primary responsibility: write every line of code personally"
      ],
      answer: 2,
      explanation: "A technical manager serves as both senior SA and manager, focusing primarily on communicating priorities, providing resources, and keeping morale high."
    },
    {
      id: 112,
      topic: "ch4-4",
      type: "mcq",
      question: "How should a technical manager handle angry customers blaming a team member (§33.1.1)?",
      choices: [
        "Agree with the customer that the SA is incompetent",
        "Support the team—accept blame publicly for the group and protect members from angry customers (coaching privately if needed)",
        "Publicly name and shame the junior SA in front of the customer",
        "Forward angry customer emails directly to the junior SA without comment"
      ],
      answer: 1,
      explanation: "Team responsibility #6 (Support): accept blame for the group externally and shield team members from angry customers."
    },
    {
      id: 113,
      topic: "ch4-4",
      type: "mcq",
      question: "What four 'business terms' should a technical manager use when explaining technical needs to nontechnical executives (§33.1.2)?",
      choices: [
        "Cost, risk, time, and service quality (backed by graphs and numbers)",
        "SNMP OIDs, inode counts, kernel flags, and shell scripts",
        "Only emotional pleas without numbers",
        "Raw packet dumps and MIB trees"
      ],
      answer: 0,
      explanation: "'Speak the language of the business': translate tech issues into cost, risk, time, and service quality using clear graphs and numbers."
    },
    {
      id: 114,
      topic: "ch4-4",
      type: "mcq",
      question: "In the Impact vs. Effort Matrix (§33.1.4.2, Figure 33.1), what is the correct priority order from 1 (do first) to 4 (do last)?",
      choices: [
        "1. Big impact, small effort → 2. Big impact, big effort → 3. Small impact, small effort → 4. Small impact, big effort",
        "1. Small impact, small effort → 2. Big impact, small effort → 3. Small impact, big effort → 4. Big impact, big effort",
        "1. Big impact, big effort → 2. Small impact, big effort → 3. Big impact, small effort → 4. Small impact, small effort",
        "1. Small impact, big effort → 2. Small impact, small effort → 3. Big impact, big effort → 4. Big impact, small effort"
      ],
      answer: 0,
      explanation: "Always choose the biggest IMPACT over the least effort: Big impact/small effort (#1), Big impact/big effort (#2), Small impact/small effort (#3), Small impact/big effort (#4)."
    },
    {
      id: 115,
      topic: "ch4-4",
      type: "mcq",
      question: "Why does Figure 33.1 warn against filling your day with 'small impact, small effort' tasks?",
      choices: [
        "Small-effort tasks always crash production servers",
        "Because big-impact, big-effort tasks belong in priority #4",
        "Because customers hate quick password resets",
        "Easy, low-value tasks feel productive in the moment but delay high-impact projects ('one more little task' syndrome)"
      ],
      answer: 3,
      explanation: "Knocking off endless easy, low-value tasks feels satisfying but crowds out major, high-impact work."
    },
    {
      id: 116,
      topic: "ch4-4",
      type: "mcq",
      question: "What are the FOUR steps on the 'Buy versus Build' continuum (§33.1.4.3), and what is its guiding question?",
      choices: [
        "Rent → Outsource → Fire → Hire; Guiding question: 'Which choice avoids writing contracts?'",
        "Request → Evaluate → Package → Publish; Guiding question: 'Which choice is free upfront?'",
        "Buy → Integrate → Glue → Build; Guiding question: 'Which choice saves the most time and money over the life of the system?'",
        "Build → Glue → Delete → Buy; Guiding question: 'Which choice uses the newest programming language?'"
      ],
      answer: 2,
      explanation: "Buy (ready-made, e.g., office suite) → Integrate (configure, e.g., helpdesk) → Glue (script/connect systems) → Build (in-house when nothing suitable exists), judged by lifetime time and cost."
    },
    {
      id: 117,
      topic: "ch4-4",
      type: "mcq",
      question: "How far ahead should a technical manager listen to where each team member wants to be in their career path (§33.1.1)?",
      choices: [
        "Career paths should never be discussed",
        "5 years",
        "1 week",
        "30 years"
      ],
      answer: 1,
      explanation: "Technical managers should discuss each person's 5-year career goals and help align projects, delegation, and conferences accordingly."
    },
    {
      id: 118,
      topic: "ch4-4",
      type: "tf",
      question: "True or False: As part of working with employees (§33.1.3), a technical manager should regularly remind the team how much better things used to be in the old days.",
      choices: ["True", "False"],
      answer: 1,
      explanation: "False! Managers should be positive, believe in the team, and 'never harp on how good things used to be.'"
    },
    {
      id: 119,
      topic: "ch4-4",
      type: "mcq",
      question: "Which 'Icing' practice helps technical managers prevent burnout while keeping their technical edge (§33.2)?",
      choices: [
        "Refuse to delegate any complex tasks to senior SAs",
        "Keep a low-urgency technical project they enjoy as a refreshing break",
        "Take over all urgent Tier-1 helpdesk tickets permanently",
        "Cancel all team social events and joint papers"
      ],
      answer: 1,
      explanation: "§33.2 ('The Icing') recommends strengthening the team, selling your department, growing your career, and keeping one enjoyable, low-urgency technical project."
    },
    {
      id: 120,
      topic: "ch4-4",
      type: "tf",
      question: "True or False: A technical manager should agree on priorities with senior management first, and then defend those priorities when customers push back.",
      choices: ["True", "False"],
      answer: 0,
      explanation: "True! Setting and defending agreed-upon priorities protects the team and prevents surprise shifts."
    },

    // ==================== 4.5: GUIDE FOR NONTECHNICAL MANAGERS (Q121–Q130) ====================
    {
      id: 121,
      topic: "ch4-5",
      type: "mcq",
      question: "What makes being a Nontechnical Manager of SAs different from being a Technical Manager (§34.1.1, Page 64)?",
      choices: [
        "They still set priorities, provide resources, and keep morale high—but without technical expertise, they must rely more on trust, respect, and shielding SAs from politics",
        "Nontechnical managers must personally debug Linux scripts and configure DNS",
        "Nontechnical managers never participate in budgeting or planning",
        "Nontechnical managers should ignore SAs' technical input"
      ],
      answer: 0,
      explanation: "Nontechnical managers trust senior SAs for technical detail, shield the team from organizational politics, and bridge the business-technical language gap."
    },
    {
      id: 122,
      topic: "ch4-5",
      type: "mcq",
      question: "How should technical staff and nontechnical managers bridge the communication language gap (§34.1.3)?",
      choices: [
        "Technical staff speak exclusively in acronyms; managers avoid asking clarifying questions",
        "Managers forward every unverified office rumor to the SA team",
        "Both sides communicate only once a year during performance reviews",
        "Technical staff avoid vague generalities and translate issues into business impact without jargon; nontechnical managers share relevant organizational news, ask questions until they understand, and respect SAs' expertise"
      ],
      answer: 3,
      explanation: "Two-way effort: SAs drop jargon and speak business impact; managers inform SAs of relevant news, ask honest questions, and respect their expertise."
    },
    {
      id: 123,
      topic: "ch4-5",
      type: "mcq",
      question: "What is the guiding motto for quarterly staff meetings run by a nontechnical manager (§34.1.4)?",
      choices: [
        "'Never hold meetings'—so SAs stay isolated from organizational goals",
        "'Dump every corporate rumor'—to keep everyone anxious",
        "'Share the direction, empower the how'—the manager shares organizational direction, and SAs decide HOW to get there",
        "'Micromanage every command'—the manager dictates exact shell scripts"
      ],
      answer: 2,
      explanation: "Quarterly meetings let the manager set the direction while empowering SAs to determine the technical execution ('how')."
    },
    {
      id: 124,
      topic: "ch4-5",
      type: "mcq",
      question: "Why should a nontechnical manager involve senior SAs in the annual budget process and find funding in advance (§34.1.5–34.1.6)?",
      choices: [
        "So the manager never has to review the one-year plan",
        "Because IT services last less than 6 months",
        "So SAs estimate realistic costs from the one-year plan, learn how budgeting works, and avoid having projects vetoed later for lack of funds",
        "So senior SAs can approve their own unlimited salary raises"
      ],
      answer: 2,
      explanation: "Involving senior SAs builds cost awareness and prevents late surprises; securing money in advance prevents painful project vetoes."
    },
    {
      id: 125,
      topic: "ch4-5",
      type: "mcq",
      question: "According to Lesson 5 (§34.2), why is a FIVE-YEAR vision important for SA services?",
      choices: [
        "Because 5 years is the maximum age of an Ethernet cable",
        "IT services typically last 3–5 years, so a 5-year plan forecasts when major upgrades and capital budgets will be needed",
        "Because hardware never needs upgrading before 10 years",
        "Because one-year plans are illegal in universities"
      ],
      answer: 1,
      explanation: "Because major IT services have a 3–5 year lifecycle, a 5-year vision anticipates replacement and budget spikes ahead of time."
    },
    {
      id: 126,
      topic: "ch4-5",
      type: "tf",
      question: "True or False: Investing in professional development (conferences, courses, books, certifications—shared fairly) is one of the best ways for a nontechnical manager to increase SAs' job satisfaction.",
      choices: ["True", "False"],
      answer: 0,
      explanation: "True! §34.1.7 states professional development is one of the best drivers of SA job satisfaction and keeps skills current."
    },
    {
      id: 127,
      topic: "ch4-5",
      type: "mcq",
      question: "What is the 'Single Point of Contact' icing practice for nontechnical managers (§34.2)?",
      choices: [
        "Hold regular meetings with one designated contact person in each customer group to track hot issues",
        "Allow only one SA to ever speak to the entire company",
        "Route all customer calls to the CEO's personal phone",
        "Close the helpdesk so customers cannot submit tickets"
      ],
      answer: 0,
      explanation: "Meeting regularly with a single point of contact per customer group surfaces hot issues before they boil over."
    },
    {
      id: 128,
      topic: "ch4-5",
      type: "tf",
      question: "True or False: A nontechnical manager needs to become an expert system administrator in order to manage an SA team effectively.",
      choices: ["True", "False"],
      answer: 1,
      explanation: "False! §34.2 explicitly says: 'Understand the work — not to become an expert, but to appreciate what each request involves.'"
    },
    {
      id: 129,
      topic: "ch4-5",
      type: "mcq",
      question: "How does a nontechnical manager protect team morale during tough organizational times (§34.1.2)?",
      choices: [
        "By blaming SAs whenever management cuts budgets",
        "By withholding all news that affects their systems",
        "By sending the entire team to the same conference at once with no site coverage",
        "By shielding the SA team from office politics and supporting them in both good times and bad"
      ],
      answer: 3,
      explanation: "Shielding SAs from politics and backing them up preserves trust and motivates them to go the extra mile when emergencies happen."
    },
    {
      id: 130,
      topic: "ch4-5",
      type: "mcq",
      question: "When comparing Technical vs. Nontechnical managers (Page 64), how do their 'Technical role' and 'Planning' differ?",
      choices: [
        "Technical manager never mentors; Nontechnical manager writes code",
        "Technical manager avoids budgeting; Nontechnical manager ignores 5-year plans",
        "Neither manager has any responsibility for team morale",
        "Technical manager acts as mentor/technical resource and vision leader; Nontechnical manager trusts senior SAs for technical detail and collaborates with them on 1-year and 5-year plans"
      ],
      answer: 3,
      explanation: "The comparison table (p. 64) contrasts technical mentoring/vision leadership against trusting senior SAs for technical depth while driving 1-year and 5-year planning."
    },

    // ==================== 4.6: HIRING SYSTEM ADMINISTRATORS (Q131–Q140) ====================
    {
      id: 131,
      topic: "ch4-6",
      type: "mcq",
      question: "What are the TWO stages of hiring a system administrator (§35.1), and which stage is more complicated?",
      choices: [
        "1. Outsourcing and 2. Consulting",
        "1. Negotiating and 2. Auditing (Persuade is the only technical step)",
        "1. Identify (more complicated: decide needs, write JD, recruit, screen, interview) and 2. Persuade (respect candidate, sell position, retention)",
        "1. Firing and 2. Offboarding (both equally simple)"
      ],
      answer: 2,
      explanation: "Hiring has two stages: Identify (the more complicated stage) and Persuade (winning and retaining the right candidate)."
    },
    {
      id: 132,
      topic: "ch4-6",
      type: "mcq",
      question: "What are the TWO parts of a written Job Description, and how does it differ from a Job Advertisement (§35.1.1)?",
      choices: [
        "There is no difference between a job description and a job advertisement",
        "Two parts: (1) Responsibilities and (2) Required skills (essential separated from desired, top items first); a Job Advertisement is the JD rewritten for outsiders plus contact details",
        "Two parts: (1) Salary history and (2) Office floorplan; a Job Ad is kept secret internally",
        "Two parts: (1) Termination checklist and (2) Budget; a Job Ad is only sent to HR"
      ],
      answer: 1,
      explanation: "A job description lists responsibilities and required skills (most important at the top, separating essential vs. desired); a job ad adapts it for external applicants with contact info."
    },
    {
      id: 133,
      topic: "ch4-6",
      type: "mcq",
      question: "When should a manager 'Hire the Skill' versus 'Hire the Person' (§35.1.1)?",
      choices: [
        "Hire the Skill for well-defined tactical roles (e.g., PC deployment techs); Hire the Person (intelligence, creativity, imagination) for senior SAs who solve new problems and automate jobs",
        "Hire the Skill for senior architects; Hire the Person only for temporary summer interns",
        "Always hire the cheapest applicant with zero skills",
        "Never hire creative people because they might automate tedious work"
      ],
      answer: 0,
      explanation: "Tactical, repeatable jobs need exact skills; senior problem-solving roles need adaptable, creative people (provided there is meaningful work for them)."
    },
    {
      id: 134,
      topic: "ch4-6",
      type: "mcq",
      question: "What does Lesson 6 say about skill level and cost (§35.1.2, referencing the SAGE booklet *Job Descriptions for System Administrators*)?",
      choices: [
        "Hiring the cheapest, least skilled person has hidden costs; one talented, nearly overqualified motivated person is worth more than two unmotivated SAs—and keep growing newcomers' pay in step",
        "Hiring two unmotivated SAs is always cheaper and better than one skilled SA",
        "Never raise a newcomer's pay as their skills grow",
        "Skill levels have no economic consequences"
      ],
      answer: 0,
      explanation: "'Skill level has economic consequences': cheap low-skill hires create costly mistakes, whereas motivated high-skill SAs deliver outsized value."
    },
    {
      id: 135,
      topic: "ch4-6",
      type: "mcq",
      question: "Where do the BEST SA job candidates usually come from, and why must teams move quickly once they find one (§35.1.3–35.1.4)?",
      choices: [
        "Random cold-callers; good candidates wait 6 months for an offer",
        "Recruiters who don't understand IT; slow committees improve candidate enthusiasm",
        "Newspaper classifieds only; hiring speed does not matter",
        "Personal recommendations/referrals (from staff and customers); good candidates are available only briefly, so slow decisions lose them"
      ],
      answer: 3,
      explanation: "Referrals yield the strongest candidates, recruiters must be educated about the role, and slow hiring loses top applicants."
    },
    {
      id: 136,
      topic: "ch4-6",
      type: "mcq",
      question: "What is the 'secret' to effective technical interviewing (§35.1.7)?",
      choices: [
        "Starting with the hardest trick question to embarrass the candidate",
        "Having every interviewer ask the exact same surface question",
        "The FOLLOW-UP question (asking 'why?' and 'what if...?')—plus starting easy to build confidence and asking about real experience rather than self-ratings",
        "Asking candidates to rate themselves 1–10 on Linux and stopping there"
      ],
      answer: 2,
      explanation: "Follow-up questions ('why?', 'what if...?') reveal genuine depth, troubleshooting instincts, and design reasoning far better than self-ratings."
    },
    {
      id: 137,
      topic: "ch4-6",
      type: "mcq",
      question: "In the sample interview question: 'A user cannot open any website but can ping `8.8.8.8`. What do you check next?'—what is the likely culprit?",
      choices: [
        "The UPS battery is disconnected",
        "DNS resolution (IP connectivity works, so name resolution is likely failing)",
        "The user's printer toner is empty",
        "RAID 1 mirroring has failed"
      ],
      answer: 1,
      explanation: "If pinging an IP (`8.8.8.8`) succeeds while opening websites by domain name fails, DNS is the prime suspect."
    },
    {
      id: 138,
      topic: "ch4-6",
      type: "mcq",
      question: "What is the core premise of Behavioral Interviewing (§35.1.8)?",
      choices: [
        "Technical skill is irrelevant if the candidate dresses formally",
        "Past behavior predicts future behavior (e.g., 'Tell me about a time something fell through the cracks. What did you do?')",
        "Written multiple-choice grammar tests predict coding speed",
        "There is always one strictly memorized 'right' answer"
      ],
      answer: 1,
      explanation: "Nontechnical/behavioral interviewing checks teamwork, customer focus, and time management on the premise that past behavior predicts future behavior."
    },
    {
      id: 139,
      topic: "ch4-6",
      type: "mcq",
      question: "Which retention truth closes Lesson 6 (§35.1.11)?",
      choices: [
        "'People take jobs for money but leave because of bad managers.'",
        "'People stay forever regardless of bad management if snacks are free.'",
        "'Tedious manual tasks keep senior SAs excited.'",
        "'Wasting candidates' time during interviews boosts retention.'"
      ],
      answer: 0,
      explanation: "Retention relies on good management, interesting projects (automating tedious work), fair pay, and recognition—bad managers drive good SAs away."
    },
    {
      id: 140,
      topic: "ch4-6",
      type: "tf",
      question: "True or False: In a good answer to 'Design a backup plan for a 200-user office. What would you ask first?', candidates should start by asking about requirements (e.g., RPO, RTO, data types, budget) before picking hardware.",
      choices: ["True", "False"],
      answer: 0,
      explanation: "True! Page 74 notes that strong design answers always begin by clarifying requirements rather than jumping straight to brands or tools."
    },

    // ==================== 4.7: FIRING SYSTEM ADMINISTRATORS (Q141–Q150) ====================
    {
      id: 141,
      topic: "ch4-7",
      type: "mcq",
      question: "What is the SINGLE MOST IMPORTANT RULE when firing a system administrator (§36.1.1)?",
      choices: [
        "Delete the employee's account a week before telling HR",
        "Announce the firing in a public town hall meeting first",
        "Ask the outgoing SA to disable their own admin accounts",
        "Follow HR policy—HR knows the legal rules, timing, and required process"
      ],
      answer: 3,
      explanation: "The #1 rule in firing an SA is: Follow HR policy. HR guides legal compliance, documentation, confidentiality, and exact timing."
    },
    {
      id: 142,
      topic: "ch4-7",
      type: "mcq",
      question: "When should a departing/terminated SA's technical access usually be removed (§36.1.1)?",
      choices: [
        "Only if they fail to return their badge after 30 days",
        "Before HR has approved the termination",
        "At the exact same moment the person is informed of the termination",
        "Three weeks after their last day of work"
      ],
      answer: 2,
      explanation: "SAs hold the keys to every system, so access removal is coordinated with HR to happen at the exact moment the person is told (and kept strictly need-to-know beforehand)."
    },
    {
      id: 143,
      topic: "ch4-7",
      type: "mcq",
      question: "Under Philippine Labor Law (Labor Code Art. 297; DOLE DO No. 147-15), what are the steps of the Twin-Notice Rule for just-cause termination?",
      choices: [
        "1. Verbal warning → 2. Deleting all user emails → 3. Revoking PRC license",
        "1. Changing Wi-Fi password → 2. Locking office door",
        "1. First written notice (specific grounds & facts + chance to explain) → 2. Opportunity to be heard (written response / hearing) → 3. Second written notice (decision & reasons)",
        "1. Instant termination with zero notice → 2. Email announcement → 3. Exit interview 6 months later"
      ],
      answer: 2,
      explanation: "Philippine due process for just causes requires the Twin-Notice Rule: (1) 1st notice with specific grounds/facts, (2) opportunity to be heard, and (3) 2nd notice stating the decision and reasons."
    },
    {
      id: 144,
      topic: "ch4-7",
      type: "mcq",
      question: "What are the THREE tiers of access to remove (defense-in-depth) when terminating an SA (§36.1.3–36.1.5)?",
      choices: [
        "1. Full backup, 2. Incremental, and 3. Differential",
        "1. Physical access (badges, keys, combinations), 2. Remote access (VPN, SSH, RDP, dial-up), and 3. Service access (servers, databases, AD/LDAP, superuser IDs, email, RADIUS)",
        "1. Marketing, 2. Sales, and 3. Accounting",
        "1. BIOS, 2. Monitor, and 3. Mouse"
      ],
      answer: 1,
      explanation: "Each tier (Physical, Remote, Service) is handled separately so any mistake in one tier is caught by the others."
    },
    {
      id: 145,
      topic: "ch4-7",
      type: "mcq",
      question: "What should be the starting point when building a Termination Checklist (§36.1.2, §36.3)?",
      choices: [
        "The new-hire checklist—whatever access, accounts, and equipment were granted to a new hire must be undone",
        "The company holiday party guest list",
        "The printer toner recycling schedule",
        "Only the employee's web browser bookmarks"
      ],
      answer: 0,
      explanation: "Starting from the new-hire checklist ensures every account, key, device, and permission granted during onboarding is systematically revoked."
    },
    {
      id: 146,
      topic: "ch4-7",
      type: "mcq",
      question: "Why does a Single Authentication Database (such as Active Directory or LDAP) make firing an SA much safer and easier (§36.1.6, §36.2.1)?",
      choices: [
        "It prevents the terminated employee from ever contacting HR",
        "It eliminates the need to change shared admin passwords",
        "It automatically changes physical door lock combinations",
        "Disabling ONE account cuts off access everywhere at once, avoiding forgotten local passwords on individual servers"
      ],
      answer: 3,
      explanation: "With centralized authentication (AD/LDAP), disabling one account immediately ends access across integrated services, reducing leftover backdoor accounts."
    },
    {
      id: 147,
      topic: "ch4-7",
      type: "mcq",
      question: "What is the Golden Rule for handling a departing SA's user account (Page 85), and why?",
      choices: [
        "'Delete immediately and wipe all logs'—so no trace remains",
        "'Leave it enabled for 90 days'—in case they want to check email",
        "'Transfer the username to the next new hire'",
        "'Disable, do not delete'—keep the account disabled for investigation and data recovery"
      ],
      answer: 3,
      explanation: "'Disable, do not delete': disabling blocks login immediately while preserving account metadata, group memberships, and files for investigation or data recovery."
    },
    {
      id: 148,
      topic: "ch4-7",
      type: "mcq",
      question: "Which commands disable `jdelacruz` in Active Directory (PowerShell) and lock/kill sessions on Linux (Page 85)?",
      choices: [
        "AD: `Add-Printer`; Linux: `lpstat -p`",
        "AD: `Get-Volume`; Linux: `mdadm --create`",
        "AD: `Disable-ADAccount -Identity jdelacruz`; Linux: `sudo usermod -L -e 1 jdelacruz` and `sudo pkill -KILL -u jdelacruz`",
        "AD: `Remove-ADUser -Force`; Linux: `rm -rf /home/jdelacruz`"
      ],
      answer: 2,
      explanation: "PowerShell `Disable-ADAccount` (plus `Get-ADUser ... -Properties MemberOf`) and Linux `usermod -L -e 1` + `pkill -KILL -u` lock the account and terminate active sessions."
    },
    {
      id: 149,
      topic: "ch4-7",
      type: "tf",
      question: "True or False: After disabling a departing SA's personal account and revoking their VPN certificate, all shared admin passwords that the person knew MUST also be changed.",
      choices: ["True", "False"],
      answer: 0,
      explanation: "True! Disabling their personal account does not stop someone from using shared root/admin passwords they already memorized—all shared admin passwords must be changed."
    },
    {
      id: 150,
      topic: "ch4-7",
      type: "mcq",
      question: "How can an SA team detect whether a departing employee planted a back door or logic bomb in system files (§36.2.2)?",
      choices: [
        "Ask the departing employee to sign a verbal promise",
        "Keep regular file checksums (hashes) with a stored history and compare them against current files to spot and date unauthorized changes",
        "Uninstall all monitoring software before termination",
        "Switch from RAID 1 to RAID 0"
      ],
      answer: 1,
      explanation: "Maintaining regular checksums (hashes) of system files and storing their history lets SAs detect tampering and pinpoint when a change occurred."
    },
    {
      id: 151,
      topic: "ch3-1",
      type: "mcq",
      question: "Which match accurately pairs the common monitoring tools in Lesson 1 (Page 21) with their type or typical use?",
      choices: [
        "Nagios Core = open-source real-time checks/alerts; Zabbix = open-source real-time & historical SNMP/dashboards; Prometheus + Grafana = time-series metrics & graphs; PRTG = commercial sensor-based monitoring; Windows Event Viewer/PerfMon = built-in single-server logs & counters",
        "Nagios Core = Windows print spooler; Zabbix = email spam filter; Prometheus + Grafana = RAID controller; PRTG = Apache virtual host; Windows Event Viewer = Linux SSH daemon",
        "Nagios Core = commercial only; Zabbix = DNS TXT verifier; Prometheus + Grafana = tape backup utility; PRTG = Linux kernel symlink manager",
        "Nagios Core = backup fire drill script; Zabbix = Active Directory offboarding cmdlet; PRTG = open-source web server"
      ],
      answer: 0,
      explanation: "Ch. 3 Lesson 1 (p. 21) lists Nagios Core (open source real-time), Zabbix (open source real-time + historical + SNMP), Prometheus + Grafana (time-series + graphs), PRTG (commercial sensor-based), and Windows Event Viewer / Performance Monitor."
    },
    {
      id: 152,
      topic: "ch3-8",
      type: "mcq",
      question: "In the OWASP Top 10:2025 web application security risks (Page 109), what are A04, A05, and A06?",
      choices: [
        "A04: Cryptographic Failures; A05: Injection; A06: Insecure Design",
        "A04: Broken Access Control; A05: Security Misconfiguration; A06: Software Supply Chain Failures",
        "A04: Authentication Failures; A05: Integrity Failures; A06: Logging Failures",
        "A04: Open Relay; A05: Peripheral Bridging; A06: Tape Expiration"
      ],
      answer: 0,
      explanation: "OWASP Top 10:2025 lists A04 Cryptographic Failures, A05 Injection, and A06 Insecure Design (following A01 Broken Access Control, A02 Security Misconfiguration, A03 Software Supply Chain Failures)."
    },
    {
      id: 153,
      topic: "ch3-8",
      type: "mcq",
      question: "In the OWASP Top 10:2025 web application security risks (Page 109), what are A07, A08, A09, and A10?",
      choices: [
        "A07: Cryptographic Failures; A08: Injection; A09: Insecure Design; A10: Broken Access Control",
        "A07: DNS Spoofing; A08: RAID Failure; A09: Alert Fatigue; A10: Printer Jam",
        "A07: Peer-to-Peer Printing; A08: Hot Spare Failure; A09: Unchecked Email; A10: Missing Symlink",
        "A07: Authentication Failures; A08: Software or Data Integrity Failures; A09: Security Logging & Alerting Failures; A10: Mishandling of Exceptional Conditions"
      ],
      answer: 3,
      explanation: "OWASP Top 10:2025 concludes with A07 Authentication Failures, A08 Software or Data Integrity Failures, A09 Security Logging & Alerting Failures, and A10 Mishandling of Exceptional Conditions."
    },
    {
      id: 154,
      topic: "ch4-2",
      type: "mcq",
      question: "Besides having a new employee's computer and ALL accounts ready on Day 1 (§31.1.1), what two onboarding items/actions are recommended to create a great first impression?",
      choices: [
        "Letting them install their own unauthorized software + skipping HR coordination",
        "Assigning them an old departing employee's recycled email address",
        "A short orientation welcoming them to the network + 'getting started' documentation showing how to log in, print, and get help",
        "A 200-page kernel manual + disabling their email account for the first week"
      ],
      answer: 2,
      explanation: "§31.1.1 recommends coordinating HR, managers, and SAs so accounts/PC are ready Day 1, giving a short network welcome orientation, and providing 'getting started' docs."
    },
    {
      id: 155,
      topic: "ch4-3",
      type: "mcq",
      question: "How does Lesson 3 (§32.1.2.9–32.1.2.10) recommend dealing with 'human time wasters' versus 'slow bureaucrats'?",
      choices: [
        "Avoid talking to both groups and turn off the ticket system",
        "Coach human time wasters tactfully (involving their manager only if needed); be friendly and patient with slow bureaucrats (be the pleasant person in their day)",
        "Yell at slow bureaucrats to move faster; ignore human time wasters completely",
        "Report slow bureaucrats to HR immediately; delegate all your tasks to human time wasters"
      ],
      answer: 1,
      explanation: "§32.1.2.9–32.1.2.10: Coach human time wasters tactfully (involve their manager only if needed), and be friendly and patient with slow bureaucrats—being the pleasant person in their day gets things done faster."
    },

    // ==================== MODIFIED TRUE OR FALSE (Q156–Q170) ====================
    {
      id: 156,
      topic: "ch3-1",
      type: "mtf",
      question: "SNMP uses UDP port 161 for agent-initiated <u>TRAP</u> alerts.",
      underlined: "TRAP",
      isTrue: false,
      acceptedAnswers: ["get set", "get/set", "get and set", "polling", "get", "set"],
      correctReplacement: "GET/SET (polling)",
      explanation: "FALSE — Replace with 'GET/SET'. SNMP uses UDP port 161 for manager-initiated GET/SET polling and UDP port 162 for agent-initiated TRAP alerts."
    },
    {
      id: 157,
      topic: "ch3-1",
      type: "mtf",
      question: "<u>Metamonitoring</u> is the practice of monitoring the monitoring system itself with a separate check.",
      underlined: "Metamonitoring",
      isTrue: true,
      acceptedAnswers: ["true"],
      correctReplacement: "",
      explanation: "TRUE! Metamonitoring (§22.2.7) checks the master monitoring system itself so a dead monitor does not create false silence."
    },
    {
      id: 158,
      topic: "ch3-2",
      type: "mtf",
      question: "<u>POP3</u> keeps email messages on the server so multiple devices stay synchronized.",
      underlined: "POP3",
      isTrue: false,
      acceptedAnswers: ["imap", "imaps"],
      correctReplacement: "IMAP",
      explanation: "FALSE — Replace with 'IMAP'. IMAP (ports 143/993) keeps mail on the server synced across devices, whereas POP3 downloads to one device."
    },
    {
      id: 159,
      topic: "ch3-2",
      type: "mtf",
      question: "When rolling out DMARC, the recommended starting policy is <u>`p=none`</u> so admins can review reports before enforcing quarantine or reject.",
      underlined: "p=none",
      isTrue: true,
      acceptedAnswers: ["true"],
      correctReplacement: "",
      explanation: "TRUE! Starting DMARC with `p=none` lets SAs monitor aggregate reports (`rua=`) before tightening to `quarantine` or `reject`."
    },
    {
      id: 160,
      topic: "ch3-3",
      type: "mtf",
      question: "Adding a <u>second desktop printer</u> eliminates the single point of failure in a Central Funnel print architecture.",
      underlined: "second desktop printer",
      isTrue: false,
      acceptedAnswers: ["second spooler", "second print server", "redundant spooler", "backup spooler", "another spooler"],
      correctReplacement: "second spooler (print server)",
      explanation: "FALSE — Replace with 'second spooler'. A Central Funnel print server is a single point of failure, mitigated by adding a second spooler."
    },
    {
      id: 161,
      topic: "ch3-4",
      type: "mtf",
      question: "<u>RAID 5</u> uses double distributed parity and can survive two simultaneous disk failures.",
      underlined: "RAID 5",
      isTrue: false,
      acceptedAnswers: ["raid 6", "raid6"],
      correctReplacement: "RAID 6",
      explanation: "FALSE — Replace with 'RAID 6'. RAID 5 survives only 1 disk failure; RAID 6 uses double distributed parity to survive 2 disk failures."
    },
    {
      id: 162,
      topic: "ch3-5",
      type: "mtf",
      question: "Under NIST SP 800-34, <u>RPO</u> measures the maximum acceptable age or amount of data you can afford to lose.",
      underlined: "RPO",
      isTrue: true,
      acceptedAnswers: ["true"],
      correctReplacement: "",
      explanation: "TRUE! RPO (Recovery Point Objective) defines maximum tolerable data loss/age, while RTO defines maximum tolerable downtime."
    },
    {
      id: 163,
      topic: "ch3-6",
      type: "mtf",
      question: "When outsourcing remote connectivity to an ISP, an organization must NEVER outsource <u>bandwidth</u>.",
      underlined: "bandwidth",
      isTrue: false,
      acceptedAnswers: ["authentication", "auth", "central authentication"],
      correctReplacement: "authentication",
      explanation: "FALSE — Replace with 'authentication'. You can outsource network access/bandwidth, but NEVER outsource authentication (§27.1.5)."
    },
    {
      id: 164,
      topic: "ch3-7",
      type: "mtf",
      question: "Restricting who may contribute packages to a software depot prevents attackers from planting a <u>Trojan horse</u> under a familiar program name.",
      underlined: "Trojan horse",
      isTrue: true,
      acceptedAnswers: ["true"],
      correctReplacement: "",
      explanation: "TRUE! §28.1.3 warns that open depot contributions let attackers or careless users plant a Trojan horse under a trusted program name."
    },
    {
      id: 165,
      topic: "ch3-8",
      type: "mtf",
      question: "In Limoncelli's Chapter 29 framing, <u>Horizontal</u> scaling separates the web, application, and database layers onto specialized tiers.",
      underlined: "Horizontal",
      isTrue: false,
      acceptedAnswers: ["vertical", "vertical scaling"],
      correctReplacement: "Vertical",
      explanation: "FALSE — Replace with 'Vertical'. Ch. 29 defines Vertical scaling as separating layers (web, app, DB) and Horizontal scaling as replicating identical web servers."
    },
    {
      id: 166,
      topic: "ch4-1",
      type: "mtf",
      question: "When IT reports to the <u>CFO</u>, IT is typically viewed as a profit-linked investment rather than an overhead cost center.",
      underlined: "CFO",
      isTrue: false,
      acceptedAnswers: ["cto", "chief technology officer"],
      correctReplacement: "CTO",
      explanation: "FALSE — Replace with 'CTO'. Under a CTO, IT is treated as an investment; under a CFO/COO, IT is often viewed as a cost to reduce."
    },
    {
      id: 167,
      topic: "ch4-2",
      type: "mtf",
      question: "A <u>System Advocate</u> proactively investigates the real need behind a customer's request instead of blindly obeying literal instructions.",
      underlined: "System Advocate",
      isTrue: true,
      acceptedAnswers: ["true"],
      correctReplacement: "",
      explanation: "TRUE! A System Advocate solves problems proactively and finds the root cause (unlike a reactive System Clerk)."
    },
    {
      id: 168,
      topic: "ch4-3",
      type: "mtf",
      question: "In Active Listening, <u>Mirroring</u> means naming the speaker's emotion (e.g., 'You sound frustrated') to calm an emotional person.",
      underlined: "Mirroring",
      isTrue: false,
      acceptedAnswers: ["reflection"],
      correctReplacement: "Reflection",
      explanation: "FALSE — Replace with 'Reflection'. Reflection names the feeling; Mirroring repeats what you heard in your own words."
    },
    {
      id: 169,
      topic: "ch4-4",
      type: "mtf",
      question: "In the Impact vs. Effort Matrix, a <u>big impact, big effort</u> task should be prioritized ahead of a small impact, small effort task.",
      underlined: "big impact, big effort",
      isTrue: true,
      acceptedAnswers: ["true"],
      correctReplacement: "",
      explanation: "TRUE! Always choose biggest impact over least effort: Big impact/big effort is Priority #2, ahead of Small impact/small effort (#3)."
    },
    {
      id: 170,
      topic: "ch4-7",
      type: "mtf",
      question: "The golden rule when offboarding a departing SA's user account is <u>\"Disable, do not delete\"</u> so data and logs remain intact for investigation or recovery.",
      underlined: "\"Disable, do not delete\"",
      isTrue: true,
      acceptedAnswers: ["true"],
      correctReplacement: "",
      explanation: "TRUE! Disabling blocks login immediately while preserving account metadata, group memberships, and files for investigation or data recovery."
    },

    // ==================== IDENTIFICATION (Q171–Q190) ====================
    {
      id: 171,
      topic: "ch3-1",
      type: "id",
      question: "Identify the standard protocol (acronym or full name) for monitoring network devices using Manager, Agent, MIB, and OIDs over UDP 161/162.",
      acceptedAnswers: ["snmp", "simple network management protocol"],
      correctDisplay: "SNMP (Simple Network Management Protocol)",
      explanation: "Ch. 3 Lesson 1 (§22.1.2.1): SNMP (Simple Network Management Protocol) uses UDP 161 (GET/SET) and UDP 162 (TRAP)."
    },
    {
      id: 172,
      topic: "ch3-1",
      type: "id",
      question: "Identify the written rule defining how long an unresolved alert may persist before notifying a backup SA, team lead, and manager.",
      acceptedAnswers: ["escalation policy", "escalation"],
      correctDisplay: "Escalation Policy",
      explanation: "Ch. 3 Lesson 1 (§22.1.2.3): An Escalation Policy sets the timeline for escalating unresolved alerts."
    },
    {
      id: 173,
      topic: "ch3-2",
      type: "id",
      question: "Identify the DNS TXT email-authentication record (RFC 7208) that lists which mail servers are authorized to send mail for a domain.",
      acceptedAnswers: ["spf", "sender policy framework"],
      correctDisplay: "SPF (Sender Policy Framework)",
      explanation: "Ch. 3 Lesson 2 (§23.1.5): SPF (RFC 7208) publishes authorized sending servers in DNS TXT records."
    },
    {
      id: 174,
      topic: "ch3-2",
      type: "id",
      question: "Identify the Philippine law (RA number or title) governing organizational email privacy policies, overseen by the National Privacy Commission.",
      acceptedAnswers: ["ra 10173", "republic act 10173", "10173", "data privacy act of 2012", "data privacy act"],
      correctDisplay: "RA 10173 (Data Privacy Act of 2012)",
      explanation: "Ch. 3 Lesson 2 cites RA 10173 (Data Privacy Act of 2012)."
    },
    {
      id: 175,
      topic: "ch3-3",
      type: "id",
      question: "Identify the Linux printing system configured via `lpadmin` and `-m everywhere` (IPP Everywhere).",
      acceptedAnswers: ["cups", "common unix printing system"],
      correctDisplay: "CUPS (Common UNIX Printing System)",
      explanation: "Ch. 3 Lesson 3 uses CUPS (`sudo apt install cups`, `lpadmin`, `lpstat -p`, `cancel -a`)."
    },
    {
      id: 176,
      topic: "ch3-4",
      type: "id",
      question: "Identify the storage architecture using a dedicated high-speed, low-latency network to give servers raw block LUNs via Fibre Channel or iSCSI.",
      acceptedAnswers: ["san", "storage area network", "storage-area network"],
      correctDisplay: "SAN (Storage-Area Network)",
      explanation: "Ch. 3 Lesson 4 (§25.1.1): SAN delivers block storage (LUNs) over a dedicated Fibre Channel or iSCSI network."
    },
    {
      id: 177,
      topic: "ch3-4",
      type: "id",
      question: "Identify the extra unused disk installed in a RAID array that automatically takes over and rebuilds when an active disk fails.",
      acceptedAnswers: ["hot spare", "hotspare"],
      correctDisplay: "Hot Spare",
      explanation: "Ch. 3 Lesson 4 (§25.1.1.2): A hot spare sits idle and automatically rebuilds the array on disk failure."
    },
    {
      id: 178,
      topic: "ch3-5",
      type: "id",
      question: "Identify the NIST SP 800-34 metric defining the maximum time a system may be down before service must be restored.",
      acceptedAnswers: ["rto", "recovery time objective"],
      correctDisplay: "RTO (Recovery Time Objective)",
      explanation: "Ch. 3 Lesson 5: RTO is the maximum tolerable downtime until recovery (while RPO is maximum tolerable data age/loss)."
    },
    {
      id: 179,
      topic: "ch3-5",
      type: "id",
      question: "Identify the backup type that copies only changes since the LAST backup of any type (shortest backup time, slowest restore).",
      acceptedAnswers: ["incremental", "incremental backup"],
      correctDisplay: "Incremental Backup",
      explanation: "Ch. 3 Lesson 5 (§26.1.5): Incremental backups copy changes since the last backup of any type, requiring the last full plus EVERY incremental to restore."
    },
    {
      id: 180,
      topic: "ch3-6",
      type: "id",
      question: "Identify the default Windows Remote Desktop (RDP) port number that must NEVER be exposed directly to the Internet.",
      acceptedAnswers: ["3389", "port 3389", "tcp 3389"],
      correctDisplay: "Port 3389",
      explanation: "Ch. 3 Lesson 6: Never expose RDP (TCP port 3389) directly to the Internet; place it behind VPN or trusted networks."
    },
    {
      id: 181,
      topic: "ch3-7",
      type: "id",
      question: "Identify the Linux command (with flags) used to atomically update a symbolic link in `/sw/bin` when switching or rolling back software depot versions.",
      acceptedAnswers: ["ln -sfn", "ln"],
      correctDisplay: "ln -sfn",
      explanation: "Ch. 3 Lesson 7 (§28.1.6): `ln -sfn ../perl-5.10.0/bin/perl /sw/bin/perl` updates the symlink cleanly."
    },
    {
      id: 182,
      topic: "ch3-8",
      type: "id",
      question: "Identify the web role responsible for managing site CONTENT and policy (like a newspaper editor), distinct from the Web System Administrator.",
      acceptedAnswers: ["webmaster"],
      correctDisplay: "Webmaster",
      explanation: "Ch. 3 Lesson 8 (§29.1.2): The Webmaster manages content and policy, while the Web SA manages the server machinery."
    },
    {
      id: 183,
      topic: "ch3-8",
      type: "id",
      question: "Identify the free certificate authority named in Lesson 8 for obtaining TLS certificates to enable HTTPS.",
      acceptedAnswers: ["lets encrypt", "let's encrypt", "letsencrypt"],
      correctDisplay: "Let's Encrypt",
      explanation: "Ch. 3 Lesson 8 (§29.1.7) specifically cites Let's Encrypt for free HTTPS/TLS certificates."
    },
    {
      id: 184,
      topic: "ch4-1",
      type: "id",
      question: "Identify the short-term external experts hired for a specific project (e.g., designing a scalable service), as opposed to contractors who add extra hands.",
      acceptedAnswers: ["consultants", "consultant"],
      correctDisplay: "Consultants",
      explanation: "Ch. 4 Lesson 1 (§30.2.1): Consultants are project experts; Contractors add extra hands ('Short-term help should grow long-term skills')."
    },
    {
      id: 185,
      topic: "ch4-2",
      type: "id",
      question: "Identify the phenomenon in Chapter 31 where achieving 100% uptime for months goes unnoticed while SAs are noticed mostly when something breaks.",
      acceptedAnswers: ["visibility paradox", "sa visibility paradox", "the sa visibility paradox"],
      correctDisplay: "The SA Visibility Paradox",
      explanation: "Ch. 4 Lesson 2 (§31.2): Because 100% uptime is invisible, SAs must manage positive visibility deliberately."
    },
    {
      id: 186,
      topic: "ch4-3",
      type: "id",
      question: "Identify the communication technique that uses the formula `I feel [soft emotion] when you [action]`.",
      acceptedAnswers: ["i statement", "i statements", "i-statement", "i-statements"],
      correctDisplay: "I Statement",
      explanation: "Ch. 4 Lesson 3 (§32.1.3.1): I Statements express soft emotion tied to specific actions so listeners don't become defensive."
    },
    {
      id: 187,
      topic: "ch4-4",
      type: "id",
      question: "Identify the four-step decision continuum for acquiring software/systems from ready-made to custom in-house.",
      acceptedAnswers: ["buy integrate glue build", "buy-integrate-glue-build", "buy versus build", "buy vs build", "buy, integrate, glue, build"],
      correctDisplay: "Buy–Integrate–Glue–Build (Buy vs. Build Continuum)",
      explanation: "Ch. 4 Lesson 4 (§33.1.4.3): Buy → Integrate → Glue → Build, judged by total time and money saved over system lifetime."
    },
    {
      id: 188,
      topic: "ch4-6",
      type: "id",
      question: "Identify the nontechnical interviewing technique built on the premise that 'past behavior predicts future behavior.'",
      acceptedAnswers: ["behavioral interviewing", "behavioral interview", "behavioral"],
      correctDisplay: "Behavioral Interviewing",
      explanation: "Ch. 4 Lesson 6 (§35.1.8): Behavioral interviewing asks 'Think of a time when...' on the premise that past behavior predicts future behavior."
    },
    {
      id: 189,
      topic: "ch4-7",
      type: "id",
      question: "Identify the Philippine Labor Code due-process rule (Art. 297; DOLE DO No. 147-15) consisting of a first written notice, opportunity to be heard, and second written notice.",
      acceptedAnswers: ["twin notice rule", "twin-notice rule", "twin notice"],
      correctDisplay: "Twin-Notice Rule",
      explanation: "Ch. 4 Lesson 7: Philippine due process for just-cause termination requires the Twin-Notice Rule."
    },
    {
      id: 190,
      topic: "ch4-7",
      type: "id",
      question: "Identify the stored file hashes maintained regularly with history to detect unauthorized back doors or logic bombs left by a departing SA.",
      acceptedAnswers: ["checksums", "checksum", "file checksums", "hashes", "file hashes"],
      correctDisplay: "Checksums (File Hashes)",
      explanation: "Ch. 4 Lesson 7 (§36.2.2): Regular file checksums (hashes) with stored history detect and date unauthorized file tampering."
    }
  ],

  flashcards: [
    // 3.1 Monitoring (4)
    { topic: "ch3-1", front: "Historical vs. Real-Time Monitoring", back: "• Historical (§22.1.1): Polls at intervals, condenses old data into averages, used for capacity planning & budget justification.\n• Real-Time (§22.1.2): Polls hosts/ports AND receives push traps; paired with alerting to catch immediate outages." },
    { topic: "ch3-1", front: "SNMP Ports & Security Best Practices", back: "• UDP 161: Manager GET/SET polling\n• UDP 162: Agent TRAP push alerts\n• Architecture: Manager, Agent, MIB, OIDs\n• Security: Use SNMPv3 (auth + encryption); NEVER leave 'public' community string in production." },
    { topic: "ch3-1", front: "4 Requirements of an Alerting System & Escalation", back: "1. Must reach a human\n2. Independent of monitored systems (don't email via a down mail server!)\n3. Multiple channels (SMS, chat, phone, email)\n4. Avoid alert fatigue\n• Escalation: On-call SA → Backup (15m) → Team Lead (1h) → Manager & Customers (4h)." },
    { topic: "ch3-1", front: "Active Monitoring, Scaling & Metamonitoring", back: "• Active Monitoring: Auto-fix only well-understood issues & log every action.\n• Scaling: Local data gatherers → one central master.\n• Metamonitoring: Separate check watching the monitoring master itself ('If no alert in 3 days, is the monitor dead?')." },

    // 3.2 Email (4)
    { topic: "ch3-2", front: "Email Travel Path (MUA / MTA / MDA)", back: "Sender MUA → (port 587) → MTA relay/transport → (port 25) → Spam/Virus Filter → MDA (delivery & store) → (IMAP/POP3) → Recipient MUA." },
    { topic: "ch3-2", front: "Email Ports & IMAP vs. POP3", back: "• SMTP Relay: 25 | Submission: 587 (STARTTLS) or 465 (TLS)\n• IMAP (143/993 TLS): Keeps mail ON server, synced across devices.\n• POP3 (110/995 TLS): Downloads mail to one device, usually removes from server." },
    { topic: "ch3-2", front: "SPF, DKIM & DMARC (DNS TXT Records)", back: "• SPF (RFC 7208): Lists authorized sending servers.\n• DKIM (RFC 6376): Digital signature verifying integrity.\n• DMARC (RFC 7489): Policy on failure (none, quarantine, reject) — start with p=none.\n• Plus MX records for incoming mail; NEVER run an open relay." },
    { topic: "ch3-2", front: "Email Policies & Simplicity Rules", back: "• Privacy policy must comply with RA 10173 (Data Privacy Act of 2012).\n• ONE internal/external namespace; NEVER reuse old addresses.\n• NEVER deliver mail to desktops (no reliable power/backups)." },

    // 3.3 Print (4)
    { topic: "ch3-3", front: "6 Elements of Print Architecture Policy", back: "1. Centralization\n2. Spooling\n3. Maintenance\n4. Accounting\n5. Supplies\n6. Standards" },
    { topic: "ch3-3", front: "Peer-to-Peer vs. Central Funnel Printing", back: "• Peer-to-Peer: Direct to printer; easy initially, hard to update drivers or control/bill.\n• Central Funnel: Jobs go to print server (spooler) → centralized drivers, quotas, smart routing. Mitigate single point of failure with a SECOND spooler." },
    { topic: "ch3-3", front: "CUPS & Windows Print Commands", back: "• Linux CUPS: `lpadmin -p NAME -E -v ipp://... -m everywhere` (IPP Everywhere = driverless), `lpstat -p`, `lp -d`, `cancel -a`.\n• Windows: `Add-Printer -ConnectionName \"\\\\printsrv\\LAB-PRN1\"`." },
    { topic: "ch3-3", front: "Print Monitoring, Environment & Abuse", back: "• Monitor spoolers + printers (SNMP).\n• Label printers physically.\n• Default duplex; recycle toxic toner; shred confidential printouts.\n• Printer abuse = policy + peer pressure (tech alone can't fix social problems)." },

    // 3.4 Data Storage (4)
    { topic: "ch3-4", front: "DAS vs. NAS vs. SAN", back: "• DAS: Direct cable to ONE server.\n• NAS: Shared files/folders over ordinary LAN (NFS for Linux, SMB/CIFS for Windows).\n• SAN: Dedicated low-latency network delivering raw block LUNs (Fibre Channel or iSCSI)." },
    { topic: "ch3-4", front: "RAID Levels (0, 1, 5, 6, 10)", back: "• RAID 0: Striping — fast, ZERO fault tolerance ('gives zero help').\n• RAID 1: Mirroring — 2 disks, 50% overhead.\n• RAID 5: Distributed parity — min 3 disks, survives 1 failure.\n• RAID 6: Double parity — survives 2 failures.\n• RAID 10: Mirrored stripes — min 4 disks, best reliability, costliest.\n• Remember: RAID is NOT a backup!" },
    { topic: "ch3-4", front: "5 Steps to Manage Storage & Storage SLA", back: "1. Assess needs (talk to depts FIRST, then measure)\n2. Map groups\n3. Spares policy (hot spares)\n4. Plan ahead\n5. Set standards\n• Storage SLA: Space, availability, performance, response time." },
    { topic: "ch3-4", front: "Access Density Gap, CDP & Linux Commands", back: "• Access density gap: Capacity grows 40–60%/yr while speed lags.\n• CDP: Continuous Data Protection (rollback to any exact moment).\n• Commands: `lsblk`, `df -h`, `du -sh`, `mdadm`, `cat /proc/mdstat`, `mkfs.ext4`." },

    // 3.5 Backup & Restore (4)
    { topic: "ch3-5", front: "3 Reasons for Restores & RPO vs. RTO", back: "• Reasons: Accidental deletion, Disk failure, Archival.\n• RPO (Recovery Point Objective): Max data loss/age acceptable.\n• RTO (Recovery Time Objective): Max downtime acceptable before service is restored." },
    { topic: "ch3-5", front: "Full vs. Incremental vs. Differential Backups", back: "• Full: Copies all; slowest backup, FASTEST restore (last full only).\n• Incremental: Since LAST backup; fastest/smallest backup, SLOWEST restore (last full + EVERY incremental).\n• Differential: Since last FULL; medium restore (last full + latest differential)." },
    { topic: "ch3-5", front: "CISA 3-2-1 Backup Rule", back: "• 3 copies of important data (1 primary + 2 backups)\n• 2 different types of storage media\n• 1 copy kept OFFSITE\n• Ransomware rule: Keep 1 copy offline or immutable!" },
    { topic: "ch3-5", front: "Restore Trust, Automation & Fire Drills", back: "• Goal is the RESTORE. Verify requester & protect backups like production.\n• Automate (`tar`, `rsync`, `cron`, `wbadmin`), centralize, keep an inventory.\n• Run periodic fire drills (restore to a different folder) & use native DB backup tools." },

    // 3.6 Remote Access (4)
    { topic: "ch3-6", front: "Remote Access Policy & 4 NIST SP 800-46 Types", back: "• 'Policy first, technology second' (define acceptable use, security, responsibilities, eligibility/cost BEFORE granting access).\n• 4 Types: Tunneling (VPN), Portals, Remote desktop (RDP/VNC), Direct app access." },
    { topic: "ch3-6", front: "The One Thing You NEVER Outsource", back: "NEVER outsource AUTHENTICATION! Always keep your central authentication database (AD/LDAP) in-house for auditing, MFA, and instant revocation." },
    { topic: "ch3-6", front: "How a Corporate VPN Works", back: "VPN Client → Encrypted Tunnel over Internet → Perimeter VPN Gateway/Firewall → Checks Login + MFA against Central Auth Server → Internal Servers." },
    { topic: "ch3-6", front: "SSH & RDP Hardening Rules", back: "• SSH: Key auth (`ssh-keygen -t ed25519`), `PasswordAuthentication no`, `PermitRootLogin no`.\n• RDP (port 3389): NEVER expose directly to Internet; allow SSH/RDP only from VPN or trusted networks." },

    // 3.7 Software Depot (4)
    { topic: "ch3-7", front: "6 Benefits of a Software Depot", back: "1. No duplicate effort\n2. Saves bandwidth (local cache)\n3. Consistent versions\n4. License compliance\n5. Trusted source (prevents malware/Trojan horses)\n6. Faster new-machine setup" },
    { topic: "ch3-7", front: "5-Step Process to Add Software to Depot", back: "1. Request\n2. Evaluate (licensing, security, need)\n3. Package & test\n4. Publish (with version number)\n5. Announce & update docs" },
    { topic: "ch3-7", front: "UNIX/Linux vs. Windows Software Depots", back: "• UNIX/Linux: Run directly from versioned network dirs (`/sw/perl-5.10.0`) via symlinks in `/sw/bin` (`ln -sfn` to switch/rollback).\n• Windows: Repository of `.MSI`/`.EXE` installers installed locally, pushed via AD Group Policy (`\\\\fileserver\\depot\\app.msi`)." },
    { topic: "ch3-7", front: "Depot Policy & Modern Package Tools", back: "• Restrict contributors strictly to block Trojan horses.\n• Modern tools: `apt` (Debian/Ubuntu), `dnf`/`yum` (RHEL/Fedora), `winget` (Windows), AD Group Policy (`.MSI`)." },

    // 3.8 Web Services (4)
    { topic: "ch3-8", front: "Web Request Lifecycle & Webmaster vs. Web SA", back: "• Flow: Browser → DNS → Web Server → Application → Database.\n• Webmaster: Manages CONTENT & policy (like an editor).\n• Web SA: Manages MACHINERY (servers, security, scaling); never be the content bottleneck." },
    { topic: "ch3-8", front: "Horizontal vs. Vertical Web Scaling (Ch. 29)", back: "• Horizontal: Replicate identical web servers + load balancer / round-robin DNS (challenge: share session data).\n• Vertical: Separate the layers (web, app, database) and resource each layer independently." },
    { topic: "ch3-8", front: "OWASP Top 10:2025 (A01–A10)", back: "A01 Broken Access Control | A02 Security Misconfiguration | A03 Software Supply Chain Failures | A04 Cryptographic Failures | A05 Injection | A06 Insecure Design | A07 Auth Failures | A08 Integrity Failures | A09 Logging/Alerting Failures | A10 Mishandling Exceptional Conditions." },
    { topic: "ch3-8", front: "Apache VirtualHost, Dev-Staging-Prod & Hosting", back: "• Apache VirtualHost (`a2ensite`, `apache2ctl configtest`, `systemctl reload apache2`); IIS = Site bindings.\n• 3 identical servers: Development → Staging/Test → Production (Web council owns change control).\n• Let's Encrypt = free TLS certs." },

    // 4.1 Org Structures (4)
    { topic: "ch4-1", front: "6 Team-Sizing Factors & 'No Magic Ratio'", back: "Factors: People/machines, Complexity, Type of work, Service levels, Criticality, Where time goes.\n• Ratios: Campus 500+:1 | High-tech 60:1–20:1 | Software dev 50:1–5:1.\n• Minimum: At least 2 SAs or a backup. Oversized team = missing skills (train/consult first)." },
    { topic: "ch4-1", front: "Funding Models & Reporting Chain (CTO vs. CFO)", back: "• Centralized (standards, but seen as cost center) vs. Decentralized (tailored, but duplicated effort).\n• 3 Questions: Who pays? How does it scale? What do customers get?\n• CTO = IT as INVESTMENT; CFO/COO = IT as COST (often under facilities)." },
    { topic: "ch4-1", front: "4 Kinds of Work & Centralize vs. Distribute", back: "• Work: Maintenance/support, Deployment (protected from urgent requests), Design, Senior generalists.\n• Centralize: Infrastructure (auth, email, DNS, security) & Tier-1 Helpdesk.\n• Distribute: Customer support close to departments." },
    { topic: "ch4-1", front: "Consultants vs. Contractors & Sample Orgs", back: "• Consultants (project experts) & Contractors (extra hands): 'Short-term help should grow long-term skills.'\n• Medium org: dedicated helpdesk before 1,000 staff.\n• E-commerce: revenue systems first.\n• University: tight budgets, centralize despite fiefdoms." },

    // 4.2 Perception & Visibility (4)
    { topic: "ch4-2", front: "Perception vs. Visibility & Day-One Rule", back: "• Perception = Quality (HOW people see you).\n• Visibility = Quantity (HOW MUCH people see of you).\n• Day 1: PC + ALL accounts ready on Day 1 ('Day one shapes every day after'; good start makes later errors look like a fluke)." },
    { topic: "ch4-2", front: "Priority Order & Clerk vs. Advocate", back: "• Priority: Emergencies → Quick requests → Longer requests.\n• System Clerk: Reactive, obeys literally ('faster NIC' fixes nothing).\n• System Advocate: Proactive, finds real need ('measures slow PC' → fixes RAM/disk)." },
    { topic: "ch4-2", front: "3-Step Automation Rule & Visibility Paradox", back: "• Automation: (1) Do manually first → (2) Automate exact steps → (3) Improve/add features.\n• Visibility Paradox: 100% uptime goes unnoticed; SAs are noticed when things break—build positive visibility deliberately!" },
    { topic: "ch4-2", front: "6 Visibility Builders & Email-to-All Rule", back: "• 6 Ways: Timestamped status page, management 1-on-1s, physical visibility, town halls, short newsletters, lunch with customers.\n• All-customer email: 'Short, clear, first sentence first' (what, when, who, improvement, contact)." },

    // 4.3 Being Happy (4)
    { topic: "ch4-3", front: "Follow-Through & 6 Time Management Techniques", back: "• Follow-through: 'Do what you said you would do' with ONE organizer.\n• 6 Techniques: Monthly goals ('fix the leak, not just mop the floor'), 5-min morning plan, handle paper once, stay focused, daily tasks first, precompile decisions." },
    { topic: "ch4-3", front: "I Statements & 3 Active Listening Tools", back: "• I Statement: 'I feel [soft emotion] when you [action].'\n• Active Listening: (1) Mirroring (repeat in own words), (2) Summary statements, (3) Reflection (name the feeling)." },
    { topic: "ch4-3", front: "5 Negotiation Steps & Pro Development", back: "• Negotiation: (1) Aim win-win, (2) Recognize before signing, (3) Plan must-haves/give-ups/secrets, (4) Easy points first, (5) Use silence.\n• 1-day tutorials = tactical skills; Week-long conferences = strategic vision." },
    { topic: "ch4-3", front: "Loving Your Job & Managing Your Manager", back: "• Helping people outlasts money; your manager affects happiness more than the work.\n• Managing your manager: Learn their priorities, report early, make them look good, keep an 'awards wall' of thank-yous." },

    // 4.4 Tech Managers (4)
    { topic: "ch4-4", front: "Technical Manager: Dual Role & Responsibilities", back: "• Dual role: Senior SA (mentor/tech resource) + Manager (budgets/contracts/alignment).\n• Primary job: Communicate priorities, provide resources, keep morale high (accept blame externally for the group!)." },
    { topic: "ch4-4", front: "Speaking to Nontechnical Execs", back: "Speak business language with graphs and numbers: translate technical issues into COST, RISK, TIME, and SERVICE QUALITY." },
    { topic: "ch4-4", front: "Impact vs. Effort Matrix (Priority 1 to 4)", back: "1. Big impact, small effort\n2. Big impact, big effort\n3. Small impact, small effort\n4. Small impact, big effort\nRule: Choose biggest IMPACT over least effort!" },
    { topic: "ch4-4", front: "Buy–Integrate–Glue–Build Continuum", back: "1. Buy (ready-made)\n2. Integrate (configure/customize)\n3. Glue (connect with code)\n4. Build (write in-house)\nQuestion: 'Which saves the most time and money over the life of the system?'" },

    // 4.5 Nontech Managers (4)
    { topic: "ch4-5", front: "Nontechnical Manager Core Duties & Shielding", back: "Set priorities, provide resources, keep morale high—relying on trust & respect. Shield SAs from office politics and support them in good times and bad." },
    { topic: "ch4-5", front: "Bridging Language Gap & Staff Meetings", back: "• Techs drop jargon & state business impact; managers share relevant news, ask questions, respect expertise.\n• Quarterly meetings: 'Share the direction, empower the how.'" },
    { topic: "ch4-5", front: "1-Year Plan, Budgeting & 5-Year Vision", back: "• SAs build 1-year plan & senior SAs estimate costs for the budget; manager secures funds IN ADVANCE.\n• 5-year vision: IT services last 3–5 years, so plan upgrades early." },
    { topic: "ch4-5", front: "Pro Development & Single Point of Contact", back: "• Professional development = top driver of SA job satisfaction (share conferences fairly).\n• Single point of contact in each customer group tracks hot issues." },

    // 4.6 Hiring SAs (4)
    { topic: "ch4-6", front: "2 Stages of Hiring & Job Description vs. Job Ad", back: "• Stages: (1) Identify (more complicated) & (2) Persuade (win + retain).\n• JD: Responsibilities + Required skills (top items first; essential vs. desired). Job Ad = JD rewritten for outsiders + contact info." },
    { topic: "ch4-6", front: "Hire the Skill vs. Hire the Person & Skill Cost", back: "• Hire the Skill: Well-defined tactical roles.\n• Hire the Person: Senior SAs (intelligence, creativity, imagination).\n• 1 talented nearly-overqualified motivated SA > 2 unmotivated SAs; keep growing pay in step." },
    { topic: "ch4-6", front: "Technical vs. Behavioral Interviewing", back: "• Technical: Start easy; secret is FOLLOW-UP ('why?', 'what if...?'); ask experience not self-ratings (`ping 8.8.8.8` → DNS; backup → ask requirements first).\n• Behavioral: Past behavior predicts future behavior." },
    { topic: "ch4-6", front: "Recruiting & Retention Maxim", back: "• Best source = referrals; educate recruiters; move fast.\n• Retention: 'People take jobs for money but leave because of bad managers.' Automate tedious work and recognize staff." },

    // 4.7 Firing SAs (4)
    { topic: "ch4-7", front: "5-Step Firing Process & Timing Rule", back: "1. Follow HR policy (#1 rule!)\n2. Use a checklist\n3. Physical access\n4. Remote access\n5. Service access\n• Timing: Remove access at the EXACT moment the person is told; keep need-to-know." },
    { topic: "ch4-7", front: "Philippine Twin-Notice Rule (Art. 297 / DO 147-15)", back: "1. First written notice: Specific grounds & facts + chance to explain.\n2. Opportunity to be heard: Written response and/or hearing.\n3. Second written notice: Final decision & reasons." },
    { topic: "ch4-7", front: "3 Access Tiers & Starting Checklist", back: "• Defense-in-depth tiers (separate): Physical (keys/badges), Remote (VPN/SSH/RDP), Service (AD/LDAP/DBs/RADIUS).\n• Start from the NEW-HIRE CHECKLIST: undo everything granted at onboarding. Single auth DB makes revocation instant." },
    { topic: "ch4-7", front: "Disable Don't Delete, Shared Passwords & Checksums", back: "• Golden Rule: 'Disable, do not delete' (`Disable-ADAccount`, `usermod -L -e 1` + `pkill -KILL -u`) for investigation/recovery.\n• Change ALL shared admin passwords & revoke VPN certs.\n• Compare system file checksums (hashes) with history to catch back doors/logic bombs." }
  ],

  reviewer: [
    {
      topic: "ch3-1",
      title: "3.1: Service Monitoring (Ch. 22)",
      bullets: [
        "<strong>Maxim:</strong> <em>'Nothing deserves the name service until it is monitored.'</em> 4 Purposes: detect &amp; fix before users notice, find root source, predict/avoid trends, show achievements.",
        "<strong>Historical vs. Real-Time:</strong> Historical polls at intervals &amp; condenses old data for capacity planning/trends; Real-Time checks current status &amp; receives <strong>traps</strong> to trigger alerts.",
        "<strong>SNMP (RFC 3411–3418):</strong> Manager, Agent, MIB, OIDs. <strong>UDP 161</strong> = GET/SET; <strong>UDP 162</strong> = TRAP. Use <strong>SNMPv3</strong> (auth + encryption) and never leave <code>public</code>.",
        "<strong>Alerting &amp; Escalation:</strong> Reach a human, stay <strong>independent</strong> of monitored systems, use multiple channels, avoid alert fatigue. Escalate by time (e.g., 15m backup → 1h lead → 4h manager/customers).",
        "<strong>Active, Scaling &amp; Meta:</strong> Active fixes only well-understood problems &amp; logs every action. Scale via local data gatherers → central master. <strong>Metamonitoring</strong> watches the master monitor itself. Tools: Nagios, Zabbix, Prometheus+Grafana, PRTG."
      ]
    },
    {
      topic: "ch3-2",
      title: "3.2: Email Service (Ch. 23)",
      bullets: [
        "<strong>Path &amp; Roles:</strong> Sender MUA → (587) → MTA relay → (25) → Spam/Virus Filter → MDA (store) → (IMAP/POP3) → Recipient MUA.",
        "<strong>Ports:</strong> SMTP <code>25</code> (relay); Submission <code>587</code>/<code>465</code>; IMAP <code>143</code>/<code>993</code> (stays on server, synced); POP3 <code>110</code>/<code>995</code> (downloads to 1 device).",
        "<strong>Policies &amp; Design:</strong> Privacy policy complies with <strong>RA 10173 (Data Privacy Act of 2012)</strong>. Use 1 namespace, never reuse old addresses, never deliver to desktops, never run an open relay.",
        "<strong>Anti-Spam &amp; Auth (DNS TXT):</strong> 50%+ mail is UCE/spam—filter at relay. <strong>SPF</strong> (authorized senders), <strong>DKIM</strong> (signature integrity), <strong>DMARC</strong> (<code>none</code> → <code>quarantine</code> → <code>reject</code>; start with <code>p=none</code>). <strong>MX</strong> records route inbound mail; <strong>S/MIME</strong> encrypts messages."
      ]
    },
    {
      topic: "ch3-3",
      title: "3.3: Print Service (Ch. 24)",
      bullets: [
        "<strong>Centralization &amp; Policy:</strong> Shared printers cut per-page cost vs. desk printers. 6 Policy items: Centralization, Spooling, Maintenance, Accounting, Supplies, Standards.",
        "<strong>Peer-to-Peer vs. Central Funnel:</strong> Central funnel (print server/spooler) gives single-place driver updates, quotas, smart routing; fix single point of failure with a <strong>second spooler</strong>.",
        "<strong>Commands &amp; Operations:</strong> CUPS <code>lpadmin -p ... -m everywhere</code> (IPP Everywhere driverless), <code>lpstat -p</code>, <code>lp</code>, <code>cancel -a</code>; Windows <code>Add-Printer</code>. Label printers physically; monitor via SNMP.",
        "<strong>Environment &amp; Abuse:</strong> Default duplex, recycle toxic toner, use trained clerks for refills, shred confidential pages, solve printer abuse via <strong>policy &amp; peer pressure</strong>."
      ]
    },
    {
      topic: "ch3-4",
      title: "3.4: Data Storage (Ch. 25)",
      bullets: [
        "<strong>DAS / NAS / SAN:</strong> DAS = direct cable to 1 server; NAS = LAN file server (<strong>NFS</strong>, <strong>SMB/CIFS</strong>); SAN = dedicated storage network giving raw block <strong>LUNs</strong> (<strong>Fibre Channel</strong>, <strong>iSCSI</strong>).",
        "<strong>RAID:</strong> <strong>0</strong> = striping (no fault tolerance); <strong>1</strong> = mirroring (50% overhead); <strong>5</strong> = distributed parity (min 3, survives 1 failure); <strong>6</strong> = double parity (2 failures); <strong>10</strong> = mirrored stripes (min 4, best reliability, costliest). <strong>Hot spare</strong> auto-rebuilds. <strong>RAID ≠ backup!</strong>",
        "<strong>Management &amp; SLA:</strong> Talk to depts first, then measure. 8 drives = 8× failure risk. SLA covers space, availability, performance, response time. Access density gap: capacity grows 40–60%/yr. <strong>CDP</strong> = point-in-time rollback. Commands: <code>lsblk</code>, <code>df -h</code>, <code>du -sh</code>, <code>mdadm</code>, <code>/proc/mdstat</code>."
      ]
    },
    {
      topic: "ch3-5",
      title: "3.5: Backup and Restore (Ch. 26)",
      bullets: [
        "<strong>Goal &amp; Reasons:</strong> <em>'The goal is the RESTORE.'</em> 3 Reasons: accidental deletion, disk failure, archival.",
        "<strong>RPO &amp; RTO (NIST SP 800-34):</strong> <strong>RPO</strong> = max acceptable data loss/age; <strong>RTO</strong> = max acceptable downtime.",
        "<strong>Backup Types:</strong> <strong>Full</strong> (fastest restore, most storage); <strong>Incremental</strong> (since last backup; fastest/smallest backup, slowest restore—needs full + every incremental); <strong>Differential</strong> (since last full; medium restore—full + latest diff; day 11 crossover example).",
        "<strong>3-2-1 Rule &amp; Trust:</strong> 3 copies, 2 media types, 1 offsite (+ offline/immutable for ransomware). Verify requesters, secure backups like production, automate (<code>tar</code>, <code>rsync</code>, <code>cron</code>, <code>wbadmin</code>), keep inventory, run <strong>fire drills</strong>, use native DB tools."
      ]
    },
    {
      topic: "ch3-6",
      title: "3.6: Remote Access Service (Ch. 27)",
      bullets: [
        "<strong>Maxim &amp; Policy:</strong> Build official access or users build insecure workarounds. <strong>'Policy first, technology second.'</strong> Document support hours and BYOD/supported devices.",
        "<strong>4 NIST SP 800-46 Types:</strong> Tunneling (VPN), Portals, Remote desktop (RDP/VNC), Direct application access.",
        "<strong>Central Auth &amp; Outsourcing:</strong> <strong>NEVER outsource authentication</strong>—keep one central auth DB (AD/LDAP) in-house with <strong>MFA</strong> for instant revocation. Guard against perimeter bridging.",
        "<strong>SSH &amp; RDP Security:</strong> Use Ed25519 keys, <code>PasswordAuthentication no</code>, <code>PermitRootLogin no</code>. Allow SSH/RDP only via VPN/trusted networks; never expose RDP <strong>port 3389</strong> to the Internet."
      ]
    },
    {
      topic: "ch3-7",
      title: "3.7: Software Depot Service (Ch. 28)",
      bullets: [
        "<strong>Benefits &amp; Policy:</strong> Eliminates duplicate effort, caches bandwidth, ensures consistent versions, tracks licenses, blocks malware/Trojans (restrict contributors strictly!).",
        "<strong>5-Step Process:</strong> Request → Evaluate → Package &amp; test → Publish (versioned) → Announce.",
        "<strong>UNIX/Linux vs. Windows:</strong> UNIX/Linux runs directly from versioned depot dirs via symlinks in <code>/sw/bin</code> (<code>ln -sfn</code> switches/rolls back); Windows hosts <code>.MSI</code>/<code>.EXE</code> installers pushed via AD Group Policy (<code>\\\\fileserver\\depot\\app.msi</code>).",
        "<strong>Tools:</strong> <code>apt</code> (Debian/Ubuntu), <code>dnf</code>/<code>yum</code> (RHEL/Fedora), <code>winget</code> (Windows). Replicate popular packages locally and symlink host-specific configs."
      ]
    },
    {
      topic: "ch3-8",
      title: "3.8: Web Services (Ch. 29)",
      bullets: [
        "<strong>Lifecycle &amp; Roles:</strong> Browser → DNS → Web Server (Apache/Nginx/IIS) → App → DB. <strong>Webmaster</strong> = content/policy; <strong>Web SA</strong> = machinery/security/scaling (not content bottleneck).",
        "<strong>Virtual Hosting &amp; Monitoring:</strong> Apache Name-based VirtualHosts (<code>a2ensite</code>, <code>apache2ctl configtest</code>, <code>systemctl reload apache2</code>); IIS = Site bindings. Monitor HTTP 404/500, response time, TLS expiry, log disk.",
        "<strong>Scaling:</strong> <strong>Horizontal</strong> = identical servers + load balancer/round-robin DNS (session sharing challenge); <strong>Vertical</strong> (Ch. 29) = separate web, app, and DB layers.",
        "<strong>Security &amp; Publishing:</strong> HTTPS (Let's Encrypt), least privilege, <strong>OWASP Top 10:2025</strong> (A01 Broken Access Control, A02 Security Misconfiguration, A03 Supply Chain, A04 Crypto, A05 Injection). 3-server workflow: <strong>Dev → Staging → Production</strong>; Web council owns change control."
      ]
    },
    {
      topic: "ch4-1",
      title: "4.1: Organizational Structures (Ch. 30)",
      bullets: [
        "<strong>Sizing &amp; Ratios:</strong> Understaffing is more common; oversized struggling teams lack skills (train/consult first). 6 Factors: people/machines, complexity, work type, SLAs, criticality, where time goes. Ratios: 500+:1 campus, 60–20:1 high-tech, 50–5:1 dev. Min: <strong>2 SAs</strong> or a backup.",
        "<strong>Funding &amp; Chain:</strong> Centralized vs. Decentralized (answer: Who pays? How does it scale? What do customers get?). CTO = investment; CFO/COO = cost (facilities).",
        "<strong>Work &amp; Structure:</strong> Maintenance, Deployment (protected from urgent requests), Design, Senior generalists. Centralize Infrastructure &amp; Tier-1 Helpdesk; distribute Customer Support. Consultants/Contractors must grow in-house skills."
      ]
    },
    {
      topic: "ch4-2",
      title: "4.2: Perception and Visibility (Ch. 31)",
      bullets: [
        "<strong>Perception vs. Visibility:</strong> Perception = Quality (HOW); Visibility = Quantity (HOW MUCH). PC + all accounts ready <strong>Day 1</strong>.",
        "<strong>Attitude &amp; Priorities:</strong> Say <em>'customers'</em> not <em>'users'</em>; #1 attitude problem = disrespect. Order: Emergencies → Quick requests → Longer requests.",
        "<strong>Clerk vs. Advocate &amp; Automation:</strong> Clerk obeys literally; Advocate finds root need (slow PC example). 3-Step Automation: manual first → automate exact steps → improve.",
        "<strong>Visibility Paradox &amp; Comms:</strong> 100% uptime is invisible. Use timestamped status page, mgmt 1-on-1s, physical presence, town halls, short newsletters, lunch. All-customer mail: <strong>first sentence first</strong>."
      ]
    },
    {
      topic: "ch4-3",
      title: "4.3: Being Happy (Ch. 32)",
      bullets: [
        "<strong>Follow-Through &amp; Time:</strong> Keep ONE organizer; record promises immediately. Work smarter (interruption-driven job): monthly goals (<em>'fix the leak'</em>), 5-min morning plan, handle paper once, focus, daily tasks first, precompile decisions.",
        "<strong>Communication:</strong> <strong>I Statements</strong> (<code>I feel [soft emotion] when you [action]</code>). <strong>Active Listening:</strong> Mirroring, Summary statements, Reflection.",
        "<strong>Growth, Negotiation &amp; Boss:</strong> 1-day tutorials = tactical skills; week-long conferences = strategic vision. 5 Negotiation steps (win-win, recognize, plan, easy first, silence). Help people > money; manager shapes happiness most; manage your manager &amp; keep an awards wall."
      ]
    },
    {
      topic: "ch4-4",
      title: "4.4: Guide for Technical Managers (Ch. 33)",
      bullets: [
        "<strong>Role &amp; Duties:</strong> Senior SA + Manager; communicate priorities, provide resources, keep morale high. Accept blame externally for the group; track 5-year career goals.",
        "<strong>Business Language:</strong> Speak to nontechnical execs using graphs/numbers in terms of <strong>cost, risk, time, and service quality</strong>.",
        "<strong>Impact–Effort Matrix:</strong> 1. Big impact/small effort → 2. Big impact/big effort → 3. Small impact/small effort → 4. Small impact/big effort. Choose biggest IMPACT over least effort.",
        "<strong>Buy–Integrate–Glue–Build:</strong> Pick whichever saves the most time and money over the life of the system."
      ]
    },
    {
      topic: "ch4-5",
      title: "4.5: Guide for Nontechnical Managers (Ch. 34)",
      bullets: [
        "<strong>Trust, Morale &amp; Shielding:</strong> Rely on senior SAs for technical detail; <strong>shield team from politics</strong>.",
        "<strong>Language Gap &amp; Meetings:</strong> Techs translate to business impact without jargon; managers share relevant news and ask questions. Quarterly meetings: <strong>'Share the direction, empower the how.'</strong>",
        "<strong>Planning &amp; Growth:</strong> Build 1-year plans, involve senior SAs in budget estimates, fund in advance, maintain a <strong>5-year vision</strong> (3–5 yr service lifecycle), invest in professional development, keep a single point of contact per group."
      ]
    },
    {
      topic: "ch4-6",
      title: "4.6: Hiring System Administrators (Ch. 35)",
      bullets: [
        "<strong>2 Stages &amp; JD:</strong> Identify (more complicated) &amp; Persuade (retain). JD = Responsibilities + Required skills (top first; essential vs. desired); Job Ad = JD for outsiders + contact info.",
        "<strong>Skill vs. Person:</strong> Hire the Skill (tactical PC roles) vs. Hire the Person (senior SAs: intelligence, creativity). 1 nearly-overqualified motivated SA &gt; 2 unmotivated SAs; keep pay growing.",
        "<strong>Interviewing &amp; Retention:</strong> Best candidates = referrals; move fast. Tech secret = <strong>FOLLOW-UP questions</strong> (<code>ping 8.8.8.8</code> → DNS; backup → requirements first). Behavioral = past predicts future. <strong>'People take jobs for money but leave because of bad managers.'</strong>"
      ]
    },
    {
      topic: "ch4-7",
      title: "4.7: Firing System Administrators (Ch. 36)",
      bullets: [
        "<strong>5 Steps &amp; Due Process:</strong> 1. <strong>Follow HR policy</strong> (#1 rule), 2. Checklist (start from <strong>new-hire checklist</strong>), 3. Physical, 4. Remote, 5. Service access. Remove access at exact moment told. PH <strong>Twin-Notice Rule</strong> (Art. 297 / DO 147-15): 1st notice → hearing/response → 2nd notice.",
        "<strong>Disable Don't Delete:</strong> Single auth DB (AD/LDAP) makes instant cutoff easy. Golden rule: <strong>'Disable, do not delete'</strong> (<code>Disable-ADAccount</code>, <code>usermod -L -e 1</code> + <code>pkill -KILL -u</code>).",
        "<strong>Post-Termination Security:</strong> Revoke VPN certs, change ALL shared admin passwords, compare system file <strong>checksums (hashes)</strong> with history to catch back doors and logic bombs."
      ]
    }
  ],

  glossaryCategories: [
    { id: "protocols", label: "Protocols, Ports & Commands" },
    { id: "services", label: "Services & Architecture (Ch. 3)" },
    { id: "management", label: "Management & Leadership (Ch. 4)" },
    { id: "hr-sec", label: "HR, Hiring & Security Policies" }
  ],

  glossary: [
    // ==================== PROTOCOLS, PORTS & COMMANDS (25) ====================
    { term: "SNMP (UDP 161 / 162)", def: "Simple Network Management Protocol (RFC 3411–3418). UDP 161 = Manager GET/SET polling; UDP 162 = Agent TRAP push alert. Use SNMPv3 for authentication & encryption; never leave 'public'.", category: "protocols", module: "3.1" },
    { term: "MIB & OID", def: "Management Information Base (tree structure organizing device values) and Object Identifier (unique ID for a specific value, e.g., sysUpTime.0).", category: "protocols", module: "3.1" },
    { term: "SMTP (Port 25) & Submission (587 / 465)", def: "Simple Mail Transfer Protocol. Port 25 = server-to-server mail relay; Port 587 (STARTTLS) or 465 (implicit TLS) = client outgoing mail submission.", category: "protocols", module: "3.2" },
    { term: "IMAP (Port 143 / 993 TLS)", def: "Internet Message Access Protocol — reads email while keeping messages on the server so multiple devices stay synchronized.", category: "protocols", module: "3.2" },
    { term: "POP3 (Port 110 / 995 TLS)", def: "Post Office Protocol v3 — downloads email to a single client device and usually removes messages from the server.", category: "protocols", module: "3.2" },
    { term: "SPF (RFC 7208)", def: "Sender Policy Framework — DNS TXT record listing which mail servers are authorized to send email for your domain (e.g., `v=spf1 mx -all`).", category: "protocols", module: "3.2" },
    { term: "DKIM (RFC 6376)", def: "DomainKeys Identified Mail — cryptographic digital signature proving an email was not altered in transit.", category: "protocols", module: "3.2" },
    { term: "DMARC (RFC 7489)", def: "DNS TXT policy telling receiving servers what to do when SPF/DKIM fail: `none` (deliver/monitor), `quarantine` (spam), or `reject`. Roll out starting at `p=none`.", category: "protocols", module: "3.2" },
    { term: "MX Record & `dig +short TXT`", def: "MX = DNS record identifying incoming mail servers for a domain. `dig +short TXT` verifies SPF/DMARC DNS records from the CLI.", category: "protocols", module: "3.2" },
    { term: "CUPS & IPP Everywhere (`-m everywhere`)", def: "Common UNIX Printing System. `lpadmin -p NAME -E -v ipp://... -m everywhere` enables driverless printing; managed with `lpstat -p`, `lp -d`, and `cancel -a`.", category: "protocols", module: "3.3" },
    { term: "`Add-Printer -ConnectionName`", def: "Windows PowerShell cmdlet to connect a client workstation to a shared print server queue (e.g., `\\\\printsrv\\LAB-PRN1`).", category: "protocols", module: "3.3" },
    { term: "NFS & SMB/CIFS", def: "Network file-sharing protocols used by NAS devices over an ordinary LAN: NFS for Linux/UNIX and SMB/CIFS for Windows.", category: "protocols", module: "3.4" },
    { term: "Fibre Channel & iSCSI", def: "Block-storage transport protocols used by Storage-Area Networks (SANs) to present raw disk LUNs to servers.", category: "protocols", module: "3.4" },
    { term: "`lsblk`, `df -h`, `du -sh`", def: "Linux storage commands: `lsblk` lists block disks/partitions, `df -h` shows free filesystem space, and `du -sh` shows directory space usage.", category: "protocols", module: "3.4" },
    { term: "`mdadm` & `/proc/mdstat`", def: "Linux software RAID tool (`mdadm --create`) and kernel status file (`cat /proc/mdstat`) for monitoring RAID sync/rebuild progress.", category: "protocols", module: "3.4" },
    { term: "`tar`, `rsync`, `cron` & `wbadmin`", def: "Backup utilities: `tar -czf` (archive/compress), `rsync -a --delete` (incremental sync), `cron` (scheduling, e.g., `0 23 * * 5`), and `wbadmin` (Windows Server Backup).", category: "protocols", module: "3.5" },
    { term: "SSH (`ed25519`) & RDP (Port 3389)", def: "Secure remote login (`ssh-keygen -t ed25519`, `PasswordAuthentication no`, `PermitRootLogin no`) and Windows Remote Desktop (`mstsc`; never expose port 3389 directly to the Internet).", category: "protocols", module: "3.6" },
    { term: "`ln -sfn` (Symlink Rollback)", def: "Atomic symbolic link update in `/sw/bin` used in UNIX/Linux software depots to switch default tool versions or roll back immediately.", category: "protocols", module: "3.7" },
    { term: "`apt`, `dnf`/`yum` & `winget`", def: "Modern software depot/package managers: `apt` (Debian/Ubuntu), `dnf`/`yum` (RHEL/Fedora), and `winget` (Windows).", category: "protocols", module: "3.7" },
    { term: "Apache VirtualHost & IIS Site Bindings", def: "Host multiple domain websites on one server using Apache `<VirtualHost *:80>` (`a2ensite`, `apache2ctl configtest`, `systemctl reload apache2`) or Windows IIS Site bindings.", category: "protocols", module: "3.8" },
    { term: "HTTP 404 / 500 & Let's Encrypt", def: "Key web error codes to monitor (404 Not Found, 500 Server Error) alongside TLS certificate expiration; Let's Encrypt provides free TLS certs for HTTPS.", category: "protocols", module: "3.8" },
    { term: "`nc -zv` & `snmpget`", def: "Diagnostic checks automated by monitoring tools: `nc -zv host port` checks if a TCP port is open; `snmpget` queries a device MIB OID.", category: "protocols", module: "3.1" },
    { term: "`ping 8.8.8.8` (Interview Diagnostic)", def: "Classic technical interview scenario: if `ping 8.8.8.8` succeeds while websites fail to open, DNS resolution is the likely cause.", category: "protocols", module: "4.6" },
    { term: "`Disable-ADAccount` & `Get-ADUser`", def: "Active Directory PowerShell cmdlets used during offboarding to disable (not delete) a departing SA's account and inspect group memberships (`MemberOf`).", category: "protocols", module: "4.7" },
    { term: "`usermod -L -e 1` & `pkill -KILL -u`", def: "Linux offboarding commands to lock and expire a departing user account and immediately terminate all their running processes/sessions.", category: "protocols", module: "4.7" },

    // ==================== SERVICES & ARCHITECTURE — CH. 3 (25) ====================
    { term: "Historical vs. Real-Time Monitoring", def: "Historical polls on schedules and condenses older data into averages for capacity planning; Real-Time checks current availability and receives traps to trigger alerts.", category: "services", module: "3.1" },
    { term: "Active Monitoring System", def: "Monitoring that automatically resolves known, well-understood issues (e.g., restarting a crashed web daemon or clearing temp files) while logging every action.", category: "services", module: "3.1" },
    { term: "Metamonitoring & Data Gatherers", def: "Scaling monitoring with local data gatherers reporting to a central master, plus a separate metamonitoring check that watches the master itself.", category: "services", module: "3.1" },
    { term: "MUA, MTA & MDA", def: "Email components: MUA = Mail User Agent (client), MTA = Mail Transfer Agent (relay/transport), MDA = Mail Delivery Agent (stores mail in mailbox).", category: "services", module: "3.2" },
    { term: "4 Email Building Blocks & Namespace", def: "Reliability, Simplicity ('complexity decreases reliability'), Generality (open protocols), Automation. Use one internal/external namespace and never reuse old addresses.", category: "services", module: "3.2" },
    { term: "S/MIME & Open Relay", def: "S/MIME = easy-to-use email encryption for confidential data. Open relay = misconfigured SMTP server forwarding anyone's mail (never run one!).", category: "services", module: "3.2" },
    { term: "Peer-to-Peer vs. Central Funnel Printing", def: "Peer-to-Peer sends jobs straight to printers; Central Funnel routes jobs through a print server (spooler) for central drivers, quotas, and smart routing (+2nd spooler for redundancy).", category: "services", module: "3.3" },
    { term: "6 Print Policy Elements", def: "Centralization, Spooling, Maintenance, Accounting, Supplies, and Standards.", category: "services", module: "3.3" },
    { term: "DAS, NAS & SAN", def: "DAS = disk cabled to 1 server; NAS = file server on normal LAN (NFS/SMB); SAN = dedicated high-speed network serving raw block LUNs (Fibre Channel/iSCSI).", category: "services", module: "3.4" },
    { term: "RAID 0, 1, 5, 6 & 10", def: "0 = striping (no fault tolerance); 1 = mirroring; 5 = single distributed parity (min 3 disks); 6 = double parity (2 failures); 10 = mirrored stripes (min 4, best reliability/costliest). RAID ≠ backup.", category: "services", module: "3.4" },
    { term: "Hot Spare & Access Density Gap", def: "Hot spare = idle drive ready to auto-rebuild a failed disk. Access density gap = disk capacity grows 40–60%/yr while disk access speed lags.", category: "services", module: "3.4" },
    { term: "Continuous Data Protection (CDP)", def: "Storage technology recording every write/change continuously so data can be rolled back to any exact point in time.", category: "services", module: "3.4" },
    { term: "RPO vs. RTO (NIST SP 800-34)", def: "RPO (Recovery Point Objective) = maximum acceptable data age/loss; RTO (Recovery Time Objective) = maximum acceptable downtime until service restoration.", category: "services", module: "3.5" },
    { term: "Full, Incremental & Differential Backups", def: "Full = all data (fastest restore); Incremental = since last backup of any type (fastest backup, slowest restore); Differential = since last full (needs full + latest diff).", category: "services", module: "3.5" },
    { term: "CISA 3-2-1 Backup Rule", def: "Keep 3 copies of data on 2 different media types with 1 copy offsite—plus an offline or immutable copy to resist ransomware.", category: "services", module: "3.5" },
    { term: "Backup Fire Drills", def: "Periodically restoring a random file to a separate folder to prove backups, inventory, and restore procedures actually work.", category: "services", module: "3.5" },
    { term: "4 Remote Access Types (NIST SP 800-46)", def: "Tunneling (VPN), Portals (browser apps), Remote desktop (RDP/VNC), and Direct application access (HTTPS).", category: "services", module: "3.6" },
    { term: "VPN Gateway & Perimeter Bridging", def: "VPN gateway terminates encrypted Internet tunnels and checks central auth + MFA. Perimeter bridging occurs if a dual-homed/misconfigured remote host bridges internal LAN to the Internet.", category: "services", module: "3.6" },
    { term: "Software Depot & 5-Step Workflow", def: "Central library of tested, approved software. Workflow: Request → Evaluate → Package & test → Publish (versioned) → Announce.", category: "services", module: "3.7" },
    { term: "UNIX vs. Windows Software Depots", def: "UNIX/Linux executes apps directly from versioned dirs via `/sw/bin` symlinks; Windows hosts `.MSI`/`.EXE` installers installed locally (e.g., via AD Group Policy).", category: "services", module: "3.7" },
    { term: "Webmaster vs. Web System Administrator", def: "Webmaster manages site CONTENT & policy (like an editor); Web SA manages MACHINERY (servers, security, scaling) and must not be a content bottleneck.", category: "services", module: "3.8" },
    { term: "4 Web Service Architectures", def: "Static web server, CGI/dynamic server, Database-driven site (e.g., enrollment/shopping), and Multimedia server (high storage/bandwidth).", category: "services", module: "3.8" },
    { term: "Horizontal vs. Vertical Web Scaling", def: "Horizontal = replicate identical servers behind round-robin DNS/load balancer (shared session challenge); Vertical (Ch. 29) = separate web, application, and database layers.", category: "services", module: "3.8" },
    { term: "Dev → Staging → Production & Web Council", def: "Three identical servers for high-visibility sites (build → review/test → live), governed by a stakeholder web council owning change control.", category: "services", module: "3.8" },
    { term: "Third-Party Web Hosting", def: "Offloads servers/power/cooling/uptime to a provider, trading off local data control, vendor dependence, and unified login complexity.", category: "services", module: "3.8" },

    // ==================== MANAGEMENT & LEADERSHIP — CH. 4 (25) ====================
    { term: "6 SA Team-Sizing Factors", def: "People & machines, Complexity, Type of work, Service levels, Criticality, and Where time goes (measured via surveys/ticket system).", category: "management", module: "4.1" },
    { term: "'No Magic Ratio' & 2-SA Minimum", def: "Customers per SA vary (500+:1 campus, 60–20:1 high-tech, 50–5:1 software dev), but every org needs at least 2 SAs or a backup. Oversized struggling teams usually need training first.", category: "management", module: "4.1" },
    { term: "Centralized vs. Decentralized Funding", def: "Centralized = consistent standards but seen as a cost center; Decentralized = tailored to units but risks duplicated effort. Must answer: Who pays? How does it scale? What do customers get?", category: "management", module: "4.1" },
    { term: "CTO vs. CFO/COO Reporting Chain", def: "Reporting to CTO views IT as a profit-linked INVESTMENT; reporting to CFO/COO views IT as an overhead COST to cut (often grouped with facilities).", category: "management", module: "4.1" },
    { term: "4 Kinds of SA Work", def: "Maintenance & support, Deployment (protected from urgent interruptions), Design (architects), and Senior generalists (end-to-end integrators).", category: "management", module: "4.1" },
    { term: "Centralize vs. Distribute SA Teams", def: "Centralize Infrastructure (auth, email, DNS, network, security) and Tier-1 Helpdesk; Distribute Customer Support close to each department/college.", category: "management", module: "4.1" },
    { term: "Consultants vs. Contractors", def: "Consultants = project experts; Contractors = extra hands. Principle: 'Short-term help should grow long-term skills'—never leave permanent SAs only doing support.", category: "management", module: "4.1" },
    { term: "Perception vs. Visibility", def: "Perception = Quality (HOW people view you); Visibility = Quantity (HOW MUCH people see of you).", category: "management", module: "4.2" },
    { term: "System Clerk vs. System Advocate", def: "Clerk = reactive, obeys requests literally ('faster NIC' fixes nothing); Advocate = proactive, measures to find and fix the real underlying problem.", category: "management", module: "4.2" },
    { term: "3-Step Automation Rule", def: "(1) Do the entire process manually first → (2) Automate those exact steps → (3) Only then improve and add features.", category: "management", module: "4.2" },
    { term: "SA Visibility Paradox & All-Customer Mail", def: "100% uptime is invisible; SAs get noticed mostly when things break. Build visibility via status page, 1-on-1s, town halls, lunches; put key mail info in the FIRST sentence.", category: "management", module: "4.2" },
    { term: "Follow-Through & 6 Time Techniques", def: "Follow-through = 'Do what you said you would do' using ONE organizer. Techniques: monthly goals ('fix the leak'), 5-min morning plan, handle paper once, focus, daily tasks first, precompile decisions.", category: "management", module: "4.3" },
    { term: "I Statements", def: "Communication formula: `I feel [soft emotion] when you [action]`—states issues constructively without triggering anger/defensiveness.", category: "management", module: "4.3" },
    { term: "3 Active Listening Tools", def: "Mirroring (repeat in your own words), Summary statements (summarize group agreement), and Reflection (name the feeling to calm someone).", category: "management", module: "4.3" },
    { term: "5 Negotiation Steps", def: "(1) Aim win-win, (2) Recognize before signing, (3) Plan must-haves/give-ups/secrets, (4) Agree on easy points first, (5) Use silence.", category: "management", module: "4.3" },
    { term: "Tutorials vs. Conferences & Managing Your Boss", def: "1-day tutorials build tactical skills; week-long conferences build strategic vision. Manage your manager: align with their priorities, report early, keep an 'awards wall'.", category: "management", module: "4.3" },
    { term: "Technical Manager Dual Role & Blame Rule", def: "Dual role = Senior SA + Manager. Primary duty: communicate priorities, provide resources, keep morale high; accept blame externally for the group.", category: "management", module: "4.4" },
    { term: "Business Language for Execs", def: "Translate technical needs for nontechnical managers using graphs/numbers in terms of cost, risk, time, and service quality.", category: "management", module: "4.4" },
    { term: "Impact vs. Effort Matrix (Order 1–4)", def: "1: Big impact/small effort → 2: Big impact/big effort → 3: Small impact/small effort → 4: Small impact/big effort. Choose biggest IMPACT over least effort.", category: "management", module: "4.4" },
    { term: "Buy–Integrate–Glue–Build Continuum", def: "Options from ready-made (Buy), customized (Integrate), connected with code (Glue), to custom-written (Build)—picking what saves the most lifetime time and money.", category: "management", module: "4.4" },
    { term: "Nontechnical Manager & Shielding", def: "Sets priorities, resources, and morale by trusting senior SAs on technical details and shielding the team from office politics.", category: "management", module: "4.5" },
    { term: "Quarterly Meetings ('Share Direction, Empower How')", def: "Nontechnical managers share organizational direction in quarterly meetings while empowering SAs to decide HOW to execute.", category: "management", module: "4.5" },
    { term: "1-Year Plan, Budget & 5-Year Vision", def: "SAs list big projects in a 1-year plan and estimate costs; managers secure funds in advance and keep a 5-year vision (3–5 yr service lifecycle).", category: "management", module: "4.5" },
    { term: "Single Point of Contact & Pro Development", def: "Meet regularly with one contact per customer group to catch hot issues; fund professional development fairly as a top SA retention/satisfaction driver.", category: "management", module: "4.5" },
    { term: "SA Retention Maxim", def: "'People take jobs for money but leave because of bad managers.' Keep jobs interesting by automating tedious tasks, giving recognition, and developing careers.", category: "management", module: "4.6" },

    // ==================== HR, HIRING & SECURITY POLICIES (25) ====================
    { term: "4 Alerting System Requirements", def: "(1) Must reach a human, (2) Independent of monitored systems, (3) Multiple channels (SMS/phone/chat/email), and (4) Avoid alert fatigue.", category: "hr-sec", module: "3.1" },
    { term: "Escalation Policy", def: "Written rule setting exact timeframes before escalating an unresolved alert (e.g., on-call SA → 15m backup → 1h lead → 4h manager & customers).", category: "hr-sec", module: "3.1" },
    { term: "RA 10173 (Data Privacy Act of 2012)", def: "Philippine data privacy law (National Privacy Commission) governing organizational email privacy policies and handling of personal data.", category: "hr-sec", module: "3.2" },
    { term: "Email Privacy & Retention Policies", def: "Written rules defining when/by whom employee email may be read (acknowledged by staff) and with Legal defining how long emails and backups are kept.", category: "hr-sec", module: "3.2" },
    { term: "Printer Abuse & Confidential Shredding", def: "Shred printouts with grades, passwords, or personal data; address printer abuse via policy and peer pressure (tech alone cannot solve social problems).", category: "hr-sec", module: "3.3" },
    { term: "Storage SLA", def: "Service Level Agreement defining agreed space, availability, performance, and response time for each customer group.", category: "hr-sec", module: "3.4" },
    { term: "Restore Verification & Backup Security", def: "Verify requester authorization before restoring confidential data and secure backup media/servers as strictly as production systems.", category: "hr-sec", module: "3.5" },
    { term: "Remote Access Policy ('Policy First')", def: "Must be written and signed BEFORE granting access—defining acceptable use, device/AV/password security rules, user duties, eligibility, and cost.", category: "hr-sec", module: "3.6" },
    { term: "Never Outsource Authentication", def: "Critical remote access rule: even if an ISP handles network transport, keep central authentication in-house with MFA and one account database.", category: "hr-sec", module: "3.6" },
    { term: "Depot Contributor Restriction", def: "Software depot policy strictly limits who may publish packages to prevent Trojan horses or unapproved software from entering the trusted library.", category: "hr-sec", module: "3.7" },
    { term: "OWASP Top 10:2025", def: "Standard web app security list (A01 Broken Access Control, A02 Security Misconfiguration, A03 Software Supply Chain Failures, A04 Cryptographic Failures, A05 Injection, etc.).", category: "hr-sec", module: "3.8" },
    { term: "Day-One Onboarding Rule", def: "Coordinate HR, managers, and SAs so every new employee's PC, accounts, orientation, and getting-started docs are ready on Day 1.", category: "hr-sec", module: "4.2" },
    { term: "Customer Priority Alignment", def: "'Small things fast, big things in reasonable time': 1. Emergencies (exclusively) → 2. Quick requests → 3. Longer requests.", category: "hr-sec", module: "4.2" },
    { term: "Two Stages of Hiring (Identify & Persuade)", def: "Identify (more complicated: need, JD, recruit, screen, interview) and Persuade (respect candidate, sell role, retain).", category: "hr-sec", module: "4.6" },
    { term: "Job Description vs. Job Advertisement", def: "JD has 2 parts (responsibilities & required skills, essential separated from desired, top items first); Job Ad is the JD rewritten for outsiders plus contact details.", category: "hr-sec", module: "4.6" },
    { term: "Hire the Skill vs. Hire the Person", def: "Hire the Skill for well-defined tactical jobs; Hire the Person (intelligence, creativity, imagination) for senior SAs solving novel problems.", category: "hr-sec", module: "4.6" },
    { term: "SAGE *Job Descriptions for SAs*", def: "Standard SA skill-level reference booklet used to map job complexity and avoid the hidden costs of hiring under-skilled staff.", category: "hr-sec", module: "4.6" },
    { term: "Technical vs. Behavioral Interviewing", def: "Technical checks hands-on problem solving (the secret is FOLLOW-UP questions 'why?'/'what if?'); Behavioral ('Think of a time when...') assumes past behavior predicts future behavior.", category: "hr-sec", module: "4.6" },
    { term: "5-Step Firing Process & HR Policy (#1 Rule)", def: "1. Follow HR policy (single most important rule), 2. Use checklist, 3. Physical access, 4. Remote access, 5. Service access—coordinated to happen at the exact moment told.", category: "hr-sec", module: "4.7" },
    { term: "Philippine Twin-Notice Rule (Art. 297 / DO 147-15)", def: "Due process for just-cause termination: (1) 1st written notice with specific grounds/facts, (2) Opportunity to be heard (written reply/hearing), (3) 2nd written notice with decision & reasons.", category: "hr-sec", module: "4.7" },
    { term: "3 Tiers of Access Removal (Defense-in-Depth)", def: "Handle Physical (keys/badges/combinations), Remote (VPN/SSH/RDP), and Service (AD/LDAP/DBs/RADIUS) separately so any miss in one tier is caught by others.", category: "hr-sec", module: "4.7" },
    { term: "Termination Checklist = Undo New-Hire Checklist", def: "Start every termination checklist from the new-hire checklist: everything provisioned during onboarding must be systematically undone.", category: "hr-sec", module: "4.7" },
    { term: "Single Authentication Database (AD / LDAP)", def: "Using one central directory lets SAs cut off access across all services by disabling a single account, eliminating forgotten local passwords.", category: "hr-sec", module: "4.7" },
    { term: "'Disable, Do Not Delete' & Shared Passwords", def: "Disable departing accounts rather than deleting them (preserving data/logs for investigation/recovery), revoke VPN certs, and change ALL shared admin passwords they knew.", category: "hr-sec", module: "4.7" },
    { term: "Back Doors, Logic Bombs & Checksums", def: "Keep regular checksums (hashes) of system files and store their history to detect and date unauthorized changes (back doors or logic bombs) left by departing staff.", category: "hr-sec", module: "4.7" }
  ]
};
