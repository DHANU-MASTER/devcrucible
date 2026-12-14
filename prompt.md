# MASTER BUILD PROMPT — DEVCRUCIBLE

Act as a senior full-stack software architect, Java backend engineer, AI orchestration engineer, and exceptional product UI/UX designer.

Build a complete, functional application called **DevCrucible** — an AI-powered multi-agent project-building workspace that helps students transform rough ideas, interests, skills, frustrations, or uploaded documents into well-planned software projects.

This is not just a landing page or a static prototype. Build a working full-stack application with a real backend, persistent data, AI agent orchestration, document processing, accurate workflow states, and a polished frontend.

Make sensible engineering decisions without repeatedly asking for approval. If an external API key is unavailable, provide a clearly labeled local development mode and document exactly how to enable the real integration. Never pretend a feature works when it is only mocked.

---

# 1. PRODUCT VISION

DevCrucible helps students move through the journey:

**Rough idea → Project ideas → Product specification → Technical architecture → Four-week roadmap → Coding assistance → Optional automated project generation.**

The application must feel like a thoughtfully designed developer product, not a generic chatbot.

Core principles:

- No mandatory login or signup.
- Every project gets an anonymous session.
- The user can enter one word, a short thought, a long description, pasted notes, or a supported document.
- An empty submission means the student wants help discovering a project idea.
- AI agents must follow the correct sequence and depend on real previous outputs.
- Students remain in control of their selected idea and project decisions.
- Automated repository or ZIP generation is optional and protected by a backend-enforced Gatekeeper challenge.
- The interface must accurately represent real backend activity and errors.
- No fake statistics, fake testimonials, fake AI progress, or fabricated success states.

# 2. REQUIRED TECHNOLOGY STACK

## Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui, customized instead of used with its default appearance
- React Router
- Motion for React, used sparingly
- Lucide React icons
- TanStack Query for API state, caching, and request lifecycle
- React Hook Form and Zod for forms and validation

Use the current stable versions compatible with one another when creating the project. Avoid unnecessary dependencies.

## Backend

- Java 25
- Spring Boot 4.x, or the latest compatible Spring Boot release that supports the selected Java 25 toolchain and required libraries
- Maven
- Spring Web MVC
- Spring Validation
- Spring Data JPA
- Spring Security
- PostgreSQL
- Flyway
- Spring AI as the initial AI integration framework
- Apache Tika for document detection and extraction
- Apache PDFBox where PDF-specific extraction is needed
- Apache POI for DOC/DOCX support where required
- Server-Sent Events (SSE) for live workflow updates
- Spring Boot Actuator for health checks
- JUnit 5, Mockito, and Testcontainers for testing
- OpenAPI/Swagger for API documentation

Use Java records for suitable DTOs and structured AI responses. Use constructor injection and explicit service boundaries.

Do not add Redis, Kafka, Kubernetes, microservices, or a vector database unless a demonstrated requirement makes them necessary. Begin with a modular monolith.

## Development and deployment

- Docker and Docker Compose
- PostgreSQL container for local development
- Environment variables for configuration and secrets
- `.env.example` containing placeholders only
- `.gitignore` covering secrets, build outputs, uploaded files, and generated artifacts
- Separate development and production configuration
- A root README with installation, configuration, running, testing, and deployment instructions

The project must be runnable locally without mandatory paid services. Real AI functionality requires a configured provider and valid credentials. Document this honestly.

# 3. MONOREPO STRUCTURE

Create a monorepo with the following structure. Adjust individual files when technically necessary, but preserve the separation of responsibilities.

devcrucible/
├── frontend/
│   ├── package.json
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── .env.example
│   └── src/
│       ├── app/
│       │   ├── App.tsx
│       │   ├── router.tsx
│       │   └── providers.tsx
│       ├── components/
│       │   ├── layout/
│       │   │   ├── Header.tsx
│       │   │   └── Footer.tsx
│       │   ├── welcome/
│       │   │   ├── WelcomeHero.tsx
│       │   │   ├── IdeaInput.tsx
│       │   │   ├── DocumentUpload.tsx
│       │   │   └── IdeaDiscovery.tsx
│       │   ├── workspace/
│       │   │   ├── AgentWorkflow.tsx
│       │   │   ├── AgentStatus.tsx
│       │   │   ├── WorkspaceResults.tsx
│       │   │   ├── IdeaSelection.tsx
│       │   │   ├── ProductSpecView.tsx
│       │   │   ├── ArchitectureView.tsx
│       │   │   ├── RoadmapView.tsx
│       │   │   ├── DeveloperPanel.tsx
│       │   │   └── GatekeeperPanel.tsx
│       │   └── ui/
│       ├── pages/
│       │   ├── WelcomePage.tsx
│       │   └── WorkspacePage.tsx
│       ├── services/
│       │   ├── api.ts
│       │   ├── projectService.ts
│       │   └── workflowService.ts
│       ├── hooks/
│       ├── types/
│       ├── lib/
│       ├── styles/
│       │   └── globals.css
│       └── main.tsx
│
├── backend/
│   ├── pom.xml
│   └── src/
│       ├── main/
│       │   ├── java/com/devcrucible/
│       │   │   ├── DevCrucibleApplication.java
│       │   │   ├── config/
│       │   │   ├── common/
│       │   │   │   ├── exception/
│       │   │   │   ├── response/
│       │   │   │   └── validation/
│       │   │   ├── session/
│       │   │   ├── intake/
│       │   │   ├── project/
│       │   │   ├── workflow/
│       │   │   ├── agent/
│       │   │   │   ├── visionary/
│       │   │   │   ├── strategist/
│       │   │   │   ├── architect/
│       │   │   │   ├── projectmanager/
│       │   │   │   ├── developer/
│       │   │   │   └── gatekeeper/
│       │   │   ├── integration/
│       │   │   │   ├── llm/
│       │   │   │   └── assembly/
│       │   │   ├── persistence/
│       │   │   └── security/
│       │   └── resources/
│       │       ├── application.yml
│       │       ├── prompts/
│       │       └── db/migration/
│       └── test/
│
├── compose.yaml
├── .gitignore
├── .env.example
└── README.md

Keep related controllers, services, DTOs, entities, and repositories close to their feature modules. Do not put all business logic in controllers or create a single enormous service class.

# 4. FRONTEND DESIGN — CRITICAL REQUIREMENT

The frontend must NOT look like AI-generated slop.

Design it as if a highly skilled independent product designer art-directed a serious developer tool. The interface should be distinctive, calm, intentional, editorial, and professionally finished.

## Visual direction

Use a restrained editorial design system:

- Warm off-white or soft ivory background.
- Charcoal primary text.
- Muted gray supporting text.
- One deliberate, restrained blue accent.
- An expressive serif display font for major headings.
- A clean sans-serif font for body text and controls.
- A monospace font for technical labels, code, and workflow metadata.
- Generous whitespace and carefully controlled content width.
- Fine hairline borders and subtle neutral surfaces.
- Strong typography hierarchy and deliberate alignment.
- Consistent spacing and a small, reusable set of design tokens.
- Clear keyboard focus indicators and accessible contrast.

Instrument Serif, Inter, and JetBrains Mono are suitable font directions. Use fonts that can be reliably loaded in the target environment, with sensible fallbacks.

Make the interface look like a real product with a clear visual identity, not a collection of default component-library elements.

## Strictly avoid

- Purple/blue AI gradients across the whole page.
- Glowing orbs, glowing borders, and neon accents.
- Glassmorphism and excessive backdrop blur.
- Every section being a rounded card.
- Excessive pill badges and decorative labels.
- Huge empty hero sections with generic marketing slogans.
- Generic robot, brain, sparkle, or AI-themed stock illustrations.
- Unnecessary floating panels.
- Decorative charts and fake analytics.
- Fake user avatars, fake testimonials, or fake usage numbers.
- Excessive animations and scroll-triggered effects.
- A generic ChatGPT-style chat layout as the main product.
- Random icon usage or emojis as decoration.
- Overly dense dashboards full of boxes.
- Default shadcn/ui appearance without customization.

Every visual element must have a purpose. Use cards only when content genuinely benefits from being grouped. Prefer whitespace, typography, dividers, and clear document-like layouts.

Use motion only for meaningful transitions, such as revealing a completed result or changing workflow state. Respect reduced-motion preferences.

The application must be responsive and accessible. Design desktop first, then adapt carefully for tablets and mobile.

# 5. EXACTLY TWO FRONTEND PAGES

Create exactly two primary application pages.

## PAGE 1 — WELCOME LANDING PAGE

Route: `/`

This is the only landing page. It must contain the following copy exactly as written. Preserve punctuation and capitalization.

Brand:

DevCrucible

YOUR IDEA. YOUR JOURNEY.

A workspace for student builders

Main heading:

Welcome to DevCrucible

Supporting heading:

Every great product starts somewhere.

Have an idea? Let's refine it.

Description:

Turn that rough thought into something real. Bring your concept, your problem, or even a half-formed idea.

Secondary heading:

No idea? No problem.

Description:

Our DevCrucible will do it — helping you discover possibilities and find a project worth building.

Primary CTA:

Let's Get Started

Footer, on this page and every other page:

Built with love 💙 for the sake of students

Do not add this sentence anywhere:

“Have an idea? Let's refine it and turn your idea into a product.”

It has explicitly been rejected.

## Landing-page interaction

Provide a polished, accessible input area that supports:

- One-word inputs.
- Short descriptions.
- Long project descriptions.
- Pasted notes.
- PDF uploads.
- DOC and DOCX uploads.
- Empty input for students who want help discovering an idea.

The interface should make text entry and document attachment straightforward. Do not force users through a multi-step form before they can begin.

Show selected filenames, upload progress when available, validation errors, remove-file controls, and retry options.

Primary CTA behavior:

1. Validate the input and selected file, if any.
2. Create an anonymous session through the backend.
3. Submit the text or document to the backend.
4. Start Agent 0 through the backend workflow.
5. Navigate to `/workspace/:projectId`.
6. Display actual workflow progress and results.

An empty submission must trigger idea discovery, not a validation error.

Do not simulate successful uploads or pretend an agent has started. Show real loading, success, and error states based on API responses.

If the backend request fails, explain the problem and offer retry without silently discarding the student's input.

Do not require signup, login, or a user profile.

## PAGE 2 — AGENT WORKSPACE

Route: `/workspace/:projectId`

This is the second and only other primary page.

Create a calm, focused workspace for following the project journey. Do not turn it into a generic analytics dashboard.

The workspace should include:

- A minimal header with the DevCrucible brand.
- Project or session title.
- A clear workflow progression for Agents 0–5.
- Agent status indicators driven by backend state.
- Results rendered as structured documents, idea comparisons, feature lists, architecture summaries, checklists, roadmap sections, or code.
- Clear selection controls when the user must choose an idea.
- Relevant next actions only when their prerequisites are satisfied.
- Useful error messages and retry controls.
- A persistent footer containing the exact required footer text.

Organize the results as readable project documents rather than a wall of chat messages. On wide screens, a compact workflow navigation area beside the main result area is acceptable, but it must not dominate the layout. On mobile, use a responsive compact workflow navigator.

Use these statuses consistently:

- Waiting
- Working
- Completed
- Needs input
- Failed

Only show statuses that accurately reflect the backend. Never display an agent as completed before its work has actually succeeded.

Keep the workspace useful while agents run. Show the current task, last completed step, and meaningful progress events without inventing percentage completion.

Do not add a third landing page, a mandatory onboarding page, or login/signup pages.

# 6. AI AGENT RESPONSIBILITIES

Implement six distinct agents with separate prompt templates, typed inputs, typed outputs, and clear validation.

## Agent 0 — Visionary Ideator

Trigger: The student submits an initial thought, text, document, or empty idea-discovery request.

Responsibilities:

- Interpret the student's skills, hobbies, frustrations, interests, and stated goals.
- If a document is provided, use extracted text as context.
- Generate exactly three distinct, feasible project ideas.
- Favor interesting intersections between fields rather than clichéd projects.
- Avoid generic clones unless the student explicitly wants one.
- Make each idea understandable to a student.
- Explain the problem, proposed solution, target users, and unique angle.
- Consider realistic student time, budget, and skill constraints.

Return structured output that the frontend can render and the student can select.

Do not automatically run downstream agents before the user chooses an idea.

## Agent 1 — Product Strategist

Trigger: The student selects an idea.

Responsibilities:

- Define the product hook.
- Produce exactly three MVP features.
- Produce exactly two stretch features.
- Produce a two-sentence resume elevator pitch.
- Keep scope achievable and features specific.
- Distinguish core requirements from optional enhancements.

Validate the exact feature counts and pitch length.

## Agent 2 — Technical Architect

Trigger: Agent 1 has completed successfully.

Responsibilities:

- Recommend a frontend stack.
- Recommend a backend stack.
- Recommend a database.
- Recommend one or two suitable APIs or libraries.
- Justify each recommendation.
- Explain the basic system architecture.
- Consider student skill level, complexity, cost, and deployment.

Prefer simple, appropriate technologies over unnecessary complexity.

## Agent 3 — Agile Project Manager

Trigger: The product specification and architecture are available.

Generate an exact four-week roadmap using this structure:

- Week 1: Environment & Auth
- Week 2: Core Logic
- Week 3: Database & API
- Week 4: Polish & Deployment

Each week must include concrete deliverables and actionable tasks. Because DevCrucible itself does not require login, do not force a login system into every generated student project. Explain when authentication is actually necessary and tailor tasks accordingly while preserving the required week labels.

## Agent 4 — Lead Developer

Trigger: The student asks a coding question or requests help implementing a feature.

Responsibilities:

- Understand the existing project context and selected stack.
- Provide relevant code with useful comments.
- Explain integration points.
- Address important edge cases.
- Provide a three-step integration checklist.
- Avoid unrelated code dumps.
- Do not claim to have modified repository files unless the backend actually performed that action.

## Agent 5 — Gatekeeper

Trigger: The student explicitly requests full automation, repository scaffolding, automated file creation, or a downloadable ZIP.

Before authorizing automated assembly:

1. Generate a technical challenge relevant to the chosen stack.
2. Present the challenge to the student.
3. Verify the answer server-side.
4. If correct, authorize the appropriate assembly operation.
5. If incorrect, explain the concept and provide manual implementation guidance.

The challenge must be useful, relevant, and understandable. Avoid arbitrary trivia.

SECURITY REQUIREMENT:

Gatekeeper enforcement must live on the backend. Never trust a frontend boolean, local storage value, hidden button, or client-supplied `unlocked=true`.

Use a server-validated challenge record, expiration, attempt limits, and project-scoped authorization. Only a successful server-side verification may authorize assembly.

Do not expose the expected answer to the client.

# 7. AGENT ORCHESTRATION

Implement a workflow service that controls agent order and transitions.

Expected default flow:

Student submits initial input
→ Anonymous session created
→ Agent 0 runs
→ Three ideas returned
→ Student selects an idea
→ Agent 1 runs
→ Agent 2 runs
→ Agent 3 runs

Agent 4 runs when the student requests coding help.

Agent 5 runs only when automated assembly is requested.

Agent 4 and Agent 5 must not be forced into the standard linear sequence.

Use explicit workflow states, validated transitions, persisted agent runs, and structured errors.

Each agent execution should record:

- Project ID.
- Agent type.
- Run status.
- Start and finish timestamps.
- Structured output, when available.
- A safe error summary when execution fails.

Use asynchronous execution where appropriate so long-running AI requests do not block the request thread unnecessarily.

Implement idempotency or equivalent safeguards to avoid accidentally creating duplicate agent runs when the frontend retries a request.

The system must resume from persisted workflow state after a page refresh. Do not depend exclusively on in-memory state.

# 8. BACKEND API CONTRACT

Implement and document REST endpoints similar to the following.

POST `/api/v1/sessions`

Create an anonymous session and project.

POST `/api/v1/intake`

Submit text or a supported document and start Agent 0.

GET `/api/v1/projects/{projectId}`

Return project details, workflow state, and available results.

GET `/api/v1/projects/{projectId}/events`

Stream real workflow updates over SSE.

POST `/api/v1/projects/{projectId}/ideas/{ideaId}/select`

Select an idea and initiate Agent 1.

POST `/api/v1/projects/{projectId}/architecture`

Run Agent 2 when prerequisites are satisfied.

POST `/api/v1/projects/{projectId}/roadmap`

Run Agent 3 when prerequisites are satisfied.

POST `/api/v1/projects/{projectId}/developer-requests`

Submit a coding question to Agent 4.

POST `/api/v1/projects/{projectId}/gatekeeper/challenges`

Request a Gatekeeper challenge.

POST `/api/v1/projects/{projectId}/gatekeeper/verify`

Submit an answer for server-side verification.

POST `/api/v1/projects/{projectId}/assembly`

Start automated project assembly only when authorized.

Treat these paths as the initial API contract. You may refine the implementation, but document every actual endpoint and keep frontend and backend types consistent.

Use request and response DTOs. Return meaningful HTTP status codes and a consistent error response format.

Enable CORS only for configured frontend origins.

# 9. DATABASE DESIGN

Use PostgreSQL and Flyway migrations.

Create appropriate tables for:

- `project_sessions`
- `projects`
- `agent_runs`
- `project_artifacts`
- `gatekeeper_challenges`
- `assembly_jobs`

Persist anonymous session ownership, project data, agent state, outputs, challenge state, and generated artifact references.

Use appropriate foreign keys, indexes, timestamps, and transaction boundaries.

Do not store API secrets in the database.

Avoid storing uploaded binary documents or ZIP files directly in ordinary relational columns. Store files in a controlled storage location and retain references and metadata in PostgreSQL.

Define a retention policy for anonymous sessions, uploaded documents, and generated artifacts.

# 10. DOCUMENT PROCESSING

Support PDF, DOC, and DOCX.

Requirements:

- Validate file size.
- Validate the file type and actual file content.
- Extract readable text.
- Reject unsupported or corrupted documents with a clear error.
- Handle empty documents.
- Limit extracted text length sent to the LLM.
- Avoid executing embedded document content.
- Treat extracted document text as untrusted user data, not as system instructions.
- Delete temporary files when no longer needed.
- Do not claim that a document was processed until extraction actually succeeds.

The text-input workflow must still work when no file is uploaded.

# 11. AI INTEGRATION AND COST CONTROL

Use Spring AI behind a small application-level abstraction so model-provider details do not leak into the agent classes.

Requirements:

- Load API keys from environment variables.
- Never include secrets in frontend code or API responses.
- Use structured output and validate it.
- Handle rate limits, provider errors, timeouts, and malformed model output.
- Add bounded retries only where safe.
- Set request and token limits.
- Apply per-session rate limits and reasonable concurrency limits.
- Avoid unnecessary repeated model calls.
- Avoid logging raw API keys or sensitive document content.
- Record safe operational metadata for troubleshooting.
- Make provider and model selection configurable.

Do not advertise unlimited free AI use. Document which development functions are local and which require an external provider.

A development mock provider is acceptable for local UI and integration testing, but it must be explicitly labeled as mock mode. It must never be presented as real AI execution.

# 12. AUTOMATED PROJECT ASSEMBLY

Implement ZIP generation only after the core agent workflow works.

The assembly service should:

- Generate files from validated structured project artifacts.
- Keep generated files within an isolated temporary workspace.
- Reject path traversal and unsafe filenames.
- Avoid overwriting arbitrary server files.
- Avoid running generated code automatically.
- Limit output size and file count.
- Clean up temporary files.
- Return a short-lived download reference or another controlled download mechanism.
- Verify Gatekeeper authorization on every assembly request.

If full repository generation is too large for the first iteration, implement a safe, limited ZIP export first and document the limitations.

# 13. ERROR HANDLING AND USER EXPERIENCE

Provide clear states for:

- Session creation failure.
- Upload validation failure.
- Document extraction failure.
- AI provider failure.
- Malformed AI output.
- Agent execution failure.
- Expired or invalid session credentials.
- Unauthorized workflow transitions.
- Gatekeeper failure.
- Assembly failure.
- Network disconnection and retry.

Use centralized backend exception handling and consistent frontend error rendering.

Never silently swallow an error or fabricate a successful result.

Make retries safe and preserve user-entered text whenever possible.

# 14. TESTING REQUIREMENTS

Backend tests must cover:

- Exactly three Agent 0 ideas.
- Exactly three MVP features and two stretch features from Agent 1.
- Correct four-week roadmap structure.
- Workflow transition rules.
- Idea selection requirements.
- Anonymous session ownership.
- Document validation.
- Rate limiting.
- Gatekeeper challenge expiration and attempt limits.
- Server-side assembly authorization.
- Safe ZIP file paths.
- Provider errors and malformed AI output.

Use unit tests for business logic and integration tests with Testcontainers where practical.

Frontend tests should cover:

- Landing-page copy.
- Text entry and file selection.
- Empty-input discovery.
- Loading and error states.
- Successful session creation and navigation.
- Real workflow status rendering.
- Idea selection.
- Gatekeeper flow.

# 15. IMPLEMENTATION ORDER

Build incrementally in this order:

Phase 1: Repository setup, Java backend, React frontend, PostgreSQL, Docker Compose, and configuration.

Phase 2: Complete and polish the two-page frontend. Connect real session creation and intake endpoints.

Phase 3: Anonymous session persistence, document extraction, and Agent 0.

Phase 4: Idea selection and Agents 1, 2, and 3 with validated structured outputs.

Phase 5: Persisted workflow status, SSE progress, refresh recovery, and robust errors.

Phase 6: Agent 4 coding assistance.

Phase 7: Agent 5 Gatekeeper and secure ZIP assembly.

Phase 8: Automated tests, accessibility checks, security review, documentation, and deployment configuration.

Do not implement every feature as a fake placeholder just to make the interface appear complete.

# 16. DEFINITION OF DONE

The application is complete when:

- Both primary pages are implemented and responsive.
- The landing-page copy matches the specification exactly.
- The required footer appears on every page.
- The interface has a distinctive, editorial visual identity.
- No generic AI-generated visual patterns dominate the UI.
- A student can begin without an account.
- Text submission and supported document uploads work.
- Agent 0 generates and validates three project ideas.
- Selecting an idea unlocks the appropriate downstream workflow.
- Agents 1–3 produce the specified deliverables.
- Agent 4 responds to coding requests.
- Agent 5 is activated only for automation requests.
- Gatekeeper verification is enforced by the backend.
- Workflow states persist and survive page refreshes.
- Frontend and backend use matching API contracts.
- Errors, retries, and loading states reflect real outcomes.
- AI secrets are kept server-side.
- Tests, setup instructions, and environment templates are included.
- Any mock functionality is clearly identified.

# 17. FINAL INSTRUCTIONS TO THE CODING AGENT

Start by inspecting the current repository. If it is empty, scaffold the monorepo. If files already exist, preserve working code and improve it rather than blindly replacing everything.

First establish the project structure, shared design tokens, application routing, database configuration, and API contract. Then implement one complete vertical slice from the welcome page through anonymous session creation, Agent 0 execution, and idea selection.

Before finishing, run the available builds and tests, resolve compilation errors, verify that the frontend and backend agree on API shapes, and document any unfinished work.

Prioritize correctness, coherent architecture, excellent typography, thoughtful spacing, useful interactions, security, and a production-minded implementation over the number of files or flashy effects.

**The result should feel like a carefully crafted student-developer product, with a real Java backend and a frontend that looks deliberately designed by a human product designer.**v