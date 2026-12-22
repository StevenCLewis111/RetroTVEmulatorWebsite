'use client'

import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

const credits = {
  tools: [
    'Google Gemini AI — Infrastructure Migration Assistant',
    'v0 by Vercel — AI Web Architecture Generation',
    'Claude — Component Development & Logic Assistant',
    'Next.js & React Frameworks',
    'Tailwind CSS Styling Engine',
    'GitHub Actions Automation Engine'
  ],
  modules: [
    'Python Development Environment — Python Software Foundation',
    'Pygame Engine Core — with SDL 2 and the libraries pygame bundles',
    'NumPy — NumPy Developers',
    'FFmpeg Audio & Video Processor — essentials build by gyan.dev',
    'OpenCV (CV2) Computer Vision Library — through opencv-python',
    'VLC Media Player — VideoLAN (libvlc, libdvdcss, vlc-cache-gen)',
    'python-vlc — VLC for Python',
    '7-Zip — Igor Pavlov',
    'faster-whisper & CTranslate2 — SYSTRAN and the OpenNMT Authors (live captions)',
    'Whisper Speech Models — OpenAI, converted by SYSTRAN',
    'ONNX Runtime — Microsoft',
    'Hugging Face tokenizers & huggingface_hub',
    'PyAV — Python bindings for FFmpeg',
    'YAMNet Sound Model — Google (caption sound tags)',
    'psutil — Giampaolo Rodola and contributors',
    'certifi — trusted certificates for the updater',
    'libretro API — The RetroArch Team'
  ],
  downloads: [
    'Libretro Emulator Cores — downloaded from libretro by Download Cores, each with its own authors and licence (never shipped with the app)',
    'Dolphin Sys Folder & PPSSPP Data Files — libretro system files for GameCube and PSP',
    'Libretro Thumbnails — box art for Scan For Cover Art; the art belongs to each game\'s publisher'
  ],
  online: [
    'This product uses TMDB and the TMDB APIs but is not endorsed, certified, or otherwise approved by TMDB. — The Movie Database (themoviedb.org): movie names, ratings, cast and posters',
    'TVmaze (tvmaze.com) — TV show names, episodes, cast and posters, licensed CC BY-SA 4.0',
    'Information courtesy of IMDb (https://www.imdb.com). Used with permission. — IMDb Non-Commercial Datasets, for recognising movie and show names (personal and non-commercial use)',
    'Wikidata (CC0) and Wikipedia (CC BY-SA 4.0) — movie ratings and genres when TMDB has none',
    'MusicBrainz and the Cover Art Archive (MetaBrainz Foundation) — music names and album covers',
    'SubDL — caption files for your own videos',
    'Posters, box art and album covers belong to their publishers and studios; they are shown only to picture your own files'
  ],
  art: [
    'Pictures, Icons, Buttons, Controller Drawings, Bezels & Loading Art — drawn and designed by the creator, enhanced with ChatGPT (OpenAI); Eyek0pz420/EYECLOPS helped with the Christmas bezel and the GBA splash screen',
    'Game Console Logos — made mostly by ChatGPT (OpenAI), with edits directed by the creator',
    'DVD Loading Video — designed by the creator, enhanced with ChatGPT (OpenAI)',
    'TV Static Sound — recorded by the creator'
  ],
  licenses: [
    'Retro TV Emulator — GNU General Public License v3',
    'Pixabay License — Content Summary',
    'MondaMusic — Content Licensing Credit',
    'AudioSet Sound Class Names — Google, Creative Commons Attribution 4.0',
    'JFK Inaugural Address Clip (caption speed test) — public domain',
    'Every licence in full ships with the app in main/licenses (see CREDITS.txt)',
    'Console names and logos are trademarks of their owners (Nintendo, Sega, Sony, Atari, SNK and others), used only to name the consoles; Retro TV Emulator is not made, approved or supported by any of them'
  ],
  thanks: [
    'Eyek0pz420/EYECLOPS - Helped with Christmas Bezel/GBA Splashscreen image creation',
    'AshthorneGaming - Discord Moderator, Project Tester, and Archivist'
  ],
}

function CreditSection({ title, items }: { title: string; items: string[] }) {
  return (
    <section>
      <h3 className="font-display text-xl text-primary mt-3 first:mt-0">{title}</h3>
      <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  )
}

export function CreditsDialog() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" size="sm" />}>Credits</DialogTrigger>
      <DialogContent className="max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">Credits</DialogTitle>
          <DialogDescription>Tools, frameworks, art, licenses, and the people who helped.</DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-2 mt-2">
          <CreditSection title="Application Frameworks & Engines" items={credits.modules} />
          <CreditSection title="Downloaded When You Ask" items={credits.downloads} />
          <CreditSection title="Online Information" items={credits.online} />
          <CreditSection title="Art & Sound" items={credits.art} />
          <CreditSection title="Web Development Tools" items={credits.tools} />
          <CreditSection title="Media & Content Licenses" items={credits.licenses} />
          <CreditSection title="Special Thanks (Discord Members)" items={credits.thanks} />
        </div>
      </DialogContent>
    </Dialog>
  )
}
