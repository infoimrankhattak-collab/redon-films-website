// Reads and writes site content in the GitHub repository.
// Every save is one commit; Vercel sees the commit and rebuilds the site.

const API = process.env.GITHUB_API_URL || "https://api.github.com";

export function repoInfo() {
  const repo =
    process.env.GITHUB_REPO ||
    (process.env.VERCEL_GIT_REPO_OWNER && process.env.VERCEL_GIT_REPO_SLUG
      ? `${process.env.VERCEL_GIT_REPO_OWNER}/${process.env.VERCEL_GIT_REPO_SLUG}`
      : "infoimrankhattak-collab/redon-films-website");
  // Default to the branch this deployment was built from, so each site edits itself.
  const branch = process.env.GITHUB_BRANCH || process.env.VERCEL_GIT_COMMIT_REF || "main";
  return { repo, branch };
}

export class GitHubError extends Error {
  constructor(message: string, public status: number) {
    super(message);
  }
}

async function gh<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new GitHubError("GITHUB_TOKEN is not set", 500);
  const res = await fetch(`${API}${path}`, {
    ...init,
    cache: "no-store",
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "redon-admin",
      ...(init.body ? { "Content-Type": "application/json" } : {}),
    },
  });
  if (!res.ok) {
    let msg = res.statusText;
    try {
      msg = ((await res.json()) as { message?: string }).message ?? msg;
    } catch {}
    throw new GitHubError(`GitHub: ${msg}`, res.status);
  }
  return (await res.json()) as T;
}

const enc = (p: string) => p.split("/").map(encodeURIComponent).join("/");

/** A file's text and blob sha on the working branch. */
export async function readFile(path: string): Promise<{ text: string; sha: string }> {
  const { repo, branch } = repoInfo();
  const r = await gh<{ content: string; sha: string; encoding: string }>(
    `/repos/${repo}/contents/${enc(path)}?ref=${encodeURIComponent(branch)}`,
  );
  return { text: Buffer.from(r.content, "base64").toString("utf8"), sha: r.sha };
}

/** A file's raw bytes (for previewing uploads that aren't deployed yet). */
export async function readRaw(path: string): Promise<{ bytes: ArrayBuffer; sha: string } | null> {
  const { repo, branch } = repoInfo();
  try {
    const r = await gh<{ content: string; sha: string }>(
      `/repos/${repo}/contents/${enc(path)}?ref=${encodeURIComponent(branch)}`,
    );
    const buf = Buffer.from(r.content, "base64");
    return { bytes: buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength), sha: r.sha };
  } catch (e) {
    if (e instanceof GitHubError && e.status === 404) return null;
    throw e;
  }
}

export type NewFile = { path: string; text?: string; base64?: string };

/** Writes several files in one commit on the working branch. */
export async function commitFiles(files: NewFile[], message: string, author: string): Promise<string> {
  const { repo, branch } = repoInfo();
  for (let attempt = 0; attempt < 3; attempt++) {
    const ref = await gh<{ object: { sha: string } }>(`/repos/${repo}/git/ref/heads/${enc(branch)}`);
    const head = ref.object.sha;
    const headCommit = await gh<{ tree: { sha: string } }>(`/repos/${repo}/git/commits/${head}`);
    const tree = await Promise.all(
      files.map(async (f) => {
        const blob = await gh<{ sha: string }>(`/repos/${repo}/git/blobs`, {
          method: "POST",
          body: JSON.stringify(
            f.base64 !== undefined ? { content: f.base64, encoding: "base64" } : { content: f.text ?? "", encoding: "utf-8" },
          ),
        });
        return { path: f.path, mode: "100644", type: "blob", sha: blob.sha };
      }),
    );
    const newTree = await gh<{ sha: string }>(`/repos/${repo}/git/trees`, {
      method: "POST",
      body: JSON.stringify({ base_tree: headCommit.tree.sha, tree }),
    });
    const commit = await gh<{ sha: string }>(`/repos/${repo}/git/commits`, {
      method: "POST",
      body: JSON.stringify({
        message: `${message}\n\nEdited in the website admin by ${author}.`,
        tree: newTree.sha,
        parents: [head],
      }),
    });
    try {
      await gh(`/repos/${repo}/git/refs/heads/${enc(branch)}`, {
        method: "PATCH",
        body: JSON.stringify({ sha: commit.sha, force: false }),
      });
      return commit.sha;
    } catch (e) {
      // Someone else committed in between: rebuild on the new head and try again.
      if (e instanceof GitHubError && e.status === 422 && attempt < 2) continue;
      throw e;
    }
  }
  throw new GitHubError("Could not save, please try again", 409);
}

export type HistoryItem = { sha: string; message: string; date: string; url: string };

export async function recentEdits(): Promise<HistoryItem[]> {
  const { repo, branch } = repoInfo();
  const list = await gh<{ sha: string; html_url: string; commit: { message: string; author: { date: string } } }[]>(
    `/repos/${repo}/commits?sha=${encodeURIComponent(branch)}&path=src/content/data&per_page=15`,
  );
  return list.map((c) => ({
    sha: c.sha,
    message: c.commit.message,
    date: c.commit.author.date,
    url: c.html_url,
  }));
}

/** Whether the hosting (e.g. Vercel) has finished building a commit, from GitHub commit statuses. */
export async function deployState(sha: string): Promise<{ state: "pending" | "live" | "failed" | "unknown"; url?: string }> {
  const { repo } = repoInfo();
  const s = await gh<{ state: string; statuses: { state: string; context: string; target_url?: string }[] }>(
    `/repos/${repo}/commits/${sha}/status`,
  );
  const deploy = s.statuses.find((x) => /vercel|deploy/i.test(x.context)) ?? s.statuses[0];
  if (!deploy) return { state: "unknown" };
  const state = deploy.state === "success" ? "live" : deploy.state === "pending" ? "pending" : "failed";
  return { state, url: deploy.target_url };
}
