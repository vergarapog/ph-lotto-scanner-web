"use client"

import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { LottoBall } from "@/components/lotto-ball"
import { LOTTO_GAMES } from "@/lib/lotto-data"
import { Trophy, PartyPopper, Frown, Home, ScanLine } from "lucide-react"
import { Suspense } from "react"

function ResultContent() {
  const searchParams = useSearchParams()
  const data = searchParams.get("data")

  if (!data) {
    return (
      <div className="flex min-h-screen items-center justify-center p-6">
        <Card>
          <CardContent className="p-8 text-center">
            <p className="text-muted-foreground">No scan result found</p>
            <Link href="/scan">
              <Button className="mt-4">Scan a Ticket</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  const result = JSON.parse(decodeURIComponent(data))
  const game = LOTTO_GAMES.find((g) => g.id === result.gameId)

  return (
    <div className="min-h-screen pb-20">
      <div className="mx-auto max-w-lg">
        {/* Header */}
        <header
          className={`px-6 py-8 text-white ${
            result.isWinner
              ? "bg-gradient-to-br from-accent to-accent/80"
              : "bg-gradient-to-br from-primary to-primary/80"
          }`}
        >
          <div className="flex items-center gap-3">
            {result.isWinner ? <PartyPopper className="h-10 w-10" /> : <Frown className="h-10 w-10" />}
            <div>
              <h1 className="text-balance text-3xl font-bold">
                {result.isWinner ? "Congratulations!" : "Not This Time"}
              </h1>
              <p className="text-balance text-sm opacity-90">
                {game?.name} - {new Date(result.date).toLocaleDateString()}
              </p>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="space-y-6 p-6">
          {/* Prize Card */}
          <Card
            className={`border-2 ${
              result.isWinner ? "border-accent bg-gradient-to-br from-accent/10 to-accent/5" : "border-border"
            }`}
          >
            <CardContent className="py-8 text-center">
              <div className="mb-2 text-sm font-medium text-muted-foreground">Your Prize</div>
              <div className={`text-4xl font-bold ${result.isWinner ? "text-accent" : "text-muted-foreground"}`}>
                {result.prize}
              </div>
              {result.isWinner && (
                <p className="mt-2 text-sm text-muted-foreground">Claim your prize at any authorized PCSO outlet</p>
              )}
            </CardContent>
          </Card>

          {/* Match Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-accent" />
                Match Summary
              </CardTitle>
              <CardDescription>
                You matched {result.matchCount} out of {game?.numbers} numbers
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Your Numbers */}
                <div>
                  <h3 className="mb-3 text-sm font-medium text-muted-foreground">Your Numbers</h3>
                  <div className="flex flex-wrap gap-2">
                    {result.scannedNumbers.map((num: number) => (
                      <LottoBall key={num} number={num} isMatched={result.winningNumbers.includes(num)} />
                    ))}
                  </div>
                </div>

                {/* Winning Numbers */}
                <div>
                  <h3 className="mb-3 text-sm font-medium text-muted-foreground">Winning Numbers</h3>
                  <div className="flex flex-wrap gap-2">
                    {result.winningNumbers.map((num: number) => (
                      <LottoBall key={num} number={num} />
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Prize Breakdown */}
          <Card className="bg-secondary">
            <CardHeader>
              <CardTitle className="text-base">Prize Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">6 Numbers Match:</span>
                <span className="font-semibold text-accent">Jackpot</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">5 Numbers Match:</span>
                <span className="font-semibold">₱50,000</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">4 Numbers Match:</span>
                <span className="font-semibold">₱2,000</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">3 Numbers Match:</span>
                <span className="font-semibold">₱150</span>
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="grid grid-cols-2 gap-4">
            <Link href="/scan" className="w-full">
              <Button variant="outline" className="w-full gap-2 bg-transparent">
                <ScanLine className="h-4 w-4" />
                Scan Again
              </Button>
            </Link>
            <Link href="/" className="w-full">
              <Button className="w-full gap-2">
                <Home className="h-4 w-4" />
                Go Home
              </Button>
            </Link>
          </div>
        </main>
      </div>

      <Navigation />
    </div>
  )
}

export default function ResultPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center">Loading...</div>}>
      <ResultContent />
    </Suspense>
  )
}
