export const glossary = [
  {
    unit: "Unit 1.1 · The terminal and the filesystem",
    terms: [
      ["path", "Path", "Directions to a file or folder.", "A sequence of directory names leading to a filesystem entry."],
      ["absolute-path", "Absolute path", "Directions that start at the top.", "A Linux path beginning with /, resolved from the filesystem root."],
      ["relative-path", "Relative path", "Directions from where you are.", "A path resolved against the working directory."],
      ["permission", "Permission", "A rule about who may open or change something.", "A read, write or execute access bit for the owner, group or others."],
      ["symbolic-link", "Symbolic link", "A sign pointing to another name.", "A filesystem entry containing a target path, which can exist even when the target is missing."],
      ["home-directory", "Home directory", "Your own place to keep files.", "The shell expands ~ to the current user’s home directory."],
      ["owner", "Owner", "The person responsible for a file.", "Linux records a user ID for each file and applies the owner access bits to that user."],
      ["group", "Group", "People who share access.", "A file has a group ID and a distinct set of group access bits."],
      ["others", "Others", "Everyone outside the first two groups.", "Linux uses these access bits for a user who is neither the owner nor in the file’s group."],
      ["read-permission", "Read permission", "Permission to look inside.", "On a file this allows reading bytes. On a directory it allows listing names."],
      ["write-permission", "Write permission", "Permission to change something.", "On a file this permits changing its contents. On a directory it governs changes to entries."],
      ["execute-permission", "Execute permission", "Permission to run or enter.", "It permits running a file as a program or traversing a directory."],
      ["broken-link", "Broken link", "A sign pointing to something missing.", "A symbolic link whose target path no longer resolves."],
    ],
  },
  {
    unit: "Unit 1.2 · Text, pipes and small scripts",
    terms: [
      ["pipeline", "Pipeline", "A row of jobs that pass their work along.", "The shell connects the standard output of each command to the standard input of the next."],
      ["exit-code", "Exit code", "A number that tells the caller how the job ended.", "The shell reads zero as success and a nonzero status as failure."],
      ["standard-input", "Standard input", "Where a command gets its input.", "The input stream on file descriptor zero."],
      ["standard-output", "Standard output", "Where a command sends its results.", "The output stream on file descriptor one, which a pipeline can connect to another command."],
      ["standard-error", "Standard error", "Where a command sends its messages.", "The diagnostic stream on file descriptor two, independent of standard output."],
      ["pipe", "Pipe", "A connection between two commands.", "The shell connects standard output on its left to standard input on its right."],
      ["redirect", "Redirect", "Send a stream somewhere else.", "Shell redirection changes the source or destination associated with a file descriptor."],
      ["shebang", "Shebang", "The first line saying how to run a file.", "A script beginning with #! specifies an interpreter."],
      ["quoting", "Quoting", "Keeping words together.", "Shell quotes control splitting and expansion of command arguments."],
    ],
  },
  {
    unit: "Unit 1.3 · Processes, signals and ports",
    terms: [
      ["process", "Process", "One running copy of a program.", "Linux gives a running program a PID and tracks its memory, open files and parent."],
      ["signal", "Signal", "A short message to a running program.", "The kernel delivers a numbered notification to a process."],
      ["port", "Port", "The numbered desk for a service.", "A transport protocol uses a port number together with an address to identify a socket."],
      ["pid", "PID", "The number of a running program.", "Linux identifies a process using a process ID."],
      ["ppid", "PPID", "The number of the process that started this one.", "The parent process ID identifies a process’s current parent."],
      ["foreground", "Foreground", "The job using the terminal now.", "The foreground process group receives terminal keyboard signals."],
      ["background", "Background", "Work that leaves the prompt free.", "A background job runs outside the terminal’s foreground process group."],
      ["term", "TERM", "A request to stop cleanly.", "SIGTERM allows a process to handle termination and release resources."],
      ["kill", "KILL", "An immediate stop.", "SIGKILL ends a process without giving it a signal handler."],
      ["loopback", "Loopback", "A network address for this computer.", "Connections to the IPv4 loopback range stay on the host."],
      ["listening-socket", "Listening socket", "An open place for incoming connections.", "A server binds a socket to an address and port and listens for clients."],
    ],
  },
  {
    unit: "Unit 1.4 · Git: a history you can trust",
    terms: [
      ["branch", "Branch", "A movable name for a line of work.", "A branch reference identifies its current tip commit."],
      ["commit", "Commit", "A saved version of the project.", "A Git object refers to a tree and records its parents, authorship and message."],
      ["working-tree", "Working tree", "The files you edit now.", "The checked-out project files, including changes since the last commit."],
      ["staging-area", "Staging area", "A tray holding changes for the next save.", "Git’s index provides the tree used for the next commit."],
      ["head", "HEAD", "The place in history you are using.", "Git normally resolves HEAD through the current branch."],
      ["detached-head", "Detached HEAD", "Looking at a commit without standing on a branch.", "HEAD refers directly to a commit instead of a branch reference."],
      ["merge", "Merge", "Join two lines of work.", "Git incorporates changes from another commit into the current branch."],
      ["fast-forward", "Fast-forward", "Move the bookmark ahead.", "Git can advance a branch directly when its old tip is an ancestor of the new tip."],
      ["conflict", "Conflict", "Edits that need a person to choose the result.", "Git stops an automatic merge when it cannot reconcile changes."],
      ["reflog", "Reflog", "A recent record of where a bookmark pointed.", "Git records recent reference updates locally, including moves of HEAD."],
      ["gitignore", ".gitignore", "A list of files to leave out.", "Git ignore patterns apply to untracked paths."],
    ],
  },
  {
    unit: "Unit 1.5 · How the web works: one request's journey",
    terms: [
      ["client", "Client", "The person asking for something.", "A client program initiates a request to a server."],
      ["dns", "Dns", "A directory that looks up names.", "The Domain Name System publishes records for hostnames."],
      ["ttl", "Ttl", "How long a copy can be kept.", "A DNS record’s time to live limits the time a resolver may cache it."],
      ["server", "Server", "The program that answers a request.", "A network service accepts client requests and sends responses."],
      ["url", "URL", "The address of a resource.", "A uniform resource locator can specify a scheme, host, port, path and query."],
      ["resolver", "Resolver", "The service that looks up a name.", "A DNS resolver obtains and may cache records for a client."],
      ["tcp", "TCP", "A reliable connection between two endpoints.", "Transmission Control Protocol provides an ordered byte stream with retransmission."],
      ["tls", "TLS", "A protected connection.", "Transport Layer Security authenticates peers as configured and encrypts traffic in transit."],
      ["certificate", "Certificate", "A signed identity document.", "A public-key certificate binds identity information to a key and includes a validity interval."],
      ["header", "Header", "A labelled part of a message.", "An HTTP header carries metadata about a request or response."],
      ["cookie", "Cookie", "A small value the browser keeps for a site.", "The browser returns matching cookies with later requests under their scope rules."],
      ["cache", "Cache", "A saved copy that can be reused.", "A cache serves an earlier result according to freshness and reuse rules."],
    ],
  },
  {
    unit: "Unit 1.6 · A project home",
    terms: [
      ["module", "Module", "A part you can use in more than one place.", "A JavaScript module can export bindings for other modules to import."],
      ["remote", "Remote", "A saved address for another copy.", "A Git remote names another repository for fetch and push operations."],
      ["readme", "README", "The guide at the project entrance.", "A repository README explains the project and how to run it."],
      ["dependency", "Dependency", "Another package the project needs.", "A dependency declaration names a package and an allowed version range."],
      ["lock-file", "Lock file", "A record of the versions actually chosen.", "A package lock records the resolved dependency tree for repeatable installs."],
      ["lint", "Lint", "Check code against agreed rules.", "A linter inspects source code for configured rule violations."],
      ["export", "Export", "Make part of a file available elsewhere.", "An ES module can export a binding for other modules to import."],
      ["import", "Import", "Use a value from another file.", "A module import binds an exported name from another module."],
      ["push", "Push", "Send saved work to another repository.", "Git push asks the remote to update references using local commits."],
    ],
  },
  {
    unit: "Unit 2.1 · Values, functions and tests",
    terms: [
      ["function", "Function", "A named job you can ask for again.", "A function accepts arguments and may return a value."],
      ["argument", "Argument", "A value handed to a job.", "An argument is a value supplied when calling a function."],
      ["value", "Value", "One piece of data.", "JavaScript values include numbers, strings, booleans, objects, null and undefined."],
      ["parameter", "Parameter", "A name for an input.", "A function binds a parameter when it receives an argument."],
      ["return", "Return", "Give a result back.", "A return statement exits a function and supplies its result."],
      ["assertion", "Assertion", "A check on what should be true.", "A test assertion compares observed behaviour with an expectation."],
      ["boundary", "Boundary", "A point where a rule changes.", "Boundary tests exercise values at the threshold and immediately on either side."],
      ["typeerror", "TypeError", "A refusal because the kind of value is wrong.", "This error represents an operation applied to an incompatible type."],
      ["rangeerror", "RangeError", "A refusal because a value falls outside the allowed range.", "This error signals a value outside an operation’s permitted set."],
    ],
  },
  {
    unit: "Unit 2.2 · Arrays, objects and sorting",
    terms: [
      ["array", "Array", "An ordered row of values.", "A JavaScript array is an indexed collection whose first index is zero."],
      ["object", "Object", "A card with named fields.", "A JavaScript object associates property names or symbols with values."],
      ["index", "Index", "A position in a list.", "An array index identifies an element, starting at zero."],
      ["property", "Property", "One named piece of an object.", "A property associates a key with a value or an accessor."],
      ["reference", "Reference", "A way to reach the same object.", "Several bindings can refer to one object, so mutations can be visible through all of them."],
      ["stable-sort", "Stable sort", "Keep the old order when two entries tie.", "A stable sort preserves the relative order of items that compare equal."],
      ["competition-ranking", "Competition ranking", "A tie shares a place and leaves a gap.", "Position equals one plus the number of higher totals (GPIS decision D-02)."],
      ["dense-ranking", "Dense ranking", "Count distinct totals.", "Equal values receive the same rank and the next distinct value gets the next integer."],
    ],
  },
  {
    unit: "Unit 2.3 · TypeScript and input you cannot trust",
    terms: [
      ["type", "Type", "The kind of value a box can hold.", "A TypeScript type describes the values assignable at a particular point."],
      ["union", "Union", "A choice between allowed kinds.", "A union type admits any value belonging to at least one of its member types."],
      ["narrowing", "Narrowing", "Use a check to learn which kind of value you have.", "TypeScript refines a type using control flow and type guards."],
      ["unknown", "Unknown", "A value whose kind needs checking.", "TypeScript requires narrowing or an appropriate operation before using an unknown value."],
      ["discriminated-union", "Discriminated union", "A choice with a label on each option.", "Each member has a shared property whose literal value identifies its shape."],
      ["result-type", "Result type", "An answer that can hold success or a problem.", "A tagged result lets a caller handle the value and error cases separately."],
      ["abs", "ABS", "A recorded absence.", "In raw assessment an absence is explicit and distinct from zero and a blank (GPIS decision D-162)."],
    ],
  },
  {
    unit: "Unit 2.4 · Dates, time zones and text",
    terms: [
      ["time-zone", "Time zone", "The clock and calendar used in a place.", "An IANA time zone defines the local offset from UTC for a given instant."],
      ["calendar-date", "Calendar date", "A day on a named calendar.", "A year, month and day without a time of day or UTC offset."],
      ["utc", "UTC", "A shared clock for comparing moments.", "Coordinated Universal Time provides the reference for offsets used by time zones."],
      ["leap-year", "Leap year", "A year that includes 29 February.", "The Gregorian calendar adds a day in years divisible by four, except century years not divisible by 400."],
      ["period", "Period", "A span with a start and an end.", "A date interval can include or exclude its endpoints according to its contract."],
    ],
  },
  {
    unit: "Unit 2.5 · Reading and repairing code",
    terms: [
      ["regression", "Regression", "Something that used to work has broken again.", "A regression test captures a previously observed failure so later changes reveal it."],
      ["diff", "Diff", "A record of what changed.", "A diff shows additions and deletions between file versions."],
      ["contract", "Contract", "A promise about a job.", "A function contract specifies accepted inputs, outputs and error behaviour."],
      ["bug-report", "Bug report", "A description of something that went wrong.", "A reproducible report gives the input, actual result and expected result."],
      ["evidence", "Evidence", "An observation another person can check.", "An actual result can support or rule out a proposed cause."],
    ],
  },
  {
    unit: "Unit 2.6 · Types that model the school",
    terms: [
      ["membership", "Membership", "A record of time spent in a class.", "A period record connects one student, class and academic year with the terms it covers (GPIS decision D-19)."],
      ["literal-type", "Literal type", "One exact allowed value.", "A literal type admits a specific value such as \"active\"."],
      ["brand", "Brand", "A label that keeps similar IDs separate.", "A TypeScript brand distinguishes types with otherwise identical runtime representations."],
      ["readonly", "Readonly", "A field you may read without assigning to it.", "TypeScript rejects assignment through a property marked readonly."],
      ["derived", "Derived", "Worked out from facts already recorded.", "A derived value is computed from underlying records rather than stored independently."],
      ["temporal-model", "Temporal model", "A way to keep earlier facts meaningful.", "The model represents changing relationships using dated records such as class memberships (GPIS decision D-19)."],
    ],
  },
  {
    unit: "Unit 3.1 · HTML, CSS and a first Next.js site",
    terms: [
      ["landmark", "Landmark", "A named place on a page.", "A semantic region such as main or nav that assistive technology can navigate to."],
      ["selector", "Selector", "A way to choose which things to style.", "A CSS expression matching elements to which declarations apply."],
      ["flexbox", "Flexbox", "A way to line items up in a row or column.", "A one-dimensional CSS layout system for distributing items and space."],
      ["breakpoint", "Breakpoint", "A width at which the layout changes.", "A threshold in a media query that activates additional style rules."],
      ["component", "Component", "One reusable piece of a page.", "A React function that returns a description of the interface for its inputs."],
      ["props", "Props", "Information handed to a page component.", "The inputs a parent passes to a React component."],
      ["deployment", "Deployment", "A version of your work people can open.", "A built application served at an address for a particular revision."],
    ],
  },
  {
    unit: "Unit 3.2 · Layouts, navigation and components",
    terms: [
      ["route-group", "Route group", "A folder that groups pages without changing their addresses.", "Parenthesised App Router segments group routes under shared layouts without contributing to the URL."],
      ["pathname", "Pathname", "The part of an address that names the page.", "The URL path excludes the query string and fragment identifier."],
      ["utility-class", "Utility class", "A small reusable styling rule.", "A CSS class applying one property or a small related group of properties."],
      ["accessible-name", "Accessible name", "The name a screen reader gives a control.", "The text exposed to accessibility APIs, derived from a label, content or another naming mechanism."],
    ],
  },
  {
    unit: "Unit 3.3 · Server components and URL state",
    terms: [
      ["server-component", "Server Component", "A component that prepares its output on the server.", "React executes the component in the server environment and sends its rendered result to the client."],
      ["query-string", "Query string", "The part of an address after the question mark.", "A URL component that can encode named values such as search terms, filters and the current page."],
    ],
  },
  {
    unit: "Unit 3.4 · Dynamic routes and tabs",
    terms: [
      ["dynamic-segment", "Dynamic segment", "Part of an address that can stand for different records.", "A bracketed App Router segment receives its matched URL value in params."],
      ["definition-list", "Definition list", "Pairs of labels and their descriptions.", "The HTML dl element groups terms (dt) and descriptions (dd)."],
    ],
  },
  {
    unit: "Unit 3.5 · Client Components and forms",
    terms: [
      ["controlled-input", "Controlled input", "A field whose visible value follows component state.", "React supplies the value prop and updates state from onChange."],
      ["hydration-mismatch", "Hydration mismatch", "The browser’s first render disagrees with the server’s page.", "React detects a difference while attaching client behaviour to server-rendered HTML."],
    ],
  },
  {
    unit: "Unit 3.6 · Printing",
    terms: [
      ["page-box", "Page box", "The printable sheet with its margins and content area.", "In paged media, the CSS page box describes the dimensions and margins controlled by @page."],
    ],
  },
  {
    unit: "Unit 4.1 · Tables, keys and migrations",
    terms: [
      ["migration", "Migration", "A saved change to a database structure.", "A versioned file that changes the schema in a reproducible order."],
      ["foreign-key", "Foreign key", "A reference from one record to another.", "A database constraint requiring a referenced key to exist in the target table."],
    ],
  },
  {
    unit: "Unit 4.2 · Time in the database",
    terms: [
      ["exclusion-constraint", "Exclusion constraint", "A rule preventing two incompatible rows from coexisting.", "A PostgreSQL constraint that rejects a pair when every specified operator comparison is true."],
      ["left-join", "Left join", "A join that keeps the rows on its left even without a match.", "An outer join that supplies null values for an unmatched right-side record."],
    ],
  },
  {
    unit: "Unit 4.3 · Rows that explain themselves",
    terms: [
      ["aggregate", "Aggregate", "A calculation combining several rows.", "A SQL aggregate such as SUM, AVG or COUNT reduces a set of input rows to one result per group."],
      ["view", "View", "A saved query that you can read like a table.", "A named database object whose defining query determines its rows and columns."],
    ],
  },
  {
    unit: "Unit 4.4 · Who may see which row",
    terms: [
      ["row-level-security", "Row-level security", "A database rule about which rows a person may read or change.", "PostgreSQL RLS applies row policies in addition to table grants."],
      ["jwt", "JWT", "A compact set of claims the app can verify.", "A JSON Web Token encodes claims and can carry a signature so a receiver can verify its origin and integrity."],
    ],
  },
  {
    unit: "Unit 4.5 · Questions in SQL",
    terms: [
      ["common-table-expression", "Common table expression", "A named part of a query.", "A WITH clause names an intermediate relation for use within a SQL statement."],
      ["window-function", "Window function", "A calculation that can compare nearby or related rows.", "A SQL function with an OVER clause computes across a set of rows and returns a result for each row."],
    ],
  },
  {
    unit: "Unit 4.6 · Losing data and getting it back",
    terms: [
      ["logical-backup", "Logical backup", "A portable copy of the database’s structure and data.", "A SQL or archive representation of schema definitions, rows, or both."],
      ["replica", "Replica", "A second database that follows the first one’s changes.", "A standby server that keeps its state current by replaying the primary’s write-ahead log."],
    ],
  },
  {
    unit: "Unit 5.1 · Login and roles",
    terms: [
      ["lockout", "Lockout", "A temporary pause on sign-in after repeated failures.", "A server-enforced interval with a fixed deadline after a defined failure threshold."],
      ["idle-timeout", "Idle timeout", "The time you can leave a signed-in screen without using it.", "A session is revoked or denied after the configured interval since the last genuine activity."],
    ],
  },
  {
    unit: "Unit 5.2 · Admit a student",
    terms: [
      ["transaction", "Transaction", "A group of changes that can succeed or roll back together.", "A database unit of work with one commit boundary."],
    ],
  },
  {
    unit: "Unit 5.3 · Student import",
    terms: [
      ["canonical-key", "Canonical key", "The standard form used to compare two labels.", "A derived value used for equality after applying a specified normalisation rule."],
    ],
  },
  {
    unit: "Unit 5.5 · Send back and resubmit",
    terms: [
      ["audit-event", "Audit event", "A saved record of who did something and why.", "An append-only event identifying the actor, action, affected scope and recorded reason."],
    ],
  },
  {
    unit: "Unit 5.6 · Issue a document",
    terms: [
      ["issued-snapshot", "Issued snapshot", "The saved copy of a document at the moment it was issued.", "Immutable values and document inputs stored under a version-specific issue identity."],
    ],
  },
  {
    unit: "Unit 6.1 · Capacity estimate",
    terms: [
      ["peak-rate", "Peak rate", "How fast work arrives during a busy window.", "The request rate measured or estimated over the busiest specified interval."],
      ["sensitivity-analysis", "Sensitivity analysis", "Checking what changes when one assumption moves.", "A comparison that varies one model input while holding the other assumptions constant."],
    ],
  },
] as const;
