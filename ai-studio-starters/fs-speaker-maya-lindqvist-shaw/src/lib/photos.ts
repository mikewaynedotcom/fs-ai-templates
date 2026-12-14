// Turn picked image files into small JPEG data URLs (max 1000px, about 100 to 200 KB)
// so they can ride along with a request. Use with <input type="file" accept="image/*" multiple>.
export async function filesToDataUrls(files: FileList | File[], max = 4): Promise<string[]> {
  const list = Array.from(files)
    .filter((f) => f.type.startsWith("image/"))
    .slice(0, max);
  return Promise.all(list.map((f) => shrink(f)));
}

function shrink(file: File, edge = 1000, quality = 0.72): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, edge / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * scale);
      c.height = Math.round(img.height * scale);
      c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      resolve(c.toDataURL("image/jpeg", quality));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("That file could not be read as a photo."));
    };
    img.src = url;
  });
}
