export function isValidWebUrl(url) {
  if (!url || !url.trim()) {
    return true;
  }

  try {
    const parsedUrl = new URL(url.trim());

    const isHttp = parsedUrl.protocol === "http:";
    const isHttps = parsedUrl.protocol === "https:";
    const isExampleDomain =
      parsedUrl.hostname === "example.com" ||
      parsedUrl.hostname.endsWith(".example.com");

    return (isHttp || isHttps) && !isExampleDomain;
  } catch {
    return false;
  }
}

export function isValidGithubUrl(url) {
  if (!url || !url.trim()) {
    return true;
  }

  try {
    const parsedUrl = new URL(url.trim());

    const isGithub =
      parsedUrl.hostname === "github.com" ||
      parsedUrl.hostname === "www.github.com";

    const pathParts = parsedUrl.pathname.split("/").filter(Boolean);

    const hasUsernameAndRepo = pathParts.length >= 2;
    const isExampleRepo =
      pathParts[0]?.toLowerCase() === "example" ||
      pathParts[1]?.toLowerCase() === "project";

    return (
      parsedUrl.protocol === "https:" &&
      isGithub &&
      hasUsernameAndRepo &&
      !isExampleRepo
    );
  } catch {
    return false;
  }
}