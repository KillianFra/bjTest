import { IDeckProvider } from "../interfaces/IDeckProvider";
import { Card, CardAPIResponse } from "../types/types";

export class ApiDeckProvider implements IDeckProvider {
    constructor() { }
    async createDeck(): Promise<string> {
        const data: CardAPIResponse = await fetch('http://deckofcardsv3.raltech.school/api/deck/new/shuffle/?deck_count=1').then(res => res.json())
        return data.deck_id ?? ''
    }

    async drawCards(deckId: string, count: number): Promise<Card[]> {
        const data = await fetch(`http://deckofcardsv3.raltech.school/api/deck/${deckId}/draw/?count=${count}`).then(res => res.json())
        return data.cards.map((card: any) => ({
            value: card.value,
            suit: card.suit,
            visible: false
        }))
    }

    async shuffle(deckId: string): Promise<void> {
        await fetch(`http://deckofcardsv3.raltech.school/api/deck/${deckId}/shuffle/`)
    }

}