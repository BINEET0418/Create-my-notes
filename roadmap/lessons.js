'use strict';

Object.assign(resources,{
  "xss": [
    "OWASP · Safe output",
    "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html"
  ],
  "csp": [
    "OWASP · Content Security Policy",
    "https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html"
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
  "files": [
    "OWASP · File uploads",
    "https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html"
  ],
  "ssrf": [
    "OWASP · Server-side requests",
    "https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html"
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
  "java": [
    "OWASP · Java security",
    "https://cheatsheetseries.owasp.org/cheatsheets/Java_Security_Cheat_Sheet.html"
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
  "auth": [
    "OWASP · Authentication",
    "https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html"
  ],
  "cicd": [
    "OWASP · CI/CD security",
    "https://cheatsheetseries.owasp.org/cheatsheets/CI_CD_Security_Cheat_Sheet.html"
  ],
  "graph": [
    "OWASP · GraphQL",
    "https://cheatsheetseries.owasp.org/cheatsheets/GraphQL_Cheat_Sheet.html"
  ],
  "mfa": [
    "OWASP · Multi-factor authentication",
    "https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html"
  ],
  "err": [
    "OWASP · Error handling",
    "https://cheatsheetseries.owasp.org/cheatsheets/Error_Handling_Cheat_Sheet.html"
  ],
  "deser": [
    "OWASP · Deserialization",
    "https://cheatsheetseries.owasp.org/cheatsheets/Deserialization_Cheat_Sheet.html"
  ],
  "cors": [
    "MDN · CORS",
    "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS"
  ],
  "cookies": [
    "MDN · Cookies",
    "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies"
  ],
  "oidc": [
    "OpenID Connect Core",
    "https://openid.net/specs/openid-connect-core-1_0.html"
  ],
  "rfc": [
    "IETF · OAuth security",
    "https://www.rfc-editor.org/rfc/rfc9700.html"
  ],
  "tx": [
    "Spring · Transactions",
    "https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative.html"
  ],
  "lock": [
    "Spring Data JPA · Locking",
    "https://docs.spring.io/spring-data/jpa/reference/jpa/locking.html"
  ],
  "ssdf": [
    "NIST · Secure development",
    "https://csrc.nist.gov/pubs/sp/800/218/final"
  ],
  "samm": [
    "OWASP · SAMM",
    "https://owaspsamm.org/model/"
  ],
  "actions": [
    "GitHub · Secure use",
    "https://docs.github.com/en/actions/reference/security/secure-use"
  ],
  "logs": [
    "Spring Boot · Observability",
    "https://docs.spring.io/spring-boot/reference/actuator/observability.html"
  ],
  "profile": [
    "GitHub · Profile README",
    "https://docs.github.com/en/account-and-profile/how-tos/profile-customization/managing-your-profile-readme"
  ],
  "ghreview": [
    "GitHub · Reviewing changes",
    "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/about-pull-request-reviews"
  ]
});

// Concept | recall prompt | suggested answer | references, in the order of the 60 core assignments.
const coreLessons = `Read job descriptions for the decisions an engineer is expected to make. “Threat modeling” can mean drawing trust boundaries, ranking risks and getting a design changed. Use those verbs to decide what your portfolio must prove.|What makes a security claim credible?|Name the decision you made, the code or design it changed and a test or review that someone else can verify.|ssdf
Authentication identifies the caller. Authorization decides whether that caller may perform an action on a particular record. Two engineers with identical roles can still have different permissions on a private note.|Should a teammate see the owner’s notes by default?|No. A member role says nothing about access to a particular private note. Apply ownership and membership rules together.|authz
A small, repeatable service makes security decisions easier to test. A controller translates HTTP, a service applies business rules and a repository selects data. Start with one operation that works all the way through.|What does a passing context test prove?|It proves the configured application can start. A separate test must establish who can read a note and which data is returned.|start,spring
A request carries a method, target, headers and sometimes a body. A server must establish identity from a trusted security context. HTTPS protects the trip between endpoints. It cannot decide which note a signed-in user owns.|Where does an owner ID supplied in JSON get its authority?|It has none by itself. Use the verified caller and stored relationships to decide ownership.|http
A README should let a stranger reproduce one claim. Put the feature rule first, follow it with a test command and describe the expected result. An architecture picture is useful when it locates the decision.|What should a reviewer be able to check in two minutes?|Who is protected, which operation enforces the rule and where a repeatable test demonstrates it.|profile
The Top 10 groups risks by failure pattern. A requirement is narrower. “A member sees only their own records in list results” can be verified directly, even if several broad risk categories apply.|How do you turn a risk category into a requirement?|State the actor, action, resource and expected result, including what must stay unchanged when access is denied.|api,top
A trust boundary marks a change in who controls data or what guarantees you rely on. A database result may contain untrusted user text even after storage. Follow a note through the whole system.|Why draw the logging service on a diagram?|It creates a second copy of selected data with its own readers, retention rules and failure modes.|threat
A permission matrix makes implicit exceptions visible. A list operation needs a rule for every row and for summary data such as totals. An administrator’s powers should also be explicit.|Why can a correct detail endpoint coexist with a privacy problem in a list?|The list query, count or preview may use a wider data scope. Verify returned identifiers, fields and counts.|authz
Risk combines possible harm with the circumstances that make it likely. Compare how many people are affected, how long exposure could last and how hard reversal would be. State what evidence is missing.|How should you describe residual risk?|Name what could still go wrong after the control, who accepts that risk and when it will be revisited.|threat
ASVS provides verification requirements. Record the standard version because identifiers and wording can change. Evidence can be a test, configuration review or design record depending on the requirement.|Does checking five requirements establish full ASVS compliance?|No. Report the five requirements reviewed, evidence, gaps and scope. Leave the remainder unassessed.|asvs
A server session usually ties a browser cookie to server-side state. A bearer token gives authority to its holder until expiry or invalidation under the chosen model. The client type and revocation needs influence the choice.|What happens to a copied access token when a browser logs out?|Clearing the browser state alone does not invalidate an independently accepted token. Explain the resource server’s expiry and revocation policy.|session,jwt
Passwords need a framework-supported adaptive password encoder. Test fixtures should be isolated from production configuration. Account names should map to stable server-side identities.|Why separate a demo profile?|It keeps test-only users, simplified storage and development settings from becoming accidental production defaults.|spring,auth
A browser may attach cookies automatically. CSRF protections help verify the intent of a state-changing browser request. Signing out should also invalidate the active session on the server.|Can a session cookie marked HttpOnly replace a CSRF token?|No. HttpOnly restricts script access to the cookie. The browser can still attach it to requests automatically.|csrf,cookies
A security test needs to reach the decision it claims to exercise. A denied request may stop at the CSRF filter before any ownership rule runs. Establish the allowed baseline first.|How can you tell an authorization test reached the intended control?|Keep login, request shape and CSRF valid. Change only the permission relationship and verify the resulting response and stored state.|mock,csrf
Security design decisions need a user story, an assumption and a trade-off. Session login fits a same-site browser demo when the server owns session lifecycle. A mobile API may call for a separate identity provider.|What detail makes this answer specific to your project?|Describe your actual client, how logout works and a test that demonstrates the chosen behavior.|session
A role is a coarse permission. A business rule may also depend on ownership, team membership and resource state. Method-level checks can protect the same operation called by more than one controller.|Should a background job receive all the permissions of an administrator?|Only assign the permissions needed for that job. Identify the acting service and the authority behind each operation.|method,authz
Scoping a database query before pagination gives consistent rows and counts. Filtering a global result in memory can yield empty pages, inaccurate totals or wider access than intended.|Which pieces of a paginated result must share the access rule?|The rows, count, pagination boundary and any aggregates or previews.|authz
Separate the fields a caller may edit from the fields the server controls. Use a transaction to keep a state check and its write consistent. Decide how stale changes are handled.|Why keep ownership out of a normal edit model?|Ownership changes are separate business decisions. They need an explicit permission rule, audit event and tests.|method,tx
Positive tests show that legitimate behavior works. Negative tests show that prohibited operations leave data unchanged. A role-only suite misses differences between two people with identical roles.|Which pair of users is particularly useful for ownership tests?|Two members with the same role and team but different note ownership. The expected result changes with ownership alone.|mock
A useful review comment explains who could be affected, what rule applies and how the author can verify the change. Separate a required fix from a suggestion about style.|How can you avoid a vague comment like “add security”?|Name one operation and decision, give the expected result and propose a test that would demonstrate it.|ghreview
An API contract includes what a caller is allowed to change and what the response may reveal. Returning an entire persistence object can expose fields added later without a deliberate review.|What should happen when a new internal database field is added?|The public response should stay unchanged until its contract is deliberately expanded and tested.|api
Structural validation checks shape and ranges. Business validation checks meaning, such as whether a chosen team is active. Validation should run on the server even when the form already provides hints.|Why test both a boundary and its nearest invalid value?|Together they show that legitimate values still work and the chosen limit is enforced at the correct point.|input,validation
Parameter binding separates query data from SQL structure. Sort columns are often identifiers, so map an approved set of client options to known fields. Output encoding depends on where the text is displayed.|Does validating a title make every HTML rendering safe?|No. Use a text-rendering API or context-appropriate encoding at the point where the value is displayed.|sql,xss
An error response is a public interface. It should help the caller recover without revealing implementation details. A correlation ID connects it to restricted diagnostics.|What is appropriate in a public validation error?|A stable error code, a useful field-level message and a reference ID when needed. Keep stack traces and sensitive values out.|err
A short post is more convincing when a reader can verify one concrete engineering claim. Use a sanitized result from your own service and identify the limits of the example.|Which link is more useful than the repository home page alone?|A permanent link to the exact test or design paragraph that supports the statement.|profile
An audit event records a decision. A troubleshooting message describes implementation behavior. Agree on fields and readers before collecting either. Use stable references and record the outcome.|Why avoid recording note content for an access decision?|The decision usually needs actor, object reference, action and outcome. Copying content creates another sensitive data store.|logging
A request ID links events for a single operation. A trace can connect work across services. Identity and authorization still come from trusted application state, independent of a correlation value.|Can a request ID identify the authorized caller?|No. Use the authenticated identity and preserve the request ID only as a correlation aid.|logs,logging
Redaction is easier to maintain when the event schema allows only necessary fields. Check exceptions and library diagnostics too. A failure path often logs different data than a successful request.|How do you verify redaction without real credentials?|Use synthetic marker values and assert they are absent from every captured output while required fields remain present.|logging
Incident analysis separates observed events from interpretation. A denial proves that a specific decision was recorded. It does not establish intent or show that every related operation was denied.|What evidence would help relate a login to a later edit?|Consistent actor references, trusted timestamps, session context and linked events. Record uncertainty where identifiers are missing.|logging
Application security emphasizes design, code review and prevention. Security monitoring emphasizes event interpretation and response. Both benefit from understanding how requests travel through services.|How can you explore the second path while continuing backend work?|Offer to help define useful events, verify redaction and review a synthetic incident with an approved monitoring team.|ssdf
A unit test checks a chosen behavior, a static rule inspects code patterns and a package advisory flags a known component risk. Each has a different kind of blind spot.|Which control directly verifies owner-only edits?|A behavior test with distinct identities, a known owner and assertions on persisted state.|ssdf
CI makes checks repeatable when it uses a known JDK, declared dependencies and the same build command as local development. Limit what the job can read or publish.|Does a passing build prove all security tests ran?|Check which suites executed, whether any were skipped and what the build treats as a failure.|ci,actions
An update policy should name the ecosystem, review owner and expected response. Grouping low-risk changes helps reduce noise, but security fixes still need timely triage.|What evidence should accompany a package upgrade?|The affected dependency path, reason for change, compatibility checks, test result and rollback plan.|depend
A package alert needs context. Determine where the component is used, what configuration matters and how a fix affects your application. A lack of immediate evidence is not proof of safety.|When is deferral defensible?|Record the uncertainty, temporary controls, accountable owner and review date. Revisit when evidence changes.|depend
A release check should stop an unacceptable change and tell a developer how to fix it. A green badge has limited value if the test is skipped or the check is optional.|How can you demonstrate that the check is effective?|Show an intentional local test failure, its actionable message and the corrected run. Document how release policy uses the result.|ci
Sharing introduces a relationship between owner, recipient and resource. State the granted action, the duration and what ends it. Decide whether team changes immediately invalidate a grant.|Should read permission imply the right to grant access to someone else?|No. Delegation is a distinct operation with its own policy. Keep grant creation restricted to the owner.|authz
A threat model changes with the feature. Sharing adds recipient selection, notification, revocation and caches. A former team member may lose membership while an earlier grant still exists.|Which decision needs fresh membership information?|Every protected use of a share must honor current membership or a clearly justified maximum delay.|threat
An effective grant depends on more than a database row. Evaluate the recipient, note, action, membership, expiry and revocation together. Keep a single policy usable by list and detail flows.|What should happen at the exact expiry instant?|For an exclusive expiry boundary, access ends at that instant. Test immediately before, at and after it.|method
A controlled clock makes expiry tests repeatable. Treat approval, expiry, revocation and ownership changes as transitions in a state machine. Check side effects as well as HTTP responses.|Why test a write after granting read access?|It demonstrates that the permission is narrow and a legitimate grant does not accidentally broaden edit rights.|mock
An engineering audience needs a specific rule, affected component and test. A product audience needs the user impact, urgency and a decision. Both explanations must describe the same risk.|How should the two versions differ?|Use the same factual scenario. Give engineers a verification step and give product owners a decision with consequences.|ghreview
A public portfolio demonstrates judgment through what it excludes as well as what it includes. Use fictional data, review the full history and share only work you own.|Can a clean current folder prove the entire repository is safe to share?|Earlier commits and generated artifacts can still contain sensitive material. Review the history and use an independent clean project.|secrets
A technical recruiter may skim the first screen. Put your contribution and a specific security decision before installation details. Link the implementation and one result next to the claim.|How would you summarize a permission test in plain English?|A person with the same role as the owner still cannot edit that owner’s private note. The test verifies that the stored note stays unchanged.|profile
A case study should connect risk, decision and evidence. State which users could be affected and what you observed in the test environment. Limit your conclusion to the behavior you verified.|What distinguishes a case study from a list of tools?|A reader can follow a real decision from business rule to code, test, result and remaining risk.|asvs
A walkthrough is a short argument. Show the rule, the allowed action, the denied action and the automated test. Give the viewer a reason to trust the result.|What should a silent viewer understand?|The actors, permission difference, visible outcome and location of the supporting test.|profile
A pinned project is an invitation to inspect your work. A clean setup, accurate scope and working links help a reader decide quickly whether to continue.|What should you verify in a signed-out window?|The repository, case study, test and demonstration are accessible to someone who has no access to your private account.|pin
A job title can cover several different roles. Compare daily responsibilities, expected independence and mandatory experience. Distinguish a required background from a preferred tool.|Which openings suit a backend transition particularly well?|Roles that accept software engineering experience and emphasize secure APIs, authorization, code review and collaboration with developers.|ssdf
A headline should make your current role, technical strengths and target area easy to identify. Separate the job title your employer gave you from a security specialty you are developing.|What should appear near the start of your About section?|Your current work, one relevant security responsibility and an example a recruiter can inspect.|profile
Evidence-based résumé bullets make scope explicit. An automated test count is a measure of coverage effort. It cannot establish that production incidents fell by a particular percentage.|What number can you responsibly claim?|Use a reproducible count from a build, review or measured result that you can disclose. Otherwise describe the verified behavior.|ghreview
A good interview story is specific about who decided what. Describe one constraint, your action, the observed result and what you would improve. Identify personal projects as personal.|How do you separate your work from your team’s contribution?|Use “I” for the decision or code you owned and name the collaboration when describing the wider result.|ssdf
Feedback should help you find where a reader loses the thread. Ask someone to locate your strongest example before telling them where it is.|Which response signals that your profile needs revision?|A reviewer can list the technologies but cannot explain a security decision you personally made.|profile
The strongest match is a role whose normal tasks you can demonstrate. Record the exact requirement, your matching example and any gap before deciding to apply.|What makes a position worth shortlisting?|A credible level match, suitable location and at least one central responsibility you can support with concrete work.|ssdf
Tailoring means choosing the most relevant true information. Application security roles may emphasize reviews, while identity roles value permission design and lifecycle decisions.|What should change between two applications?|The order of evidence and the emphasis of your introduction. Keep the factual history and measured results consistent.|authz
A good outreach message gives the recipient enough context to answer one simple question. Mention the role and a closely related piece of work. Keep the link public and easy to open.|What should you leave out of a first message?|Long biographies, unsupported claims, confidential examples and several different requests.|profile
In a technical screen, clarify the user and the action before naming tools. Explain what the software should guarantee, what could fail and how to check the result.|How would you handle a new requirement halfway through the interview?|State which assumption changed, update the policy and name the existing and new tests affected by the decision.|threat
A weak answer often jumps from a risk name to a technology. Add the business rule, the boundary where you enforce it and the observable behavior that proves it.|How do you show that a security change preserved functionality?|Include a legitimate success case alongside the denied operation and compare the expected state after each.|mock
A project demo should be reproducible from a clean copy. A second person following the README can reveal assumptions that your own development machine hides.|What should you document when setup fails on a second machine?|The missing prerequisite, the step that exposed it, the fix and the result of a fresh run.|ci
An evidence matrix maps a scoped requirement to a control and a test. A missing test is a coverage gap even when the implementation appears reasonable.|What is a truthful way to report partial coverage?|List the verified case, the untested conditions and the next action. Do not imply full certification.|asvs
Applications, screening calls and interviews describe different parts of your search. Keep the date range visible and avoid drawing strong conclusions from a handful of outcomes.|How do you decide what to change first?|Check role fit and profile clarity when replies are low. Use specific technical feedback when interviews stall.|profile
A mock interview should test decisions under uncertainty. Give the interviewer one design change to introduce and ask them to challenge your assumptions. Record the question that required the most help.|What makes feedback actionable?|It identifies an exact answer or behavior, why it was weak and a way to demonstrate improvement next time.|threat
Advanced work requires repeated judgment across unfamiliar features. Choose a project you can own through design, implementation, verification and follow-up. Pick a reviewer before you start.|What evidence would show progress next month?|An independently reviewed change, a repeatable check and a record of how you handled feedback or residual risk.|samm`.split('\n').map(row=>row.split('|'));

// Every sixth day is a scenario review. Day seven turns the work into career evidence.
const weeklyReviews = `Explain one request|A teammate asks why the UI cannot decide who can edit a note. Draw the path from browser to database and back from memory. Speak for 90 seconds.|Name the verified caller, the server-side decision, the scoped database operation and the safe response. A hidden button alone leaves the server without a rule.|Write a searchable headline|Use the Career kit to draft a headline with your real title, Java, Spring Boot and either API security or IAM. Add two sentences about a responsibility you can discuss.|One headline and two accurate sentences without internal names.
Challenge the access matrix|A team lead requests read access to all private notes. Compare that proposal with the original contract. Draw the affected cells and give a product recommendation.|Preserve owner-only access by default. Identify the affected actors, where approval would be required and two test cases for any policy change.|Create your GitHub introduction|Draft a profile README with your engineering focus, your learning goal and the Team Notes project marked in progress. Link only to working, shareable material.|A three-line introduction and one item to link when ready.
Review the sign-out story|A user signs out on a laptop while a phone session remains active. Explain current behavior and design a separate sign-out-everywhere requirement.|Distinguish a single session from all sessions, cover a server-side invalidation action and state how a two-session test would demonstrate it.|Find a review opportunity|Use the internal opportunity template to ask an appropriate colleague about an approved design review or a small permission test. Keep the request specific.|A private request draft with one bounded contribution.
Demonstrate an access decision|Walk through Alice editing her own note and Ben attempting the same action without a grant. Show the state of the note after each case.|An allowed change persists. A denied edit leaves storage unchanged. Identify the rule in code and the regression test by name.|Show one verified result|Write a short LinkedIn draft about owner-only edits. Include a fictional example, the test result and a lesson. Check the new personal project for secrets before sharing any link.|One 100-word draft and a safe test excerpt or private draft link.
Review a new response field|A client requests the author’s recovery email in every summary. Assess the need and propose the smallest response that solves the stated display problem.|Ask for purpose first. Prefer a display name or pseudonym where adequate. Require approval for disclosure and an exact response test.|Build a résumé project bullet|Use one claim about validation or response privacy. Name the code you wrote and a test that checks its behavior. Use counts only if verified.|One bullet labeled personal project with a corresponding test name.
Brief an incident lead|Three denied reads are followed by one allowed read on a different note. Explain what can and cannot be concluded. Give your next two checks.|Separate the subject and resource of each event, confirm the applicable permissions and check the timeline. Avoid asserting disclosure from an event count.|Show your communication skills|Rewrite your fictional timeline for a nontechnical reader. Explain impact, uncertainty and the decision needed without copying internal logs.|A short incident summary suitable for an interview.
Defend a CI decision|A new dependency is proposed and the normal build passes. List the evidence you would still need and decide who can approve the change.|Identify its purpose, version, maintenance status and runtime reach. Specify one relevant test and accountable reviewer. A green build covers only existing checks.|Create a proof index|Start a README section linking each claim to a real test, a change or a workflow run. Label the project as a personal demo.|Three working links or local paths with one-sentence descriptions.
Run a sharing review|Ben can read a shared note. What must hold if Alice revokes the grant, the deadline passes or Ben leaves the team? Verify each case and the allowed baseline.|Check valid membership, current grant, expiry boundary and read-only rights. A removed or expired grant stops access. The owner keeps access.|Start applying selectively|Select two suitable roles with Java and security responsibilities. If you can show the demo safely, tailor and submit an application through the employer. Otherwise record the specific missing evidence.|Two roles in Applications with their match, action, stage and next date.
Explain a browser trust boundary|A second frontend needs to read notes. Review the origin, session, rendering and state-change rules together. Explain what each contributes.|Specify a narrow origin policy, safe text output, session controls, CSRF protection where relevant and an independent server access check.|Teach one browser concept|Draft a diagram post answering whether browser permission to read a response gives a user permission to read a note. Use the local example.|One original diagram and a caption understandable without Spring expertise.
Review a second API client|A mobile companion needs to sign in and access the same API. Diagram a library-managed code flow and identify which checks stay in the resource server.|Include a public client with PKCE, exact redirect registration, correct issuer and audience, token lifetime, scopes and current object authorization.|Position yourself for IAM roles|Compare two IAM or identity platform openings. Mark where your own experience fits and where knowledge comes only from study.|Two short skill matches and a clear gap for each.
Handle a lost device|A user loses a phone during a team move. Decide whether an old session, pending enrollment and an old share remain usable. Document who can approve recovery.|Cover independently verified recovery, session withdrawal, pending factor cleanup, current team membership, notifications and audit records.|Practice a responsible IAM story|Draft a 60-second story about a decision involving identity or permissions. Identify your own contribution and omit internal architecture, customers and data.|A recording or script with situation, decision, evidence and one limitation.
Review tenant isolation end to end|Alice can see a correct note list but an incorrect total. Explain why that matters. Write a scoped repository test and review cache behavior.|Match filters for content and counts, check a second team and ensure a prior allowed response cannot cross a user or permission boundary.|Ask for specific feedback|Prepare one review request for a peer. Ask whether the query, count and test support the statement in your README. Include a small self-contained diff.|A focused request, plus any feedback labeled by review status.
Assess an attachment release|A pending attachment has already triggered a partner event in a proposed design. Reorder the steps and identify the conditions for sending anything.|Verify approval, owner policy, authorized destination and minimal fields before delivery. Record retry behavior and ensure failed inspection cannot publish.|Write a design case study|Summarize the attachment decision as problem, alternatives, choice and verification. Label any unbuilt part clearly as design work.|One half-page case study with a diagram or test reference.
Reason about simultaneous changes|An export starts, the grant ends and a delivery is scheduled. Draw both possible orderings. Choose what must be true at handoff.|Name the business invariant and the consistency boundary. Recheck authority, handle retries once and state the limit on recalling any completed delivery.|Prepare a technical interview story|Explain the timing issue to a Java interviewer. Include the exact invariant, your deterministic test, a trade-off and what a production database would need to confirm.|One two-minute response and a follow-up question.
Set a release budget|A large team wants to archive all notes at once. Compare the batch policy with the normal interactive API and choose a safe first release.|Cover per-record access, bounded work, fairness, transactional behavior and a predictable error. Identify a metric for revisiting the chosen limits.|Match a product security opening|Save one role whose responsibilities include API design. Match two requirements to evidence and tailor an introductory sentence. Apply if the essential requirements fit.|One recorded opening, two evidence links and the actual application stage.
Design a restricted worker|A new worker requests full access to the notes database to count completed exports. Suggest a narrower alternative and a failure mode.|Prefer an aggregate or minimal event feed. Include service identity, scoped permission, secret withdrawal, monitoring and safe failure if identity is absent.|Draft a referral request|Choose a relevant role and someone familiar with your work. Use the referral template and attach one personal project example that matches it.|A personal, low-pressure draft with the role ID and evidence.
Hold or approve a release|A release has all expected test results but the archive cannot be tied to the reviewed commit. Explain the risk and how to restore confidence.|Hold promotion until a trusted build record or a new controlled build connects the exact revision, checks and artifact. Document who approves it.|Make the build easy to inspect|Add a short section explaining how to run the tests locally and what the CI workflow checks. Verify the steps in a fresh directory.|Reproducible instructions and a link to a representative build.
Review like a teammate|A reviewer requests urgent changes because a new permission rule has no test. Separate the known facts from potential impact. Write a measured response.|Acknowledge the coverage gap, identify the precise decision and priority, add positive and negative evidence and request review of the result.|Demonstrate collaboration|Choose a personal pull request that shows feedback and follow-through. Summarize what changed and why. State if it was self-reviewed.|One review link and a factual two-sentence collaboration example.
Pitch a security improvement|Present the incident and coverage metric to a lead with only one sprint to spend. Recommend a small improvement with a clear decision date.|State the evidence, scope, uncertainty, cost, expected benefit, owner and review date. Relate the proposed test or alert directly to the incident.|Translate engineering into impact|Write a manager-facing summary of the pilot. Separate a measured project result from an expected benefit. Never present a hypothetical saving as an achieved result.|A three-sentence summary with the measurement method.
Defend the capstone|Without reading the solution, demonstrate the archive and answer a peer’s changed requirement. Score five areas from 0 to 2 using the rubric. Repeat the weakest area.|Score design, policy, tests, release judgment and communication. Give 0 for missing, 1 for guided and 2 for independent evidence. Aim for at least 8 out of 10 with no zeros. Record independent feedback separately.|Feature the capstone|Give the case study a clear title and a one-line result. Add the strongest test, one design decision and a link. Draft a LinkedIn Featured description for the project.|A case study introduction and three working evidence links.
Run a portfolio usability test|Give a peer 90 seconds to find the problem, your decision and the evidence in your GitHub project. If alone, use a clean browser and mark the review as your own.|A reader can find the claim, relevant change, passing test and remaining limitation without access to private files. Fix any broken links.|Improve the first screen|Revise the repository description and the first few lines of the README using the review. Put the best evidence before setup instructions.|An updated summary and a logged-out link check.
Answer a recruiter screen|Give a 45-second introduction that explains why you are moving into AppSec, which engineering skills transfer and which role you seek.|Keep the actual job title, mention a relevant responsibility and one personal project result, then make a clear request. Explain every technical term you choose.|Check profile consistency|Compare headline, résumé, About and project description. Check employment dates, completed qualifications, role names and evidence. Remove unsupported expertise claims.|A corrected master profile and one role-specific résumé version.
Diagnose the hiring process|Group your applications by stage. Compare roles receiving responses with your evidence. Identify one change to test next week without treating a small sample as a trend.|Distinguish weak role targeting from an interview knowledge gap. Use actual counts, record uncertainty and change one factor at a time.|Follow up thoughtfully|Choose a suitable open application after the stated response window. Draft one brief follow-up with the job ID and a relevant project link. If none is due, schedule the next check.|One dated follow-up or next review in Applications.
Test transfer to a new design|Design a private calendar invitation service on paper. A guest may see time but no private notes. Model a withdrawn invitation and a rescheduled event. Use the capstone rubric without a template.|Require an actor and data model, field-level policy, permission changes, an allowed and a denied case, and a release decision. Seek an independent review before claiming advanced proficiency.|Schedule your next four reviews|Compare the capstone score, calendar review and hiring feedback. Pick one skill, one reviewed engineering change and a weekly application target. Schedule four check-ins.|A dated four-week plan with an evidence goal and a named reviewer or review venue.`.split('\n').map(row=>row.split('|'));

const careerLessons = `A recruiter should be able to identify your current role, strongest stack and target field in one glance. A headline is a starting point. Your evidence belongs in the profile and project.
Think of your profile as an index. If the most relevant work takes five clicks to find, the reader may miss it. Describe one small project in plain language.
A small, approved responsibility at work can give you practice communicating with a security team. Choose a task you can complete and have reviewed in a normal sprint.
A focused technical post starts with a specific user question. In Team Notes, should Alice’s teammate be able to edit her private note?
A résumé bullet needs an action, a control and an observable result. “Worked on security” leaves the reader guessing what changed.
A concise incident update says what happened, who might be affected and what decision comes next. Keep uncertainty visible and time-bound.
Hiring teams can inspect a claim faster when the README links straight to the relevant decision and test. A long list of libraries gives them less to evaluate.
Use two search tracks. AppSec and product security roles emphasize reviews and risk decisions. Java and identity roles let you own access rules inside a software team.
Teaching one distinction clearly can show technical depth. Contrast the origin a browser trusts with the person a service authorizes using the same fictional note.
Identity roles often involve integration as well as policy. Sort requirements into work experience, personal demonstrations and subjects still under study.
A credible transition story connects a decision you already made as an engineer with a security responsibility you want to own next.
A reviewer can evaluate one precise claim quickly. Tie each request to an observable behavior in your personal project.
A design case study is useful evidence of judgment. Distinguish the part you built from the alternatives you considered and the checks you propose.
An interviewer may ask how you know the order of events. A controlled test is more convincing than an anecdote about a timing issue.
Read job descriptions for responsibilities you can demonstrate today. Choose a project example that resembles a decision this team makes.
A referral is a request for professional judgment. Help the reader judge fit by keeping the ask short and relevant to a particular vacancy.
A repeatable setup makes a personal demo more persuasive. Another engineer should be able to check the results without private accounts or local secrets.
A short discussion around a change can reveal how you listen, reason and revise. Show the final decision and give credit for input.
A lead needs to decide whether the benefit justifies time spent. Explain the risk and the size of the proposed change in terms a product team can evaluate.
A strong project entry makes one verifiable promise. Choose the decision you can defend best, even if another topic sounds more advanced.
The first screen of the README should answer what you built, why a user cares and where a reviewer can verify your claim.
Someone comparing your LinkedIn and résumé should see one consistent history. Use the same project label and employer title wherever the work appears.
A follow-up should help the recipient place the conversation. Anchor it to the role, when you applied and one useful update.
Treat the next month as an independent project. Pick one new design challenge and arrange a review so that progress is measured by the quality of decisions.`.split('\n');
const careerSources = 'profile profile ghreview profile validation logging profile pin cors oidc mfa ghreview files tx api profile ci ghreview samm pin profile profile profile ssdf'.split(' ');

const coaching = `How do I signal a transition honestly?|Keep Software Engineer as the job title. Put Application Security in the headline as a focus and name one security responsibility you can explain.
How do I show unfinished work?|Describe what works today and list the next milestone. Never use a planned feature as evidence of implementation.
What makes a request easy to accept?|Ask for one specific task that fits an existing review, name the time needed and offer a concrete deliverable.
What would make a technical post useful?|A reader can state the permission rule, see the result and follow a safe example without knowing your employer’s systems.
Which result belongs on a résumé?|An observable behavior or verified measurement you can reproduce. Do not invent a percentage or count.
How do I show judgment during uncertainty?|Describe the facts, the unresolved question and the next decision separately. Avoid claiming an incident you did not handle.
Which link should appear first?|Lead with a short explanation of the decision, then point directly to the supporting test and its result.
When should I start applying?|Start when the core responsibilities overlap with evidence you can explain. Keep studying and use feedback to prioritize gaps.
Can a non-developer follow my explanation?|Start with the consequence for a person’s private note. Define the browser rule and only then name the technical control.
Can course work count as employment?|List it under projects or education. Keep production responsibilities separate and accurately describe your own role.
What belongs in the first sentence?|Name one access decision and why it mattered to a user. Follow with your contribution and how you verified it.
How can I get actionable feedback?|Give the reviewer one claim to challenge, two files to inspect and a specific question about the evidence.
How do I present an unbuilt design?|Label it a design study. Show the choices, assumptions and proposed checks. Avoid saying it runs in production.
How do I show depth in a short answer?|Explain which state must remain true when operations overlap, then point to a test and one limit on what the test establishes.
What should I tailor for each opening?|Keep facts fixed. Reorder the relevant skills and projects, and explain how one example matches the role’s requirements.
What makes a referral request respectful?|Include the vacancy and the evidence, ask for their opinion on fit and make declining easy.
How can a reviewer verify my build?|Supply prerequisites, a clean run command, intended result and a passing workflow link when available.
Can a self-review demonstrate teamwork?|Identify it as self-review. For collaboration, use an example with actual feedback, a decision and your response.
How should I describe a proposed benefit?|State it as a hypothesis, give the baseline and explain how you would measure improvement.
Should I showcase the whole course?|Lead with the strongest working feature and the decision you defended. Keep the full syllabus as optional context.
How do I know my portfolio is readable?|Ask someone to identify your contribution, outcome and evidence quickly. Track where they get stuck.
Where does a completed qualification belong?|Use its exact credential title, issuer and completion date in education or certifications. Keep the experience section for work actually performed.
When is a follow-up useful?|Follow the employer’s stated timeline and preferences. Send a single relevant update when appropriate and move on if there is no reply.
When can I claim advanced capability?|Demonstrate independent decisions on several unfamiliar designs, reviewed implementations and follow-through on feedback. A course score or elapsed time alone cannot establish this.`.split('\n').map(row=>row.split('|'));

const reviewSources='http threat session authz rest logging actions method cors rfc mfa privacy files tx api ms ssdf ghreview samm asvs profile profile ssdf threat'.split(' ');
const dailyWeeks = [...weeks.slice(0,8),...advancedWeeks,...weeks.slice(8)].map((week,i)=>{
 const core=i<8?i:i>=20?i-12:-1;
 const tasks=week.tasks.map((t,j)=>{
  if(core<0)return t;
  const [concept,q,answer,links]=coreLessons[core*5+j];
  return {...t,concept,q,answer,refs:[...new Set([...t.refs,...links.split(',')])]};
 });
 const [title,a,answer,hrTitle,action,proof]=weeklyReviews[i];
 const [hrQuestion,hrAnswer]=coaching[i];
 const refs=[...new Set([reviewSources[i],tasks[2].refs[0]])];
 tasks.push({id:'r'+(i+1),min:45,kind:'Review',title,concept:'Try this scenario from memory first. Spend 10 minutes framing the decision, 25 demonstrating it and 10 comparing your work with the criteria.',a,proof:'Save your answer, one piece of evidence and the gap you will revisit. This week’s target is '+week.goal.charAt(0).toLowerCase()+week.goal.slice(1),q:'What should a strong answer cover?',answer,refs});
 tasks.push({id:'h'+(i+1),min:30,kind:'Career',title:hrTitle,concept:careerLessons[i],a:action,proof,q:hrQuestion,answer:hrAnswer+' Check your draft against this week’s work. Keep a link or an example that supports your claim.',refs:[careerSources[i]]});
 return {...week,tasks};
});
const dailyDays=dailyWeeks.flatMap(w=>w.tasks);

