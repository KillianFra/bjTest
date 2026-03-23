import { IDeckProvider } from "../interfaces/IDeckProvider"
import { Card, CardSuit, CardValue } from "../types/types"

export class InMemoryDeckProvider implements IDeckProvider {
  private cards: Card[] = []

  private buildDeck(): Card[] {
    const suits = Object.values(CardSuit)
    const values = Object.values(CardValue).filter((v): v is CardValue => typeof v === 'number')

    const deck: Card[] = []
    for (const suit of suits) {
      for (const value of values) {
        deck.push({ suit, value })
      }
    }
    return deck
  }

  private shuffleArray(deck: Card[]): Card[] {
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[deck[i], deck[j]] = [deck[j], deck[i]]
    }
    return deck
  }

  async createDeck(): Promise<string> {
    this.cards = this.shuffleArray(this.buildDeck())
    return 'local'
  }

  async drawCards(_deckId: string, count: number): Promise<Card[]> {
    return this.cards.splice(0, count)
  }

  async shuffle(_deckId: string): Promise<void> {
    this.cards = this.shuffleArray(this.buildDeck())
  }
}
