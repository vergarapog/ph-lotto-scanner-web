"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/navigation"
import { LottoBall } from "@/components/lotto-ball"
import { LOTTO_GAMES, type ScanResult } from "@/lib/lotto-data"
import { HistoryIcon, Trophy, Trash2, ScanLine } from "lucide-react"

export default function HistoryPage() {
  const [history, setHistory] = useState<ScanResult[]>([])

  useEffect(() => {
    const stored = localStorage.getItem("scanHistory")
    if (stored) {
      setHistory(JSON.parse(stored))
    }
  }, [])

  const clearHistory = () => {
    if (confirm("Are you sure you want to clear all scan history?")) {
      localStorage.removeItem("scanHistory")
      setHistory([])
    }
  }

  return (
    <div className="min-h-screen pb-20">
      <div className="mx-auto max-w-lg">
        {/* Header */}
        <header className="bg-primary px-6 py-6 text-primary-foreground">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <HistoryIcon className="h-8 w-8" />
              <div>
                <h1 className="text-balance text-2xl font-bold">Scan History</h1>
                <p className="text-balance text-sm opacity-90">{history.length} scans recorded</p>
              </div>
            </div>
            {history.length > 0 && (
              <Button
                variant="ghost"
                size="icon"
                onClick={clearHistory}
                className="text-primary-foreground hover:bg-primary-foreground/20"
              >
                <Trash2 className="h-5 w-5" />
              </Button>
            )}
          </div>
        </header>

        {/* Main Content */}
        <main className="space-y-4 p-6">
          {history.length === 0 ? (
            <Card className="border-2 border-dashed">
              <CardContent className="flex flex-col items-center gap-4 py-12 text-center">
                <div className="rounded-full bg-muted p-6">
                  <ScanLine className="h-12 w-12 text-muted-foreground" />
                </div>
                <div>
                  <h3 className="text-balance text-lg font-semibold">No Scans Yet</h3>
                  <p className="text-balance text-sm text-muted-foreground">
                    Start scanning tickets to see your history
                  </p>
                </div>
                <Link href="/scan">
                  <Button>Scan Your First Ticket</Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <>
              {/* Summary Stats */}
              <Card className="bg-secondary">
                <CardContent className="grid grid-cols-3 gap-4 p-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">{history.length}</div>
                    <div className="text-xs text-muted-foreground">Total Scans</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-accent">{history.filter((h) => h.isWinner).length}</div>
                    <div className="text-xs text-muted-foreground">Winners</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-muted-foreground">
                      {history.filter((h) => !h.isWinner).length}
                    </div>
                    <div className="text-xs text-muted-foreground">No Prize</div>
                  </div>
                </CardContent>
              </Card>

              {/* History List */}
              <div className="space-y-4">
                {history.map((scan) => {
                  const game = LOTTO_GAMES.find((g) => g.id === scan.gameId)
                  return (
                    <Card key={scan.id} className={scan.isWinner ? "border-accent/50 bg-accent/5" : ""}>
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="flex items-center gap-2 text-base">
                              {game?.name}
                              {scan.isWinner && <Trophy className="h-4 w-4 text-accent" />}
                            </CardTitle>
                            <CardDescription className="text-xs">
                              {new Date(scan.date).toLocaleString()}
                            </CardDescription>
                          </div>
                          <Badge
                            variant={scan.isWinner ? "default" : "secondary"}
                            className={scan.isWinner ? "bg-accent hover:bg-accent/90" : ""}
                          >
                            {scan.matchCount} matches
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex flex-wrap gap-2">
                          {scan.scannedNumbers.map((num) => (
                            <LottoBall key={num} number={num} size="sm" isMatched={scan.winningNumbers.includes(num)} />
                          ))}
                        </div>
                        <div className="flex items-center justify-between border-t border-border pt-3">
                          <span className="text-sm text-muted-foreground">Prize:</span>
                          <span
                            className={`text-sm font-semibold ${
                              scan.isWinner ? "text-accent" : "text-muted-foreground"
                            }`}
                          >
                            {scan.prize}
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </>
          )}
        </main>
      </div>

      <Navigation />
    </div>
  )
}
