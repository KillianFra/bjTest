import { Hand, PlayerHand } from "../types/types"
import { IDeckProvider } from "../interfaces/IDeckProvider"
import { CardDeck } from "./deck"
export class Game {
    playerHand: PlayerHand = { cards: [], bet: 0 }
    playerCash: number = 1000
    dealerHand: Hand = { cards: [] }
    CurrentDeck: CardDeck
    constructor(provider: IDeckProvider) {
        this.CurrentDeck = new CardDeck(provider)
    }

    dealCard(hand: Hand, visible: boolean): void {
        const id = hand.cards.push(this.CurrentDeck.drawCard())
        hand.cards[id - 1].visible = visible
    }

    async startNewGame(bet: number): Promise<void> {
        if (bet > this.playerCash) {
            throw new Error('Not enough cash to place this bet')
        }
        this.playerHand = { cards: [], bet }
        this.dealerHand = { cards: [] }
        await this.CurrentDeck.getNewDeck()
        this.dealCard(this.playerHand, true)
        this.dealCard(this.playerHand, true)
        this.dealCard(this.dealerHand, false)
    }

    calculateHandValue(hand: Hand): number {
        let value = 0
        let aces = 0
        for (const card of hand.cards) {
            value += card.value
            if (card.value === 1) aces++
        }
        while (value <= 11 && aces > 0) {
            value += 10
            aces--
        }
        return value
    }

    isBust(hand: Hand): boolean {
        return this.calculateHandValue(hand) > 21
    }

    isBlackjack(hand: Hand): boolean {
        return this.calculateHandValue(hand) === 21 && hand.cards.length === 2
    }

    hit(): void {
        this.dealCard(this.playerHand, true)
    }

    stand(): void {
        while (this.calculateHandValue(this.dealerHand) < 17) {
            this.dealCard(this.dealerHand, true)
        }
    }

    calculateOutcome(): string {
        const playerValue = this.calculateHandValue(this.playerHand)
        const dealerValue = this.calculateHandValue(this.dealerHand)
        if (this.isBust(this.playerHand)) {
            this.playerCash -= this.playerHand.bet
            return 'Player busts! Dealer wins.'
        }
        if (this.isBust(this.dealerHand)) {
            this.playerCash += this.playerHand.bet
            return 'Dealer busts! Player wins.'
        }
        if (playerValue > dealerValue) {
            this.playerCash += this.playerHand.bet
            return 'Player wins!'
        }
        if (playerValue < dealerValue) {
            this.playerCash -= this.playerHand.bet
            return 'Dealer wins!'
        }
        return 'Push! It\'s a tie.'
    }
}