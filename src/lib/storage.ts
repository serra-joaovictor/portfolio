import { supabase } from "./supabase";

const BUCKET = "portfolio-images";

/**
 * Upload a file to Supabase Storage and return its public URL.
 */
export async function uploadImage(
    file: File,
    folder: "projects" | "certificates" | "profile" = "projects"
): Promise<string> {
    const timestamp = Date.now();
    const sanitizedName = file.name.replace(/[^a-zA-Z0-9.-]/g, "_");
    const filePath = `${folder}/${timestamp}_${sanitizedName}`;

    const { error } = await supabase.storage
        .from(BUCKET)
        .upload(filePath, file, {
            cacheControl: "3600",
            upsert: false,
        });

    if (error) {
        throw new Error(`Upload falhou: ${error.message}`);
    }

    const { data } = supabase.storage.from(BUCKET).getPublicUrl(filePath);
    return data.publicUrl;
}

/**
 * Delete a file from Supabase Storage by its public URL.
 */
export async function deleteImage(publicUrl: string): Promise<void> {
    try {
        const url = new URL(publicUrl);
        const pathParts = url.pathname.split(`/storage/v1/object/public/${BUCKET}/`);
        if (pathParts.length < 2) return;
        const filePath = decodeURIComponent(pathParts[1]);

        await supabase.storage.from(BUCKET).remove([filePath]);
    } catch {
        // Silently fail — the URL might not be a Supabase storage URL
    }
}
