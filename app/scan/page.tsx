"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Navigation } from "@/components/navigation"
import { LOTTO_GAMES, mockOCR, MOCK_WINNING_DRAWS, compareNumbers, getPrizeInfo } from "@/lib/lotto-data"
import { Camera, Upload, Loader2 } from "lucide-react"

export default function ScanPage() {
  const router = useRouter()
  const [selectedGame, setSelectedGame] = useState<string>("")
  const [isScanning, setIsScanning] = useState(false)

  const handleScan = async (method: "camera" | "upload") => {
    if (!selectedGame) {
      alert("Please select a lotto game first")
      return
    }

    setIsScanning(true)

    // Simulate OCR processing
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Mock OCR result
    const scannedNumbers = mockOCR(selectedGame)
    const winningDraw = MOCK_WINNING_DRAWS.find((d) => d.gameId === selectedGame)

    if (winningDraw) {
      const matchCount = compareNumbers(scannedNumbers, winningDraw.numbers)
      const { prize, isWinner } = getPrizeInfo(matchCount)

      const result = {
        gameId: selectedGame,
        scannedNumbers,
        winningNumbers: winningDraw.numbers,
        matchCount,
        prize,
        isWinner,
        date: new Date().toISOString(),
      }

      // Store in localStorage
      const history = JSON.parse(localStorage.getItem("scanHistory") || "[]")
      history.unshift({ ...result, id: Date.now().toString() })
      localStorage.setItem("scanHistory", JSON.stringify(history.slice(0, 20)))

      // Navigate to result page
      router.push(`/result?data=${encodeURIComponent(JSON.stringify(result))}`)
    }

    setIsScanning(false)
  }

  return (
    <div className="min-h-screen pb-20">
      <div className="mx-auto max-w-lg">
        {/* Header */}
        <header className="bg-primary px-6 py-6 text-primary-foreground">
          <h1 className="text-balance text-2xl font-bold">Scan Lotto Ticket</h1>
          <p className="text-balance text-sm opacity-90">Select game and scan your ticket</p>
        </header>

        {/* Main Content */}
        <main className="space-y-6 p-6">
          {/* Game Selection */}
          <Card>
            <CardHeader>
              <CardTitle>Select Lotto Game</CardTitle>
              <CardDescription>Choose which game you want to check</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Label htmlFor="game">Lotto Game</Label>
                <Select value={selectedGame} onValueChange={setSelectedGame}>
                  <SelectTrigger id="game">
                    <SelectValue placeholder="Select a game" />
                  </SelectTrigger>
                  <SelectContent>
                    {LOTTO_GAMES.map((game) => (
                      <SelectItem key={game.id} value={game.id}>
                        {game.name} (1-{game.range})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Scan Options */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold">Scan Method</h2>

            <Card
              className="cursor-pointer transition-all hover:border-primary hover:shadow-lg"
              onClick={() => !isScanning && handleScan("camera")}
            >
              <CardContent className="flex items-center gap-4 p-6">
                <div className="rounded-full bg-primary/10 p-4">
                  <Camera className="h-8 w-8 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold">Take Photo</h3>
                  <p className="text-sm text-muted-foreground">Use your camera to scan</p>
                </div>
              </CardContent>
            </Card>

            <Card
              className="cursor-pointer transition-all hover:border-primary hover:shadow-lg"
              onClick={() => !isScanning && handleScan("upload")}
            >
              <CardContent className="flex items-center gap-4 p-6">
                <div className="rounded-full bg-accent/10 p-4">
                  <Upload className="h-8 w-8 text-accent" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold">Upload Image</h3>
                  <p className="text-sm text-muted-foreground">Choose from gallery</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Scanning State */}
          {isScanning && (
            <Card className="border-primary bg-primary/5">
              <CardContent className="flex flex-col items-center gap-4 py-8">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <div className="text-center">
                  <h3 className="font-semibold">Scanning Ticket...</h3>
                  <p className="text-sm text-muted-foreground">Extracting numbers from your ticket</p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Instructions */}
          <Card className="bg-secondary">
            <CardHeader>
              <CardTitle className="text-base">Tips for Best Results</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">
              <p>• Ensure good lighting when taking photos</p>
              <p>• Keep the ticket flat and in focus</p>
              <p>• Make sure all numbers are visible</p>
              <p>• Avoid shadows and glare</p>
            </CardContent>
          </Card>
        </main>
      </div>

      <Navigation />
    </div>
  )
}
