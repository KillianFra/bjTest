export type Card = {
    value: CardValue
    suit: CardSuit
    visible?: boolean
}

export type Hand = {
    cards: Card[]
}

export type PlayerHand = Hand & {
    bet: number
}

export enum CardValue {
    Ace = 1,
    Two = 2,
    Three = 3,
    Four = 4,
    Five = 5,
    Six = 6,
    Seven = 7,
    Eight = 8,
    Nine = 9,
    Ten = 10,
    Jack = 10,
    Queen = 10,
    King = 10
}

export enum CardSuit {
    Hearts = 'Hearts',
    Diamonds = 'Diamonds',
    Clubs = 'Clubs',
    Spades = 'Spades'
}

export type CardAPIResponse = {
    success: boolean
    deck_id: string
    remaining: number
    shuffled: boolean
}