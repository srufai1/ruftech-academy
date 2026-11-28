import type { Metadata } from "next";

export const metadata: Metadata = { title: "Course glossary" };

const sections = [{ unit: "Unit 1.1 · The terminal and the filesystem", terms: [
  ["path", "Path", "Directions to a file or folder.", "A sequence of directory names leading to a filesystem entry."],
  ["absolute-path", "Absolute path", "Directions that start at the top.", "A Linux path beginning with /, resolved from the filesystem root."],
  ["relative-path", "Relative path", "Directions from where you are.", "A path resolved against the working directory."],
  ["permission", "Permission", "A rule about who may open or change something.", "A read, write or execute access bit for the owner, group or others."],
  ["symbolic-link", "Symbolic link", "A sign pointing to another name.", "A filesystem entry containing a target path, which can exist even when the target is missing."],
  ] },
  { unit: "Unit 1.2 · Text, pipes and small scripts", terms: [
    ["pipeline", "Pipeline", "A row of jobs that pass their work along.", "The shell connects the standard output of each command to the standard input of the next."],
    ["exit-code", "Exit code", "A number that tells the caller how the job ended.", "The shell reads zero as success and a nonzero status as failure."],
  ] },
  { unit: "Unit 1.3 · Processes, signals and ports", terms: [
    ["process", "Process", "One running copy of a program.", "Linux gives a running program a PID and tracks its memory, open files and parent."],
    ["signal", "Signal", "A short message to a running program.", "The kernel delivers a numbered notification to a process."],
    ["port", "Port", "The numbered desk for a service.", "A transport protocol uses a port number together with an address to identify a socket."],
  ] },
  { unit: "Unit 1.4 · Git: a history you can trust", terms: [
    ["branch", "Branch", "A movable name for a line of work.", "A branch reference identifies its current tip commit."],
    ["commit", "Commit", "A saved version of the project.", "A Git object refers to a tree and records its parents, authorship and message."],
  ] },
  { unit: "Unit 1.5 · How the web works: one request's journey", terms: [
    ["client", "Client", "The person asking for something.", "A client program initiates a request to a server."],
    ["dns", "Dns", "A directory that looks up names.", "The Domain Name System publishes records for hostnames."],
    ["ttl", "Ttl", "How long a copy can be kept.", "A DNS record\u2019s time to live limits the time a resolver may cache it."],
  ] },
  { unit: "Unit 1.6 · A project home", terms: [
    ["module", "Module", "A part you can use in more than one place.", "A JavaScript module can export bindings for other modules to import."],
    ["remote", "Remote", "A saved address for another copy.", "A Git remote names another repository for fetch and push operations."],
  ] },
  { unit: "Unit 2.1 · Values, functions and tests", terms: [
    ["function", "Function", "A named job you can ask for again.", "A function accepts arguments and may return a value."],
    ["argument", "Argument", "A value handed to a job.", "An argument is a value supplied when calling a function."],
  ] },
  { unit: "Unit 2.2 · Arrays, objects and sorting", terms: [
    ["array", "Array", "An ordered row of values.", "A JavaScript array is an indexed collection whose first index is zero."],
    ["object", "Object", "A card with named fields.", "A JavaScript object associates property names or symbols with values."],
  ] },
  { unit: "Unit 2.3 · TypeScript and input you cannot trust", terms: [
    ["type", "Type", "The kind of value a box can hold.", "A TypeScript type describes the values assignable at a particular point."],
    ["union", "Union", "A choice between allowed kinds.", "A union type admits any value belonging to at least one of its member types."],
  ] },
  { unit: "Unit 2.4 · Dates, time zones and text", terms: [
    ["time-zone", "Time zone", "The clock and calendar used in a place.", "An IANA time zone defines the local offset from UTC for a given instant."],
    ["calendar-date", "Calendar date", "A day on a named calendar.", "A year, month and day without a time of day or UTC offset."],
  ] },
  { unit: "Unit 2.5 · Reading and repairing code", terms: [
    ["regression", "Regression", "Something that used to work has broken again.", "A regression test captures a previously observed failure so later changes reveal it."],
    ["diff", "Diff", "A record of what changed.", "A diff shows additions and deletions between file versions."],
  ] },
];

export default function GlossaryPage() {
  return (
    <article>
      <h1>Course glossary</h1>
      {sections.map(({ unit, terms }) => (
      <section key={unit}>
      <h2>{unit}</h2>
      <dl>
        {terms.map(([id, term, simple, technical]) => (
          <div key={id} id={id}>
            <dt><strong>{term}</strong></dt>
            <dd>{simple} {technical}</dd>
          </div>
        ))}
      </dl>
      </section>
      ))}
    </article>
  );
}
