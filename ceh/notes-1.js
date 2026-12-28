'use strict';
const readingParts = [];
readingParts.push(String.raw`#1 13|Confidentiality, integrity and availability
+One payslip, three different failures
Imagine a payroll application. On Monday a developer can read someone else’s payslip. On Tuesday only the correct employee can read it, but a ₹5,000 allowance appears twice. On Wednesday every figure is correct and private, yet nobody can open the site before the tax deadline. You need three different tests because each incident breaks a different promise.
~Confidentiality|Only intended recipients can learn the information. Include copies in caches, exports, backups, support tickets and logs. A private file sent to a public printer is a disclosure even if the database is encrypted.
~Integrity|Changes must be authorized, complete and accurate. A duplicate payment from a legitimate retry breaks a business invariant. A transaction, unique payment reference and reconciliation address different parts of that problem.
~Availability|Authorized users can complete the task when needed. A server returning HTTP 200 with a blank payslip still fails the business goal. Measure successful downloads within a deadline.
+Trace the data through a backend
@Employee~Signs in|API~Checks ownership|Database~Returns one row|Export~Private download
A sign-in proves control of an account to a stated level of assurance. At the next step the API has to decide whether that identity can read this particular row. The export creates another copy. A public download link could undermine every earlier check. This is why security design follows data from collection to deletion.
>Worked example • A user signs in correctly and gets a colleague’s report. The failed mechanism is object authorization. The consequence is a loss of confidentiality. If the question asks what to fix, enforce the ownership check on the server. If it asks which property suffered, answer confidentiality.
+What the CIA triad leaves open
~Authenticity|Is the purported source genuine? A genuine message can still contain an accounting error.
~Accountability|Can reviewers connect an action to a responsible identity? A shared administrator name weakens attribution even with accurate timestamps.
~Non-repudiation|Can a later dispute be resolved with credible evidence? A verifiable signature helps when identity checks, key custody, time and the exact signed record are preserved. A shared secret alone cannot distinguish the holders.
Privacy also asks why data is used and how long it is kept. A company might keep an address confidential and still misuse it for a purpose the customer never agreed to.
+Build a risk statement from the facts
~Asset|Something valuable, such as payroll accuracy, an employee record or the ability to pay on time.
~Threat|A potential cause of harm. An insider, a mistake and a failed storage device can all create threats.
~Vulnerability|A weakness that makes harm possible, such as a missing ownership rule. Exposure describes how and where a weakness can be reached.
~Exploit|A means of taking advantage of a weakness. Its existence alone does not establish that an incident occurred.
~Risk|The expected effect of uncertainty on an objective. In a simple assessment, combine how likely an event is with how serious its consequences would be.
A useful risk statement names the event, the enabling condition and the consequence. For example, an ordinary employee could receive another team’s payslips because the export service checks login alone. This could disclose salaries. A control reduces likelihood or impact. The risk before the control is inherent risk. What remains after verifying it is residual risk.
+Active and passive events
Passive observation can reveal information while leaving a record unchanged. Active events alter, insert, replay or disrupt something. Replaying a valid payment can affect integrity even though all original bytes are correct. Protect freshness and enforce one business effect per payment reference. Keep the distinction between the event and the harm.
+Choose a treatment with numbers
A simple quantitative model starts with the value exposed to one event. A ₹2,00,000 resource that loses 20% of its value in a typical event has a ₹40,000 single loss expectancy. If expected frequency falls from once every two years to once every ten years, the annualized estimate falls from ₹20,000 to ₹4,000. A safeguard costing ₹9,000 each year therefore has an estimated net benefit of ₹7,000 per year before implementation costs.
%Python 3 • compare annual losses|value, fraction = 200000, 0.20\nsingle = value * fraction\nprint(single, single * 0.5, single * 0.1)\nprint(single * (0.5 - 0.1) - 9000)
Expected results are 40000, 20000, 4000 and 7000, displayed as decimals. Change the frequency after treatment to 0.4. Now the safeguard costs more than the modeled reduction. Explain why a mandatory requirement or catastrophic impact could still change the decision.
?A record is unreadable until restored, and the restored version lacks the last two changes. Which impacts are established?|During the outage the record was unavailable. After restoration its completeness is in doubt, so integrity also matters. No evidence here establishes disclosure. Compare the recovered version with the last accepted change log.
?An outage costs ₹40,000 each time. It occurs once every two years on average. What is the annualized loss?|Single loss expectancy (SLE) is ₹40,000. Annualized rate of occurrence (ARO) is 0.5. ALE = SLE × ARO = ₹20,000 per year. This is an average across years. Severe one-off losses, confidence in the estimate and mandatory controls still matter.
#2 11|Authorization, scope and the engagement lifecycle
+What the owner has actually approved
Ethical assessment starts with a business question. “Can a former contractor still read archived invoices?” defines a subject, an action and data. It can often be answered with approved test identities and a policy review. A request to “check everything” leaves third parties, active hours and impact unclear.
~Authorization letter|Records the accountable owner, authorized people and permission to perform specified work. Being given credentials demonstrates technical access only.
~Statement of work|Defines objectives, responsibilities, deliverables, deadlines and commercial expectations. Match its asset names to the detailed scope.
~Rules of engagement|Set operational boundaries including permitted techniques, windows, rate or impact constraints, exclusions, emergency contacts, evidence handling and when to stop.
~NDA|A nondisclosure agreement limits sharing. It can cover reports without granting any access rights.
+How much does the assessor know?
Black-box work supplies little internal detail. White-box work supplies design or code and often gives better visibility into missed paths. Grey-box work supplies a limited identity or partial design. These labels describe initial knowledge. Internal and external describe position. Either can have detailed documentation.
@Agree objective~Owner signs|Plan~List exclusions|Assess~Keep evidence|Close~Retest and hand over
An audit compares evidence with stated requirements. A vulnerability assessment inventories and prioritizes weaknesses. A penetration test evaluates impact under explicit limits. A red team examines a broader objective against people, process and technology. A blue team detects and responds. A purple exercise lets both groups compare observed signals and improve coverage.
+Frameworks and professional judgement
The Cyber Kill Chain describes a sequence of adversary activity from reconnaissance to actions on objectives. MITRE ATT&CK groups observed behavior by purpose (tactic) and method (technique). A team can use the former to explain an incident timeline and the latter to map detection coverage. Neither supplies permission.
A law can impose obligations within its jurisdiction. Contracts can add duties. ISO/IEC 27001 concerns an information security management system. PCI DSS addresses payment account data in scope. A compliance assessment asks whether requirements are met. It cannot guarantee every risk is controlled.
+Assessment stages versus incident stages
A common CEH vocabulary describes reconnaissance, scanning, gaining access, maintaining access and covering tracks. These labels describe a pattern used to discuss adversary actions. In a professional engagement the assessor preserves evidence, avoids unnecessary changes and accounts for every authorized test artifact. For detection, map those stages to unintended publication, unexpected network activity, unauthorized use, durable changes and evidence gaps. Real incidents can skip or revisit stages.
A black-hat actor acts maliciously without authority. White-hat work follows explicit permission and professional boundaries. Grey-hat is an informal description sometimes applied to unauthorized activity with claimed good intentions. Intent cannot confer authorization. A hacktivist is classified by ideological motivation and an insider by their relationship to an organization. These are different axes.
?A staging application redirects to a third-party identity provider. What goes in the engagement log?|Record the approved staging identifier, time, reference to the dependency and the stop decision. Keep tokens out of the record. Ask for written scope confirmation or use an approved substitute. Resume only the work already covered.
#3 9|Security controls and defense in depth
+Classify along two axes
Ask how a measure is implemented and what it does in this scenario. A badge reader is a physical access mechanism with a preventive function. Its access report is a detective measure. A written approval policy is administrative. The software that enforces it is technical. One system can serve several functions.
~Directive|States the behavior expected. An acceptable-use policy tells staff how to handle exports.
~Deterrent|Discourages an action by increasing perceived consequences. A visible monitoring notice changes incentives.
~Preventive|Stops the undesired action, such as rejecting a payment without a second approval.
~Detective|Reveals an event, such as alerting on a payment above a limit. An alert alone cannot reverse the transfer.
~Corrective|Repairs an unsafe condition, such as removing an unintended grant or deploying a corrected rule.
~Recovery|Restores an acceptable service or data state, such as restoring and reconciling a ledger.
~Compensating|Provides alternative protection when a required measure is impractical. Document equivalence, responsible owner and review date.
+Where layers help
@Policy~Two approvals|Service~Enforce roles|Audit~Record decision|Recovery~Reconcile ledger
Defense in depth works best when layers fail independently. A second backup under the same deletion authority may disappear in the same incident. Separate backup administration and test a restore. Least privilege limits what one actor can do. Separation of duties requires different actors. A default-deny rule handles missing permission safely.
NIST CSF 2.0 groups outcomes into Govern, Identify, Protect, Detect, Respond and Recover. Governance sets ownership and risk criteria across all the others. Mapping a control to an outcome helps identify gaps. Logging everything covers little if nobody reviews the events or has authority to respond.
+Mini lab • verify an automated count
%Python 3 • paste into a Python prompt|events = ["E1", "E2", "E2", "E3"]\nprint(len(events), len(set(events)))
The output is 4 3. A list preserves repeated entries. A set retains distinct values. Compare a sample manually before trusting a dashboard. If IDs are unique only per source, use the pair of source and ID. Preserve the original rows in case a duplicate is evidence of a retry.
?A log monitor finds duplicate charges and a nightly job reverses them. Which part prevents duplicates?|Neither stops the initial duplicate. Monitoring detects it and reversal corrects it. An enforced unique payment reference checked in the same transaction as the charge can prevent a second effect.
#4 14|Case file • the payroll release
+Review before opening the quiz
A payroll team releases version 4 at 10:00. Support sees three tickets. A customer got the right employee name with an old salary. A second customer could open someone else’s export. At 10:12 the export queue stopped. The dashboard still showed green because it measured only whether the web process responded.
%Fictional incident journal|10:02  R31  expected revision 8   returned 7\n10:05  R36  viewer A             owner B\n10:12  R41  export queued        age 680 s\n10:13  WEB  health check         200 OK
+Write your decision
Create one row per ticket in your notes. Record the affected property, what the journal establishes, what you still need and one control. Then decide which issue you would contain first if the export link were still live. Treat each timestamp as a single observation.
?Compare your triage with a worked answer|R31 suggests stale data. Confirm which revision was effective before calling it an integrity error. R36 shows an ownership mismatch. Check delegation, restrict suspect downloads and preserve the reference. R41 shows delay. Compare with the service deadline and check completions. A health check covers only the tested route. Contain the active disclosure first if the payroll delay is not safety critical.
?Which follow-up would demonstrate independent layers?|Verify a permitted employee can still download the correct version, a different employee is denied, an approved reviewer receives an audit signal and a replayed job does not generate duplicate payments. Give recovery access to a separate role. Test a restored copy against the ledger.
+Practice explaining the finding
An executive needs the affected decision and priority. An engineer needs the observed condition and acceptance test. “Export authorization may disclose payroll records. Restrict affected links now and verify ownership before reopening” gives leadership a decision without attributing the event to a person on incomplete evidence.
#5 9|Footprinting, OSINT and evidence quality
+Why an inventory needs a timestamp
Footprinting describes the information that characterizes an organization’s presence. Open-source intelligence (OSINT) turns publicly accessible material into an assessment by checking source, relevance and reliability. A copied company brochure is a source. A time-bounded conclusion that a retired product name is still advertised is intelligence.
~Passive collection|Uses existing material such as a supplied archive. The subject need not receive a fresh request. An intermediary may still record the access.
~Active collection|Interacts with a subject system. A request can create records, consume resources or involve an excluded provider even when it appears harmless.
~First-party evidence|Originates from the accountable owner. A recent signed inventory is strong evidence of intent, although a deployment can drift.
~Third-party evidence|A cached page or directory can corroborate historical presence. Record its collection date and check whether two listings copied the same source.
+What different records mean
Registration data from WHOIS or RDAP describes registration arrangements, often with privacy redactions. A registrant, registrar, DNS operator, hosting company and application owner may all differ. Certificate records indicate issuance for names. They cannot establish present availability. Job postings mention skills a team wants, which may concern planned or legacy systems.
An email display name is chosen text. The visible From address, envelope sender and infrastructure that relayed a message answer different questions. A screenshot loses much of that context. Preserve only approved fields and avoid publishing private contact details.
+Mini lab • separate a URL into evidence fields
%Python 3 • parse a fictional URL offline|from urllib.parse import urlsplit, parse_qs\nu = urlsplit("https://help.example:8443/docs?team=Oak#billing")\nprint(u.hostname, u.port, u.path)\nprint(sorted(parse_qs(u.query)), u.fragment)
Expected first line is help.example 8443 /docs. The second shows the key team and fragment billing. The hostname and explicit port indicate where the client intends to connect. The path and query are part of the HTTP target. The fragment normally stays with the browser. The parser never contacts this name. Preserve only necessary fields. Query values can include customer IDs or temporary tokens.
?An archived hiring page mentions Oracle. Two directories quote that page. How many independent confirmations of today’s database exist?|Zero. There is one historical source repeated three times. Record the date and ask the system owner for a current service record. Avoid a definite technology claim.
#6 8|How DNS resolves a name
+Follow a cache miss
The Domain Name System is a distributed naming database. A stub resolver on a device asks a recursive resolver for an answer. On a cold cache, the resolver follows referrals from the root to the top-level domain and then to the authoritative server for a zone. A zone is the portion managed under one authority. Delegation can put a child under a different operator.
@Device~Requests A|Resolver~Checks cache|Authorities~Referrals and answer|Resolver~Caches for TTL
~A and AAAA|Map a name to IPv4 and IPv6 respectively. Both families may exist and lead through different networks.
~CNAME|Aliases one DNS name to a canonical name. The next lookup resolves the destination. A normal alias cannot coexist with ordinary address records at the same owner name.
~MX|Names a mail exchanger. Lower preference numbers are tried first. Equal preferences can distribute mail.
~NS and SOA|NS identifies authority. The start-of-authority record carries zone administration, serial and timing information.
~PTR|Associates a reverse lookup name with a host name. Forward and reverse records can be maintained independently.
~TXT and SRV|TXT carries text such as a verification token. SRV advertises service location, port, priority and weight for clients that understand it.
+Read this fictional zone extract
%Name • seconds • type • data|portal.example.  300  CNAME  edge.example.\nedge.example.     60  A      192.0.2.8\nexample.        3600  MX     20 mail-b.example.\nexample.        3600  MX     10 mail-a.example.
A trailing dot means the name is absolute. If both web records entered the cache at noon, the address may need refreshing after 12:01 while the alias can remain until 12:05. Time to live (TTL) limits normal cache reuse. Editing an authoritative record does not instantly erase other copies.
+Which part is protected?
DNSSEC lets a validating resolver check signed data against a chain of trust. It does not hide the query. DNS over HTTPS (DoH), TLS (DoT) and QUIC (DoQ) protect a transport path to a resolver. That resolver can still process the name. Ordinary DNS can use both UDP and TCP on port 53. A large truncated response can lead to a TCP retry.
?The answer is NXDOMAIN in a resolver cache. Does the name have an empty AAAA set?|NXDOMAIN indicates the queried name does not exist in that response. An existing name lacking AAAA can produce a successful response with no AAAA answer. Check negative caching and the time before drawing a current conclusion.
#7 10|Managing the public attack surface
+Turn a clue into an owned record
An attack surface is the collection of interfaces, identities and data flows through which something can affect a system. A public support form is intentional. An old contractor export is usually unnecessary. Rank them by accessible data, privilege, audience and business need. Counting names alone makes a large static documentation site look riskier than one sensitive export.
@Clue~Archived link|Validate~Owner record|Decide~Keep or retire|Verify~Check dependencies
~Shadow IT|A service acquired outside normal governance. Confirm an owner and retention plan before moving data.
~Orphaned reference|A remaining link or name whose destination has been retired. Check outstanding clients and remove or reassign through the owner.
~Data minimization|Keep only information needed for the approved purpose. A role mailbox often replaces an unnecessary personal address.
~Confidence|How firmly evidence supports a claim. A low-confidence report can still warrant quick confirmation if potential consequences are large.
+Before publishing a document
Review the visible content, hidden sheets, comments, tracked edits, metadata, embedded objects and link permissions. A black rectangle over live text can leave it selectable. Produce a sanitized export, reopen it as a reader and verify the approved text and accessibility. If confidential data has already been published, involve the response owner because removing one copy cannot recall other copies.
+What counts as remediation?
Search-result snippets, public profiles, archived documents, certificate names and mail metadata can all describe an organization at different moments. A product owner can correct a controlled page immediately while earlier copies remain elsewhere. Track original publication, authorized distribution, replacement version and expected retirement separately. If an active secret was published, changing the page alone cannot withdraw that credential. Have its owner revoke or rotate it and review relevant access records. Keep secret values out of the issue tracker.
?A service is retired tomorrow. What must survive the change?|Retain required business records under policy. Map clients, remove links and dependent references in the approved order, withdraw unused identities and confirm monitoring shows expected behavior. Give an owner responsibility for checking cached references after expiry.
#8 12|Case file • a retired support portal
+Separate historical evidence from current exposure
A supplier contract ended on 30 June. An approved asset sheet dated 1 July marks the service retired. An archive still shows a “Get help” link. Marketing confirms a PDF posted on 8 July contains the old address and the direct phone number of a former employee.
%Supplied records • fictional|A17  June 12   archive     help.example\nA19  July 01   asset book  retired\nA22  July 08   brochure    help.example → supplier alias
Write two findings. For each, include confidence, an owner and a check that can be completed without contacting the supplier. Decide whether the evidence supports present access to customer data.
?How should you word the two findings?|Marketing can confirm a current publication contains an obsolete contact and a personal number. Replace it with a role address and verify the rendered PDF. Infrastructure must reconcile the service reference against its managed configuration and retirement record. The archive establishes history only. Customer exposure and continued supplier operation remain unconfirmed.
?What changes if the service owner confirms a valid migration alias?|Keep the necessary alias with an expiry and owner. Correct the documentation and remove the personal number independently. An intentional migration can explain the apparent technical mismatch while leaving the publication issue intact.
#9 12|Networks from Ethernet to TCP and UDP
+Follow one request down the stack
A browser wants a report. The application creates HTTP semantics. For HTTPS over TCP, TLS protects the application data and TCP carries bytes. IP chooses a path across networks. A link technology such as Ethernet carries the packet over one hop. At the next router the link header changes. The endpoint IPs usually persist unless translation or another intermediary intervenes.
@Application~HTTP and TLS|Transport~TCP segment|Network~IP packet|Link~Ethernet frame
In OSI terminology layer 1 is physical signalling, 2 is data link and 3 is network routing. Layer 4 handles transport. Layers 5, 6 and 7 describe sessions, representation and application behavior. The Internet stack combines several upper-layer responsibilities. A real protocol can span more than one textbook role.
+Addresses, prefixes and ports
~Loopback|127.0.0.1 is an IPv4 address for this host. IPv6 uses ::1. A listener bound only to one family may not answer on the other.
~CIDR prefix|The slash length counts network bits. An IPv4 /26 leaves six host bits and 64 addresses. In a conventional subnet 62 are usable after the network and broadcast addresses.
~Socket|An operating system endpoint. A connected TCP flow is commonly distinguished by source and destination addresses and ports plus transport protocol.
~Ephemeral port|A temporary local port typically chosen by the client. Replies return to it. A server can accept many connections on one listening port.
For 192.0.2.75/26, blocks start at 0, 64, 128 and 192. The address is in .64 through .127. Normally .65 through .126 can name hosts. A destination outside the local prefix generally requires a router. IPv6 uses 128-bit addresses and neighbor discovery, without IPv4-style broadcast.
+What gets acknowledged?
=tcp
TCP synchronizes sequence numbers in each direction. SYN consumes one number. An acknowledgement of 101 means the next byte expected is 101. After 50 consecutive data bytes beginning at 101, the receiver expects 151. Retransmissions handle loss. Flow control protects the receiver and congestion control responds to path capacity. FIN closes one direction cleanly. RST aborts a connection.
~TCP|An ordered byte stream with retransmission. The application must frame messages. A transport acknowledgement does not prove the application committed an order.
~UDP|Carries separate datagrams. Loss, duplication or reordering must be handled where necessary. DNS often uses UDP. QUIC builds secure, reliable streams above UDP.
~ICMP|Conveys control information such as unreachable destinations. Echo responses can be restricted independently of application traffic. ICMP has no TCP or UDP ports.
+Mini lab • check your subnet arithmetic offline
%Python 3 • standard library only|from ipaddress import ip_interface, ip_address\nhost = ip_interface("192.0.2.75/26")\nprint(host.network, host.network.broadcast_address)\nprint(ip_address("192.0.2.130") in host.network)
Expect 192.0.2.64/26, 192.0.2.127 and False. Change /26 to /24 and predict the answer before running. Both hosts now share the same prefix in the example. The library only performs address arithmetic. A shared prefix cannot establish a permitted route.
?A client uses 51022 to reach TCP 443. What is the expected reply tuple and what does it prove?|Before any translation, server port 443 replies to client port 51022 with the addresses reversed. A completed handshake establishes a transport connection. TLS identity, HTTP success and the user’s permission remain separate questions.
#10 16|Nmap lab • read a local port result
+What are you trying to learn?
A host observation asks whether the endpoint responded at all. A port check asks whether a specific transport endpoint accepts a connection. Service identification asks what program or protocol is responding. A vulnerability assessment needs additional evidence about a weakness. Keep these conclusions separate. Here the endpoint is your own loopback interface and the service is a temporary Python demonstration.
+Try it in the browser
=lab
+Repeat on your own laptop
You can complete the questions using the simulation alone. For the optional terminal version you need Python 3.7 or later and Nmap installed locally. Open two ordinary terminals on the same computer. Keep both in the same OS environment. A container or a virtual machine can have its own loopback. Use only the single local port below. Never serve your home folder or a directory containing real documents.
%Terminal A · Windows PowerShell|py -3 --version\nnmap --version
%Terminal A · Linux or macOS|python3 --version\nnmap --version
If a program is unavailable, use the interactive exercise above. The version commands print installed versions. The next command starts a web server in an automatically created empty temporary directory. The binding limits the listener to IPv4 loopback. Keep the window open. Choose only the line for your OS.
%Terminal A · Windows PowerShell|py -3 -c "import tempfile,functools,http.server as h; d=tempfile.TemporaryDirectory(); handler=functools.partial(h.SimpleHTTPRequestHandler,directory=d.name); h.HTTPServer(('127.0.0.1',8765),handler).serve_forever()"
%Terminal A · Linux or macOS|python3 -c "import tempfile,functools,http.server as h; d=tempfile.TemporaryDirectory(); handler=functools.partial(h.SimpleHTTPRequestHandler,directory=d.name); h.HTTPServer(('127.0.0.1',8765),handler).serve_forever()"
This short Python program may wait silently. An address-in-use error means another listener already owns the port. Stop the exercise there and use the simulation. Leave unrelated processes untouched.
%Terminal B · same command on both platforms|nmap -sT -n -p 8765 127.0.0.1
Read the command left to right. Nmap is the program. The -sT option requests an ordinary operating system TCP connection. The -n option skips reverse DNS. The -p option selects just port 8765. The final address points back to this machine.
%Illustrative output • service text may differ|PORT      STATE    SERVICE\n8765/tcp  open     unknown
“open” is consistent with the listener you started. “unknown” concerns the service label. Nmap may display a conventional service name based on the number. Neither label identifies a specific product or version. Open http://127.0.0.1:8765/ in your own browser while the server is running. An empty directory page and a GET log entry provide additional evidence of HTTP.
Now press Ctrl+C in terminal A. An interruption message can appear. Repeat the same terminal B command once. A typical result is closed because there is no longer a listener. If results differ, check that the program exited, the environment was the same and a local policy permitted the check. Keep security controls enabled.
+All six Nmap state labels
~Open|An application accepts the relevant traffic from this viewpoint at this time. Check the owner and purpose before deciding whether exposure is intended.
~Closed|A response indicates no accepting listener on that endpoint. A TCP refusal is a common example. An intermediary can also generate a response.
~Filtered|Filtering or response behavior prevents a reliable open versus closed decision. Packet loss and path problems can complicate interpretation.
~Unfiltered|The port is reachable by the observation method, which cannot decide whether a listener exists.
~Open or filtered|Either condition fits the evidence. Often seen as open|filtered in reports when a UDP application may legitimately remain silent.
~Closed or filtered|The observation cannot distinguish those two states. A report may print closed|filtered. These combined labels describe uncertainty.
+Troubleshoot by the last successful layer
Use the simulator to compare three observations. A running listener accepts a TCP connection. A stopped listener can produce an explicit refusal. A policy may leave an observer unable to decide. For a real local exercise, distinguish a missing executable from a network state. “Command not found” is a tooling issue. “Address already in use” means the sample server did not start on the requested port. “Connection refused” describes a connection result. An HTTP 404 is later evidence that an HTTP component answered.
%Terminal B · Python 3 on Windows, while the demo is running|py -3 -c "from urllib.request import urlopen; print(urlopen('http://127.0.0.1:8765/', timeout=3).status)"
%Terminal B · Python 3 on Linux or macOS|python3 -c "from urllib.request import urlopen; print(urlopen('http://127.0.0.1:8765/', timeout=3).status)"
A typical result is 200. This checks one HTTP response from the demonstration service. A valid result proves more than a TCP connection, but it cannot establish the identity or version of every component or reachability from another machine. Stop the sample with Ctrl+C after this optional repeat.
?Why might a browser show an HTTP error even with an open TCP port?|The connection succeeded. The server may reject the method, path or identity later. HTTP 403 is an application decision. A connection refusal happens earlier. Check the response layer before changing a firewall.
#11 8|Who can actually reach a service?
+Build the expected path first
A listener bound to 127.0.0.1 serves local IPv4 clients. A wildcard bind such as 0.0.0.0 accepts on local IPv4 interfaces subject to routing and policy. A wildcard alone cannot prove public exposure. A proxy can publish a locally bound service through a separate listener. A container’s internal port and the host’s published port can also differ.
@Client zone~Source identity|Gateway~Translate or filter|Host policy~Allow TCP?|Listener~Address and port
~Ingress|Traffic entering the boundary being described. An application request can be egress at the client and ingress at the server.
~Stateful filter|Tracks flow state so permitted connections can receive corresponding replies. A separate new connection needs its own decision.
~Stateless filter|Evaluates individual packets against rules. Review return direction explicitly.
~NAT|Network address translation rewrites an address and sometimes a port. Record observations on both sides to correlate the same flow.
+Reconcile evidence on your machine
%Windows PowerShell • during the Day 10 exercise|Get-NetTCPConnection -LocalPort 8765 -State Listen | Select-Object LocalAddress,LocalPort,OwningProcess
%Linux • during the Day 10 exercise|ss -ltn 'sport = :8765'
The Windows fields identify the local endpoint and process ID. In Linux, l selects listeners, t TCP and n numeric display. Look for 127.0.0.1:8765. After the server exits the row should disappear. PowerShell may report no matching object. Neither command establishes what a remote user can reach.
?A report says filtered at 09:00, but a local record shows LISTEN at 09:01. Are the reports incompatible?|No. Match protocol, address family, time, source zone and translation. A local socket can exist behind a deny rule. Compare approved policy logs for that interval before inferring that a device failed.
#12 14|Case file • an ambiguous service report
+Read across three observation points
A private reporting service should accept HTTPS from an internal gateway only. The platform owner supplied the records below. All addresses are fictional. Assume the same time window. Your job is to separate reachability from service health and decide what the evidence leaves open.
%Observation sheet|Gateway   TCP 443     open       HTTP 503\nGuest     TCP 443     filtered   no HTTP result\nHost      TCP 443     listening  proxy process\nHost      TCP 8765    closed     no worker\nGuest     UDP 443     no reply
?Explain the failure without overclaiming|The gateway reached a component that returned Service Unavailable. The proxy can work at the transport layer while its upstream worker is down. Ask whether 8765 is the configured upstream and compare health and deployment logs. No guest TCP connection is established by this evidence. UDP is a different endpoint and silence remains ambiguous.
?What would count as a successful repair?|Verify a permitted gateway request returns the correct report and an unauthorized guest still lacks access. Check dependency health, expected listener scope, time, protocol and source zone. Record any remaining untested route, especially IPv6, instead of claiming universal isolation.
+Exam distinctions
A connect observation uses a complete operating-system connection. A SYN-based classification reasons about initial TCP replies. A UDP observation has no corresponding connection handshake. A service banner is application-supplied text. An OS fingerprint is an inference from patterns. Proxies, shared infrastructure and configuration can change those clues. An owner’s deployment manifest is often better evidence of the installed component.
#13 10|Enumeration and the service directory
+Move from a service to its objects
An inventory might say “file service exists.” Enumeration adds facts about named shares, objects, capabilities or attributes. A share name such as “Acquisitions” can reveal sensitive business context even when opening the files requires permission. Avoid treating the ability to list an object as proof of read, write or admin rights.
~SMB • TCP 445|Server Message Block provides network file and printer sharing. A Windows file decision can involve both share permissions and underlying file permissions. Legacy NetBIOS commonly uses 137–139 for names, datagrams and sessions.
~NFS • 2049|Network File System exposes exported filesystem paths. Check approved clients, how identities map and filesystem permissions. RPC services coordinate remote procedures. Older deployments can involve a separate port mapper on 111.
~SMTP • TCP 25|Transfers mail between servers. Submission often uses 587. IMAP synchronizes a mailbox and POP retrieves mail. A valid mail route says nothing about an individual’s permission to relay.
~NTP • UDP 123|Synchronizes time. A small offset can change the apparent order of events. Record UTC, clock source and uncertainty.
~FTP and TFTP|FTP uses a control channel on TCP 21 and separate data connections. TFTP begins on UDP 69 and is much simpler. SFTP uses SSH, typically TCP 22. FTPS is FTP protected with TLS.
~Telnet and SSH|Traditional Telnet on TCP 23 offers no built-in transport confidentiality. SSH protects remote sessions and uses host keys for server identity.
+Bigger picture
BGP exchanges routes between autonomous systems, commonly over TCP 179. IPsec protects IP traffic, with IKE negotiating security associations. SIP controls calls and RTP transports media. Signalling can reveal relationships even when media is protected. IPv6 uses a different address family, so a policy for IPv4 alone can leave a management decision unresolved.
+Mini lab • look up a convention without contacting a service
%Python 3 • local service database|import socket\nfor service, transport in [("https", "tcp"), ("domain", "udp"), ("smtp", "tcp")]:\n    try:\n        print(service, socket.getservbyname(service, transport))\n    except OSError:\n        print(service, "unlisted")
Common output is https 443, domain 53 and smtp 25. The function consults the local service-name database. A missing entry can reflect the operating system’s list. A matching entry cannot tell you whether any software is listening or whether a firewall permits it.
?An inventory mentions port 22 and permits file transfer. Can you conclude interactive shell access is enabled?|No. A restricted SFTP service can permit only a file subsystem. Check the approved service configuration and effective account capabilities. Port conventions are clues.
#14 8|LDAP, Active Directory and effective access
+Read an entry as a tree
Lightweight Directory Access Protocol (LDAP) accesses a hierarchy of entries. A distinguished name identifies one entry in that tree. An attribute carries information about it. An object class describes the kind of entry and constrains attributes. Active Directory also provides services beyond LDAP such as domain authentication and centralized policy.
%Fictional directory entry|dn: cn=Riya,ou=Staff,dc=example,dc=org\nobjectClass: inetOrgPerson\ncn: Riya\nsn: Rao\ndisplayName: Riya Rao\ndepartmentNumber: 42
Read the name from right to left for the tree. The domain is example.org, Staff is an organizational unit and Riya is the common name of the leaf. A name can change when a person moves. Use a stable directory identifier for durable links.
@Connection~Protect transport|Bind~Establish identity|ACL~Check rights|Projection~Return needed fields
~Bind|Establishes an authentication state for an LDAP connection. Some operations may be anonymous if policy permits.
~Search scope|Base covers one entry, one level covers immediate children and subtree includes the base and descendants. A broad scope can return unnecessary data.
~Signing|Protects the integrity of LDAP messages. Encryption supplies confidentiality. Channel binding links authentication to the protected transport context.
~StartTLS and LDAPS|StartTLS upgrades a connection, commonly on TCP 389. LDAPS starts inside TLS, commonly on 636. Validate the server certificate and fail closed if required protection is unavailable.
+Enterprise identity
Kerberos uses a key distribution center to issue a ticket-granting ticket and then tickets for specific services. An application still checks permissions. A domain group can include another group, so effective access may depend on several membership edges. A group policy object configures settings for linked scopes. A directory organizational unit is a management boundary, not proof that all its members share rights.
?A picker hides a phone number in the UI but returns it in JSON. Where is the exposure?|The browser already received it. Request only approved attributes with a narrowly scoped service identity and map them to an explicit response object. Verify the serialized keys.
#15 7|SNMP, management planes and metadata
+Read the parts of a monitoring exchange
A manager requests measurements. An agent represents the device. A Management Information Base (MIB) defines the meaning and type of objects. An object identifier (OID) selects a specific object or instance. Think of a MIB as a schema and an OID as the path to a counter. Management data can include software versions, interface names and organizational structure.
~Polling|A manager periodically reads a value, commonly through UDP 161. Sampling every five minutes can hide a short outage.
~Trap|An agent sends an unsolicited notification, typically to UDP 162. A missing trap alone cannot prove the device stayed healthy.
~Inform|A notification that expects acknowledgement. Receipt still does not guarantee someone acted.
~SNMPv3 authPriv|Provides authentication and privacy. authNoPriv authenticates without privacy. noAuthNoPriv provides neither. The chosen security level and access view matter alongside the version.
Earlier community-based deployments use shared community values. Treat these as sensitive. Prefer an approved authenticated and encrypted configuration with a narrow read view, separate administration and a dedicated management path.
+Read a counter correctly
%Counter sample • cumulative octets|12:00:00    1,000,000\n12:00:10    1,750,000
The increase is 750,000 bytes in ten seconds. Multiply by eight and divide by ten for 600,000 bits per second. A reboot or counter wrap can invalidate subtraction. Determine uptime and counter width before treating a drop as negative traffic.
?Is an encrypted manager allowed to change every object?|Encryption protects the path. A write view and access policy govern changes. Keep ordinary collection read-only and limit the object subset even for authenticated managers.
#16 12|Case file • the monitoring dashboard
+Find the boundary that failed
A dashboard uses encrypted directory access and SNMPv3 authPriv. It displays staff phone numbers, all management interface descriptions and “last seen” times. It is visible to anyone on the staff network. A management team argues that encryption and read-only permissions make the design safe.
%Supplied access matrix|Help desk     needs name, team and health status\nNetwork ops   needs device detail and health status\nGuest         needs no dashboard data\nCollector     needs counters only
?Design a response for each role|Require dashboard authentication. Return name, team and health only to eligible help desk staff. Permit approved operators to see required device detail. Reject guests. Restrict collector credentials to counter objects and use a separate directory identity with a small attribute list. The phone field has no justified recipient here.
?Which checks distinguish a display problem from a permission problem?|Compare the approved field list with the serialized response and the collector’s granted view. Confirm unauthorized fields are absent before rendering, the guest is denied, a valid operator still sees health data and logs contain no raw contact list. Align timestamps before comparing events.
+Recall challenge
Explain why a notification, a directory search and a mounted folder have different owners and access checks. For each name one piece of metadata that deserves protection and one test that preserves normal service. Use the service cards before taking the quiz.
#17 11|CVE, CWE, CVSS, EPSS and business risk
+Five questions for one issue
Suppose a vendor reports that a document service can skip an ownership decision in one optional feature. You need a common identifier, a cause, a severity estimate, current threat information and proof of local applicability. No single score answers all five.
~CVE|Common Vulnerabilities and Exposures identifies a particular public record. Read the affected product, edition, versions and prerequisites. A year in an ID does not prove when an organization became exposed.
~CWE|Common Weakness Enumeration groups underlying error patterns. Many individual vulnerabilities can share one class, useful when planning a design fix.
~CVSS|Common Vulnerability Scoring System describes severity under defined assumptions. Its 0–10 result is not a percentage. Preserve the vector and version to explain the number.
~EPSS|Exploit Prediction Scoring System estimates the chance that exploitation of a published CVE will be observed in the wild in the next 30 days. A percentile describes relative ranking among scores.
~KEV|CISA’s Known Exploited Vulnerabilities catalog records evidence of exploitation in the wild. Absence does not establish safety. A listing alone does not establish local compromise.
+Decode a CVSS v4 vector
%Illustrative base vector|CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N
AV:N indicates a network path. AC:L describes low complexity. AT:N indicates no special attack requirements in this metric. PR:L requires low privileges. UI:N requires no additional user interaction. VC:H represents high confidentiality impact on the vulnerable system. VI and VA concern its integrity and availability. SC, SI and SA cover impacts on subsequent systems.
Base describes intrinsic characteristics. Threat adjusts for current exploitation maturity. Environmental metrics adapt to deployment and business needs. Supplemental metrics add context without changing the score. Standard severity bands are none at 0, low at 0.1–3.9, medium at 4.0–6.9, high at 7.0–8.9 and critical at 9.0–10.
+Mini lab • separate a dependency from a deployed service
%Maven • inside your own Java project with local plugin and dependency cache|mvn -o dependency:tree
The -o option keeps Maven offline. If the plugin or an artifact is missing from your cache, use the illustration below. A parent dependency can introduce another component transitively. Read the indentation to identify which direct dependency owns a transitive path.
%Illustrative dependency report|[INFO] demo:notes:jar:1.0\n[INFO] +- demo:reports:jar:2.0:compile\n[INFO] |  \\- demo:formatter:jar:1.4:compile
Here reports is a direct component and formatter arrives through it. Match the selected build to the actual release artifact. Dependency management, packaging, optional features and vendor fixes can all change applicability. This exercise reads a component list. It does not validate a vulnerability.
?A record shows EPSS 0.08 and percentile 0.94. Does it predict 94% risk for your service?|The model estimate is 8% for the specified observation window. The score is around the 94th percentile relative to other scored vulnerabilities. Local reachability, affected configuration and impact need separate evidence.
#18 9|Evidence, false positives and coverage
+What can each assessment see?
An authenticated inventory can describe installed packages and settings, subject to the read privileges it received. An external observation describes what was visible along that path. A software composition analysis (SCA) report names dependency versions. A configuration review checks controls. These views overlap without being interchangeable.
~True positive|A reported condition is confirmed by reliable independent evidence.
~False positive|A reported condition is absent. A vendor may have backported the fix without adopting the upstream version label.
~False negative|A real condition is missed. An uninspected container image can produce a coverage gap even when the main server is current.
~True negative|An independently verified clean case is correctly classified as clean. Silence alone does not establish this.
+Work through a confusion matrix
%Labeled calibration set • 100 examples|                  Actually present    Actually absent\nReported                     18                    6\nNo report                     2                   74
Precision asks how often an alert is right. Divide 18 by 24 to get 75%. Recall or sensitivity asks how many real cases were found. Divide 18 by 20 to get 90%. The false positive rate is 6 divided by 80, or 7.5%. Accuracy is 92%. The denominators answer different questions.
=metrics
+Validate a version mismatch
Match the product, build and enabled feature with the vendor advisory. Compare the deployed package revision with the vendor’s fixed build and installation evidence. Verify the running workload actually restarted into the updated release. Keep unverified alerts separate from confirmed and disproved records.
?Why can a tool with 99% accuracy miss every serious case?|In 100 examples with just one real issue, always predicting clean produces 99 correct labels and zero recall. Report the class balance and missed high-impact cases.
#19 8|Prioritization, treatment and closure
+Prioritize the scenario
Start with a data-flow diagram. Identify valuable data, who can influence it and what changes at each trust boundary. STRIDE groups threats into spoofing, tampering, repudiation, information disclosure, denial of service and elevation of privilege. For a refund, compare an impersonated approver with a changed amount. The former calls for stronger identity proof. The latter requires transaction integrity.
@Advisory~Match asset|Validate~Check build|Prioritize~Impact and access|Retest~Verify outcome
~Mitigate|Reduce likelihood or consequence. Disable an unused affected option while preparing a supported fix.
~Avoid|Stop the activity that creates the risk, for example retiring a redundant legacy export.
~Transfer|Allocate defined financial consequences through a contract or insurance. Operational responsibility can remain.
~Accept|An accountable owner explicitly retains residual risk with rationale, conditions, expiry and review.
+Write a change that can be closed
Record the affected asset and build, evidence, business impact, owner, target date, interim mitigation and verification plan. Include a rollback trigger. Pilot a change with representative data. Verify both the intended protection and the business workflow after deployment. Close only the instances actually covered.
>Two findings • An isolated demo has a score of 9.8 and synthetic data. A 7.5 issue affects an exposed payment feature with confirmed exploitation elsewhere. Stabilize the payment risk first if those facts hold, verify the isolation assumption and schedule both.
?A fixed image exists in the registry. Can the ticket close?|A registry confirms an artifact exists. Compare the running image digest across replicas with the approved digest, review the original condition and check rollback images cannot silently restore it.
#20 13|Case file • which alert gets the first change window?
+Use evidence before arithmetic
You have one maintenance window. A vendor has issued builds 4.1-r8 and 5.0-r2 that address a fictional problem. The affected feature must be enabled. The queue contains three records.
%Deployment inventory|A   checkout     4.1-r7   enabled    public     high severity\nB   teaching     5.0-r1   disabled   isolated   critical severity\nC   documents    4.1-r8   enabled    internal   flagged by upstream number
?Assign a status and next action to each record|A has strong evidence of applicability and exposure. Prioritize its tested fix, with a fallback and business check. Verify B’s disabled state and prevent drift while planning an update. For C confirm that the vendor backport is actually running. If so, record evidence supporting a false positive for that specific condition.
?What belongs in the closure evidence for A?|Name the release digest, rollout time, instance count and owner. Record that the affected behavior is controlled and allowed purchases still work. Capture any stranded replicas and the next check date. Report a partial rollout as partial.
+Decision drill
Suppose B is restored from an old template each night. Yesterday’s configuration report can no longer establish today’s isolation. Request evidence from the current deployment and fix the template. This changes the confidence of your decision even if the published severity stays the same.
`);
