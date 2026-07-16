export const BAD_WORDS: string[] = [
  "badword1",
  "badword2",
  "badword3",
];

export const WELCOME_CHANNEL_NAMES = [
  "•-🖤・𝗪𝗲𝗹𝗰𝗼𝗺𝗲",
  "welcome",
  "ترحيب",
  "الترحيب",
  "general",
  "عام",
  "lobby",
];

export const MOD_LOG_CHANNEL_NAMES = ["mod-log", "mod-logs", "moderation-log"];

export const MUTED_ROLE_NAME = "Muted";

export const ADMIN_PANEL_CHANNEL_NAME = "🔐・admin-panel";

/**
 * Returns the list of user IDs that count as bot owners/admins.
 * Reads OWNER_ID (legacy single id) and CO_OWNERS (comma-separated list).
 */
export function getOwnerIds(): string[] {
  const ids = new Set<string>();
  const primary = process.env["OWNER_ID"]?.trim();
  if (primary) ids.add(primary);
  const co = process.env["CO_OWNERS"]?.trim();
  if (co) {
    for (const part of co.split(",")) {
      const id = part.trim();
      if (id) ids.add(id);
    }
  }
  return [...ids];
}

export function isBotOwner(userId: string): boolean {
  const ids = getOwnerIds();
  if (ids.length === 0) return true; // no restriction set
  return ids.includes(userId);
}
