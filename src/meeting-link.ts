export function meetingJoinUrl(details: string | null): string | null {
  const explicit = /^Videollamada:\s*(https:\/\/\S+)\s*$/im.exec(details ?? "")?.[1];
  const legacy = (details ?? "").match(/https:\/\/(?:meet\.google\.com|teams\.microsoft\.com|teams\.live\.com|(?:[a-z0-9-]+\.)?zoom\.us)\/[^\s<>"']+/i)?.[0];
  try {
    const url = new URL(explicit ?? legacy ?? "");
    return url.protocol === "https:" && !url.username && !url.password ? url.href : null;
  } catch { return null; }
}

