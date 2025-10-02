import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { LottoBall } from "@/components/lotto-ball"
import { MOCK_WINNING_DRAWS, LOTTO_GAMES } from "@/lib/lotto-data"
import { ScanLine, Trophy, TrendingUp } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen pb-20">
      <div className="mx-auto max-w-lg">
        {/* Header */}
        <header className="bg-primary px-6 py-8 text-primary-foreground">
          <div className="flex items-center gap-3">
            <Trophy className="h-10 w-10" />
            <div>
              <h1 className="text-balance text-3xl font-bold">Lotto Scanner</h1>
              <p className="text-balance text-sm opacity-90">Check your winning numbers</p>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="space-y-6 p-6">
          {/* Scan Button */}
          <Card className="overflow-hidden border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
            <CardContent className="flex flex-col items-center gap-4 p-8">
              <div className="rounded-full bg-primary/10 p-6">
                <ScanLine className="h-16 w-16 text-primary" />
              </div>
              <div className="text-center">
                <h2 className="text-balance text-2xl font-bold">Scan Your Ticket</h2>
                <p className="text-balance text-sm text-muted-foreground">
                  Upload or take a photo of your lotto ticket
                </p>
              </div>
              <Link href="/scan" className="w-full">
                <Button size="lg" className="w-full text-lg font-bold">
                  Start Scanning
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Latest Winning Numbers */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-accent" />
              <h2 className="text-xl font-bold">Latest Winning Numbers</h2>
            </div>

            {MOCK_WINNING_DRAWS.slice(0, 3).map((draw) => {
              const game = LOTTO_GAMES.find((g) => g.id === draw.gameId)
              return (
                <Card key={draw.gameId}>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{game?.name}</CardTitle>
                      <CardDescription className="text-xs">{draw.date}</CardDescription>
                    </div>
                    <CardDescription className="text-sm font-semibold text-accent">{draw.jackpot}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {draw.numbers.map((num) => (
                        <LottoBall key={num} number={num} size="sm" />
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Quick Stats */}
          <Card className="bg-secondary">
            <CardContent className="grid grid-cols-2 gap-4 p-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">5</div>
                <div className="text-xs text-muted-foreground">Games Available</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent">₱241M</div>
                <div className="text-xs text-muted-foreground">Total Jackpots</div>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>

      <Navigation />
    </div>
  )
}
