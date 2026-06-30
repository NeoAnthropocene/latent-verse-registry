import * as React from "react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function Home() {
  const themes = [
    {
      id: "studio",
      title: "Studio Theme (B2B Default)",
      description: "Electric Cyan & Deep Violet colors set on a sleek near-black canvas. Crafted for enterprise AI positioning.",
      themeAttr: "studio",
      installUrl: "https://latent-verse-registry.vercel.app/r/theme-studio.json",
      colors: [
        { name: "Background", class: "bg-[#030303] border border-white/10" },
        { name: "Primary", class: "bg-[#00f0ff] text-black" },
        { name: "Accent", class: "bg-[#7c3aed]" },
        { name: "Card", class: "bg-[#0f0f11] border border-white/5" }
      ]
    },
    {
      id: "labs",
      title: "Labs Hub Theme",
      description: "Transitional dark theme designed to segment different creative worlds cleanly with a neon grid aesthetic.",
      themeAttr: "labs",
      installUrl: "https://latent-verse-registry.vercel.app/r/theme-labs.json",
      colors: [
        { name: "Background", class: "bg-[#050505] border border-white/10" },
        { name: "Primary", class: "bg-[#00f0ff] text-black" },
        { name: "Accent", class: "bg-[#7c3aed]" },
        { name: "Card", class: "bg-[#0f0f11] border border-white/5" }
      ]
    },
    {
      id: "kids",
      title: "Kids Universe Theme",
      description: "Emerald Green & Mint colorway tailored for immersive interactive storytelling, publishing, and paper-craft universes.",
      themeAttr: "kids",
      installUrl: "https://latent-verse-registry.vercel.app/r/theme-kids.json",
      colors: [
        { name: "Background", class: "bg-[#04100a] border border-[#134e3a]" },
        { name: "Primary", class: "bg-[#10b981]" },
        { name: "Accent", class: "bg-[#6ee7b7] text-black" },
        { name: "Card", class: "bg-[#061410] border border-[#134e3a]/30" }
      ]
    },
    {
      id: "anime",
      title: "Anime Universe Theme",
      description: "Deep Space Violet & Rose-Gold styling designed for cinematic storytelling, illustration grids, and animations.",
      themeAttr: "anime",
      installUrl: "https://latent-verse-registry.vercel.app/r/theme-anime.json",
      colors: [
        { name: "Background", class: "bg-[#060310] border border-[#2e1065]" },
        { name: "Primary", class: "bg-[#7c3aed]" },
        { name: "Accent", class: "bg-[#f59e0b] text-black" },
        { name: "Card", class: "bg-[#0d0618] border border-[#2e1065]/30" }
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-[#050505] text-[#f5f5f7] font-sans antialiased">
      {/* Header section */}
      <header className="max-w-6xl mx-auto px-6 pt-16 pb-8 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-[#00f0ff] to-[#7c3aed]">
            Latent Verse Registry
          </h1>
          <p className="text-[#a0a0a5] max-w-xl">
            A centralized hub serving tailored shadcn/ui color themes. Ready to be installed directly into your Next.js environments.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-xs text-white/40 uppercase tracking-widest font-mono">Registry Host</span>
          <code className="text-xs bg-white/5 border border-white/10 rounded px-3 py-1.5 font-mono text-[#00f0ff]">
            https://latent-verse-registry.vercel.app
          </code>
        </div>
      </header>

      {/* Main Grid */}
      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {themes.map((theme) => (
            <div key={theme.id} data-theme={theme.themeAttr} className="block">
              <Card className="h-full bg-card text-card-foreground border-border/80 flex flex-col justify-between transition-all hover:scale-[1.01] hover:border-primary/40 duration-300">
                <CardHeader>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <Badge variant="outline" className="border-primary/50 text-primary capitalize tracking-wider px-2 py-0.5">
                      {theme.id}
                    </Badge>
                  </div>
                  <CardTitle className="text-2xl font-bold tracking-tight text-foreground">
                    {theme.title}
                  </CardTitle>
                  <CardDescription className="text-sm text-muted-foreground pt-1.5">
                    {theme.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-6">
                  {/* Colors Preview */}
                  <div>
                    <span className="text-xs font-mono uppercase text-muted-foreground/80 tracking-wider">Palette Preview</span>
                    <div className="grid grid-cols-4 gap-2 mt-2">
                      {theme.colors.map((color) => (
                        <div key={color.name} className="flex flex-col items-center gap-1">
                          <div className={`w-full h-10 rounded ${color.class}`} />
                          <span className="text-[10px] text-muted-foreground font-mono text-center truncate w-full">{color.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Component Preview Sim */}
                  <div className="border border-border/40 rounded-lg p-4 bg-background/50">
                    <span className="text-xs font-mono uppercase text-muted-foreground/80 tracking-wider block mb-3">Theme Preview UI</span>
                    <div className="flex flex-wrap gap-2 items-center">
                      <Button variant="default" size="sm" className="bg-primary text-primary-foreground font-semibold">
                        Primary Button
                      </Button>
                      <Button variant="outline" size="sm" className="border-border text-foreground">
                        Outline Button
                      </Button>
                      <Badge className="bg-accent text-accent-foreground font-medium">
                        Accent Tag
                      </Badge>
                    </div>
                  </div>
                </CardContent>

                <CardFooter className="pt-2">
                  <div className="w-full flex flex-col gap-2">
                    <span className="text-xs font-mono uppercase text-muted-foreground/80 tracking-wider">CLI Installation</span>
                    <div className="relative group">
                      <pre className="text-xs font-mono bg-background text-foreground/90 border border-border/80 rounded-md p-3 overflow-x-auto select-all max-w-full">
                        npx shadcn@latest add {theme.installUrl}
                      </pre>
                    </div>
                  </div>
                </CardFooter>
              </Card>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto px-6 py-8 border-t border-white/10 text-center text-xs text-white/40 font-mono tracking-wider">
        LATENT VERSE STUDIOS © 2026 · ALL RIGHTS RESERVED
      </footer>
    </div>
  )
}
