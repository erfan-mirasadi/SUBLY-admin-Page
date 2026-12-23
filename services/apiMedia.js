import supabase from "./supabase";

const MAX_IMAGE_SIDE = 1200;

// The shop shows files exactly as they are uploaded, so photos are made small before they leave.
async function shrinkImage(file) {
  if (!/^image\/(png|jpeg|webp|avif)$/.test(file.type)) return file;
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_IMAGE_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = new OffscreenCanvas(bitmap.width * scale, bitmap.height * scale);
  canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  // Safari cannot write WebP and answers with a PNG instead.
  const small = await canvas.convertToBlob({ type: "image/webp", quality: 0.8 });
  if (small.size >= file.size) return file;
  const extension = small.type.split("/")[1];
  return new File([small], file.name.replace(/\.[^.]+$/, `.${extension}`), { type: small.type });
}

// ⬆️ آپلود فایل
export async function uploadMedia(original, path = "uploads") {
  const file = await shrinkImage(original);
  const cleanName = file.name.replace(/[^a-z0-9.]/gi, "_").toLowerCase();
  const fileName = `${Date.now()}-${cleanName}`;
  // The name is unique, so browsers may keep the file for a year.
  const { error } = await supabase.storage
    .from("media")
    .upload(`${path}/${fileName}`, file, { cacheControl: "31536000" });

  if (error) {
    console.error("خطا در آپلود:", error.message);
    return null;
  }

  // ✅ URL نهایی
  const { data } = supabase.storage
    .from("media")
    .getPublicUrl(`${path}/${fileName}`);
  return data?.publicUrl;
}

// 🗑 حذف فایل
export async function deleteMedia(filePath) {
  const { error } = await supabase.storage.from("media").remove([filePath]);
  if (error) {
    console.error("خطا در حذف فایل:", error.message);
    return false;
  }
  return true;
}
