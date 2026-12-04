/** Question text without Markdown backticks, for list rows. */
export const plain = (md: string) => md.replace(/`/g, '')
