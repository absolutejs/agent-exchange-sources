// Package-owned offline checks. Only static call metadata is inspected.
const targets = [
  {
    from: "@absolutejs/agent-exchange-email",
    name: "createEmailVerificationCodeSource",
  },
];
function inspect(input, { absent, unknown }) {
  function email(r) {
    r.callback("now", true);
    r.limit("lookupTimeoutMs");
    const timeout = r.get("lookupTimeoutMs");
    if (typeof timeout === "number" && timeout > 300000)
      r.errors.add("Limit email lookup to five minutes");
  }
  email(input, input.call);
}
export default {
  contract: 1,
  check(context) {
    if (!context.reviewSource)
      return [
        {
          id: "source",
          label: "agent-exchange-email diagnostics",
          status: "skip",
          detail: "Use Doctor 0.147.0 or later for package source checks.",
        },
      ];
    return context.reviewSource(targets, inspect);
  },
};
