export const links = {
  apkUrl: "",
  playStoreUrl: "",
  githubUrl: "https://github.com/SyedAashiqAhmed/Prism-Engine",
  resumeUrl: "",
  contactUrl: "",
};

export function getWebUrl(value) {
  if (!value) return null;

  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : null;
  } catch {
    return null;
  }
}

export function getContactUrl(value) {
  if (!value) return null;

  if (value.startsWith("mailto:")) {
    return value;
  }

  return getWebUrl(value);
}
