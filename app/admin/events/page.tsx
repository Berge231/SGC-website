import { requireUser } from '@/lib/auth';
import { homeEvents } from '@/lib/homeEvents';
import HomeEventsAdmin from '@/components/HomeEventsAdmin';
import SystemShell from '@/components/SystemShell';
export default async function EventsAdmin() {
    await requireUser(true);
    return <SystemShell title="Manage parties and seasonal events" description="Update the celebrations and events shown on the homepage.">
        <HomeEventsAdmin entries={(await homeEvents())}/>
    </SystemShell>;
}
