## BlackJack Game Design
### Design Structure
 1. What does your game domain need from the card service that wont be done by the code itself ? List the operations in plain English.
- Get a new deck of cards
- Draw a card from the deck
- Shuffle the deck
- Get the value of a card

2. What would the ideal interface look like? (method names, inputs, outputs)

```javascript

export class Card {
    value: CardValue
    suit: CardSuit
}
export class Deck {
    cardList: Card[]
    getNewDeck(): void
    drawCard(): Card
    shuffleDeck(): void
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
    Jack = 11,
    Queen = 12,
    King = 13
}

export enum CardSuit {
    Hearts = 'Hearts',
    Diamonds = 'Diamonds',
    Clubs = 'Clubs',
    Spades = 'Spades'
}
``` 

3. Where is the boundary between "game logic" and "card fetching"?

Card fetching will be implemented in the `Card` Class itself, functions such as Getting Decks, drawing cards and shuffling the deck must be handled apart from the `Game logic`

`Game Logic` will be handled by the `Game Class`, this will implement all the Blackjacks rules, such as calculating player's hand, win / loss state, game state / dealer's hand

4. What could go wrong on the other side of that boundary?

- The card service might return an error when trying to get a new deck or draw a card, which could disrupt the game flow.
- The card service might return invalid data, such as a card with an incorrect value or suit
- The card service might be slow to respond, causing delays in the game.
- the card service might change the return format, which could break the game logic if it is not updated accordingly.

