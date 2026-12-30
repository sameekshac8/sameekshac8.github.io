// Catches mistakes that would otherwise look fine to the build but come out wrong
// on the page. Each one stops the build with a message saying exactly what to fix,
// so the live site keeps the last good version until you do.

// In Markdown, a poem line that starts with 4 spaces (or a tab) turns into a
// typewriter-font code block, and one starting with "- " or "1. " becomes a list.
export function checkPoem(file: string, body: string) {
  body.split('\n').forEach((row, i) => {
    const where = `${file}, line ${i + 1} of the poem`;
    if (/^( {4}|\t)/.test(row) && row.trim()) {
      throw new Error(
        `${where} starts with 4 spaces or a tab, which would show it in a typewriter font.\n` +
        `To indent a line, start it with &emsp; instead (each one is a wide space), like:  &emsp;&emsp;${row.trim()}`,
      );
    }
    if (/^\s*([-*+]|\d+[.)])\s/.test(row)) {
      throw new Error(
        `${where} starts with "${row.trim().split(/\s/)[0]}", which would turn it into a bullet or numbered list.\n` +
        `Put a backslash before it, like:  \\${row.trim()}`,
      );
    }
  });
}
