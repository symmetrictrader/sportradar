import { supabase } from '../client';
import type { IStoragePort } from '../../../domain/ports';

const BUCKET = 'avatars';

export class SupabaseStorageAdapter implements IStoragePort {
    async uploadAvatar(userId: string, file: File): Promise<string> {
        const ext = file.name.split('.').pop() ?? 'jpg';
        const path = `${userId}/avatar.${ext}`;

        const { error } = await supabase.storage
            .from(BUCKET)
            .upload(path, file, { upsert: true, contentType: file.type });

        if (error) throw new Error(error.message);

        const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
        return data.publicUrl;
    }

    async deleteAvatar(_userId: string, path: string): Promise<void> {
        const { error } = await supabase.storage.from(BUCKET).remove([path]);
        if (error) throw new Error(error.message);
    }
}
