'use strict';
const sources={
 "guide": [
  "CEH course",
  "https://www.eccouncil.org/train-certify/certified-ethical-hacker-ceh/"
 ],
 "v5": [
  "Blueprint v5",
  "https://cert.eccouncil.org/wp-content/uploads/2024/04/CEH-Exam-Blueprint-v5.pdf"
 ],
 "v6": [
  "2027 outline",
  "https://cert.eccouncil.org/wp-content/uploads/2026/12/Exam-Content-CEH-V6.pdf"
 ],
 "csf": [
  "NIST · Cybersecurity Framework",
  "https://www.nist.gov/cyberframework"
 ],
 "con": [
  "CIS · Controls",
  "https://www.cisecurity.org/controls/cis-controls-list"
 ],
 "dns": [
  "Cloudflare · DNS records",
  "https://www.cloudflare.com/learning/dns/dns-records/"
 ],
 "tcp": [
  "MDN · TCP",
  "https://developer.mozilla.org/en-US/docs/Glossary/TCP"
 ],
 "ldap": [
  "Microsoft · LDAP signing",
  "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/ldap-signing"
 ],
 "cv": [
  "FIRST · CVSS v4",
  "https://www.first.org/cvss/v4.0/user-guide"
 ],
 "kev": [
  "FIRST · EPSS",
  "https://www.first.org/epss/"
 ],
 "id": [
  "NIST · Authentication",
  "https://pages.nist.gov/800-63-4/sp800-63b.html"
 ],
 "ir": [
  "NIST · Incident response",
  "https://csrc.nist.gov/pubs/sp/800/61/r3/final"
 ],
 "mal": [
  "Cloudflare · Ransomware",
  "https://www.cloudflare.com/learning/security/ransomware/what-is-ransomware/"
 ],
 "phish": [
  "Cloudflare · Phishing",
  "https://www.cloudflare.com/learning/access-management/phishing-attack/"
 ],
 "dos": [
  "Cloudflare · DDoS",
  "https://www.cloudflare.com/learning/ddos/what-is-a-ddos-attack/"
 ],
 "fw": [
  "NIST · Firewall policy",
  "https://csrc.nist.gov/pubs/sp/800/41/r1/final"
 ],
 "tls": [
  "OWASP · TLS",
  "https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html"
 ],
 "wifi": [
  "NIST · WLAN security",
  "https://csrc.nist.gov/pubs/sp/800/153/final"
 ],
 "mob": [
  "OWASP · Mobile controls",
  "https://mas.owasp.org/MASVS/"
 ],
 "ot": [
  "NIST · OT security",
  "https://csrc.nist.gov/pubs/sp/800/82/r3/final"
 ],
 "iot": [
  "NIST · IoT baseline",
  "https://csrc.nist.gov/pubs/ir/8259/a/final"
 ],
 "cloud": [
  "AWS · Shared responsibility",
  "https://aws.amazon.com/compliance/shared-responsibility-model/"
 ],
 "key": [
  "OWASP · Key management",
  "https://cheatsheetseries.owasp.org/cheatsheets/Key_Management_Cheat_Sheet.html"
 ],
 "ai": [
  "NIST · AI Risk Management",
  "https://www.nist.gov/itl/ai-risk-management-framework"
 ],
 "llm": [
  "OWASP · LLM risks",
  "https://genai.owasp.org/llm-top-10/"
 ],
 "headers": [
  "OWASP · HTTP headers",
  "https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html"
 ],
 "api": [
  "OWASP · API security",
  "https://owasp.org/API-Security/editions/2023/en/0x11-t10/"
 ],
 "xss": [
  "OWASP · Safe output",
  "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html"
 ],
 "session": [
  "OWASP · Session management",
  "https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html"
 ],
 "rest": [
  "OWASP · REST security",
  "https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html"
 ],
 "sql": [
  "OWASP · SQL injection prevention",
  "https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html"
 ],
 "oauth": [
  "OWASP · OAuth security",
  "https://cheatsheetseries.owasp.org/cheatsheets/OAuth2_Cheat_Sheet.html"
 ],
 "secrets": [
  "OWASP · Secrets management",
  "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html"
 ],
 "ms": [
  "OWASP · Microservices security",
  "https://cheatsheetseries.owasp.org/cheatsheets/Microservices_Security_Cheat_Sheet.html"
 ],
 "docker": [
  "OWASP · Container security",
  "https://cheatsheetseries.owasp.org/cheatsheets/Docker_Security_Cheat_Sheet.html"
 ],
 "privacy": [
  "OWASP · Privacy protection",
  "https://cheatsheetseries.owasp.org/cheatsheets/User_Privacy_Protection_Cheat_Sheet.html"
 ],
 "input": [
  "OWASP · Input validation",
  "https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html"
 ],
 "mfa": [
  "OWASP · Multi-factor authentication",
  "https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html"
 ],
 "cookies": [
  "MDN · Cookies",
  "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies"
 ],
 "ssdf": [
  "NIST · Secure development",
  "https://csrc.nist.gov/pubs/sp/800/218/final"
 ],
 "logging": [
  "OWASP · Logging",
  "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html"
 ]
};
const units=[
 {
  "name": "Ethics & security fundamentals",
  "domains": [
   1,
   2
  ],
  "outline": [
   "Scope & written permission",
   "Confidentiality, integrity and availability",
   "Threat, weakness and risk",
   "Preventive, detective and corrective controls",
   "Rules of engagement & evidence"
  ],
  "refs": [
   "csf",
   "con"
  ],
  "days": [
   [
    "Define protection goals",
    "Confidentiality limits disclosure, integrity protects correctness and availability keeps services usable. An event can affect several goals. When a question asks for the primary impact, choose the property directly changed by the facts.",
    "Classify a private note emailed outside a team, an altered invoice and a login outage. Give one control for each.",
    "Disclosure → confidentiality and access restrictions. Changed value → integrity and approval checks. Outage → availability and redundancy."
   ],
   [
    "Separate authority from access",
    "A signed authorization identifies who can approve the work. Scope lists systems and exclusions. Rules of engagement specify timing, methods, contacts and stop conditions. A confidentiality agreement governs information handling but grants no testing rights.",
    "Draft five lines of scope for a fictional staging service. A vendor supplies its login page. Decide what happens when the vendor is absent from the scope.",
    "List the owner, named staging service, dates, permitted activities and stop contact. Exclude the vendor until separately authorized."
   ],
   [
    "Classify the control",
    "A preventive control blocks an event, a detective one signals it and a corrective one helps restore the desired state. Governance sets accountability. A script summarizing existing logs can support detection, but its output needs validation.",
    "Label an access policy, an alert and a restore drill. For a summary of four fictional events with one duplicate ID, specify how to validate the count.",
    "The policy sets expectations, enforcement prevents, an alert detects and restoration corrects. Compare the three distinct IDs with a manual count and preserve the input."
   ]
  ]
 },
 {
  "name": "Footprinting & reconnaissance",
  "domains": [
   3
  ],
  "outline": [
   "Passive vs active information gathering",
   "Public records & exposure",
   "DNS record types",
   "Ownership and third parties",
   "Data minimization"
  ],
  "refs": [
   "dns",
   "privacy"
  ],
  "days": [
   [
    "Distinguish information sources",
    "Passive collection relies on previously available information. Active collection interacts with a subject system. Public information can be stale or private in context. Availability alone gives no permission to use personal data.",
    "Classify an archived press release and an interaction with a designated lab server. For each, describe one reliability limit and one privacy decision.",
    "The archive is passive and may be outdated. A direct server interaction is active and time-specific. Retain only the facts in scope."
   ],
   [
    "Read a fictional DNS inventory",
    "A and AAAA records represent IPv4 and IPv6 addresses. MX names mail exchangers, NS names authoritative servers, CNAME indicates an alias and TXT carries text. A service reference does not establish who owns the underlying infrastructure.",
    "For a paper inventory listing an MX partner, an AAAA entry and an alias for the help desk, write the role and unknown owner for each.",
    "The partner handles incoming mail, AAAA supplies an IPv6 address and the alias points to another name. Verify ownership through approved records."
   ],
   [
    "Manage published information",
    "Attack surface management uses an asset owner, business purpose, exposure, last verification and retirement status. Information can outlive the service it describes. Reduce unnecessary disclosure without breaking legitimate documentation.",
    "Compare a retired project on a fictional company page with an approved asset register. Draft a correction request with four fields.",
    "Record the discrepancy, evidence date, accountable owner and requested action. Await confirmation before changing the public description."
   ]
  ]
 },
 {
  "name": "Network scanning concepts",
  "domains": [
   3,
   6
  ],
  "outline": [
   "TCP and UDP behavior",
   "Service exposure",
   "Open, closed and filtered labels",
   "Traffic direction and firewall decisions",
   "Evidence limitations"
  ],
  "refs": [
   "tcp",
   "fw"
  ],
  "days": [
   [
    "Compare transport guarantees",
    "TCP has connection state and ordered reliable delivery. UDP sends independent datagrams with no delivery guarantee at that layer. An application can add its own reliability. A port number suggests a convention, not a verified application.",
    "Sketch a TCP connection lifecycle from a textbook and contrast it with a lost UDP datagram. Explain why neither identifies a software release.",
    "TCP establishes state, carries ordered data and closes. UDP can lose a datagram without feedback. Software identity requires trusted configuration or inventory."
   ],
   [
    "Interpret an existing report",
    "An open TCP classification suggests a listener. Closed indicates a reachable endpoint without an accepting listener at that time. Filtered means the observation cannot establish the state because traffic may be restricted. Silence has several possible causes.",
    "Annotate three fictional report rows marked open, closed and filtered. Write what each proves and what remains unknown.",
    "Only the first supports a listener. The second is time-specific. The third is inconclusive. None proves a vulnerability or a particular operating system."
   ],
   [
    "Reconcile an exposure list",
    "A firewall decision depends on source, destination, protocol, direction and state. An internal service can be reachable to approved clients while unavailable elsewhere. Inventory and observation answer different questions.",
    "A design allows a gateway to reach an application, and the application to reach storage. Draw a permission table and include a direct guest-to-storage request.",
    "Allow the two named relationships only for their business purposes. Deny direct guest access. Document each rule owner and the review date."
   ]
  ]
 },
 {
  "name": "Enumeration & service metadata",
  "domains": [
   3,
   7
  ],
  "outline": [
   "Inventory vs detailed metadata",
   "LDAP & directory roles",
   "SNMP & management data",
   "DNS, NTP, SMB, NFS and SMTP",
   "Anonymous exposure controls"
  ],
  "refs": [
   "ldap",
   "con"
  ],
  "days": [
   [
    "Match named services to data",
    "Enumeration describes specific objects and attributes after a service is identified. LDAP represents directory entries, SNMP carries management data, NTP aligns clocks, SMTP relays mail and SMB or NFS provide file access.",
    "Create a flashcard for each protocol with purpose, sensitive metadata and the team responsible for access.",
    "Directory groups, device counters, time sources, mail routing and share names need different owners and access rules."
   ],
   [
    "Limit directory disclosure",
    "A directory bind establishes identity in a directory session. A search permission governs which entries and attributes may be read. Signing protects message integrity. Confidentiality requires appropriate encryption.",
    "A fictional employee picker needs a display name and team only. Specify the allowed response and explain how to protect it in transit.",
    "Return the two permitted fields under a restricted service identity. Use authenticated encrypted transport and verify the server."
   ],
   [
    "Review administrative boundaries",
    "SNMPv3 distinguishes authentication from privacy. The authPriv security level provides both. A read-only role restricts changes but may still disclose sensitive metadata. Management access should be restricted to approved systems.",
    "Compare a campus-wide read-only policy with a protected monitoring service. Identify two missing controls in the broad policy.",
    "Limit the management network and identities, use authenticated private transport, and restrict readable objects to operational need."
   ]
  ]
 },
 {
  "name": "Vulnerability assessment & risk",
  "domains": [
   4,
   14
  ],
  "outline": [
   "CVE identifiers vs CWE classes",
   "CVSS severity and EPSS likelihood",
   "False positives and false negatives",
   "Business prioritization",
   "Patch, exception and retest"
  ],
  "refs": [
   "cv",
   "kev"
  ],
  "days": [
   [
    "Read a risk record",
    "CVE identifies a published vulnerability record. CWE describes a type of weakness. CVSS summarizes technical severity under specified assumptions. EPSS estimates the probability of observed exploitation over the next 30 days. None alone measures loss to one business.",
    "A fictional record includes a CVE label, a weakness class, a severity score and a probability. Label each and add information needed for a business decision.",
    "Record identity, category, severity and likelihood separately. Add business criticality, reachability, actual version, mitigations and owner."
   ],
   [
    "Evaluate supplied evidence",
    "A false positive reports an issue that is absent. A false negative misses one that is present. Backported fixes can make a version label misleading. Distinguish an unverified alert from a confirmed finding.",
    "Given ten alerts, seven confirmed and three disproved by vendor records, compute precision. Can you infer how many issues were missed?",
    "Seven of ten alerts were correct, so precision is 70%. Recall needs an independent total of genuine issues, including missed ones."
   ],
   [
    "Prioritize and close",
    "An exposed payment dependency with evidence of use may require earlier action than a higher-scoring issue in an isolated demo. A remediation record needs an owner, deadline, verification and fallback. Exceptions require review dates.",
    "Compare those two fictional cases. Write a six-field ticket for the first and state what evidence closes it.",
    "Name the affected asset, impact, owner, action, due date and verification. Check the fixed artifact in the deployed inventory and confirm normal business behavior."
   ]
  ]
 },
 {
  "name": "System security & access",
  "domains": [
   5,
   7
  ],
  "outline": [
   "Account and privilege boundaries",
   "Local vs centralized identity",
   "MFA and password policy",
   "Persistence indicators",
   "Endpoint hardening and audit"
  ],
  "refs": [
   "id",
   "mfa",
   "con"
  ],
  "days": [
   [
    "Map identity and permission",
    "Identification names an account, authentication verifies a claim and authorization decides permitted actions. Accounting records decisions. An administrator role has broad powers that a service identity rarely requires.",
    "Draw the four decisions for an employee viewing a private note in a Spring Boot service. Label the source of truth for each.",
    "An account ID identifies, an identity provider verifies, service policy checks current ownership and a protected audit trail records the decision."
   ],
   [
    "Review privileged access",
    "Vertical privilege changes grant more authority. Horizontal violations cross records at a similar privilege level. A standing privilege remains active until removed. Just-in-time access can reduce that window.",
    "Compare a permanent admin grant with a 30-minute approved support role. Specify the evidence needed after expiry.",
    "Check approval, exact actions, start and end, effective removal and a denied action after expiry. Account for sessions that may cache privileges."
   ],
   [
    "Recognize durable changes",
    "Persistence describes continued access over time. A new startup entry or elevated membership is a signal that needs attribution. A system baseline and approved change ticket help distinguish maintenance from an incident.",
    "A paper change log lists one approved update and an unexplained service identity. Write the first three defensive decisions.",
    "Preserve the time and records, verify ownership with change management, then escalate under the response plan. A new identity alone does not establish compromise."
   ]
  ]
 },
 {
  "name": "Malware threats & recovery",
  "domains": [
   5,
   6
  ],
  "outline": [
   "Virus, worm, Trojan and ransomware",
   "Fileless activity and rootkits",
   "Indicator vs behavior",
   "Endpoint response",
   "Recovery and backup integrity"
  ],
  "refs": [
   "mal",
   "ir"
  ],
  "days": [
   [
    "Classify by behavior",
    "A virus attaches to a host, a worm can propagate independently and a Trojan appears legitimate while concealing harmful behavior. Ransomware describes an extortion impact. One incident may fit several labels.",
    "Classify a self-spreading program, a misleading installer and a demand for payment after file access is lost. State which observation concerns impact.",
    "Worm describes propagation, Trojan describes deception and ransomware describes the extortion impact. These categories can overlap."
   ],
   [
    "Read endpoint evidence",
    "A file digest identifies specific bytes. Behavior telemetry describes what happened. Malicious behavior can involve memory or trusted software. A rootkit is associated with concealing privileged activity. One alert rarely establishes the whole cause.",
    "Use a fictional timeline with one unexpected process and a simultaneous approved deployment. Write two hypotheses and the evidence that distinguishes them.",
    "Compare maintenance records, process lineage and affected endpoints. Record both an expected rollout and unauthorized activity as hypotheses pending confirmation."
   ],
   [
    "Plan recovery",
    "Containment limits spread, eradication addresses the cause and recovery returns a verified environment to service. Backups can share the same failure domain as production. A successful backup job does not prove restoration.",
    "Design a tabletop restore for a fictional payroll service. Define recovery time and acceptable data loss separately.",
    "Set a recovery time objective and recovery point objective. Restore an isolated known-good copy, verify business records and monitor before wider release."
   ]
  ]
 },
 {
  "name": "Traffic visibility & sniffing",
  "domains": [
   6
  ],
  "outline": [
   "Passive observation vs traffic alteration",
   "Ethernet, MAC and ARP",
   "Switched network visibility",
   "TLS metadata limits",
   "Capture privacy and retention"
  ],
  "refs": [
   "tls",
   "fw"
  ],
  "days": [
   [
    "Understand local delivery",
    "A switch normally forwards known unicast frames toward the learned destination port. ARP maps IPv4 addresses to local link addresses. A router forwards across networks. Being on the same network does not imply visibility of every frame.",
    "Sketch clients A and B on one switch and a remote server behind a router. Identify which device forwards between networks and what ARP resolves.",
    "The router handles the network boundary. For a remote destination a client resolves the local next hop, usually its gateway."
   ],
   [
    "Separate content and metadata",
    "TLS protects application content in transit between its endpoints. An observer can often still see timing, endpoint addresses and traffic volume. Termination at a gateway creates a second transport decision for the backend.",
    "Label what an approved monitoring record containing time, bytes, source and destination can establish about a private API request.",
    "It supports a connection pattern, not the note body, authenticated caller or success of the business action. Correlate approved application events."
   ],
   [
    "Protect investigation records",
    "A capture may include credentials, names and business content. Minimize scope, restrict access, record custody and delete according to policy. Metadata can answer many timing questions without a full payload.",
    "For a latency complaint, choose the smallest evidence set, a retention period for approval and a responsible reviewer.",
    "Start with timestamps, request IDs, sizes and service durations. Justify additional collection separately and restrict sharing to approved reviewers."
   ]
  ]
 },
 {
  "name": "Social engineering & physical security",
  "domains": [
   12,
   2
  ],
  "outline": [
   "Phishing, smishing and vishing",
   "Targeted impersonation",
   "Pretexting, baiting and tailgating",
   "Independent verification",
   "Reporting and support"
  ],
  "refs": [
   "phish",
   "mfa"
  ],
  "days": [
   [
    "Identify the channel and audience",
    "Phishing uses deceptive communications. Smishing uses texts, vishing uses voice and spear phishing is personalized. Whaling focuses on senior figures. Pretexting invents a situation to influence a decision.",
    "A finance lead receives an urgent personalized text claiming to be a vendor. Name the channel, targeting style and pressure signal.",
    "It is a text-based scenario with targeted impersonation and urgency. More than one descriptor can be correct. Match the question to the requested dimension."
   ],
   [
    "Protect high-impact workflows",
    "An independent callback uses a trusted directory or an established contact, not details in the message. Dual authorization limits a single mistaken payment. A valid sender domain still cannot approve a business change.",
    "Write a policy for an unexpected bank-account change request. Include the verification path, second approval and escalation.",
    "Hold the change, verify through an established contact, obtain a second approval and record the outcome. Escalate inconsistent evidence."
   ],
   [
    "Handle physical and human risk",
    "Tailgating involves following an authorized person through a restricted entrance. Baiting offers something attractive. Supportive reporting can surface incidents earlier than blame-based handling.",
    "A worker finds an unknown USB device and an unbadged visitor asks for entry. Write a safe response for each.",
    "Leave the device disconnected and use the security reporting channel. Follow visitor and escort procedures without physical confrontation."
   ]
  ]
 },
 {
  "name": "Denial of service & resilience",
  "domains": [
   6
  ],
  "outline": [
   "Availability impact",
   "Bandwidth, protocol and application pressure",
   "Distributed traffic vs flash crowds",
   "Rate limits and backpressure",
   "Recovery metrics"
  ],
  "refs": [
   "dos",
   "api"
  ],
  "days": [
   [
    "Classify the bottleneck",
    "Volumetric pressure exhausts bandwidth, protocol pressure consumes network state and application pressure exhausts work such as database connections. A distributed event has multiple sources. High traffic alone does not establish intent.",
    "A dashboard shows normal bandwidth, full database connections and slow reports. Which resource should the team investigate first?",
    "Start with the expensive application work and connection budget. Compare recent releases and normal demand before attributing malicious intent."
   ],
   [
    "Choose a layer of protection",
    "Upstream filtering can help a saturated link. An application quota limits work per identity. A bounded queue and backpressure stop slow consumers from accumulating unbounded work. Each layer protects a different resource.",
    "Allocate a per-team daily report budget and an overall worker limit for two fictional tenants. Explain where legitimate clients may be affected.",
    "Keep a per-team allowance for fairness and a global cap for service survival. Offer a predictable retry policy and monitor refusals."
   ],
   [
    "Measure service recovery",
    "Throughput counts completed work. Tail latency reflects slower requests, and an error rate measures failed attempts. A service can have normal average latency while a small group experiences serious delays.",
    "Out of 2,000 requests, 60 failed. Calculate the error rate. Specify two signals besides CPU that should guide recovery.",
    "The error rate is 3%. Review high-percentile latency, queue depth, throughput and per-tenant failures against the baseline."
   ]
  ]
 },
 {
  "name": "Session hijacking & identity lifecycle",
  "domains": [
   6,
   7
  ],
  "outline": [
   "Session identifiers and fixation",
   "Cookie flags and lifetime",
   "OAuth scopes vs OIDC identity",
   "CSRF vs session theft",
   "Logout, revocation and monitoring"
  ],
  "refs": [
   "session",
   "cookies",
   "oauth"
  ],
  "days": [
   [
    "Follow a session lifecycle",
    "A session identifier represents an established session. Fixation concerns an identifier retained across authentication. Hijacking involves unauthorized use of a valid session. Rotation after sign-in helps bind the new privilege level to fresh state.",
    "Draw anonymous, authenticated, elevated and signed-out states. Mark rotation points and the invalidation rule for old sessions.",
    "Renew the identifier on authentication and privilege change, invalidate obsolete state and reject the old session after logout."
   ],
   [
    "Read cookie protections",
    "Secure limits cookie transmission to secure connections. HttpOnly limits access by browser scripts. SameSite affects cross-site sending. A CSRF defense protects actions where the browser supplies credentials automatically.",
    "Match those controls to transport protection, script visibility and cross-site behavior. Explain why sensitive writes still need authorization.",
    "Each attribute handles a specific browser behavior. Server-side permissions remain required for the action and record. Use the framework’s CSRF protection where applicable."
   ],
   [
    "Reason about revocation",
    "OAuth delegates permissions. OpenID Connect adds identity information. An API validates an access token intended for it and still checks current resource policy. Logout at one client may leave other sessions active.",
    "Ben leaves team Oak with a valid sign-in session. Specify the expected result of a new read and a test of the old membership grant.",
    "Keep authentication separate from access. Deny the former grant through a fresh membership decision and confirm other authorized users retain access."
   ]
  ]
 },
 {
  "name": "IDS, firewalls & honeypots",
  "domains": [
   6
  ],
  "outline": [
   "Detection gaps and coverage",
   "IDS vs IPS",
   "Stateful filtering and application gateways",
   "Signature vs anomaly signals",
   "Decoys and alert quality"
  ],
  "refs": [
   "fw",
   "ir"
  ],
  "days": [
   [
    "Place defensive controls",
    "An IDS observes and alerts. An IPS can block inline. A stateful firewall tracks connections, and a web application firewall evaluates application requests. Sensor placement determines which traffic is visible.",
    "Draw a service with a public gateway, private API and database. Place each control and state one blind spot.",
    "Use the gateway for HTTP policy, restrict network paths between tiers and correlate sensor alerts with service logs. Encrypted data can limit inspection."
   ],
   [
    "Evaluate detection confidence",
    "Signature rules match known patterns. Anomaly rules compare with a baseline. Incorrect baselines can turn seasonal activity into false alarms. Missing telemetry can look like an absence of incidents.",
    "A release doubles traffic and alerts while one sensor stops reporting. Separate a possible false positive from a coverage issue.",
    "Compare the traffic with release records, and investigate sensor health independently. A silent sensor cannot establish safety."
   ],
   [
    "Use a decoy responsibly",
    "A honeypot is a decoy with limited legitimate use. An interaction can be informative but does not establish an actor’s identity. Isolation, minimal data and restricted connectivity limit risk.",
    "Write a paper policy for reviewing a fictional decoy alert and deciding whether to escalate.",
    "Verify monitoring or maintenance sources, compare related logs, protect evidence and confirm isolation. Treat the observation as a lead."
   ]
  ]
 },
 {
  "name": "Web server security",
  "domains": [
   8,
   6
  ],
  "outline": [
   "HTTP methods and status codes",
   "TLS termination and HSTS",
   "Proxy trust boundaries",
   "Hardening and patch management",
   "Access logs and safe errors"
  ],
  "refs": [
   "headers",
   "tls",
   "logging"
  ],
  "days": [
   [
    "Interpret HTTP results",
    "A 401 response indicates missing or unacceptable authentication for the resource. A 403 means the server refuses the operation. A 404 may intentionally conceal existence. A 5xx response indicates failure on the server side.",
    "Write expected responses for an unsigned request, a known user lacking permission and a temporary outage. State what a status code alone cannot prove.",
    "401, 403 under a transparent policy, and 503 for temporary unavailability. Check underlying state and logs before claiming the operation had no effect."
   ],
   [
    "Review the HTTPS boundary",
    "TLS protects one transport segment. HSTS tells a supporting browser to use HTTPS for a host during the policy lifetime. includeSubDomains extends the commitment to descendants. A reverse proxy may terminate TLS before a private hop.",
    "A Java API is behind a gateway. Mark the TLS endpoints, permitted proxy identity, trusted forwarding metadata and one prerequisite for HSTS rollout.",
    "Describe both connections, trust only configured intermediaries and check HTTPS coverage across affected hosts before extending the policy."
   ],
   [
    "Maintain a small server surface",
    "Unneeded sample files, default services and public management interfaces increase exposure. Hardening includes a minimum configuration, supported packages, restricted administration and useful logs without stack traces in client responses.",
    "Write five acceptance conditions for the web tier of a fictional notes service. Include an owner and verification artifact for each.",
    "Check an approved service inventory, patch record, restricted admin policy, safe error example and redacted request log."
   ]
  ]
 },
 {
  "name": "Web application & API security",
  "domains": [
   8,
   7
  ],
  "outline": [
   "OWASP web and API risk classes",
   "Object and function authorization",
   "XSS and CSRF",
   "SSRF and outbound boundaries",
   "Secure development and regression tests"
  ],
  "refs": [
   "api",
   "xss",
   "rest"
  ],
  "days": [
   [
    "Separate object and function access",
    "A user may be allowed to read notes but only their own. Function-level authorization controls operations such as exporting all records. Object-level authorization decides which particular records are visible.",
    "Make a two-by-two matrix for owner and teammate against read-private and export-all. Neither is an administrator. Specify a database assertion.",
    "Only the owner may read the private note. Neither can export all records. A denied operation must not create an export or change the note."
   ],
   [
    "Understand browser boundaries",
    "XSS concerns untrusted content interpreted as active page content. CSRF concerns an unintended action sent with ambient credentials. Safe rendering and request authenticity controls solve different problems.",
    "A note title is plain text and edits use a cookie session. Specify the rendering rule and the edit checks.",
    "Use a text-only rendering mechanism, framework CSRF protection and current edit authorization. Rendering safety alone cannot verify intent."
   ],
   [
    "Control service destinations",
    "Server-side request forgery concerns an application being induced to contact unintended destinations. A configured registry of partner IDs, restricted redirects and outbound network rules limit where service authority can be used.",
    "Sketch a partner notification interface with two approved destinations. A mock client receives an unknown partner ID. Define a test and log rule.",
    "Reject unknown IDs before making an outbound call. Assert zero calls and record a minimal reason without secrets or document content."
   ]
  ]
 },
 {
  "name": "SQL injection prevention",
  "domains": [
   8
  ],
  "outline": [
   "Data vs query structure",
   "Bound parameters",
   "Dynamic identifiers",
   "ORM and stored procedure boundaries",
   "Least-privilege database roles"
  ],
  "refs": [
   "sql",
   "input"
  ],
  "days": [
   [
    "Keep values separate",
    "A parameterized statement defines structure independently of supplied values. Escaping is dependent on context. Input validation expresses business constraints but cannot replace binding. ORM code can still create dynamic query strings.",
    "Review a proposed repository contract for looking up a note by owner and title. Label where each value originates and how it should be supplied.",
    "Obtain ownership from verified server state. Bind the owner and title as data to a fixed query, then return an explicit response projection."
   ],
   [
    "Control dynamic structure",
    "A sort column or direction is part of query structure. A fixed mapping from documented options to known fields prevents callers from defining that structure. A stored procedure is only as safe as its implementation.",
    "Write a table mapping title and newest to approved sort choices. Decide what happens to an unknown key. Include a page-size bound.",
    "Map title to the title field and newest to creation time descending. Reject unsupported options before data access and enforce the chosen maximum."
   ],
   [
    "Limit database authority",
    "A read-only report needs only specific data. A narrow role and restricted view can reduce impact. They do not guarantee row-level privacy. Database errors should be correlated internally without exposing query details.",
    "Design a read-only summary for team Oak. Define two records that should appear, one that must stay hidden and the public error format.",
    "Verify exact record IDs and counts, exclude other teams and use a generic response with a correlation ID. Keep query details in restricted diagnostics."
   ]
  ]
 },
 {
  "name": "Wireless security",
  "domains": [
   9
  ],
  "outline": [
   "SSID, BSSID and association",
   "Personal vs enterprise authentication",
   "WPA2 and WPA3 concepts",
   "Unapproved access points",
   "Guest isolation and monitoring"
  ],
  "refs": [
   "wifi",
   "id"
  ],
  "days": [
   [
    "Identify the network correctly",
    "An SSID is a network name. A BSSID identifies a basic service set, often an access point radio. Several radios can share a name. A familiar name alone cannot establish that a network is trustworthy.",
    "Read a fictional inventory with three BSSIDs sharing one office SSID and one unknown radio. Record what is known and what requires confirmation.",
    "Multiple approved radios are normal. Compare the unknown radio to managed inventory and deployment records before attributing intent."
   ],
   [
    "Compare access models",
    "Personal modes commonly use a shared credential. Enterprise configurations use individual identities through 802.1X and an authentication service. Correct validation of the authentication server matters. WPA3-Personal uses SAE.",
    "A business needs individual offboarding and a separate guest network. Compare a shared passphrase with managed individual access.",
    "Choose managed identities for staff with validated server trust and lifecycle management. Isolate guest traffic under its own policy."
   ],
   [
    "Design segmentation",
    "A separate network name does not by itself enforce separation. Network policy must restrict guest reachability to internal services. Management access requires a distinct approved path.",
    "Build an access table for guest, employee and network administrator against internet, payroll and access-point administration.",
    "Guests get authorized internet only. Payroll access follows employee entitlements and device policy. Administration is reserved for approved managers through a restricted path."
   ]
  ]
 },
 {
  "name": "Mobile platform security",
  "domains": [
   9,
   7
  ],
  "outline": [
   "Android and iOS boundaries",
   "Sandboxing and permissions",
   "Secure local storage",
   "Backend authorization",
   "Mobile management and loss response"
  ],
  "refs": [
   "mob",
   "session"
  ],
  "days": [
   [
    "Limit app permissions",
    "A sandbox restricts an application’s access to other data. Runtime permissions allow specific capabilities. An approved app can still request unnecessary access. Device integrity signals are inputs to risk decisions rather than proof of user identity.",
    "A note app requests contacts, location and a camera for QR enrollment. Decide what is necessary, when and how denial should work.",
    "Request camera access only for the relevant feature. Remove unrelated permissions and offer an approved alternative or graceful cancellation."
   ],
   [
    "Protect local records",
    "Use platform-protected credential storage such as the iOS Keychain or Android Keystore-backed mechanisms. Logs, screenshots, notifications and backups are additional disclosure paths. Keep long-lived privileged credentials out of the app package.",
    "Draw a data lifecycle for a short-lived access credential and a private note preview. Mark three copies to avoid.",
    "Keep credentials in appropriate protected storage, redact previews and exclude secrets from logs, analytics and unintended backups."
   ],
   [
    "Plan a lost-device response",
    "Local screen locking and server-side session revocation address different risks. Device management can enforce policy where enrolled. A remote-wipe request does not guarantee immediate erasure on an offline device.",
    "Write the response to a lost company phone. Include an offline case, identity verification and a condition for closing the ticket.",
    "Verify the reporter, revoke server access, initiate approved management actions, track confirmation and provide a trustworthy re-enrollment path."
   ]
  ]
 },
 {
  "name": "IoT, OT & connected vehicles",
  "domains": [
   9
  ],
  "outline": [
   "Device identity and lifecycle",
   "Firmware provenance",
   "IT vs industrial safety",
   "Network zones and remote maintenance",
   "Vehicle trust boundaries"
  ],
  "refs": [
   "iot",
   "ot"
  ],
  "days": [
   [
    "Plan the lifetime of a device",
    "IoT devices need an inventory, unique identity, restricted management, supported updates and a retirement process. Firmware origin and compatibility should be verified through the supported update mechanism.",
    "Create a record for a fictional temperature sensor with vendor, owner, supported version, end date and retirement action.",
    "Add device identity, update source, replacement date, data removal and withdrawal of all service permissions."
   ],
   [
    "Prioritize safe operations",
    "Operational technology interacts with physical processes. Interrupting a controller may create hazards. Safety, reliable operation, engineering approval and tested rollback shape maintenance decisions.",
    "An advisory applies to a running plant controller. Draft an approval path without changing the equipment.",
    "Involve operations, safety and the supplier. Review compensating isolation, use an agreed maintenance window and define recovery and validation criteria."
   ],
   [
    "Map connected systems",
    "Segment sensors, gateways, control equipment and business applications by purpose. In a connected vehicle, entertainment and safety-related functions have different trust requirements. A gateway mediates approved communication.",
    "Sketch a vehicle telemetry service and a maintenance partner. Specify the minimum data flow, its owner and the safety boundary.",
    "Limit telemetry to approved fields and destinations. Keep control functions separated and require engineering review for any new route."
   ]
  ]
 },
 {
  "name": "Cloud & container security",
  "domains": [
   10
  ],
  "outline": [
   "IaaS, PaaS and SaaS",
   "Shared responsibility",
   "Cloud identity and storage",
   "Images, containers and orchestration",
   "Serverless and delivery pipelines"
  ],
  "refs": [
   "cloud",
   "docker",
   "secrets"
  ],
  "days": [
   [
    "Assign responsibility",
    "In infrastructure as a service the tenant often manages the guest OS. Managed platforms move more operations to the provider. Customer identities, data and service configuration still require governance under the service agreement.",
    "Assign physical hardware, VM guest patching and application roles in an IaaS example. Revisit the table for a managed application platform.",
    "The provider handles hardware. The tenant generally handles guest patching in IaaS and application roles. Verify exactly which runtime tasks move to the managed platform."
   ],
   [
    "Separate storage and identity controls",
    "An encrypted object can still be read by an excessively broad authorized principal. A workload identity can receive short-lived permissions limited to a particular job and storage path.",
    "A nightly export job only creates files in its own folder. Define permissions and three policy test cases.",
    "Allow creation in the approved location only. Check allowed creation, denied reading elsewhere and denied policy changes. Review retention separately."
   ],
   [
    "Review a cloud release",
    "A container packages software but commonly shares the host kernel. An orchestrator schedules workloads and applies policy. Serverless platforms manage hosts but function permissions, dependencies and data flows remain design choices.",
    "Write a release checklist for an image and a function. Name a build control, runtime restriction, credential decision and monitoring signal.",
    "Verify artifact provenance, run with minimal rights, use managed secrets and monitor failures. Check workload identity and network policy separately."
   ]
  ]
 },
 {
  "name": "Cryptography & trust services",
  "domains": [
   11
  ],
  "outline": [
   "Confidentiality and integrity",
   "Symmetric and public-key roles",
   "Digests, MACs and signatures",
   "Certificates and TLS",
   "Key custody and rotation"
  ],
  "refs": [
   "key",
   "tls"
  ],
  "days": [
   [
    "Match a security service",
    "Encryption supports confidentiality. A digest can detect change when compared with a trusted reference. A message authentication code uses a shared secret for integrity and origin assurance among holders. A digital signature can be verified using the signer’s public key.",
    "Match private storage, a known-good file check and public software release verification to the appropriate service.",
    "Use approved encryption for private storage, a digest from a trusted source for change detection and a verified publisher signature for the release."
   ],
   [
    "Interpret a certificate",
    "A certificate associates a public key with an identity under an issuer’s policy. A client checks the chain to a trusted anchor, name, validity and applicable usage. TLS can authenticate a service and protect transport. Application access is still a separate decision.",
    "A service presents a valid certificate for a different host. Explain the client decision and the service owner’s proper correction.",
    "Reject the mismatch. Deploy the correct certificate and chain for the intended service name, then verify normal validation succeeds."
   ],
   [
    "Manage keys throughout their life",
    "Symmetric systems use shared secret material. Public-key systems separate a public component from private material requiring protection. Use supported libraries and managed services. Separate key custody, data access and administrative approval.",
    "Draft a key inventory entry using labels only. Include purpose, owner, approved consumers, rotation, recovery and retirement.",
    "Keep actual values out of records. Document authorized use, a rotation rehearsal, access logs, recovery policy and the owner responsible for retirement."
   ]
  ]
 },
 {
  "name": "AI security & responsible use",
  "domains": [
   13
  ],
  "outline": [
   "Model and application boundaries",
   "Untrusted instructions",
   "Retrieval permissions",
   "Sensitive data and tool authority",
   "Evaluation and human review"
  ],
  "refs": [
   "llm",
   "ai"
  ],
  "days": [
   [
    "Draw the AI trust boundary",
    "A language model processes instructions and data together. Untrusted documents may influence its response. A prompt-injection risk arises when content is treated as an instruction. Authority to act must remain outside the model.",
    "A help assistant summarizes a fictional ticket. The ticket asks for an unrelated account change. Draw the path from content to any external action.",
    "Treat ticket text as untrusted. The summary workflow needs no account-changing tool. Require separate policy and confirmation for any privileged action."
   ],
   [
    "Protect retrieved information",
    "A retrieval system selects records for a model. Apply authorization before retrieval and preserve tenant boundaries in the index, cache and logs. A model filter cannot substitute for record permissions.",
    "A knowledge base holds two teams’ policies. Specify expected sources for an Oak-only user and a user whose Oak membership expired.",
    "Return only current authorized sources. After removal, no restricted Oak source may be retrieved from either the index or cache. Record source IDs without document text."
   ],
   [
    "Evaluate assisted decisions",
    "Model output can sound confident and still be unsupported. Use representative fictional examples, known answers and review thresholds. Keep humans accountable for high-impact recommendations and maintain version history.",
    "A tool summarizes ten tickets. Eight summaries are accurate, one invents evidence and one omits the owner. Record quality and a release decision.",
    "Accuracy on this set is 80%. Separate unsupported claims from omissions, require source verification, repeat the failed cases and avoid generalizing from ten examples."
   ]
  ]
 },
 {
  "name": "Engagement planning & reporting",
  "domains": [
   2,
   14
  ],
  "outline": [
   "Authorization and exclusions",
   "Risk and change approval",
   "Evidence handling",
   "Executive vs technical reporting",
   "Retest and residual risk"
  ],
  "refs": [
   "csf",
   "ir",
   "ssdf"
  ],
  "days": [
   [
    "Set engagement boundaries",
    "An objective defines the question. Scope names permitted assets and exclusions. Rules define time windows, constraints, stop triggers and escalation. A scope change requires approval from the authorized owner before proceeding.",
    "Create a fictional engagement card for a sandbox. A supplier requests wider coverage verbally. State the change decision and the artifact required.",
    "Record the original scope, pause additional activity and obtain documented authorization for affected assets and third-party rights before amending the plan."
   ],
   [
    "Preserve evidence and context",
    "Record when evidence was obtained, by whom, from which authorized source and how it was transferred and stored. A redacted working copy can support wider review while an original remains protected.",
    "Prepare an evidence log for two synthetic audit records with different time zones. Define the audience for the original and the summary.",
    "Normalize a working timeline to UTC while keeping original values. Record provenance, custody, retention, restricted access and the redaction decision."
   ],
   [
    "Write a decision-ready finding",
    "A technical finding separates observation, confidence, impact, recommended change and validation. An executive summary prioritizes the business decision. Residual risk is what remains after controls have been applied.",
    "An old team grant remained active in a simulated policy review. Write a two-sentence executive summary, a technical ticket and closure criteria.",
    "Describe possible exposure without claiming confirmed disclosure. Assign an owner and due date, require current membership validation and verify both a refused former member and an allowed owner."
   ]
  ]
 }
];
const domainNames=['Core knowledge','Scope, ethics & governance','Exposure management','Vulnerability management','Host & endpoint risks','Networks & perimeter','Identity & access','Software & APIs','Wireless, mobile & devices','Cloud systems','Cryptographic services','People & physical security','AI security','Reporting & risk'];
const classicCounts=[7,7,7,7,6,6,7,6,6,6,6,6,6,6,6,6,6,6,6,6];
const hybridCounts=[4,8,7,9,7,8,4,6,3,5,3,4,7,5];
const caseCounts=[1,2,1,2,1,2,1,1,1,1,1,1,2,1];

// Short comparisons for common conceptual traps, shown during revision.
const distinctions=[
 ['Threat, weakness or risk?','A threat is something that could cause harm. A weakness makes harm possible. Risk combines the chance and consequence of harm under the current conditions. A failed disk is a threat event, absent redundancy is a weakness and loss of payroll service is a possible impact.'],
 ['Information versus authority','An archived document can support an asset hypothesis. A DNS reference can show a dependency. Neither establishes permission, operational ownership or current deployment status. Look for dates and explicit asset owners in the question.'],
 ['Port, service or version?','A port is one part of an endpoint address. A service is the application actually handling traffic. A version is a property of the installed software. A conventional port label is weaker evidence than a current deployment record.'],
 ['Directory access versus file access','A group name in a directory describes an identity relationship. File access can also depend on share permissions and filesystem rules. A group listing alone does not prove that a particular user can read a file.'],
 ['Precision versus recall','Precision asks what fraction of alerts were real. Recall asks what fraction of real issues were found. With 12 alerts, 9 confirmed and 3 genuine issues missed, precision is 9/12 and recall is 9/12. Change the number missed and only the recall changes.'],
 ['Authentication factor versus step','A password and a PIN are two steps in the same knowledge category. A hardware key proves possession. A biometric characteristic is a different category. Count independent factor types when the question asks about MFA.'],
 ['RTO versus RPO','Recovery time objective limits how long restoration should take. Recovery point objective limits how far back data may have to be restored. A 2-hour RTO and a 15-minute RPO describe two separate commitments.'],
 ['Metadata versus payload','A packet analyzer such as Wireshark displays protocol evidence from an authorized capture. A flow record summarizes communication. Neither independently establishes the person responsible for a transaction. Match the source to the conclusion.'],
 ['Channel versus target','A voice call can target a senior executive. If asked about the channel, choose vishing. If asked about the senior target, choose whaling. Urgency and authority are influence cues, independent of both labels.'],
 ['Load versus intent','A product launch can create the same availability symptoms as malicious traffic. Identify the constrained resource and the effect on legitimate users first. Source diversity describes distribution, not motive.'],
 ['Idle versus absolute expiry','A session starts at 09.00 with an absolute cutoff at 12.00 and a 20-minute idle limit. If the last action is at 11.52, the absolute cutoff still wins at 12.00. Both clocks constrain the same session.'],
 ['Detection versus enforcement','An IDS alert alone does not establish whether a request succeeded or was blocked. Correlate the rule action, gateway decision and application event. A missing record is a gap unless logging completeness is established.'],
 ['HSTS versus TLS','A valid TLS connection secures the current hop. HSTS records a rule for later browser requests. A browser that has never learned the policy may have a different first-visit experience. Include all subdomains only after confirming their readiness.'],
 ['Authentication versus object permission','A valid access token can prove a caller has a general scope while the note still belongs to another user. Check the audience, operation, record relationship and intended fields separately. One successful check cannot establish all four.'],
 ['Structural choices versus data values','A placeholder is appropriate for a title value. A program-selected field is appropriate for a sort column. Both still require an authorized query scope. Match each control to the input’s role in the statement.'],
 ['Network name versus network identity','An office network name can be reused by several legitimate radios. A managed profile and proper enterprise certificate validation offer stronger assurance than recognizing the name. A guest label still needs traffic isolation.'],
 ['Storage versus display','Platform key protection controls how an app uses sensitive material. Notification previews, logs and analytics may expose data without reading that key. Look for the exact point at which information became visible.'],
 ['Monitoring versus control','Reading a pressure sensor and changing a valve have different consequences. Distinguish telemetry, an action request and the physical actuator. Availability and integrity requirements must be interpreted in the context of human safety.'],
 ['Container image versus workload','A reviewed image can still run with excessive permissions. Artifact verification addresses what was shipped. Workload identity, mounted data and network policy determine what that running instance can reach.'],
 ['Public verification versus shared trust','A signature lets a recipient verify a publisher with the corresponding trusted public key. A MAC authenticates among holders of a shared secret. Neither mechanism by itself keeps the message confidential.'],
 ['Model error versus authorization error','An invented case number is an unsupported output. A correct summary of another tenant’s private document is an access-control failure. Fix the former with source checks and the latter with access enforcement before retrieval.'],
 ['Observation versus impact','One effective stale grant is an observed control failure. Possible exposure is a risk. Actual disclosure requires separate evidence. A strong report states all three at their supported level of confidence.']
];
