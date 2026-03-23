import { IDeckProvider } from "../interfaces/IDeckProvider"
import { Card } from "../types/types"

export class CardDeck {
  private provider: IDeckProvider
  private deckId: string = ''
  cardList: Card[] = []

  constructor(provider: IDeckProvider) {
    this.provider = provider
  }

  async getNewDeck(): Promise<void> {
    this.deckId = await this.provider.createDeck()
    this.cardList = await this.provider.drawCards(this.deckId, 52)
  }

  drawCard(): Card {
    const card = this.cardList.pop()
    if (!card) throw new Error('Deck is empty')
    return card
  }

  async shuffleDeck(): Promise<void> {
    await this.provider.shuffle(this.deckId)
    this.cardList = await this.provider.drawCards(this.deckId, 52)
  }
}