'use client';

import KnowledgeAssistant from '@/components/platform/KnowledgeAssistant';

export default function AssistantPage() {
    return (
        <div className="h-[calc(100vh-2rem)] p-6">
            <KnowledgeAssistant isFullScreen={true} />
        </div>
    );
}
