

// generate a test game and play it
import { Game } from "./services/game"
import { ApiDeckProvider } from "./providers/ApiDeckProvider"

async function main() {
    const provider = new ApiDeckProvider()
    const game = new Game(provider)
    await game.startNewGame(100)
    console.log("Player Hand:", game.playerHand)
    console.log("Dealer Hand:", game.dealerHand)
    game.hit()
    console.log("Player Hand after hit:", game.playerHand)
    game.stand()
    console.log("Player Hand after stand:", game.playerHand)
    console.log("Dealer Hand after stand:", game.dealerHand)
}

main()