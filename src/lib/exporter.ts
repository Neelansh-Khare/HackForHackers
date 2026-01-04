export async function exportToFile(filename: string, content: string): Promise<void> {
  const blob = new Blob([content], { type: 'text/markdown' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function formatMarkdown(content: string): string {
  // Ensure proper markdown formatting
  return content.trim() + '\n';
}

