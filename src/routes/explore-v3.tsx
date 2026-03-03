import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/explore-v3')({
    component: ExploreV3Page,
})

function ExploreV3Page() {
    return (
        <div>
            <h1>Explore V3</h1>
            {/* TODO: Add explore v3 content */}
        </div>
    )
}
