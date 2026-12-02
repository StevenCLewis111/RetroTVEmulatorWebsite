import Image from 'next/image'
import { Mail } from 'lucide-react'
import { CreditsDialog } from '@/components/credits-dialog'
import { site } from '@/lib/site'

// Your icon file in public/images/. Change this name if yours differs.
const DISCORD_ICON = '/images/DiscordLogo.png'

const outlineButton =
  'inline-flex h-10 items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground shadow-sm hover:bg-accent hover:text-accent-foreground'

export function SiteFooter() {
  return (
    <footer className="shrink-0 border-t">
      <div className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-2 px-4 py-6 text-sm text-muted-foreground sm:gap-4">
        <div className="flex min-w-0 flex-wrap items-center gap-2 text-left">
          <Mail className="size-4" aria-hidden="true" />
          <span className="min-w-0 [overflow-wrap:anywhere]">Contact / Bug Reports:</span>
          <a href={site.discordUrl} target="_blank" rel="noopener noreferrer" className={outlineButton}>
            <Image src={DISCORD_ICON} alt="" width={28} height={28} className="mr-1 object-contain" />
            Discord Link
          </a>
        </div>
        <div className="justify-self-end whitespace-nowrap">
          <CreditsDialog />
        </div>
      </div>
    </footer>
  )
}
