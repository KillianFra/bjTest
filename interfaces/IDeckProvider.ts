import { Card } from "../types/types"

export interface IDeckProvider {
  createDeck(): Promise<string>
  drawCards(deckId: string, count: number): Promise<Card[]>
  shuffle(deckId: string): Promise<void>
}