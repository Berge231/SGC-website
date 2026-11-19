import SystemShell from '@/components/SystemShell';
import GalleryMosaic from '@/components/GalleryMosaic';
import { gallery } from '@/lib/gallery';

export const dynamic = 'force-dynamic';

export default function GalleryPage() {
    return <SystemShell title="Gallery" description="Photos and videos from Spiderman Game Center.">
        <GalleryMosaic items={gallery(true)}/>
    </SystemShell>;
}
