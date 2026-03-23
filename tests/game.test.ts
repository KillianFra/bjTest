import { describe, expect, it } from "vitest";
import { Game } from "../services/game";
import { InMemoryDeckProvider } from "../providers/InMemoryDeckProvider";
import { CardSuit } from "../types/types";

describe('Game status', () => {
    it('should start a new game with a valid bet', async () => {
        const provider = new InMemoryDeckProvider()
        const game = new Game(provider)
        await game.startNewGame(100)
        expect(game.playerHand.cards.length).toBe(2)
        expect(game.dealerHand.cards.length).toBe(1)
        expect(game.playerHand.bet).toBe(100)
    }, 15000)

    it('should throw an error if the bet is higher than player cash', async () => {
        const provider = new InMemoryDeckProvider()
        const game = new Game(provider)
        await expect(game.startNewGame(2000)).rejects.toThrow('Not enough cash to place this bet')
    })

    it('should have dealer hit until reaching 17 or higher', async () => {
        const provider = new InMemoryDeckProvider()
        const game = new Game(provider)
        await game.startNewGame(100)
        game.dealerHand.cards = [
            { value: 10, suit: CardSuit.Hearts, visible: true }
        ]
        game.stand()
        const dealerValue = game.calculateHandValue(game.dealerHand)
        expect(dealerValue).toBeGreaterThanOrEqual(17)
    })
})

describe('Hand value calculation', () => {
     it('should calculate hand value correctly', () => {
        const provider = new InMemoryDeckProvider()
        const game = new Game(provider)
        game.playerHand.cards = [
            { value: 10, suit: CardSuit.Hearts, visible: true },
            { value: 1, suit: CardSuit.Clubs, visible: true }
        ]
        expect(game.calculateHandValue(game.playerHand)).toBe(21)
    })

    it('should identify bust correctly', () => {
        const provider = new InMemoryDeckProvider()
        const game = new Game(provider)
        game.playerHand.cards = [
            { value: 10, suit: CardSuit.Hearts, visible: true },
            { value: 10, suit: CardSuit.Clubs, visible: true },
            { value: 2, suit: CardSuit.Diamonds, visible: true }
        ]
        expect(game.isBust(game.playerHand)).toBe(true)
    })

    it('should identify blackjack correctly', () => {
        const provider = new InMemoryDeckProvider()
        const game = new Game(provider)
        game.playerHand.cards = [
            { value: 10, suit: CardSuit.Hearts, visible: true },
            { value: 1, suit: CardSuit.Clubs, visible: true }
        ]
        expect(game.isBlackjack(game.playerHand)).toBe(true)
    })

    it('should allow player to hit and update hand', async () => {
        const provider = new InMemoryDeckProvider()
        const game = new Game(provider)
        await game.startNewGame(100)
        game.playerHand.cards = [
            { value: 10, suit: CardSuit.Hearts, visible: true },
            { value: 1, suit: CardSuit.Clubs, visible: true }
        ]
        game.hit()
        expect(game.playerHand.cards.length).toBe(3)
    })

    it('should allow player to stand and update dealer hand', async () => {
        const provider = new InMemoryDeckProvider()
        const game = new Game(provider)
        await game.startNewGame(100)
        game.dealerHand.cards = [
            { value: 10, suit: CardSuit.Hearts, visible: true }
        ]
        game.stand()
        expect(game.dealerHand.cards.length).toBeGreaterThanOrEqual(1)
    })
})