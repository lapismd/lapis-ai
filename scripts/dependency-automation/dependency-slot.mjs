const contractBody =
  "Dependency versions and integrity are verified from manifests and lockfiles.\nRoutine version updates do not require changes to this specification contract.";
const fail = (reason) => {
  throw Error("Lapis AI canonical intake: " + reason);
};

export function slot(text) {
  const start = "<!-- dependency-intake:validator-development:start -->",
    end = "<!-- dependency-intake:validator-development:end -->";
  if (
    typeof text !== "string" ||
    text.split(start).length !== 2 ||
    text.split(end).length !== 2 ||
    text.indexOf(end) < text.indexOf(start)
  )
    fail("missing or ambiguous source slot");
  const body = text.slice(
    text.indexOf(start) + start.length,
    text.indexOf(end),
  );
  const match = /^\s*```json\n([\s\S]*?)\n```\s*$/.exec(body);
  const contract = body.trim() === contractBody;
  if (!match && !contract) fail("manual or malformed source slot");
  return {
    contract,
    facts: match ? JSON.parse(match[1]) : null,
    outside:
      text.slice(0, text.indexOf(start)) +
      text.slice(text.indexOf(end) + end.length),
  };
}
