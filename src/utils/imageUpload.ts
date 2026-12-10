export const PRESET_AVATARS: Array<{ id: string; label: string; url: string }> = [
  { id: "emblem", label: "Stemma Gilda", url: "/assets/wilds_emblem_transparent.webp" },
  { id: "arkveld", label: "Arkveld", url: "/assets/monsters/Arkveld.webp" },
  { id: "rey_dau", label: "Rey Dau", url: "/assets/monsters/Rey_Dau.webp" },
  { id: "uth_duna", label: "Uth Duna", url: "/assets/monsters/Uth_Duna.webp" },
  { id: "nu_udra", label: "Nu Udra", url: "/assets/monsters/Nu_Udra.webp" },
  { id: "gore", label: "Gore Magala", url: "/assets/monsters/Gore_Magala.webp" },
  { id: "rathalos", label: "Rathalos", url: "/assets/monsters/Rathalos.webp" },
  { id: "lagiacrus", label: "Lagiacrus", url: "/assets/monsters/Lagiacrus.webp" },
];

const ALLOWED_UPLOAD_MIME = new Set(["image/png", "image/jpeg", "image/webp"]);

export async function processProfileImageUpload(
  file: File,
  options: {
    targetWidth: number;
    targetHeight: number;
    maxDataUrlChars: number;
  }
): Promise<string> {
  if (!ALLOWED_UPLOAD_MIME.has(file.type)) {
    throw new Error("Formato non supportato. Usa un'immagine PNG, JPG o WEBP.");
  }
  if (file.size > 8 * 1024 * 1024) {
    throw new Error("Il file supera il limite di 8 MB.");
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("Impossibile leggere l'immagine selezionata."));
      el.src = objectUrl;
    });

    const { targetWidth, targetHeight, maxDataUrlChars } = options;
    const canvas = document.createElement("canvas");
    canvas.width = targetWidth;
    canvas.height = targetHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      throw new Error("Impossibile elaborare l'immagine nel browser.");
    }

    // Center-crop cover fit
    const srcRatio = img.naturalWidth / Math.max(1, img.naturalHeight);
    const dstRatio = targetWidth / targetHeight;
    let sx = 0;
    let sy = 0;
    let sw = img.naturalWidth;
    let sh = img.naturalHeight;

    if (srcRatio > dstRatio) {
      sw = Math.round(img.naturalHeight * dstRatio);
      sx = Math.round((img.naturalWidth - sw) / 2);
    } else if (srcRatio < dstRatio) {
      sh = Math.round(img.naturalWidth / dstRatio);
      sy = Math.round((img.naturalHeight - sh) / 2);
    }

    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, targetWidth, targetHeight);

    const qualities = [0.84, 0.72, 0.58, 0.45];
    for (const mime of ["image/webp", "image/jpeg"] as const) {
      for (const q of qualities) {
        const dataUrl = canvas.toDataURL(mime, q);
        if (dataUrl.startsWith(`data:${mime};base64,`) && dataUrl.length <= maxDataUrlChars) {
          return dataUrl;
        }
      }
    }

    throw new Error("Immagine troppo pesante anche dopo la compressione. Scegli una foto più leggera.");
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
