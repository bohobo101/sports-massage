/** Screenshots on feedback (PLAYBOOK, feedback form). Up to three, each shrunk to a JPEG data URL under the cap. */
export const MAX_IMAGES = 3;
const MAX_IMAGE_CHARS = 200_000;

export async function compressImage(file: File): Promise<string> {
  const bitmap = await createImageBitmap(file);
  for (const [width, quality] of [[1100, 0.72], [900, 0.6], [720, 0.5], [560, 0.45]] as const) {
    const scale = Math.min(1, width / bitmap.width);
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    canvas.getContext('2d')?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const url = canvas.toDataURL('image/jpeg', quality);
    if (url.length <= MAX_IMAGE_CHARS) { bitmap.close?.(); return url; }
  }
  bitmap.close?.();
  throw new Error('too-large');
}
