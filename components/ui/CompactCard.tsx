import { Spotlight } from '@/components/ui/spotlight'


interface CompactCardProps 
{
    title: string
    description: string
    link: string
    start: string
    end?: string
}

export const CompactCard = (props : CompactCardProps) => {
    const { title, description, link, start, end } = props

    return(
        <a
        className="relative overflow-hidden rounded-2xl bg-zinc-300/30 p-[1px] dark:bg-zinc-600/30"
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        >
            <Spotlight
            className="from-zinc-900 via-zinc-800 to-zinc-700 blur-2xl dark:from-zinc-100 dark:via-zinc-200 dark:to-zinc-50"
            size={64}
            />
            <div className="relative h-full w-full rounded-[15px] bg-white p-4 dark:bg-zinc-950">
                <div className="relative flex w-full flex-row justify-between">
                    <div>
                    <h4 className="font-normal dark:text-zinc-100">
                        {title}
                    </h4>
                    <p className="text-zinc-500 dark:text-zinc-400">
                        {description}
                    </p>
                    </div>
                    <p className="text-zinc-600 dark:text-zinc-400">
                        {end ? `${start} – ${end}` : start}
                    </p>
                </div>
            </div>
        </a>
    )
}