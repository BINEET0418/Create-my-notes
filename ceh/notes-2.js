'use strict';
readingParts.push(String.raw`#21 11|Identity, authentication and effective permissions
+Follow one employee request
An employee presents a username. A trusted identity provider verifies a registered authenticator. The application receives identity evidence, validates the issuer and intended audience, then determines whether this employee can see a particular note. An audit event records the decision. The user’s name alone cannot establish any of these later facts.
@Identify~Claim an account|Authenticate~Prove control|Authorize~Evaluate action|Account~Log decision
~Local account|A single system maintains the identity. Removing a central account may leave a local account active.
~Federation|A relying application trusts defined assertions from an identity provider. SAML commonly carries signed assertions. OpenID Connect uses an ID token. The relying service must validate what it accepts.
~RBAC|Role-based access control groups permissions by job function. Review role membership and what each role grants.
~ABAC|Attribute-based access control evaluates subject, resource, action and context. A policy might allow an assigned investigator to read a case during an approved shift.
~DAC and MAC|Discretionary access control lets an authorized owner grant access. Mandatory access control enforces centrally managed labels and rules beyond an ordinary owner’s discretion.
+Apply the rule in Spring Boot
Spring Security can authenticate a request and enforce a coarse role. An ownership condition belongs at the trusted service or repository boundary too. Derive the tenant and principal from validated server context. Keep an explicit rule for delegated access. Record a correlation ID and outcome without logging the note text or credential.
+Mini lab • make the policy executable
%Python 3 • four fictional requests|def allowed(role, same_tenant, owns):\n    return same_tenant and (owns or role == "reviewer")\n\ncases = [("user", True, True), ("user", True, False), ("reviewer", True, False), ("reviewer", False, False)]\nprint([allowed(*case) for case in cases])
Expected output is [True, False, True, False]. A reviewer may read a peer record in the same tenant under this fictional contract. The outer tenant condition prevents the reviewer role from crossing tenants. Change the requirement to owner-only for private notes. Predict which result must change and why.
?A disabled employee still sees cached data. What should be checked?|Confirm directory disablement, active sessions, token lifetime, group cache expiry and cached exports. Revoking future authentication need not invalidate previously issued access. Check the application’s decision at the relevant time.
#22 9|Privileges, MFA and account recovery
+Read a privilege path
An engineer belongs to support. Support can approve a deployment. That deployment runs under an identity that writes payroll data. Effective power can therefore exceed the role’s name. Map group nesting, delegated approvals and workload identities. Prefer separate daily and privileged accounts, short approvals, a recorded reason and automatic expiry.
~Vertical escalation|A subject gains a more powerful action, such as moving from viewing to approving payments.
~Horizontal violation|A subject crosses a peer boundary, such as opening another customer’s invoice while keeping the same role.
~Lateral movement|Activity extends from one system or identity context to another. Review connected audit trails and unnecessary trust relationships.
~Privileged access management|Controls elevated access through approval, limited duration, managed credentials, session accountability and review.
+How a second factor changes assurance
Factors include knowledge, possession and inherence. A password and PIN are both knowledge. A password plus a registered authenticator can add possession. A time-based one-time password (TOTP) derives a short code from shared secret material and a time step. A common configuration uses six digits and 30 seconds. Protect enrollment and recovery as carefully as ordinary use. Time codes can be relayed. Origin-bound public-key authenticators such as passkeys can provide phishing resistance.
Credential stuffing concerns reuse of previously exposed pairs. Password spraying describes repeated use of a small password set across accounts. Brute force refers to systematic guessing. Defenses include compromised-password screening, rate controls, MFA and monitoring unusual patterns across accounts. Store passwords with a supported salted password-hashing scheme such as Argon2id. A salt is unique per record and does not have to be secret.
?An agent changes a user’s phone number and immediately uses it to verify recovery. What failed?|The recovery channel was established by the same unverified interaction. Use independently enrolled evidence, notify the established contact and apply stronger review for changes to privileged accounts.
#23 8|Host hardening and suspicious changes
+Understand what changed
A system baseline describes expected software, approved accounts, services, settings and logging. A new service can be a legitimate update or a mechanism that keeps access after a restart. Persistence describes durability. Privilege describes power. Execution describes code running. A single observation may support only one of these claims.
~Vulnerability exploitation|A weakness is used to produce an unintended effect. An affected build establishes possible exposure. Evidence of an actual effect is needed to claim compromise.
~Persistence indicator|A new automatic startup, durable grant or unattended identity outside the baseline. Confirm owner, creator, effective rights and expected lifetime.
~Evidence gap|Events are absent where records were expected. Check collector uptime, retention, time drift, maintenance and integrity before inferring deliberate removal.
~Endpoint hardening|Reduce unnecessary software and rights, maintain supported builds, restrict unapproved execution and verify detection and recovery.
+Read permissions on an example file
%Linux or macOS • create a private temporary note|p=$(mktemp) && printf 'demo\n' > "$p" && ls -l "$p"
A typical permission string is -rw-------. The first position represents file type and the next groups describe owner, group and others. Read contributes 4, write 2 and execute 1. Mode 600 gives the owner read and write. For a directory, execute controls traversal. Additional ACLs or mandatory policy can affect effective access. The note contains only the word demo.
+Technical safeguards
Memory-safe design, non-executable data pages, address space layout randomization and stack canaries address different classes of execution risk. No one feature removes the need to fix unsafe code. Centralized protected logs let investigators compare local changes with independent records.
?A service appeared during an approved update. Is timing sufficient to close the alert?|Match the installed component, publisher, expected service identity and exact release manifest. Verify the privileges and start policy match the ticket. Keep unexplained differences open.
#24 13|Case file • the temporary administrator
+Reconstruct the active permission
A manager approves a 30-minute database support role from 14:00. The identity platform removes the role at 14:30. A dashboard records one more successful privileged export at 14:37. The sign-in record shows MFA at 13:58.
%Audit extract|14:00  approved grant begins\n14:18  application session issued · role snapshot\n14:30  central group membership removed\n14:37  export recorded · request time unknown
?Which facts would change the conclusion?|A job accepted before expiry could finish later. A cached role could also let a new request through after removal. Compare request acceptance, queue start, execution, role version and membership timestamps under a common clock. MFA earlier proves neither continued authority nor malicious intent.
?Write a safer design and acceptance test|Specify whether execution as well as submission requires current authority. Re-evaluate critical operations, bound cached grants to approval expiry and terminate elevated sessions as required. Test at 14:29 and 14:31 with synthetic data. Preserve normal read access and confirm the privileged decision is logged.
+Revision challenge
Describe the difference between authentication assurance, privilege level and session lifetime in one sentence each. Then explain why shortening a session alone might fail when a long-running job has its own service identity.
#25 7|Malware families and overlapping behavior
+Classify the clue in the question
A useful description separates delivery, execution, propagation, persistence and effect. A forged utility can be a Trojan by presentation, a worm by spread and ransomware by impact. Match the noun to the behavior the question asks about. Preserve uncertainty when evidence only describes symptoms.
~Virus|Code attaches to a host object and relies on it for execution. A macro virus uses a document’s macro environment.
~Worm|Replicates across systems independently. Similar failures on many computers can also come from one central update, so look for evidence of propagation.
~Trojan|Appears to perform a legitimate purpose while concealing a harmful one. Self-replication is not required.
~Ransomware|Extortion associated with loss of availability or threats involving stolen data. Recovering a copy may restore availability while a disclosure remains unresolved.
~Spyware|Covert collection of information. A keylogger is classified by its recording of keystrokes.
~Botnet|A group of devices under coordinated remote control. Individual owners may see only unusual traffic or resource use.
~Rootkit|A mechanism associated with hiding privileged activity. Independent, trusted telemetry is valuable when local reports may be unreliable.
+Campaign versus sample
An advanced persistent threat (APT) describes a sustained, goal-directed campaign or capable actor. It is not a file type. A command-and-control channel carries instructions or status. A periodic network connection may also be a normal heartbeat. Look for corroboration in owner, software inventory and timeline.
?Hundreds of devices display an identical error after a software rollout. Does that prove a worm?|A common release is a competing explanation. Compare affected versions, deployment timing and whether independent propagation is evidenced. Treat service disruption seriously while the cause remains open.
#26 11|Reading endpoint telemetry
+Static and dynamic evidence
Static analysis examines an artifact without executing it, for example its metadata, signature, format or recorded digest. Dynamic analysis studies observed behavior in a controlled environment. Here you will interpret a supplied event record. Never open an unknown sample to complete these notes.
~IOC|An indicator of compromise such as a known artifact digest or suspicious domain. It needs context because infrastructure changes and some indicators are shared.
~Behavior indicator|A sequence of actions suggesting a harmful objective. A burst of changes followed by service failures can justify investigation even without a known file match.
~Fileless activity|Makes substantial use of memory or existing components. It may still leave records in process, authentication, network or configuration telemetry.
~EDR|Endpoint detection and response combines host telemetry, analysis and response actions. Verify sensor health, collection scope and retention before interpreting silence.
+Correlate a timeline
%Fictional endpoint summary|08:55  Release R14 approved for inventory service\n09:00  Signed updater starts on workstation 7\n09:01  Unrecognized child process changes 420 files\n09:03  User reports unreadable project directory
The release is a plausible explanation for the updater. It does not explain project-file changes unless those files were in scope. Compare parent and child identity, the approved change manifest, target paths and impact on other recipients. A valid signature establishes provenance under a trust policy. It cannot vouch for every runtime action.
+Mini lab • compare a release manifest
%Python 3 • in-memory records only|approved = {"agent", "updater", "report-worker"}\nobserved = {"agent", "updater", "helper"}\nprint("Unexpected", sorted(observed - approved))\nprint("Missing", sorted(approved - observed))
The result shows helper as unexpected and report-worker as missing. Both matter. A missing control can be as important as an extra component. Compare the sample time, release ring and device role before opening a case. A name difference is an investigation lead, never a malware verdict.
?What is the difference between a matching digest and a matching file name?|A digest match against an authenticated reference gives strong evidence of identical content. A name can be shared by arbitrary files. Neither fact alone establishes that the file ran or caused the incident.
#27 9|Containment and verified recovery
+Make the first decision explicit
Containment restricts ongoing harm. Eradication removes causes and unauthorized access. Recovery restores trusted service. These activities can overlap. In a suspected endpoint incident, notify the responder, preserve the timeline and use the approved isolation process. Consider safety-critical dependencies and volatile evidence before any disruptive change.
@Limit spread~Isolate safely|Remove cause~Restore trust|Recover~Validate outputs|Monitor~Check recurrence
~RTO|Recovery time objective is the target elapsed time to restore the required service after disruption. Include validation and dependencies.
~RPO|Recovery point objective is the tolerated loss of recent changes expressed as time. Measure from disruption back to the newest trustworthy recoverable state.
~Immutable backup|A copy protected against modification for a defined period. It can still contain an unwanted change if captured too late.
~Separate failure domain|A backup, identity or control that is unlikely to fail with the primary. Separate storage alone may share the same administrative risk.
+Design a restore drill
Use a representative isolated copy. Verify the chosen restore point predates the harmful change. Check configuration, integrity of records, identity policy, dependencies and a business transaction. Compare with an independent ledger, reconcile missing events and record the elapsed time. A common 3-2-1 strategy uses three copies, two media types and one off-site copy. Test access when the primary identity system is unavailable.
?A service fails at 11:00, recovers at 11:42 and restores data from 10:48. Are RTO 60 and RPO 10 met?|The 42-minute recovery meets the time target. The 12-minute data gap exceeds the 10-minute objective unless verified replay can recover enough changes. Measure the actual final state.
#28 12|Case file • a clean backup with missing payments
+Check both the clock and the books
A payment worker stops at 15:20. The last verified snapshot is 15:00. A separate journal contains accepted events through 15:17. An isolated restore starts at 15:26 and passes the balance check at 16:04. Production service resumes at 16:12. The targets are a 45-minute recovery and five minutes of data loss.
?Score the recovery|Service was unavailable for 52 minutes. The successful internal check at minute 44 was not the point of service restoration. If the independent journal was replayed and reconciled through 15:17, the three-minute gap meets the data target. Without replay, the snapshot alone leaves 20 minutes.
?What could make replay dangerous for the ledger?|A payment already committed at the snapshot boundary could be applied twice. Use stable transaction identities, reconcile opening and closing balances and verify no gaps or duplicates. Keep an independent record of approvals and the chosen restore point.
+After-action review
Assign an owner to the eight minutes between validation and return. Review handoff, dependency checks and authorization. Retain safety checks that catch bad restores. Measure the next exercise against the same business definition so the comparison is meaningful.
#29 7|Ethernet, ARP and switched visibility
+Which address belongs in the frame?
Suppose a laptop at 192.0.2.15/24 sends to 198.51.100.7. The destination lies outside the local /24. The laptop’s route selects a gateway at 192.0.2.1. Address Resolution Protocol (ARP) helps it learn the gateway’s link address. The first Ethernet frame carries the gateway’s destination MAC, while the IP packet still names the remote server.
@Laptop~Gateway MAC|Switch~Forward frame|Router~Choose next hop|Server~Receive packet
~Known unicast|A switch learns source MAC addresses and ports within a VLAN. A known destination normally receives the frame through the selected port.
~Broadcast|A frame addressed to the broadcast domain. A typical ARP request asks which local interface owns an IPv4 address. A router normally bounds the broadcast.
~Unknown unicast|A missing destination entry can cause flooding within the VLAN. Learning and aging mean visibility can change over time.
~VLAN|A logical layer-two broadcast boundary. Routing and access policy govern communication between VLANs.
+What can distort this picture?
An incorrect ARP binding can misdirect local traffic. An unauthorized DHCP server can supply incorrect addressing or gateway information. A corrupted DNS answer can misdirect the application before local delivery. Different controls address these different layers. DHCP snooping records trusted address assignments, dynamic ARP inspection can validate mappings against a trusted binding source, and DNSSEC validates signed naming data. Verify static devices are represented before enforcing controls.
?Can an analyst on another switch port automatically see this whole connection?|Normally no. The switch forwards known unicast toward the learned destination. An approved observation point sees only what traverses or is mirrored to it. A quiet record may reflect placement.
#30 10|Reading encrypted traffic without guessing
+Draw the encryption endpoints
A passive observer examines traffic already present. Active interference changes delivery or content. TLS protects data between the processes that terminate the protected channel. If a reverse proxy terminates TLS, it can see application data. Any onward connection has its own transport policy. A browser lock only describes the browser-facing leg.
@Browser~TLS client|Gateway~Decrypt and inspect|Private API~Second TLS session
~Packet metadata|Observed addresses, direction, size and timing. A proxy, NAT or VPN can make the observed peer different from the original endpoint.
~Application content|HTTP paths, bodies and cookie values usually travel inside HTTPS protection. Authorized endpoint records may still contain sensitive content.
~Flow record|A summary of endpoints, transport, counters and time interval. It is often enough to answer volume questions without storing payload.
~Handshake clue|Some configurations reveal a requested server name during negotiation. Encrypted Client Hello and other deployment choices can limit this clue. A visible name alone cannot establish a page path.
+Interpret a supplied record
%Fictional flow summary • no live capture|12:10:02  laptop → edge  TCP 443   1,200 bytes\n12:10:03  edge → laptop  TCP 443  51,840 bytes\n12:10:04  edge → api     TCP 8443    820 bytes
The first two lines show asymmetric volume. They cannot establish whether the response was a payslip, an error page or several multiplexed responses. The last line needs a gateway correlation ID before linking it to the same request.
+Mini lab • read a supplied packet list
%Fictional packet viewer • time, direction, protocol and length|0.000   client to edge   TCP   SYN         60\n0.024   edge to client   TCP   SYN ACK     60\n0.026   client to edge   TCP   ACK         52\n0.027   client to edge   TLS   hello      435\n0.065   edge to client   TLS   reply     1730
Read from top to bottom in the order shown. The first response arrived 24 ms after the initial SYN. The client acknowledgement followed two milliseconds later. The next response came 38 ms after the displayed TLS hello. These numbers describe observations at one point. A lost observation, differing capture points or retransmission can change the measured intervals.
%Wireshark display filters • supplied offline teaching captures only|tcp.port == 443\ntls\nframe.len > 1000
These are three independent expressions for Wireshark’s display filter field. The first selects a port convention in either direction. The second selects traffic the dissector recognizes as TLS. The third selects frames larger than 1,000 bytes. In the supplied summary only the final displayed length exceeds 1,000. None of the filters decrypt content or modify an underlying file.
?A team calls the 51,840 bytes a confirmed file disclosure. What evidence is missing?|Identify the authorized recipient, resolved resource, response decision and matching request record. Bytes alone cannot identify content or whether access was inappropriate.
#31 8|Timing, packet records and chain of custody
+Select the smallest useful record
For “why did a page take two seconds?” start with endpoint timings, request IDs and dependency spans. A full capture can expose unrelated people and still leave processing inside the application invisible. A capture filter limits collection at the source. A display filter only changes what a viewer shows after collection.
~Wireshark|A protocol analyzer that displays frames, decoded fields and timing. The packet list summarizes events, the details pane breaks down layers and the bytes pane represents captured data.
~PCAP and PCAPNG|File formats for captured traffic. Check the observation point, time resolution, interfaces, truncation and dropped-packet counters.
~Round-trip time|Time for a request or signal and a corresponding response to traverse a path. Application work can add delay to an observed response interval.
~Custody record|Who collected, stored, accessed or transferred evidence, when and for what purpose. Keep an unchanged original and track redacted derivatives.
+Mini lab • allocate latency
%Synthetic timing • milliseconds from start|0    client begins\n40   connection established\n95   TLS ready\n110  request sent\n910  first response byte\n960  final byte
Connection setup took 40 ms and TLS added 55 ms. The 800 ms from sending to first byte is the largest interval. It includes network and server time. The final transfer took 50 ms. Compare an application span with the same correlation ID before naming the database.
?If the server reports 740 ms in a dependency, can you add 740 to the 960?|No. That span likely sits inside the observed request interval. Align clocks and parent-child relationships. Adding nested values would double count the same duration.
#32 12|Case file • what the capture missed
+Locate the observation point
Customer support reports slow checkout. The approved record comes from the outside of a TLS gateway. A separate application trace uses the same request ID and reports that two dependencies ran concurrently.
%Trace K8 • elapsed milliseconds|Gateway request    0–1000\nAPI span          80–940\nTax service      120–820\nInventory        130–580\nGateway reply    950–1000
?What is the likely critical path?|Tax takes 700 ms and finishes later than inventory. The intervals overlap, so adding 700 and 450 overstates wall time. If the API waits for both, focus on the later dependency and the gap between its completion and API return. Use more samples before generalizing.
?What should go into a support ticket?|Include the redacted ID, time base, observation point, duration ranges, overlap and confidence. Omit cookies, personal data and payload. Restrict the original to approved investigators and record who owns its retention decision.
+Explain the boundary
An outside observer can establish volume and timing on the client side. The gateway owner can explain termination and upstream mapping. The service owner can interpret spans. Correlation allows each team to answer its part without distributing a full capture.
#33 6|Social engineering by channel, target and pressure
+Separate three independent clues
A text message tells a finance director to approve an urgent supplier change. The medium is SMS, the audience is a named executive and the story invokes a business relationship. Several labels can apply. The wording of the question determines which dimension matters.
~Phishing|Deceptive communication that attempts to induce unsafe disclosure or action. Email is a common channel.
~Smishing and vishing|Smishing uses text messages. Vishing uses voice. Caller ID and a familiar voice are inadequate proof of authority.
~Spear phishing and whaling|Spear phishing targets a particular person or group. Whaling emphasizes a high-profile target such as a senior executive.
~Pretexting|A fabricated situation or identity gives a request apparent legitimacy. A credible invoice number can be part of a false story.
~Baiting and quid pro quo|Baiting uses an attractive lure. Quid pro quo offers an exchange, such as a benefit in return for cooperation.
+Recognize pressure without assuming intent
Urgency discourages verification. Authority discourages challenge. Scarcity and reciprocity can push a person toward quick compliance. A real manager can also make an urgent request. A reliable process makes verification routine for every high-impact change, so employees never need to diagnose a caller’s motives to protect funds.
?A CEO receives a personalized voice call promising a refund. Which term answers “delivery channel”?|Vishing. Whaling describes the target and an offered benefit describes the lure. If the question changes to who was targeted, choose the executive-specific term.
#34 10|Protecting payments and account recovery
+Use an independent channel
Business email compromise is misuse of a trusted business conversation to redirect value or information. A real mailbox can be involved. Replying in the same conversation or calling the number in the request gives the requester control of both steps. Use a previously approved vendor record and a second authorized person.
@Request~Hold change|Verify~Known contact|Approve~Second reviewer|Notify~Existing channel
~SPF|A receiving system checks whether the sending host is authorized for the envelope domain. This can differ from the visible author.
~DKIM|A domain signature covers selected headers and message content. A valid signature associates the covered content with a signing domain.
~DMARC|Checks alignment between the visible From domain and a passing SPF or DKIM identity. A domain can publish handling preferences and request reports.
~Separation of duties|Different people perform sensitive stages so no one person can introduce and approve a payment change.
+Work a realistic exception
A familiar supplier requests a new bank account shortly before cutoff. Put the change on hold. Use the existing vendor master record for a callback, validate the legal entity and change through the approved workflow, and obtain independent approval. Notify the established contact after the decision. If funds moved already, follow the incident and payment recovery process immediately.
+Mini lab • read identity evidence
%Fictional message metadata|From: Finance Team <accounts@pay.example>\nReturn-Path: <bounce@mailer.example>\nAuthentication-Results: inbound.example; spf=pass smtp.mailfrom=mailer.example;\n dkim=pass header.d=pay.example; dmarc=pass header.from=pay.example
Read only the authentication result added by the receiving environment you trust. The envelope identity belongs to mailer.example. It passed SPF for that domain. The passing signature uses pay.example and aligns with the visible author domain. This explains how DMARC can pass even though the envelope domain differs. Supplier authority still requires an independent business check.
?The sender passes DMARC. Is the invoice approved?|DMARC speaks to domain alignment. It cannot establish the author’s authority, the supplier’s bank details or the integrity of a compromised mailbox. Keep the payment checks.
#35 6|Physical access and human risk
+Identify the protected boundary
A badge controls one doorway. A person already inside may still lack authorization for a server room, print station or storage cabinet. Match controls to the location and task. Visitor sponsorship, escorting and a return log support accountability. Physical safety and emergency egress remain essential.
~Tailgating|Entering behind another person without independent verification. Some texts use piggybacking when the authorized person knowingly assists. Focus on the missing check.
~Shoulder surfing|Observing sensitive information on a screen or keypad. Screen placement, privacy shields and locking idle sessions help.
~Discarded information|Printouts, labels and retired storage can retain personal data. Apply approved secure disposal and record custody for sensitive media.
~Insider risk|An authorized person may misuse access deliberately, make an error or have an account compromised. Evidence of access alone does not establish intent.
+Build a supportive response
An employee reports entering a work secret into an unfamiliar form. Thank them and escalate immediately using the organization’s trusted channel. Capture the time, affected account and general action, never the secret itself. Support account recovery and session review. Preserve relevant records with minimal distribution.
?Which measurement shows improvement after awareness training?|Compare reporting delay and correct escalation rates under similar conditions. Count false reports and impact on support too. A falling report count alone could mean staff are afraid to report.
#36 12|Case file • a supplier at the door
+A decision under time pressure
A reception employee receives a voice call claiming that a technician must repair an access reader immediately. A visitor arrives with a printed work order and asks to follow an employee through a restricted door. The work order contains a new telephone number. The facilities register has no visit scheduled.
?Name the clues without accusing the visitor|The channel is voice. The story may be a maintenance pretext and the attempted entry lacks an independent check. A printed order is evidence to verify. It neither proves deception nor authorizes access. Maintain a safe distance and involve the designated team.
?How can a genuine emergency still be handled?|Keep the visitor in the approved waiting area. Contact facilities through the existing directory and use the documented emergency path if needed. Confirm sponsor, task, location and escort. Record the outcome without copying unnecessary identity documents. Avoid confrontation.
+Measure the process
In a fictional exercise 32 of 40 employees used the approved channel and 24 did so within five minutes. The overall approved-channel rate is 80%. The timely rate is 60% of all employees or 75% of the approved-channel group. State the denominator when reporting either figure.
#37 7|Denial of service and resource exhaustion
+Which resource runs out first?
Denial of service (DoS) describes loss of intended service. Distributed denial of service (DDoS) involves many sources. A popular sale, a broken client retry loop and a hostile campaign can all produce similar symptoms. Restore availability while investigating cause separately.
~Volumetric pressure|Traffic consumes link capacity. If the upstream link is full, rejection only at the application may happen too late.
~Protocol or state pressure|Connection state, packet handling or intermediary tables become scarce. Compare connection counts and completion rates with normal capacity.
~Application pressure|Expensive work consumes workers, database connections or a dependency budget. Bandwidth and average CPU can remain low.
~Reflection and amplification|Reflection involves intermediary responses going to another destination. Amplification describes a size imbalance. Source validation and limiting unintended public responders help reduce ecosystem risk.
+Capacity calculation
Suppose 20 workers each handle one report at a time. An average report takes 0.5 seconds. Ideal capacity is about 40 per second. If a database slowdown raises service time to two seconds, capacity falls to about ten. With 16 arrivals per second, the queue grows by about six every second before limits or cancellations.
%Python 3 • capacity in jobs per second|workers, seconds, arrivals = 20, 2, 16\ncapacity = workers / seconds\nprint(capacity, max(0, arrivals - capacity))
The output is 10.0 and 6.0. A steady-rate approximation ignores bursts and variance. Leave operational headroom.
?Why could adding web workers worsen a database incident?|More workers may compete for the same constrained database, increasing waits. Confirm the bottleneck and bound concurrency at that boundary before scaling.
#38 8|Rate limits, queues and graceful degradation
+Place controls near the bottleneck
A provider can absorb or filter excess edge traffic. A cache can answer repeated safe reads. An API gateway can enforce request budgets. A worker pool can bound expensive work. A database can protect its connections. If authenticated reports are private, a shared cache needs an appropriate isolation policy.
@Edge~Filter volume|Gateway~Apply quotas|Queue~Bound waiting|Worker~Protect database
~Token bucket|Tokens refill at a defined rate up to a cap. A full bucket absorbs a short burst. Sustained demand cannot exceed the refill rate indefinitely.
~Fixed window|Counts within a time interval. Traffic near the end and start of successive windows can produce a larger short-term burst.
~Backpressure|A constrained consumer signals producers to slow down or stops accepting excess work. Bound the queue as well as concurrency.
~Circuit breaker|After repeated dependency failures, temporarily stop calls and allow limited probes after a delay. This gives a struggling service room to recover.
~Load shedding|Reject lower-priority work early to preserve essential paths. Communicate when a client can safely retry.
+Work a budget
A bucket holds 12 tokens and refills at two per second. Each job costs one. At time zero, ten jobs leave two. After three idle seconds it holds eight. A batch of nine can immediately admit eight if nothing else changes. HTTP 429 commonly signals a client limit. HTTP 503 can indicate temporary service unavailability. Respect Retry-After and avoid synchronized retries.
?A client retries a payment after a timeout. What could go wrong?|The original payment may already have committed. A stable idempotency key and recorded result prevent duplicate effects for the same authorized operation. A retry budget limits extra load.
#39 10|Service objectives and recovery metrics
+Use the customer’s unit of work
A service-level indicator (SLI) is a measured quantity, such as the share of eligible requests completed successfully within two seconds. A service-level objective (SLO) sets the target and period. A service-level agreement (SLA) records commitments and consequences. Define excluded requests in advance.
~Throughput|Completed work per unit time. Distinguish submitted, accepted and completed operations.
~Saturation|How much demand exceeds immediate capacity. Queue age and workers waiting for a connection can reveal pressure.
~p99 latency|A value at or below which roughly 99% of the measured requests complete. It can deteriorate while the average looks healthy.
~Error budget|The allowed bad fraction for a target and period. At 99.9% success, 100,000 eligible requests allow 100 bad outcomes.
+Read a recovery chart
%Five-minute windows|Time    Success   p99      Oldest queued job\n12:00   93.0%     9.2 s    130 s\n12:05   99.8%     1.4 s    190 s\n12:10   99.9%     1.1 s     18 s
At 12:05 new requests look healthier but old work is still aging. Averages over completed requests can hide abandoned clients. Check the backlog, a representative transaction and each affected region through a stable period before standing down.
+Mini lab • the average hides the tail
%Python 3 • nearest-rank percentile|from math import ceil\nsamples = sorted([100] * 98 + [2400, 3200])\nprint(sum(samples) / len(samples))\nprint(samples[ceil(0.99 * len(samples)) - 1])
The mean is 154 ms while the nearest-rank p99 is 2,400 ms. The second line uses position 99 in a list indexed from zero. Real monitoring platforms can use interpolated or bucketed percentiles. Compare definitions and measurement windows before comparing their numbers.
?If 120 of 100,000 requests fail against 99.9%, what happened?|Success is 99.88%. The budget was 100 failures. The service used 120% of that budget, exceeding it by 20 requests.
#40 12|Case file • the report queue
+Choose a control and quantify it
A booking API shares a pool of 30 database connections with a reporting task. Each report holds one connection for three seconds. At 09:00 reports arrive at 12 per second. A reservation policy keeps 12 connections for bookings, leaving 18 for reports. Assume steady rates and a queue that starts empty.
?How quickly does the backlog grow?|Report capacity is 18 divided by 3, or six per second. Six extra jobs arrive each second. After one minute about 360 would be waiting if nobody cancels and the queue is unbounded. A bounded queue makes excess demand visible sooner.
?How would you protect both groups?|Keep booking capacity isolated. Add per-tenant fairness, limit report concurrency and reject or defer excess work with clear status. Move repeated safe computations to a protected cache. Watch booking latency, oldest report age, rejections and successful completions. Verify that small tenants can still progress.
+Counterfactual
When arrivals fall to three per second, spare capacity is three per second. Draining 360 queued jobs takes about 120 seconds assuming the original service time. An incident can therefore continue after arrival rates normalize.
#41 11|Sessions, fixation and unauthorized reuse
+What changes after login?
HTTP requests are independent. A server can issue a random opaque identifier that points to a stored record containing principal, expiration and privileges. A browser sends the identifier with future matching requests. Possession can be enough to use a bearer session, so protect it throughout its lifetime. MFA at sign-in alone cannot protect an already issued session.
@Anonymous~Temporary ID|Sign in~Rotate ID|Elevate~Recheck and rotate|Sign out~Invalidate
~Session fixation|An identifier known before login survives authentication and becomes associated with privileged state. Issue a fresh identifier at the transition and invalidate the old one.
~Session hijacking|An unauthorized party uses a valid session. Limit exposure, support revocation and require fresh proof for sensitive changes.
~Idle timeout|Ends a session after inactivity. Background polling can accidentally extend it unless a meaningful activity policy exists.
~Absolute timeout|Ends a session after a fixed maximum lifetime even during continuous activity.
+Which layer is affected?
A network-level connection has transport state such as sequence numbers. An application session may span many TCP connections, devices or service calls. Closing a socket does not necessarily end the application session. A browser can open another connection and present the same cookie.
A useful Spring Security regression test checks that the pre-login ID becomes invalid, normal state such as the shopping basket survives appropriately and a later logout invalidates server-side authority. Never print real session IDs into a test report.
+Mini lab • decide the first expiry
%Python 3 • seconds since login|absolute = 8 * 3600\nlast_activity = 7 * 3600 + 55 * 60\nidle = 15 * 60\nexpiry = min(absolute, last_activity + idle)\nprint(expiry // 60)\nprint([t < expiry for t in [28799, 28800, 28801]])
Expect 480 minutes and [True, False, False]. This policy treats the exact deadline as expired. In a distributed service use one well-defined time source, check the expiry on the server and define acceptable clock handling. A client countdown is only a display.
?A session starts at 09:00 with 15-minute idle and 8-hour absolute limits. The last activity is 16:55. When does it end?|The absolute deadline is 17:00. The idle deadline would be 17:10. The earlier limit wins unless policy requires an even earlier termination.
#42 8|Cookies, SameSite and request authenticity
+Read a Set-Cookie header
%Illustration • dummy value only|Set-Cookie: __Host-study=DEMO; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=900
The server sends Set-Cookie in a response. The browser stores the cookie subject to attributes, then sends matching name and value pairs in a Cookie request header. The server cannot infer from that request header alone which attributes were originally set.
~Secure|Restricts transmission to secure connections in normal deployment. Keep HTTPS across every sensitive browser route.
~HttpOnly|Stops ordinary page scripts from reading the cookie through document.cookie. A browser can still attach it to an eligible request initiated by script.
~SameSite|Strict is restrictive across sites. Lax allows some top-level navigations using safe methods. None permits cross-site use and requires Secure. Browser privacy settings may further restrict use.
~Domain and Path|Omitting Domain normally creates a host-only cookie. Path narrows when it is sent but is a weak isolation boundary. The __Host- prefix requires Secure, Path=/ and no Domain in supporting browsers.
~Max-Age|Lifetime in seconds. Here 900 equals 15 minutes. A server can expire the underlying session earlier. Deleting the browser cookie alone may leave server state usable.
+Why CSRF protection still matters
Cross-site request forgery (CSRF) concerns an unintended state change carrying credentials that a browser supplies automatically. For cookie-authenticated writes, validate a CSRF token or the framework’s appropriate request-authenticity mechanism and enforce authorization. Keep GET free of state changes. Compare trusted origins where applicable. Configure cross-site flows deliberately.
?A teammate suggests HttpOnly instead of a CSRF token. What is wrong?|The browser can attach an HttpOnly cookie without any page reading it. HttpOnly addresses script visibility. A request-authenticity control addresses whether the state change came through the expected interaction.
#43 9|OAuth, OpenID Connect and revocation
+Follow the participants
OAuth lets a client obtain limited delegated authority. An authorization server issues credentials and a resource server enforces them. In an authorization-code flow the client receives a short-lived code and exchanges it for tokens. PKCE ties the exchange to a verifier created by the initiating client. State binds the callback to the original browser transaction. OpenID Connect (OIDC) adds authentication, including an ID token and checks such as nonce where used.
~Access token|Presented to a resource server for a specific audience and scope. A scope such as notes.read still requires checks on individual notes.
~ID token|Tells the intended client about an authentication event. Its audience and purpose differ from an API access token.
~Refresh token|Allows a client to request new access under policy. Protect it separately, restrict reuse and revoke when the session or authorization is withdrawn.
~JWT|A token representation containing claims. A typical signed JWT has header, payload and signature. Encoded claims are usually readable. Validate them through a trusted library.
+Check more than a signature
Configure trusted issuers, signing algorithms and key sources. Validate issuer, audience, token type, expiry and applicable not-before constraints. Then evaluate current grants and resource ownership. A resource server accepting self-contained access tokens without a revocation check may continue accepting them until expiry. Short lifetimes reduce this interval. Introspection or a policy-state check can support faster withdrawal.
%Conceptual policy • all conditions required|allow = validAccessToken AND correctAudience\n        AND activeMembership AND permittedAction\n        AND resourceBelongsToAllowedTenant
?A team grant is removed at noon. A token issued at 11:58 remains valid until 12:13. What is the residual window?|Up to 13 minutes if the API relies solely on the token and clocks align. An effective current-membership check should reject the new team read immediately, subject to any documented cache delay.
#44 13|Case file • logged out on one device
+Write a session decision table
A person signs in on a laptop and a phone. The laptop has a server session. The phone has a short-lived access token and a refresh grant. A project administrator removes the person from project Pine. The person then selects “Sign out” on the laptop.
%State at 12:05|Laptop session    revoked 12:04\nPhone token        expires 12:10\nPhone refresh      still active\nPine membership    ended 12:02
?Which actions should succeed?|A laptop request using the ended session should require authentication. A valid phone token can still represent the person for unrelated approved resources. A new Pine request must respect removed membership. The refresh grant cannot legitimately recreate a removed project permission.
?How would “sign out everywhere” differ?|Invalidate all relevant server sessions and refresh grants. Define treatment of outstanding access tokens, including any time window. Verify both clients with synthetic sessions, check cached content and record the effective cutoff. Coordinate identity provider logout separately if promised.
+Reason through the symptom
A screen may display a saved copy after a successful logout. Compare a fresh authorized response with locally cached data before blaming session invalidation. Browser cache controls and cleanup matter as well as API enforcement.
`);
