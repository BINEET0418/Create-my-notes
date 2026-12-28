'use strict';
readingParts.push(String.raw`#45 7|Firewalls, IDS, IPS and endpoint controls
+Choose the right vantage point
A packet filter evaluates network and transport fields. Stateful filtering also follows connection history. A proxy terminates one connection and creates another. A web application firewall (WAF) can inspect HTTP where the traffic is available in plaintext. Application code remains responsible for business authorization.
@Internet~Untrusted input|Edge~Firewall and TLS|Application~Business rules|Data zone~Restricted identity
~IDS|An intrusion detection system raises an alert. A network sensor observes traffic at its placement. A host sensor can observe local process and file context.
~IPS|An intrusion prevention system can reject traffic inline. False positives can interrupt valid transactions. Plan health checks, failure policy and rollback.
~NAC|Network access control evaluates whether a device or person can join a network or zone. A permitted device still requires application permissions.
~SIEM|Security information and event management centralizes, normalizes and correlates records from many sources. A missing source creates a blind spot.
~SOAR|Security orchestration, automation and response coordinates enrichment and approved actions. Use bounded permissions and human review for disruptive steps.
+What a rule actually covers
For a first-match rule set, an early broad allow can prevent a later narrow restriction from applying. Other systems combine allow and deny decisions differently. Identify policy semantics, direction and interface before drawing a conclusion. Record explicit business reasons for exceptions and prefer an explicit narrow allow over accidental fallback.
?The edge permits HTTPS. Who decides whether an employee can refund a particular invoice?|The trusted application must evaluate role, ownership or assignment and refund state. A network allow decision concerns the path, not this transaction.
#46 11|Signatures, anomalies and missing telemetry
+What kind of signal fired?
A signature rule recognizes a defined pattern. It may be precise for known events but miss unfamiliar ones. An anomaly rule compares observations with a baseline. It can reveal novel activity but requires seasonality and release context. A correlation rule connects records, such as a role change followed by an unexpected administrative action.
~False alert|The detection fires but the target condition is absent. Investigate whether a legitimate release changed the expected pattern.
~Missed event|The condition occurred without an expected detection. Distinguish missing telemetry from failed detection logic.
~Coverage|The proportion of relevant assets, paths or event types that are actually observed and interpreted. Specify the denominator.
~Detection latency|Time between an event and its usable alert. Separate ingestion delay, rule scheduling and analyst response time.
+Why monitoring has gaps
Encrypted paths conceal content from some sensors. Different parsers may interpret a record differently. A stopped endpoint collector, overload or clock drift can hide evidence. These are important when evaluating evasion risk. Cross-check network and endpoint views, monitor collection health and use approved synthetic events to verify the entire path.
%Fictional SIEM totals|Monday    requests 10,000    alerts 20    sensors 10/10\nTuesday   requests 20,000    alerts 40    sensors  9/10
Both days show two alerts per thousand requests. The raw count doubled, yet measured rate held steady. Sensor coverage fell from 100% to 90% by device count. The missing device might carry a disproportionate share of traffic.
+Mini lab • normalize an alert series
%Python 3 • compare rates and coverage|periods = [(10000,20,10), (20000,40,9)]\nfor requests, alerts, sensors in periods:\n    print(1000 * alerts / requests, 100 * sensors / 10)
Expected rows are 2.0 100.0 and 2.0 90.0. The first column is alerts per thousand requests. The second is percent of expected sensors reporting. If the missing sensor serves payroll while the remaining ones cover test services, a simple device percentage understates the business impact.
?Should the team immediately raise the threshold?|First restore visibility, compare affected sources and label a sample of alerts. Raising a threshold on incomplete data could suppress true events.
#47 6|Honeypots and defensible alert handling
+What a decoy can establish
A honeypot is an instrumented decoy with little intended business use. A honeynet is a coordinated group of decoys. A honeytoken is a synthetic object whose use is monitored. An unexpected interaction deserves review because the expected legitimate baseline is low. It may still reflect inventory work, a broken link or misrouting.
~Low interaction|Emulates limited behavior. It can reduce operational exposure and also limit the detail observed.
~High interaction|Offers richer activity and potentially better context, with higher containment, oversight and maintenance needs.
~Canary record|A synthetic identifier placed for monitoring. Avoid real customer values, working credentials or production permissions.
~Containment boundary|Restricts where a decoy can communicate and what it can reach. Independent logs help preserve the record if the environment changes.
+Triage without attribution mistakes
Check the clock, health, decoy ID, source ownership and expected maintenance activities. Compare identity and endpoint records. Shared egress addresses may represent many users. Retain the minimum necessary record and escalate through an approved response process. A decoy never justifies taking action against another system.
?A corporate compliance collector generates one event every Monday. What should change?|Confirm the exact managed identity, schedule and purpose. Correct unintended collection or narrowly annotate expected events. Continue alerting on unmatched activity and monitor for changes to the approved identity.
#48 12|Case file • a silent sensor
+Three dashboards disagree
After a gateway update, the WAF reports 500 blocked requests. The network sensor shows no HTTP alerts and the application reports 12 authorization denials. An endpoint collector has not sent a heartbeat for 45 minutes. The network sensor is positioned before TLS termination.
?Explain why the totals cannot simply be added|The WAF can reject requests before the application sees them. The network sensor may see encrypted metadata only. Application denials reflect business decisions on requests that arrived. Count unique correlated requests and clarify overlap, time range and policy stage. Treat the missing heartbeat as a separate visibility incident.
?How would you prove the repair?|Restore the collector and verify an approved synthetic event travels from source through parsing, correlation and notification. Record source time, receive time and alert time. Verify legitimate workflows remain available after any change to prevention policy.
+Operational judgement
An inline device that fails open may preserve availability while weakening inspection. Failing closed can block the service. Document which failure is acceptable for each protected function and which independent controls remain active. Validate failover in an approved environment.
#49 8|HTTP methods, headers and response codes
+Read the exchange in order
A client chooses a method and target, sends headers and optionally a body. A response contains a status, headers and sometimes a representation. This illustration uses HTTP/1.1 syntax. HTTP/2 and HTTP/3 encode messages differently while retaining core semantics.
%Fictional request and response|GET /notes/7 HTTP/1.1\nHost: notes.example\nAccept: application/json\n\nHTTP/1.1 200 OK\nContent-Type: application/json\nCache-Control: no-store\n\n{"id":7,"title":"Study"}
Accept describes desired response formats. Content-Type describes the representation actually sent. Cache-Control no-store asks caches to refrain from storing this message. It cannot recall prior copies or stop a deliberate screenshot.
~GET and HEAD|Retrieve a representation or its response metadata. Safe methods are intended to be read-only in their requested effect. HEAD omits the response body.
~POST and PATCH|POST asks a resource to process supplied content. PATCH applies a partial change. Neither method guarantees idempotence by default.
~PUT and DELETE|Replace a target representation or remove its association. Their intended effect is idempotent. A repeated DELETE may return a different status after the first success.
~200, 201, 202, 204|Success with a normal response, creation, acceptance for later processing and success without content. A 202 needs a later completion signal.
~301, 302, 307, 308|Redirects. The latter two preserve the method, with 307 temporary and 308 permanent. Some clients turn POST into GET for 301 or 302.
~400, 401, 403, 404|Bad request, missing or rejected authentication, refusal and resource not found. A 401 includes an applicable authentication challenge. A service can use 404 to conceal existence.
~409, 429, 500, 502, 503, 504|Resource conflict, excessive requests, internal error, invalid upstream response, service unavailable and upstream timeout. Trace which layer generated the status.
+Optional local demonstration
%Linux or macOS • with the Day 10 demo running|curl -I http://127.0.0.1:8765/
%Windows PowerShell • same local demo|curl.exe -I http://127.0.0.1:8765/
The capital I requests headers using HEAD. Look for a 200 status and Content-Type. The Python demo may reply using HTTP/1.0. Stop it with Ctrl+C afterwards. The example teaches headers and supplies no production security defaults.
?The job API returned 202. Which event establishes completion?|A subsequent authoritative job record or verified completion event showing terminal results. Acceptance alone does not say which tasks ran or whether any succeeded.
#50 9|TLS termination, HSTS and proxy trust
+Define each hop
A browser authenticates the gateway certificate for the requested host. The gateway can decrypt and route the HTTP request. A new connection to the application needs its own protection and identity checks. Mutual TLS can authenticate both sides. Authorization must still be explicit.
@Browser~HTTPS only|Proxy~Validate and route|Spring API~Verify caller|Database~Separate policy
~Forwarded metadata|Headers can describe original scheme, host and client address. Trust only a known proxy path that removes untrusted values and sets authoritative ones.
~HSTS|HTTP Strict Transport Security tells supporting browsers to use secure connections for a named host for a defined time. The policy is learned over valid HTTPS.
~includeSubDomains|Extends the policy to descendants. Inventory all affected names, including delegated and legacy services, before enabling.
~Preloading|A browser list can supply policy before a first visit. A preload token alone does not enroll a domain. Treat inclusion as a long-lived operational commitment.
+Read a Spring Security example
%Java • inside an existing SecurityFilterChain setup|http.headers(headers -> headers\n    .httpStrictTransportSecurity(hsts -> hsts\n        .includeSubDomains(false)\n        .maxAgeInSeconds(300)));
This fragment illustrates a short initial scope for a staged rollout. It does not configure TLS or replace the rest of the security chain. The expected secure response includes Strict-Transport-Security with max-age=300, a five-minute policy. Spring Security normally writes this header on secure requests. When a gateway terminates TLS, choose one policy owner and verify the externally visible response and trusted scheme handling.
A redirect is an HTTP response to a request already made. A browser with an active HSTS policy can upgrade before sending the insecure request. Without preloading, a first visit can occur before a policy is learned. A year is 31,536,000 seconds. Increase lifetime only after certificate renewal and recovery work.
?Why does an internal HTTP response lack the header while the browser still receives it?|The edge may own the header on its HTTPS response. Identify where the secure connection ends and inspect the final policy. Duplicating configuration without clarifying ownership can cause inconsistent results.
#51 10|Hardening a web server and its logs
+Reduce accidental exposure
A web server maps requests to handlers, files or upstream services. A virtual host can route several names through one address. A default route should have deliberate behavior for unknown hosts. Keep secrets, working directories, backups and administration functions outside the public static root. Restrict service file permissions and run with only the privileges required.
~Patch management|Track supported builds, dependencies and deployed images. Compare the running version with the approved release and plan rollback.
~Content Security Policy|A browser policy that constrains resource sources and script execution. Deploy a tested restrictive policy and monitor reports. Correct rendering remains essential.
~Frame protection|The CSP frame-ancestors directive controls which origins may embed a page. It mitigates misleading overlays and clickjacking.
~MIME protection|Correct Content-Type plus X-Content-Type-Options set to nosniff helps prevent unintended interpretation of certain resources.
~Safe errors|Return a stable error category and correlation ID. Restrict stack traces, internal paths and implementation detail to protected diagnostic channels.
+Investigate without exposing secrets
%Structured event • illustrative|{"requestId":"R72","route":"/notes/{id}","status":403,"durationMs":21,"decision":"owner_required"}
Record route templates rather than sensitive raw paths. Bound and encode untrusted fields so one value cannot forge extra event lines. Exclude passwords, session cookies, authorization headers and complete request bodies. Make logs searchable by the responsible team, time-synchronized and subject to retention controls.
+Mini lab • group synthetic access logs
%Python 3 • no external files|from collections import Counter\nstatuses = [200, 200, 401, 403, 403, 502, 503, 200]\nprint(sorted(Counter(s // 100 for s in statuses).items()))
Expect [(2, 3), (4, 3), (5, 2)]. Grouping by hundreds reveals response families. Investigate whether the two 5xx events shared an upstream service. Keep 401 and 403 separate when reviewing sign-in problems. A rise in 4xx responses can come from a changed client contract or successful enforcement.
?An engineer removes the Server response header. What changes?|There is less explicit software metadata in that response. The running build, permissions and exposure stay the same. Verify patch and hardening state independently.
#52 12|Case file • the job that never completed
+Trace an asynchronous request
A web gateway terminates TLS and forwards a job to an API. The API validates ownership, stores a pending record and asks a worker to execute it. The frontend reports “successful” immediately. The customer later receives no report.
%Fictional request R18|09:00:01  gateway  POST /reports     202\n09:00:01  api      job 41            accepted\n09:00:05  worker   dependency        timeout\n09:00:06  api      GET /reports/41   200 · state failed
?Where is the misleading success?|The frontend interpreted request acceptance as completion. The final GET succeeded as a read and returned a failed business state. Show a pending state after 202, use an authorized status resource and expose a safe failure reason when the worker reaches a terminal condition.
?What security and reliability checks belong in the fix?|Check job ownership for status and download separately. Correlate request, job and worker IDs without logging private report contents. Bound retries, enforce idempotent submission and handle a missing worker event with a timeout policy. Test that a different user learns no private status.
+Next decision
If the gateway times out before responding, a submitted job may still exist. Reconcile the original request identity before retrying. Distinguish a failed network response from a failed business operation.
#53 12|Object, property and function authorization
+Three ways an API can grant too much
A token permits a user to call a notes service. That fact alone says nothing about which notes, fields or management operations the user can access. Treat each as a separate policy decision. A hidden UI button and a hard-to-guess identifier supply no enforceable server policy.
~BOLA or IDOR|Broken object-level authorization occurs when a subject can act on a record outside their permission. IDOR describes an insecure direct object reference. Scope queries to the current principal and tenant.
~BFLA|Broken function-level authorization allows a restricted operation such as exporting an entire organization. Apply the same policy across web, API and background entry points.
~Property-level authorization|Excess fields in responses or uncontrolled updates can cross a privilege boundary. Use specific request and response DTOs. Derive owner and administrative fields from trusted context.
~Business flow abuse|Repeated legitimate operations can violate a business limit. Apply quotas, state transitions and transaction-level invariants in addition to endpoint checks.
+Spring Data example
%Java • repository method inside a Note repository|Optional<Note> findByIdAndTenantIdAndOwnerId(\n    Long id, Long tenantId, Long ownerId);
For an owner-only policy, the requested note ID comes from the route. Obtain tenant and owner from the authenticated context. The method assumes matching entity properties. Use a separate reviewed path for approved delegation. A role check can govern export-all while this query governs individual reads. Validate update and deletion conditions at the point of mutation to avoid stale decisions.
+Map common web risks to checks
The 2025 OWASP web list groups risks such as access failures, misconfiguration, unsafe supply chains, cryptographic misuse and injection. It also addresses insecure design, authentication, untrusted changes to software or data, insufficient security monitoring and unsafe exception handling. Treat the list as prompts. An ASVS requirement can turn a prompt into a verifiable condition.
The API list adds practical concerns such as unbounded resource use, old API versions, outbound requests and untrusted partner data. Inventory each version and apply policy consistently. A perfect check on the latest controller leaves an old integration path unresolved.
+Webhooks and background requests
A webhook is an event notification sent to another service. Authenticate the sender using the provider’s supported verification library, enforce freshness where supported, bind the event to the intended tenant and process an event ID once. A successful HTTP acknowledgement may only indicate receipt. Log the delivery ID and processing outcome separately.
A web shell is an unauthorized server-side command interface. Defensive review looks for unexpected executable content, changes outside the release manifest and unusual server processes. Keep uploaded data separate from executable paths, restrict writes and escalate unexplained changes for incident response.
?The owner can read a note, but should never change its approval state. What should the update contract do?|Accept only mutable fields in a dedicated DTO. Reserve approval for an authorized transition, reject unsupported changes and verify in storage that approval and ownership remain unchanged after a rejected request.
#54 9|Browser isolation, XSS, CSRF and CORS
+Origin and site are different boundaries
An origin combines scheme, host and effective port. Two subdomains can be different origins while remaining same-site under the same scheme. The same-origin policy limits how one origin can read another. Cross-Origin Resource Sharing (CORS) tells a browser when to expose a cross-origin response. A browser may send some requests even if it cannot expose the response to the calling script.
~Stored XSS|Untrusted data is saved and later rendered as executable page content. Encode at the actual output context, including later administration screens.
~Reflected XSS|A response immediately incorporates untrusted input into an executable context. Render the value as data using the template engine’s safe output behavior.
~DOM-based XSS|Client code passes untrusted values into an unsafe browser interpretation context. Prefer text-only APIs when displaying plain text.
~CSRF|A browser submits an unintended operation with ambient credentials. Keep state changes on appropriate methods and verify request authenticity.
~CORS preflight|The browser may ask permission with OPTIONS before a cross-origin request. The server must still authorize the actual operation, including non-browser callers.
+Use the destination context
%JavaScript • browser example using a detached element|const title = document.createElement('span');\ntitle.textContent = '<strong>Study</strong>';\nconsole.log(title.innerHTML);
Expected serialization is &lt;strong&gt;Study&lt;/strong&gt;. The angle brackets are text, so the title does not turn bold. This pattern fits plain text. For trusted rich-text features use a maintained allowlist sanitizer. URL destinations need scheme and destination policy. Do not reuse an HTML encoder as a general-purpose JavaScript, CSS or URL defense.
An explicit allowed origin and credentials policy can enable a valid frontend. A wildcard origin cannot be paired with credentialed response sharing. Configure allowed methods and headers narrowly and consider Vary: Origin when responses differ by origin.
?The application validates a CSRF token. Does that make an unsafe title renderer acceptable?|No. An active script executing within the page can exercise that page’s authority. Repair the rendering context and retain request-authenticity controls for independent cross-site requests.
#55 9|SSRF, file handling and secure delivery
+When a server acts for someone else
Server-side request forgery (SSRF) concerns a server making an unintended request under its own network position or identity. A partner callback is easier to reason about when a user selects an approved partner ID. The application resolves it through a controlled registry and a restricted client. Avoid accepting arbitrary destinations for a fixed business workflow.
@Partner ID~Validate access|Registry~Resolve endpoint|Client~Bound redirects|Egress~Enforce policy
~Destination policy|Approve scheme, host and port. Check the effective destination as well as the input. Disable unnecessary redirects or revalidate every hop.
~Resource limits|Set connection and response deadlines, byte limits and concurrency budgets. A trusted endpoint can still return unexpected volume.
~Partner response|Check schema, content type, status and business meaning. Keep credentials specific to the destination and never forward a user’s session by default.
~File boundary|Use generated storage names, isolated storage, type and size controls, authorized retrieval and safe handling. Avoid serving uploads as executable application content.
+From design to regression
Threat modeling asks what the system must prevent. Static analysis examines code without running the application. Software composition analysis checks dependencies. Dynamic tests observe behavior in a controlled running fixture. Human code review connects business intent to all three. A release pipeline should retain provenance, review changes and enforce tests for the security invariant.
%Java • Mockito assertion in a test with an injected fake client|assertThrows(IllegalArgumentException.class,\n    () -> notifier.send("UNKNOWN", demoMessage));\nverifyNoInteractions(partnerClient);
The expected exception is part of this example contract. The second assertion is essential. A method could send a request and then throw, which would still satisfy the first assertion alone. Keep the collaborator isolated in this unit test.
?When the registry times out, should a caller-supplied URL be used temporarily?|No. The missing approved decision should result in a bounded failure or a queued retry under the same policy. A fallback must preserve the original authority boundary.
#56 14|Case file • the notes API release gate
+Start from the business contract
Mira owns a private note. Arun belongs to the same team but has no delegation. Leela manages exports for another tenant. A release adds a title editor, a background export and a partner notification option. Produce a release checklist covering reading, writing and side effects.
%Test fixtures|Mira    Oak   owner of note 8\nArun    Oak   ordinary teammate\nLeela   Elm   export manager\nNote 8  Oak   private · approval pending
?What does a strong authorization matrix contain?|Mira can read and edit the permitted title. She cannot approve her own note or export everything solely through ownership. Arun cannot read the private note. Leela’s function permission stays inside Elm. Verify unchanged rows and no queued export, outbound call or private error detail for denied cases.
?How should the title and notification be checked?|Use harmless text containing angle brackets and confirm the rendered result is literal text. Verify a cookie-authenticated write requires the expected request proof. Use a fake partner client and confirm an unknown partner triggers no interaction. Test a permitted partner too.
+Regression principle
A positive test catches a broken feature. A negative test catches overbroad authority. A side-effect assertion catches a partial write that occurred before a denial. A concurrency test is needed if assignment or approval can change between the check and the mutation.
#57 12|SQL injection and parameter binding
+Why an apostrophe should be ordinary data
A database parses a statement into operations, identifiers and expressions. SQL injection occurs when untrusted data can alter the grammar the database interprets. A perfectly legitimate title such as O'Brien provides a useful correctness test. A filter banning apostrophes breaks names while leaving the design dependent on string rules.
@Query template~Fixed grammar|Bind values~Typed data|Database~Apply predicates|Result~Allowed fields
~Prepared statement|Defines a statement with parameter positions. Supply data through the driver so it stays in a value position. The security property does not depend on a cached execution plan.
~Validation|Checks whether data fits the business contract, such as a title length or valid date range. Preserve legitimate punctuation and use binding independently.
~Authorization predicate|Limits which rows the current subject may see. A query can bind every value correctly while still returning someone else’s data.
~Second-order risk|Stored data can later enter a different query or report builder. Apply binding at every database use even when the value originally came from trusted storage.
+Read each placeholder
%JDBC • inside a method with a Connection named db|String sql = "SELECT id, title FROM notes "\n    + "WHERE tenant_id = ? AND owner_id = ? AND title = ?";\ntry (PreparedStatement ps = db.prepareStatement(sql)) {\n    ps.setLong(1, currentTenant);\n    ps.setLong(2, currentUser);\n    ps.setString(3, title);\n    try (ResultSet rs = ps.executeQuery()) {\n        while (rs.next()) {\n            titles.add(rs.getString("title"));\n        }\n    }\n}
The concatenation joins two fixed literals. Positions begin at one in JDBC. Tenant and user come from trusted identity context. The title is supplied as data. Try-with-resources closes the statement and result set. An exact match uses equality. For a literal substring search, decide separately how to treat LIKE wildcard characters under the database’s escape rules.
+Mini lab • run a bound query locally
%Python 3 • a temporary SQLite database held in memory|import sqlite3\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE notes (owner INTEGER, title TEXT)")\nrows = [(3, "O'Brien"), (4, "O'Brien"), (3, "Payroll")]\ndb.executemany("INSERT INTO notes VALUES (?, ?)", rows)\nq = "SELECT owner, title FROM notes WHERE owner = ? AND title = ?"\nprint(db.execute(q, (3, "O'Brien")).fetchall())\ndb.close()
The result contains one row for owner 3 with the title O'Brien. Replace 3 with 4 in the final tuple to model a different authenticated user. The apostrophe remains data. The database is temporary and disappears on close. In an actual service the trusted session determines owner and tenant.
?What should a regression fixture include?|Two users with identical titles, a title containing an apostrophe, another tenant with the same title and a missing title. Assert exact returned IDs as well as result count. This checks both data handling and authorization.
#58 8|Dynamic ordering, ORMs and stored procedures
+Values versus identifiers
A placeholder represents a value where the SQL grammar expects one. A column identifier or an ordering direction changes the structure. A parameter in an ORDER BY expression can become a constant or be rejected. It does not safely convert arbitrary input into a selected column. Map an external vocabulary to fixed application choices.
%Java 21 • fixed sort choices|String order = switch (sortKey) {\n    case "newest" -> "created_at DESC, id DESC";\n    case "title"  -> "title ASC, id ASC";\n    default -> throw new IllegalArgumentException("Unknown sort");\n};
Validate missing input before this switch or define an explicit default. Only constants produced by the switch can become query structure. Continue binding all filters. The ID breaks ties so two rows with the same title have predictable order. Cap page sizes and account for records changing during pagination.
~ORM|An object-relational mapper translates objects and queries into database operations. A dynamic JPQL string can still mix data with structure. Prefer derived queries, named parameters or typed criteria.
~Stored procedure|A routine executed by the database. It can use bound parameters or generate dynamic statements internally. Review the routine and the identity it runs under.
~Allowlist|A finite map from documented client choices to reviewed internal expressions. Reject unknown selections before calling the repository.
~Blind SQL injection|A class where direct query results are absent but observable differences may still reveal information. Uniform errors are useful defense in depth. The structural fix remains safe query construction.
+Recognize reporting terms
In-band descriptions concern feedback in the same channel. Inferential descriptions concern indirect observations. Out-of-band means another channel is involved. These terms classify evidence paths, independent of the coding remedy. Limit database network privileges and protect diagnostics as well as binding values.
?A report generator accepts a column from an administrator. Can it be appended directly?|Treat it as a business selection. An authorized administrator may choose among approved views, but a column still changes query grammar. Map choices at the query boundary.
#59 8|Database privileges and tenant isolation
+Four different boundaries
The service authenticates to the database as a workload. That workload can have more rights than any individual customer. For a summary service, grant access only to required views and operations. Keep schema migrations under a separate change identity. Avoid giving runtime accounts ownership of the database.
~Column projection|Select only fields in the report contract. A view can omit sensitive columns while still exposing too many rows.
~Row-level policy|Constrains visible or writable rows under database rules. Verify effective identity, policy bypass privileges and how tenant context is reset on pooled connections.
~Transaction|Groups changes into a unit that commits or rolls back. Choose isolation and concurrency checks consistent with the business rule.
~Optimistic locking|Uses a version condition to detect that another transaction changed a record. A stale update should produce a controlled conflict rather than silently replacing newer data.
+Work through a pooling mistake
A connection serves Oak and is returned to the pool. The next request belongs to Elm. If tenant state lives in a persistent session variable, Elm may inherit Oak’s context. Prefer explicitly bounded context and test back-to-back requests on a reused connection. A filter in the UI cannot correct an overbroad server response.
%Expected response • fictional|{"error":"REPORT_UNAVAILABLE","requestId":"R81"}
A public error can be useful without exposing raw SQL, schema, host, credentials or stack traces. Protected diagnostics should contain enough context to correlate the failing operation and deployment.
?Does a read-only database account solve disclosure?|It limits writes but can still read every granted row. Reduce the view, constrain rows, validate access at the application boundary and test cross-tenant results.
#60 14|Case file • identical titles, different owners
+Evaluate an actual result set
The report contract permits only the signed-in owner’s active notes in the current tenant. The filter is the exact title O'Brien. Sorting defaults to newest. Review the four records and predict the returned IDs before checking the answer.
%Fictional rows • ID, tenant, owner, state, title|11   Oak   3   active     O'Brien\n12   Elm   3   active     O'Brien\n13   Oak   4   active     O'Brien\n14   Oak   3   archived   O'Brien
?Which rows survive for owner 3 in Oak?|Only 11. A tenant-only rule could include 13. An owner-only rule could include 12. Omitting the state condition could include 14. The title remains one bound value. Assert the one expected ID, not merely that the query completed.
?How should invalid sorting and a write attempt behave?|An undocumented sort key should produce a controlled validation response without a database query. Test through a fixture that the reporting identity cannot write and the approved read still works. Use a different identity for migrations.
+Debug the failing test
If no rows return, check the fixture’s active state, tenant context, whitespace and collation. If the right row appears twice, examine joins before adding DISTINCT. Masking duplication can conceal a faulty relationship and produce incorrect totals.
#61 7|Wireless identity, channels and association
+What the Wi-Fi name leaves out
An access point (AP) offers wireless connectivity to a distribution network. A basic service set contains a radio service and associated clients in infrastructure mode. Multiple APs can advertise a common network name to permit roaming. A client sees radio identifiers and advertised capabilities before it knows the complete business identity of the operator.
~SSID|A service set identifier is the network name shown to users. A matching name alone cannot authenticate the network.
~BSSID|Identifies a basic service set, commonly through a MAC-format address. One physical AP may provide several BSSIDs for different services.
~Channel|A radio frequency allocation. Congestion, interference and distance can cause intermittent service even with correct credentials.
~Association|Establishes a link relationship with an AP. Protected networks require the relevant security exchange before normal protected traffic. IP configuration is another stage.
~Rogue AP and evil twin|A rogue AP is unauthorized under policy. An evil twin impersonates a trusted network. A newly observed BSSID alone proves neither.
+Locate the failure
@Radio~Discover network|Link~Associate|Security~Establish access|IP~Address and route
A strong signal says little about authentication. Successful network authentication with no address points toward address assignment or segmentation. A valid address with name failures suggests a resolver problem. A single application error after other sites work belongs higher in the stack.
?A campus lists three BSSIDs for one SSID. Is that automatically suspicious?|No. Compare controller inventory, site, radio assignments, authorized changes and security profile. Multiple APs may serve the same network by design.
#62 11|WPA2, WPA3 and enterprise authentication
+Which identity is being verified?
A personal network commonly shares a passphrase. Losing one employee can therefore require changing a shared secret on many devices. An enterprise deployment can authenticate individual users or managed devices so one grant can be withdrawn independently.
~WPA2-Personal|Uses a pre-shared key arrangement. Prefer supported AES-CCMP configurations over obsolete WEP or TKIP. Shared knowledge complicates individual attribution.
~WPA3-Personal|Uses Simultaneous Authentication of Equals (SAE) for password-based establishment and requires protected management frames in WPA3 operation. A shared password still needs lifecycle management.
~802.1X|Port-based access control involving a supplicant on the device, an authenticator such as an AP and an authentication server, commonly using RADIUS.
~EAP-TLS|An Extensible Authentication Protocol method using certificates for mutual authentication. Manage device keys, approved server names, trusted issuers and renewal.
~Protected management frames|Protect selected management traffic such as robust deauthentication and disassociation messages after protection is established. They do not prevent radio interference.
+Read a deployment decision
A company wants individual offboarding, automatic onboarding for managed laptops and a distinct guest network. Enterprise authentication with issued identities fits staff. A separate guest service should use restrictive routing and a clear access lifetime. For older equipment, track transition-mode exceptions with an owner and retirement date.
+Mini lab • check your own current connection
%Windows PowerShell • on your own connected computer|netsh wlan show interfaces
%Linux • on a NetworkManager system|nmcli -f GENERAL.TYPE,GENERAL.STATE device show
On Windows, focus on State, Authentication and Cipher for your own connection. On Linux the selected fields show device type and connection state only. They cannot establish the encryption mode. If these tools are unavailable, use the sample. Avoid sharing raw output because network names and device identifiers can be private.
%Illustrative Windows fields|State            : connected\nAuthentication   : WPA2-Enterprise\nCipher           : CCMP
These fields support a conclusion about the negotiated access mode. They cannot tell you whether the expected enterprise server certificate was validated correctly or whether the user has the correct application roles.
?A device prompts the user to accept an unfamiliar authentication-server certificate. What should happen?|Pause and confirm the configured issuer and server identity through the trusted administrator. Deploy the correct managed profile. Relying on user acceptance weakens assurance about the network’s identity.
#63 7|Guest isolation and wireless policy
+Translate users into allowed flows
An SSID is an entry point. Its mapped network, routing controls and application authorization determine effective access. Two SSIDs mapped into the same network can provide little isolation. One SSID using enterprise identity may place devices into different policy groups.
~Guest isolation|Restricts guest access to internal resources. Client isolation also limits peer communication where supported. These are separate decisions.
~Management plane|The controller, administration interfaces and update systems. Restrict them to managed administration paths with individual accountability.
~WIDS and WIPS|Wireless detection and prevention systems monitor radio conditions or apply approved controls. Review false positives and operational safety before automated intervention.
~Bluetooth and NFC|Bluetooth pairs nearby devices and grants profiles or services. Near-field communication uses short-range interaction. Proximity alone does not prove trusted identity or consent.
+Build a permitted-flow table
%Example business policy|Role          Internet    Payroll      AP administration\nGuest         Limited     Deny         Deny\nEmployee      Yes         By role      Deny\nNetwork ops   By policy   By role      Managed station only
Remember dependencies such as DHCP, DNS and time. Guests may require approved versions of those services without reaching the rest of the corporate network. Apply equivalent access policy to IPv4 and IPv6. Keep separate audit evidence for network admission and application actions.
?A guest cannot see another guest but can reach an internal printer. Which control is missing?|Peer isolation is functioning in the observed case. Inter-zone restrictions or the printer’s own policy are incomplete. Review the routing boundary and permitted infrastructure exceptions.
#64 12|Case file • the conference Wi-Fi rollout
+Evaluate a change request
A conference uses the company’s guest SSID. Attendees can reach the internet, but some can also see staff printers. A contractor laptop remains connected after its directory grant expires. The controller reports four new BSSIDs following a hardware replacement.
?Classify these observations separately|Printer visibility requires a review of service discovery and traffic permissions. The expired grant raises questions about session reauthentication and revocation delay. The new BSSIDs might reflect the approved change. Match them to the replacement inventory before attributing intent.
?What would you verify before closure?|Confirm guest internet and required support services still function while printer discovery and access follow policy. Verify the contractor loses effective access within the stated cutoff. Document controller assignments and review unexpected radios with facilities. Confirm both address families are covered.
+Tricky distinction
Seeing a printer name can disclose metadata without proving the ability to submit a print job. Conversely, hiding announcements does not enforce network isolation. State which capability you measured.
#65 10|Mobile permissions and app boundaries
+What the sandbox provides
Android normally separates apps using distinct application identities and controlled storage. iOS uses app containers, code signing and entitlements. A sandbox limits direct reach into other apps. Data can still leave through allowed interfaces such as sharing, exported components, backups or a backend request. Signing links a build to a signing identity. It cannot prove the app’s business logic is safe.
~Runtime permission|User approval for a protected capability at use time. Request it when the feature needs it, explain why and plan for later withdrawal.
~Entitlement|A signed declaration of an allowed platform capability on Apple systems. Some capabilities additionally require user permission.
~Deep link|A URL that routes into an app. Verified app links or universal links help bind a domain to an app. Validate the requested action and identity again.
~Exported component|An Android component that can receive interactions from outside the app under its configuration. Expose only required interfaces and validate callers and data.
+Design a QR enrollment flow
A mobile authenticator needs the camera when scanning a QR code. It can provide a manual entry path for a denied permission. Contact list and continuous location access have no role in this example. Treat QR data as sensitive input. Validate supported format, issuer display and account binding before saving. Keep the image and underlying secret out of analytics.
+Mini lab • compare a mobile permission list
%Python 3 • synthetic Android declaration|planned = {"CAMERA", "INTERNET"}\ndeclared = {"CAMERA", "INTERNET", "READ_CONTACTS"}\nprint(sorted(declared - planned))
The additional declaration is READ_CONTACTS. Determine whether a dependency introduced it, which feature requires it and whether the final build needs it. A declaration alone does not prove permission was granted or that data was read. Android also treats network and camera privileges differently. Verify denial handling for the camera and the manual enrollment path.
?Does a biometric prompt authorize a backend transfer?|It may unlock local use of a protected credential. The backend still has to verify the resulting identity evidence and evaluate the particular transfer, account and policy.
#66 8|Protecting mobile secrets and cached records
+Inventory every copy
Follow an enrollment secret from camera to memory, storage, backup and deletion. Then follow the generated one-time code separately. The seed is long-lived material capable of producing future codes. A code is short-lived, yet still sensitive while valid. Deleting a code from the screen leaves the seed intact.
@Enrollment~Validate locally|Protected key~Platform service|Use~Minimum lifetime|Retire~Revoke and remove
~Android Keystore|Provides protected cryptographic key operations, with hardware support on eligible devices. A small secret may be stored as encrypted data under a protected key. Verify actual device capabilities.
~Apple Keychain|Stores small sensitive items under configurable access and accessibility conditions. Choose protection appropriate to locked-device use, migration and synchronization.
~App cache|Temporary data can outlive the immediate screen. Define what is allowed offline, how long it persists and when it is purged.
~Backup boundary|A device backup can move data to another trust environment. Explicitly decide what can be restored and how recovery is authorized.
+Work a loss scenario
A notes app stores a refresh token correctly but includes private titles in notification previews, diagnostic breadcrumbs and the task-switcher snapshot. A locked device can expose those copies. Use generic notifications, minimize telemetry and protect sensitive background displays. Verify release builds because debug and production configurations can behave differently.
?What happens to old authenticator enrollment after a replacement?|The server must retire the old enrollment through an approved recovery process. Removing a local app alone cannot invalidate copies of a seed elsewhere. Confirm the new factor works and the old one is no longer accepted.
#67 7|Lost devices and managed access
+Separate device state from identity state
Mobile device management (MDM) can apply configuration, enforce screen lock, record compliance and request a remote lock or wipe. A mobile application management policy can protect managed application data on a personal device. Ownership matters. A personal phone may permit selective removal of company data only.
~BYOD|Bring your own device. Define the managed boundary, employee privacy, support duties and what the organization may remove.
~Remote wipe|A management request to remove data. A queued request does not establish execution, especially when the device is offline.
~Session revocation|Removes server-side authority or the ability to renew it. Offline copies need separate protection.
~Device compliance|Signals such as supported version, lock policy and enrollment state. Treat rooting or jailbreaking indicators as risk inputs alongside other evidence.
+Respond in parallel
Confirm the reporter through an established channel and identify the correct enrollment. Revoke relevant sessions and credentials. Apply authorized device actions, monitor acknowledgements and record last contact. Review sensitive offline exposure and recovery-factor changes. Re-enroll the replacement with independently verified proof.
?The phone has been offline for two days. Can the incident be closed because the wipe command is queued?|Document pending device action and remaining offline risk. Confirm effective backend revocation and assess accessible local data. An authorized owner must decide any unresolved risk under policy.
#68 12|Case file • an authenticator changes phones
+Read the support ticket
An employee reports losing a personal phone. The employee had a managed notes profile and a separately installed authenticator. The support dashboard shows the notes profile removal was requested. The last contact was yesterday. A newly supplied email asks for an immediate enrollment reset.
?Which approvals and actions are independent?|Verify the reporter using established recovery proof. Remove or suspend the affected server grants and old factor under policy. A managed-profile removal might never touch the separate authenticator. Do not rely on the newly supplied address as proof. Respect personal-device boundaries.
?How do you verify recovery?|Confirm the old enrollment is invalid, the replacement is bound to the verified account and normal access works. Check old device session status, profile removal acknowledgement and outstanding offline risk. Tell the user through an established contact and retain no raw seed or one-time code.
+Explain to a nontechnical user
A device lock makes it harder for someone holding the phone to open it. Account revocation tells the server to stop accepting old access. Restoring account access on a replacement is a third decision with its own evidence.
`);
