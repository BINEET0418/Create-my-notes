const weeks = [
  {
    "title": "Map your first API",
    "desc": "Turn an everyday Spring Boot feature into a security case study.",
    "goal": "A request diagram and a working local API with fictional users.",
    "tasks": [
      {
        "id": "w1t1",
        "kind": "Career",
        "title": "Pick three target job descriptions",
        "min": 45,
        "a": "Save one listing each for Application Security Engineer, Product Security Engineer and a Java backend role with security ownership. Pick roles near your actual experience level.",
        "b": "Highlight recurring tasks such as reviewing code, testing permissions and explaining risk. For each, mark what you can prove today and what you still need to build.",
        "proof": "A three-column skills table with one gap to work on first.",
        "refs": []
      },
      {
        "id": "w1t2",
        "kind": "Design",
        "title": "Define a two-team notes service",
        "min": 45,
        "a": "Design a small personal project called Team Notes. Alice and Ben belong to team Oak. Cara belongs to Pine. Each member can edit only their own private notes.",
        "b": "Write the rules for creating, reading, listing and editing notes. Decide whether a team lead may read private notes. For this project keep them private.",
        "proof": "A one-page brief with the users, actions and decisions.",
        "refs": [
          "authz"
        ]
      },
      {
        "id": "w1t3",
        "kind": "Build",
        "title": "Start the Spring Boot project",
        "min": 120,
        "a": "Use Java 21, Maven, Spring Web, Validation, Security, Data JPA, H2 and test support. Generate a fresh project. Work locally with made-up data.",
        "b": "Add a Note entity, repository and a simple service. Keep the default protections in place. Write a context test and a repository test using fictional fixtures.",
        "proof": "A fresh checkout runs the tests with the Maven wrapper. No work code or real credentials are included.",
        "refs": [
          "start"
        ]
      },
      {
        "id": "w1t4",
        "kind": "Learn",
        "title": "Trace an HTTP request end to end",
        "min": 60,
        "a": "Trace a read from the browser through the security filter, controller, service and repository. Label the method, path, caller, returned fields and status.",
        "b": "Draw trust boundaries and highlight where the server learns identity. Explain why a request body cannot establish ownership.",
        "proof": "A diagram with an allowed path and a denied path, using dummy values.",
        "refs": [
          "http"
        ]
      },
      {
        "id": "w1t5",
        "kind": "Review",
        "title": "Write the first README and baseline",
        "min": 90,
        "a": "Describe the project goal in two sentences. Add setup, test commands, the diagram and three questions your tests will answer.",
        "b": "Record a one-minute explanation. If a non-developer cannot tell whose information you are protecting, simplify the wording.",
        "proof": "A README and a short explanation you can repeat without looking.",
        "refs": []
      }
    ]
  },
  {
    "title": "Model threats & controls",
    "desc": "Turn feature rules into security requirements before adding more code.",
    "goal": "A small threat model, a permission matrix and five testable requirements.",
    "tasks": [
      {
        "id": "w2t1",
        "kind": "Learn",
        "title": "Connect OWASP risks to your feature",
        "min": 60,
        "a": "Read the OWASP Top 10 and API Security Top 10 summaries. Focus on broken access control, authentication and sensitive object properties.",
        "b": "For each, name an asset, the person affected and a server-side safeguard. Distinguish a broad risk category from a testable rule.",
        "proof": "Three risk cards written in your own words.",
        "refs": [
          "api",
          "top"
        ]
      },
      {
        "id": "w2t2",
        "kind": "Design",
        "title": "Map trust boundaries and data flows",
        "min": 75,
        "a": "Extend last week’s diagram with the sign-in service, application logs and database. Mark where untrusted values enter and who reads stored data.",
        "b": "For each boundary, write what must be verified, who owns that check and what must stay out of logs.",
        "proof": "A data-flow diagram with at least four labeled boundaries.",
        "refs": [
          "threat"
        ]
      },
      {
        "id": "w2t3",
        "kind": "Design",
        "title": "Build an access decision matrix",
        "min": 75,
        "a": "Make a row for read, list, edit and delete. Add columns for owner, teammate, other team and anonymous visitor.",
        "b": "Mark allow or deny in all 16 cells. Include an agreed response for missing and inaccessible notes and a rule for list filtering.",
        "proof": "A 4 × 4 matrix with unambiguous expected outcomes.",
        "refs": [
          "authz"
        ]
      },
      {
        "id": "w2t4",
        "kind": "Review",
        "title": "Prioritize three security decisions",
        "min": 90,
        "a": "Consider an ownership change, a revoked membership and an audit log accidentally containing note text. Describe the possible harm and why each matters.",
        "b": "Rank them by impact and likelihood. State one mitigation and one residual risk per item. Explain which change you would release first.",
        "proof": "A one-page risk register with owners and planned checks.",
        "refs": [
          "threat"
        ]
      },
      {
        "id": "w2t5",
        "kind": "Practice",
        "title": "Choose five verification requirements",
        "min": 60,
        "a": "Pick five relevant ASVS requirements for access control, identity, input handling or logs. Record their version and identifiers.",
        "b": "Rewrite each as a sentence that starts with “The service must”. Link each to a test you will add or a design decision you will review.",
        "proof": "A verification checklist with five rows and room for evidence.",
        "refs": [
          "asvs"
        ]
      }
    ]
  },
  {
    "title": "Secure sign-in & sessions",
    "desc": "Implement a clear identity boundary using Spring Security.",
    "goal": "A tested sign-in flow and a documented choice of authentication model.",
    "tasks": [
      {
        "id": "w3t1",
        "kind": "Learn",
        "title": "Compare sessions with bearer tokens",
        "min": 60,
        "a": "Draw a browser session and a bearer-token API request. Label the credential, issuer, lifetime and logout or expiry behavior.",
        "b": "Choose session login for the browser demo. State why a separate resource server would need to check a token’s issuer, audience and expiry.",
        "proof": "Two diagrams and a short decision record.",
        "refs": [
          "spring",
          "jwt"
        ]
      },
      {
        "id": "w3t2",
        "kind": "Build",
        "title": "Configure local demo identities",
        "min": 105,
        "a": "Create test-only accounts for Oak and Pine in a development profile. Use Spring Security’s password encoder and a local configuration excluded from Git.",
        "b": "Keep production settings independent of the demo. Limit anonymous access to the intended public routes and document the default rule.",
        "proof": "The app identifies each fictional account and protects the notes routes.",
        "refs": [
          "spring"
        ]
      },
      {
        "id": "w3t3",
        "kind": "Build",
        "title": "Add sign-in, sign-out and session rules",
        "min": 90,
        "a": "Configure session login, logout and a sensible timeout. Keep CSRF protection on for browser state changes.",
        "b": "Show how a signed-out visitor reaches sign-in and what an authenticated visitor sees. Document secure cookies for an HTTPS deployment.",
        "proof": "A short walkthrough plus a diagram of session creation and invalidation.",
        "refs": [
          "spring",
          "csrf"
        ]
      },
      {
        "id": "w3t4",
        "kind": "Practice",
        "title": "Test identity transitions with MockMvc",
        "min": 75,
        "a": "Write tests for an anonymous request, authenticated access and access after logout. Check the exact status or redirect your configuration promises.",
        "b": "Include one state-changing request with a valid CSRF token and a case where the expected token is missing. Check that rejected changes leave storage unchanged.",
        "proof": "A passing test class with clear names and assertions.",
        "refs": [
          "mock",
          "csrf"
        ]
      },
      {
        "id": "w3t5",
        "kind": "Career",
        "title": "Explain a design trade-off",
        "min": 30,
        "a": "Record a 90-second answer to “Why did you choose session login?” Name the user, browser behavior, a risk and the control.",
        "b": "Add a short paragraph to your README about what would change for a mobile API. Avoid claiming production deployment.",
        "proof": "One interview answer and a linked design note.",
        "refs": []
      }
    ]
  },
  {
    "title": "Enforce ownership in code",
    "desc": "Make every protected operation follow the access matrix.",
    "goal": "A repeatable authorization test suite and a short code review.",
    "tasks": [
      {
        "id": "w4t1",
        "kind": "Learn",
        "title": "Separate identity, role and ownership",
        "min": 45,
        "a": "Explain why being signed in and having a member role still leaves an ownership decision. Write a plain-language example for Alice and Ben.",
        "b": "Read Spring method security guidance. Decide where your service enforces ownership and what the repository must filter.",
        "proof": "A decision record naming one responsible control per layer.",
        "refs": [
          "method",
          "authz"
        ]
      },
      {
        "id": "w4t2",
        "kind": "Build",
        "title": "Scope reads and lists to the caller",
        "min": 105,
        "a": "Get the user identity from Spring Security. Build repository methods that scope results to the authenticated owner and current team.",
        "b": "Keep response fields explicit. Return only private notes that belong to the caller. Cover empty results and unavailable notes.",
        "proof": "Read and list methods plus a test showing two people get different lists.",
        "refs": [
          "authz"
        ]
      },
      {
        "id": "w4t3",
        "kind": "Build",
        "title": "Protect edits and deletes",
        "min": 90,
        "a": "Use a service boundary for write decisions. Assign ownership on the server. Accept only title and body in edit requests.",
        "b": "Apply the same permission rule to update and delete. Make sure a denied operation leaves the original note intact.",
        "proof": "Two protected operations with unchanged-data assertions.",
        "refs": [
          "method"
        ]
      },
      {
        "id": "w4t4",
        "kind": "Practice",
        "title": "Turn the matrix into automated checks",
        "min": 90,
        "a": "Use test fixtures to cover the 16 decisions from week two. Parameterized tests are fine. Use actual security filters and valid CSRF context for write tests that evaluate ownership.",
        "b": "Check status and returned data or database state. Verify each test exercises the intended rule. Record the actual number that passes.",
        "proof": "A traceable matrix linking each decision to a test.",
        "refs": [
          "mock"
        ]
      },
      {
        "id": "w4t5",
        "kind": "Review",
        "title": "Write a security review comment",
        "min": 30,
        "a": "Choose one decision from your project. Explain the intended behavior, the possible impact, the change and how to confirm it.",
        "b": "Make the wording clear enough for a teammate who has never read the service. Include the relevant test name.",
        "proof": "An example review comment for your portfolio.",
        "refs": []
      }
    ]
  },
  {
    "title": "Validate inputs & outputs",
    "desc": "Define exactly which data crosses the API boundary.",
    "goal": "Request and response contracts, validation tests and a safe error format.",
    "tasks": [
      {
        "id": "w5t1",
        "kind": "Design",
        "title": "List allowed request and response fields",
        "min": 45,
        "a": "For create, edit and read, write the fields clients may send, those they may see and those reserved for the server.",
        "b": "Decide what to do with unknown fields, empty titles and excessive lengths. Record the decision for each route.",
        "proof": "A contract table for all three operations.",
        "refs": [
          "api"
        ]
      },
      {
        "id": "w5t2",
        "kind": "Build",
        "title": "Implement validation at the boundary",
        "min": 105,
        "a": "Create separate request models. Add length and required-field constraints. Use typed identifiers and validate any sort choices against an allowlist.",
        "b": "Write boundary tests for empty, valid, maximum and too-long values. Confirm rejected requests make no change.",
        "proof": "Validation tests and a documented set of limits.",
        "refs": [
          "validation"
        ]
      },
      {
        "id": "w5t3",
        "kind": "Build",
        "title": "Keep data access and responses explicit",
        "min": 90,
        "a": "Use typed repository methods or parameter binding. Map results to response models instead of serializing persistence objects.",
        "b": "Add a test confirming private internal fields are absent. Check that UI text renders as text and user input cannot select arbitrary sort expressions.",
        "proof": "A response example plus tests for field visibility and filtering.",
        "refs": [
          "api"
        ]
      },
      {
        "id": "w5t4",
        "kind": "Practice",
        "title": "Standardize safe API errors",
        "min": 75,
        "a": "Use a central exception handler to map expected failures to an agreed status and short message. Include a correlation ID for debugging.",
        "b": "Check validation and unavailable-resource responses for stack traces, SQL details, credentials and note text. Keep detailed diagnostics restricted.",
        "proof": "Two example errors and tests for their public shape.",
        "refs": [
          "logging"
        ]
      },
      {
        "id": "w5t5",
        "kind": "Career",
        "title": "Publish a short engineering note",
        "min": 45,
        "a": "Write 150 words about separating request models from database entities. Start with the feature rule and show one test from your demo.",
        "b": "Use the Career kit post template if helpful. Publish only your own examples when ready, or keep the draft for an interview.",
        "proof": "A concise write-up with a code or test link.",
        "refs": []
      }
    ]
  },
  {
    "title": "Audit logs & incident triage",
    "desc": "Try the investigation side of security with synthetic events from your app.",
    "goal": "An audit trail and a one-page incident report from fictional data.",
    "tasks": [
      {
        "id": "w6t1",
        "kind": "Design",
        "title": "Choose meaningful security events",
        "min": 45,
        "a": "Define events for sign-in, sign-out, denied access and a successful update. Pick timestamp, actor reference, action, outcome and correlation ID.",
        "b": "List what never belongs in the logs. Include passwords, session cookies, tokens and note contents. Decide who can read audit data.",
        "proof": "An event dictionary with examples and a redaction policy.",
        "refs": [
          "logging"
        ]
      },
      {
        "id": "w6t2",
        "kind": "Build",
        "title": "Add structured audit events",
        "min": 105,
        "a": "Emit consistent events at the security and service boundaries. Use synthetic user references and a correlation ID for the request.",
        "b": "Ensure routine success and denial paths are distinguishable. Keep the log output local to this exercise.",
        "proof": "A short log sample for one allowed and one denied operation.",
        "refs": [
          "logging"
        ]
      },
      {
        "id": "w6t3",
        "kind": "Practice",
        "title": "Verify data minimization",
        "min": 60,
        "a": "Choose a unique fictional note title and test credential. Capture your local test output for normal and error paths.",
        "b": "Assert that sensitive values never appear and required event fields are present. Record how failures are handled when logging is unavailable.",
        "proof": "A log redaction test and a decision on failure behavior.",
        "refs": [
          "logging"
        ]
      },
      {
        "id": "w6t4",
        "kind": "Practice",
        "title": "Run a tabletop SOC exercise",
        "min": 90,
        "a": "Prepare ten fictional events including a failed login, a successful sign-in and a denied edit. Add one unrelated event with a different correlation ID.",
        "b": "Sort by time and group related records. Write what is known, two plausible explanations and what extra evidence would change your decision.",
        "proof": "A timestamped incident timeline, confidence level and next action.",
        "refs": []
      },
      {
        "id": "w6t5",
        "kind": "Career",
        "title": "Compare engineering with investigations",
        "min": 60,
        "a": "Rate your enjoyment of implementing controls and investigating events separately. Describe which task you would repeat next week and why.",
        "b": "If you prefer investigations, keep this report and add a follow-up task on detection engineering. Otherwise ask to observe an approved secure design review.",
        "proof": "A primary role choice and one concrete internal learning request.",
        "refs": []
      }
    ]
  },
  {
    "title": "Automate security checks",
    "desc": "Make important checks repeatable on every change to your personal project.",
    "goal": "A passing build with security tests and a dependency review record.",
    "tasks": [
      {
        "id": "w7t1",
        "kind": "Learn",
        "title": "Understand what each check proves",
        "min": 45,
        "a": "Compare automated tests, static analysis and dependency alerts. Give one example of the question each can answer and one limitation.",
        "b": "Pick the control that best detects an ownership regression. Explain why a package update alone would not prove your business rule.",
        "proof": "A one-page comparison of three checks.",
        "refs": [
          "asvs"
        ]
      },
      {
        "id": "w7t2",
        "kind": "Build",
        "title": "Run your Maven tests in CI",
        "min": 105,
        "a": "Create a GitHub Actions workflow in your demo repository for pull requests and pushes. Use the Java version in your project, read-only repository permissions and the Maven wrapper.",
        "b": "Run the same tests locally and in CI. Keep all fixtures fictional. Confirm security tests appear in the results.",
        "proof": "A successful workflow run linked in the README.",
        "refs": [
          "ci"
        ]
      },
      {
        "id": "w7t3",
        "kind": "Build",
        "title": "Set a dependency update policy",
        "min": 75,
        "a": "Review the dependency tree. Configure Dependabot for Maven and Actions on a schedule you can maintain.",
        "b": "Choose how to review release notes, check compatibility and rerun tests before merging. Document who would review exceptions.",
        "proof": "An update configuration plus a merge checklist.",
        "refs": [
          "depend"
        ]
      },
      {
        "id": "w7t4",
        "kind": "Review",
        "title": "Triage a sample dependency change",
        "min": 75,
        "a": "Pick one update for your own project. Record the current and proposed versions, where the component is used and the change summary.",
        "b": "Document affected behavior, testing evidence, rollback and your decision. Label hypothetical examples as simulated.",
        "proof": "A review record supported by a passing test run.",
        "refs": [
          "depend"
        ]
      },
      {
        "id": "w7t5",
        "kind": "Practice",
        "title": "Demonstrate a release gate",
        "min": 60,
        "a": "On a temporary local branch, change a test expectation to force a harmless failure. Check how the failing test identifies the broken assumption.",
        "b": "Restore the expectation and rerun the suite. Keep just the correct test. Explain how your team would block a change that fails.",
        "proof": "A red-to-green test example and a release rule.",
        "refs": [
          "ci"
        ]
      }
    ]
  },
  {
    "title": "Review a feature like AppSec",
    "desc": "Practice prioritizing risk and communicating with a development team.",
    "goal": "A review memo and a tested design for an optional sharing feature.",
    "tasks": [
      {
        "id": "w8t1",
        "kind": "Design",
        "title": "Scope read-only sharing",
        "min": 60,
        "a": "Plan one feature that lets a note owner invite a teammate to read a single note. Define who may grant, view and revoke access.",
        "b": "Specify what happens when a member changes teams, a share expires or an owner deletes a note. Keep editing private.",
        "proof": "A feature brief with six acceptance criteria.",
        "refs": [
          "authz"
        ]
      },
      {
        "id": "w8t2",
        "kind": "Review",
        "title": "Update the threat model",
        "min": 60,
        "a": "Mark the new trust decisions in the diagram. List the possible effects of a stale share, an unclear recipient or an overbroad response.",
        "b": "Rank the issues by impact. Identify one launch blocker and explain a reasonable lower-priority improvement.",
        "proof": "An annotated diagram and a ranked review memo.",
        "refs": [
          "threat"
        ]
      },
      {
        "id": "w8t3",
        "kind": "Build",
        "title": "Implement the smallest safe version",
        "min": 120,
        "a": "Model a grant with a note, recipient and expiry. Require owner approval, current membership and an active grant. Keep writes owner-only.",
        "b": "Reuse the same access decision for list and read. Keep this feature on a separate demo branch if it is unfinished.",
        "proof": "A reviewable change with a short explanation of its boundaries.",
        "refs": [
          "method"
        ]
      },
      {
        "id": "w8t4",
        "kind": "Practice",
        "title": "Test the grant lifecycle",
        "min": 90,
        "a": "Cover the owner, the invited member and an unrelated user. Check before approval, while active and after revocation or expiry.",
        "b": "Use a controlled test clock for expiry and confirm that a read grant never authorizes a write.",
        "proof": "A second test suite that proves both granting and removing access.",
        "refs": [
          "mock"
        ]
      },
      {
        "id": "w8t5",
        "kind": "Career",
        "title": "Explain the review to two audiences",
        "min": 30,
        "a": "Write a short engineering comment specifying what to change. Then write a three-sentence summary for a product manager explaining risk and user impact.",
        "b": "Avoid unexplained acronyms. Link each recommendation to an acceptance test.",
        "proof": "Two summaries of the same decision.",
        "refs": []
      }
    ]
  },
  {
    "title": "Package your portfolio",
    "desc": "Help a reader see your engineering judgment in under two minutes.",
    "goal": "A public demo you own, a case study and a pinned repository.",
    "tasks": [
      {
        "id": "w9t1",
        "kind": "Review",
        "title": "Audit what you plan to publish",
        "min": 60,
        "a": "Review files, Git history, screenshots, test fixtures, configuration and logs. Remove any sensitive material before sharing. Use only your own independent code and invented data.",
        "b": "Confirm there are no employer diagrams, internal identifiers, customer details or credentials. Check that setup instructions work from a clean copy.",
        "proof": "A release checklist and a clean test run.",
        "refs": []
      },
      {
        "id": "w9t2",
        "kind": "Career",
        "title": "Write a recruiter-friendly README",
        "min": 75,
        "a": "Lead with the user problem, your design and the result. Add a screenshot or diagram and a short link to your most meaningful test.",
        "b": "Include setup, a demo flow, the access matrix, test instructions and known limitations. Put the most useful links near the top.",
        "proof": "A reader can locate the project purpose, controls and evidence in one screen.",
        "refs": []
      },
      {
        "id": "w9t3",
        "kind": "Career",
        "title": "Create a one-page security case study",
        "min": 90,
        "a": "Describe the protected data, the risk and the decision. Use one owner-versus-teammate example and one revoked-share example.",
        "b": "Link to your service implementation and the matching tests. Include an alternative design and explain why you chose this one.",
        "proof": "A case study with direct evidence and one honest limitation.",
        "refs": []
      },
      {
        "id": "w9t4",
        "kind": "Build",
        "title": "Record a two-minute walkthrough",
        "min": 75,
        "a": "Show an allowed action, a denied action with fictional data and the test that enforces the rule. End with a CI run.",
        "b": "Use captions or provide a text transcript. Keep your recording free of browser account details and private tabs.",
        "proof": "A short video or illustrated walkthrough accessible from the README.",
        "refs": []
      },
      {
        "id": "w9t5",
        "kind": "Career",
        "title": "Pin and verify your strongest work",
        "min": 60,
        "a": "When ready, publish the original demo on your own GitHub account. Pin the project and add a concise description with Java, Spring Security and API authorization.",
        "b": "Open the links in a signed-out window. Ask someone to find the test and explain what it proves in under a minute.",
        "proof": "A visible pinned project and two working evidence links.",
        "refs": [
          "pin"
        ]
      }
    ]
  },
  {
    "title": "Make your experience visible",
    "desc": "Translate backend responsibilities into truthful security evidence for recruiters.",
    "goal": "An updated profile, targeted résumé and three interview stories.",
    "tasks": [
      {
        "id": "w10t1",
        "kind": "Career",
        "title": "Choose titles and keywords",
        "min": 45,
        "a": "Compare five relevant listings with your skills table. Identify which roles welcome software engineers and which require dedicated security tenure.",
        "b": "Separate production experience, personal project work and topics still in training. Use exact relevant terms only where you can explain them.",
        "proof": "A shortlist of three role titles and six supported skills.",
        "refs": []
      },
      {
        "id": "w10t2",
        "kind": "Career",
        "title": "Rewrite your headline and About section",
        "min": 60,
        "a": "Open Career kit and adapt the headline and About draft. Keep your official software engineering title. Name the security problems you want to work on.",
        "b": "Place the demo and one case study in your Featured area. Confirm the first lines explain your transition clearly on a phone.",
        "proof": "An accurate profile with two accessible examples.",
        "refs": []
      },
      {
        "id": "w10t3",
        "kind": "Career",
        "title": "Rewrite three résumé bullets",
        "min": 90,
        "a": "For each bullet name the action, scope, engineering decision and verified outcome. Use metrics only when you can substantiate them.",
        "b": "Keep your employer work under Experience and Team Notes under Projects. Add your completed cybersecurity qualification with its actual title and date.",
        "proof": "One targeted résumé with three evidence-backed bullets and no inflated title.",
        "refs": []
      },
      {
        "id": "w10t4",
        "kind": "Practice",
        "title": "Prepare three interview stories",
        "min": 105,
        "a": "Prepare stories about an authorization decision, a trade-off and a time you worked with another team. Use a personal project if needed and identify it as such.",
        "b": "Give the context, your own action, the result and a lesson. Record a 90-second answer for each. Cut details unrelated to the decision.",
        "proof": "Three concise examples you can discuss without private work material.",
        "refs": []
      },
      {
        "id": "w10t5",
        "kind": "Career",
        "title": "Get a profile review",
        "min": 60,
        "a": "Ask a trusted developer or security engineer whether your first paragraph and project links make your target obvious.",
        "b": "Ask what claim seems least supported and what they would want to see in a screening call. Make one concrete improvement.",
        "proof": "One round of feedback and a visible revision.",
        "refs": []
      }
    ]
  },
  {
    "title": "Apply & build relationships",
    "desc": "Start a focused search while keeping your current role.",
    "goal": "Five tailored applications, two outreach drafts and an interview practice log.",
    "tasks": [
      {
        "id": "w11t1",
        "kind": "Career",
        "title": "Create a role shortlist",
        "min": 60,
        "a": "Collect ten recent openings across AppSec, product security and Java security engineering. Check location, level, must-have skills and responsibilities.",
        "b": "Choose five with a credible overlap. Record the vacancy link and one reason you fit in the application tracker.",
        "proof": "Five tracked opportunities with a specific match for each.",
        "refs": []
      },
      {
        "id": "w11t2",
        "kind": "Career",
        "title": "Tailor and submit applications",
        "min": 120,
        "a": "For each chosen role, adapt the top résumé bullets and project link to one core responsibility. Verify that every claim has evidence.",
        "b": "Apply through the employer’s official process when ready. Record the submission date, stage and next follow-up. Track only applications actually sent.",
        "proof": "Five applications or a clearly documented reason to replace an unsuitable listing.",
        "refs": []
      },
      {
        "id": "w11t3",
        "kind": "Career",
        "title": "Write two personal outreach messages",
        "min": 45,
        "a": "Choose a recruiter and an engineer familiar with the type of work you want. Use the Career kit drafts to reference one role and one relevant artifact.",
        "b": "Ask one concrete question. Keep it easy to respond to. Send only after you have reviewed the wording and links.",
        "proof": "Two short personalized drafts and a follow-up date.",
        "refs": []
      },
      {
        "id": "w11t4",
        "kind": "Practice",
        "title": "Run a mock security screening",
        "min": 90,
        "a": "Have a peer ask how your service handles a team transfer, an expired session and a permission change. Explain your reasoning out loud.",
        "b": "Explain the difference between an access check and a test for that check. Ask for feedback on clarity and technical depth.",
        "proof": "A scorecard with two strengths and two changes to make.",
        "refs": []
      },
      {
        "id": "w11t5",
        "kind": "Review",
        "title": "Fix a weak interview answer",
        "min": 45,
        "a": "Pick one answer that felt vague. Revisit the matching code and draw the request flow from memory.",
        "b": "Re-record the answer with one example, one trade-off and one test. Keep the answer under two minutes.",
        "proof": "A revised answer linked to project evidence.",
        "refs": []
      }
    ]
  },
  {
    "title": "Review & plan the next move",
    "desc": "Assess your skills, use job-search feedback and choose your next month.",
    "goal": "A repeatable application routine and a 30-day plan based on evidence.",
    "tasks": [
      {
        "id": "w12t1",
        "kind": "Practice",
        "title": "Repeat the project walkthrough",
        "min": 75,
        "a": "From a clean copy, run the project and tests. Explain the identity boundary, ownership check, audit event and dependency policy.",
        "b": "Ask a peer to choose one unexpected requirement. Describe where you would change the policy and which tests would need updates.",
        "proof": "A demo that runs cleanly and a list of remaining limitations.",
        "refs": []
      },
      {
        "id": "w12t2",
        "kind": "Review",
        "title": "Revisit your five ASVS requirements",
        "min": 75,
        "a": "Return to week two. Mark each requirement met, partial or untested and link the associated code, test or design decision.",
        "b": "Select one partial item, improve it and document any residual gap. Keep the assessment scoped to your demo.",
        "proof": "A five-row evidence table with honest coverage.",
        "refs": [
          "asvs"
        ]
      },
      {
        "id": "w12t3",
        "kind": "Career",
        "title": "Review applications and follow up",
        "min": 60,
        "a": "Count applications, replies and interviews in your tracker. Send one polite follow-up where appropriate and note the result.",
        "b": "With few replies, review role fit and your opening résumé bullets. With interviews but no progression, prioritize the feedback from those conversations.",
        "proof": "A written decision about what to change in the next batch.",
        "refs": []
      },
      {
        "id": "w12t4",
        "kind": "Career",
        "title": "Practice a full interview loop",
        "min": 90,
        "a": "Spend 20 minutes on a project walkthrough, 25 on secure design, 20 on reviewing a Java change and 15 on working with developers. Use the last ten minutes for feedback.",
        "b": "Write the hardest two questions and the evidence you would use to answer them. Ask a peer to check one answer.",
        "proof": "A timed practice log and two concrete follow-up tasks.",
        "refs": []
      },
      {
        "id": "w12t5",
        "kind": "Design",
        "title": "Choose the next 30 days",
        "min": 60,
        "a": "Choose one focus from deeper AppSec, identity engineering or security monitoring. Base it on what you enjoyed, recurring requirements and interview feedback.",
        "b": "Add four dated custom tasks with one deliverable each. Review whether any specific certification appears repeatedly before spending money.",
        "proof": "Four next steps and a date for reviewing progress.",
        "refs": []
      }
    ]
  }
];
const resources = {
  "start": [
    "Spring Initializr",
    "https://start.spring.io/"
  ],
  "http": [
    "MDN · HTTP messages",
    "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Messages"
  ],
  "top": [
    "OWASP Top 10",
    "https://top10.owasp.org/"
  ],
  "api": [
    "OWASP · API Security Top 10",
    "https://owasp.org/API-Security/editions/2023/en/0x11-t10/"
  ],
  "asvs": [
    "OWASP · ASVS",
    "https://asvs.owasp.org/"
  ],
  "authz": [
    "OWASP · Authorization",
    "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
  ],
  "threat": [
    "OWASP · Threat modeling",
    "https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html"
  ],
  "logging": [
    "OWASP · Logging",
    "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html"
  ],
  "spring": [
    "Spring · Secure a web app",
    "https://spring.io/guides/gs/securing-web/"
  ],
  "csrf": [
    "Spring · CSRF",
    "https://docs.spring.io/spring-security/reference/servlet/exploits/csrf.html"
  ],
  "method": [
    "Spring · Method security",
    "https://docs.spring.io/spring-security/reference/servlet/authorization/method-security.html"
  ],
  "mock": [
    "Spring · MockMvc tests",
    "https://docs.spring.io/spring-security/reference/servlet/test/mockmvc/index.html"
  ],
  "jwt": [
    "Spring · JWT validation",
    "https://docs.spring.io/spring-security/reference/servlet/oauth2/resource-server/jwt.html"
  ],
  "validation": [
    "Spring · Validation",
    "https://spring.io/guides/gs/validating-form-input/"
  ],
  "ci": [
    "GitHub · Java & Maven",
    "https://docs.github.com/en/actions/tutorials/build-and-test-code/java-with-maven"
  ],
  "depend": [
    "GitHub · Dependabot",
    "https://docs.github.com/en/code-security/tutorials/secure-your-dependencies/dependabot-quickstart-guide"
  ],
  "pin": [
    "GitHub · Pin a project",
    "https://docs.github.com/en/account-and-profile/how-tos/profile-customization/pinning-items-to-your-profile"
  ],
  "cmu": [
    "CyLab Security Academy",
    "https://www.cylabacademy.org/"
  ],
  "ps": [
    "PortSwigger Web Security Academy",
    "https://portswigger.net/web-security"
  ]
};
const practice = [
  {
    "id": "p0",
    "kind": "After week 2",
    "title": "Read a web security scenario",
    "min": 45,
    "a": "Choose the introductory access control material in Web Security Academy. Write the expected permission rule in plain English. Identify the actor, resource and deciding component.",
    "b": "Apply the rule to your demo. Write a test name and its expected outcome.",
    "proof": "A one-paragraph policy and one new test idea.",
    "refs": [
      "ps"
    ]
  },
  {
    "id": "p1",
    "kind": "After week 4",
    "title": "Try a beginner capture the flag",
    "min": 60,
    "a": "Choose one introductory General Skills puzzle at CyLab Security Academy. Stay within the provided exercise and follow the event rules. Stop after an hour even if unfinished.",
    "b": "Record the concept you learned, any hints used and one question for later. Keep flags and restricted solutions private.",
    "proof": "A private reflection and a link to the exercise.",
    "refs": [
      "cmu"
    ]
  },
  {
    "id": "p2",
    "kind": "After week 6",
    "title": "Compare two investigation exercises",
    "min": 60,
    "a": "Choose a beginner forensics exercise using the platform’s provided data. Make a list of observations and label any assumptions separately.",
    "b": "Compare your conclusions with the audit exercise in week six. Note what additional event fields would help.",
    "proof": "A brief timeline and two possible explanations.",
    "refs": [
      "cmu"
    ]
  },
  {
    "id": "p3",
    "kind": "After week 8",
    "title": "Turn a lesson into a regression test",
    "min": 75,
    "a": "Choose a lesson about authentication or access control from the Academy. Write the control in your own words and relate it to your original service.",
    "b": "Add one defensive test in your own project, record the outcome and explain why a future change might need this check.",
    "proof": "A test link and a short explanation a hiring manager can read.",
    "refs": [
      "ps"
    ]
  },
  {
    "id": "p4",
    "kind": "After week 9",
    "title": "Practice a short team event",
    "min": 90,
    "a": "If you enjoy CTFs, join a practice event that allows your participation or schedule a practice session with a friend. Agree on the rules, roles and time limit first.",
    "b": "Afterwards, describe one specific contribution and one lesson. Only share material permitted by the organizers. Give your teammates credit.",
    "proof": "A personal debrief you can discuss without revealing solutions.",
    "refs": [
      "cmu"
    ]
  }
];
