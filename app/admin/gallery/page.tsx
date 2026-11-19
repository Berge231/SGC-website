import { requireUser } from '@/lib/auth';
import { gallery, savedDraft } from '@/lib/gallery';
import SystemShell from '@/components/SystemShell';
import GalleryAdmin from '@/components/GalleryAdmin';
export default async function AdminGallery() {
    await requireUser(true);
    const items = (await gallery());
    return <SystemShell title="Manage gallery" description="Choose the photos and videos that appear on the public website.">
        <GalleryAdmin initial={items} initialDraft={(await savedDraft(items))}/>
    </SystemShell>;
}
