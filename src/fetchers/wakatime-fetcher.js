import axios from "axios";
import { MissingParamError } from "../common/utils.js";

/**
 * WakaTime data fetcher.
 *
 * @param {{username: string, api_domain: string, range: string}} props Fetcher props.
 * @returns {Promise<WakaTimeData>} WakaTime data response.
 */
// Hosts this deployment will call for WakaTime-compatible stats. Taking any
// host from the query string let anyone make the server fetch arbitrary URLs
// (SSRF) and feed attacker-controlled data into the rendered SVG.
const ALLOWED_API_DOMAINS = ["wakatime.com", "wakapi.dev"];
const RANGE_RE = /^[\w-]{0,32}$/;

const fetchWakatimeStats = async ({ username, api_domain, range }) => {
  if (!username) throw new MissingParamError(["username"]);

  const domain = api_domain
    ? String(api_domain).replace(/\/$/gi, "")
    : "wakatime.com";
  if (!ALLOWED_API_DOMAINS.includes(domain.toLowerCase())) {
    throw new Error("Unsupported api_domain");
  }
  if (range && !RANGE_RE.test(range)) {
    throw new Error("Invalid range");
  }

  try {
    const { data } = await axios.get(
      `https://${domain}/api/v1/users/${encodeURIComponent(username)}/stats/${
        range || ""
      }?is_including_today=true`,
    );

    return data.data;
  } catch (err) {
    if (
      err.response &&
      (err.response.status < 200 || err.response.status > 299)
    ) {
      throw new Error(
        "Wakatime user not found, make sure you have a wakatime profile",
      );
    }
    throw err;
  }
};

export { fetchWakatimeStats };
export default fetchWakatimeStats;
