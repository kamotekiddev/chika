// Each person gets a steady colour from the Merienda palette, picked from
// their id, so their avatar and name read the same everywhere.

interface AvatarTone {
  /** Background of the initials circle. */
  bg: string;
  /** Text colour on that background. */
  fg: string;
  /** Colour for the person's name on the light ground (meets 4.5:1). */
  name: string;
}

const TONES: AvatarTone[] = [
  { bg: "#D35F8D", fg: "#FFFFFF", name: "#A83A68" },
  { bg: "#2E8B57", fg: "#FFFFFF", name: "#22714A" },
  { bg: "#4A1F73", fg: "#FFFFFF", name: "#4A1F73" },
  { bg: "#B8501C", fg: "#FFFFFF", name: "#9A4316" },
  { bg: "#E07A35", fg: "#2A1238", name: "#9A4316" },
];

const hash = (value: string) => {
  let result = 0;
  for (let i = 0; i < value.length; i++) {
    result = (result * 31 + value.charCodeAt(i)) | 0;
  }
  return Math.abs(result);
};

export const getAvatarTone = (id?: string | null): AvatarTone =>
  TONES[hash(id || "") % TONES.length];

export const getInitials = (name?: string | null, email?: string | null) => {
  const source = (name || email || "?").trim();
  const words = source.split(/[\s@._-]+/).filter(Boolean);
  const letters =
    words.length > 1 ? words[0][0] + words[words.length - 1][0] : source.slice(0, 2);
  return letters.toUpperCase();
};

export const getFirstName = (name?: string | null) =>
  (name || "").trim().split(" ")[0] || "them";
