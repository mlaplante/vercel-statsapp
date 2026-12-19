// Optional comma-separated list of GitHub usernames this deployment serves
// (e.g. WHITELIST=mlaplante). When set, requests for any other username are
// refused, so strangers can't spend this deployment's GitHub token quota.
// Unset means every username is allowed (previous behaviour).
const whitelist = process.env.WHITELIST
  ? process.env.WHITELIST.split(",")
      .map((name) => name.trim().toLowerCase())
      .filter(Boolean)
  : undefined;

const isWhitelisted = (username) =>
  !whitelist || whitelist.includes(String(username || "").toLowerCase());

export { whitelist, isWhitelisted };
