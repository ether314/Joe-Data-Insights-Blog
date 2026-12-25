/** Stops the build if a sentence in a story no longer matches its data. */
export function claim(ok: boolean, what: string): void {
  if (!ok) throw new Error(`stories: an article statement no longer matches its data: ${what}`);
}
