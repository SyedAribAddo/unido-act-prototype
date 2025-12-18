import PlatformSidebar from "@/components/platform/PlatformSidebar";
import PortalHeader from "@/components/platform/PortalHeader";

export default function PlatformLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-gray-50">
            <div className="fixed inset-y-0 z-50 flex w-72 flex-col">
                <PlatformSidebar />
            </div>
            <div className="pl-72">
                <PortalHeader />
                <main className="p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
