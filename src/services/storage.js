import { supabase } from "../lib/supabase";

export const uploadImage = async (file) => {

    console.log("Uploading:", file);

    const fileName = `${Date.now()}-${file.name}`;

    const { data, error } = await supabase.storage
        .from("images")
        .upload(fileName, file);

    console.log("Upload data:", data);
    console.log("Upload error:", error);

    if (error) {
        console.error("Full upload error:", error);
        throw error;
    }

    const { data: publicUrlData } = supabase.storage
        .from("images")
        .getPublicUrl(fileName);

    console.log(publicUrlData);

    return {
        path: data.path,
        publicUrl: publicUrlData.publicUrl,
    };
};