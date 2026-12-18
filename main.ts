// Hra D: Valerian a tři případy v bludišti - REFERENČNÍ ŘEŠENÍ
// Cíl: Valerian projde bludiště, sebere všechny stopy, přečte poznámky svědků a pak dojde k východu a uzavře případ.
// Tři případy po sobě. Každý má vlastní bludiště, vlastní stopy a vlastní závěr.
namespace SpriteKind {
    export const Message = SpriteKind.create()
    export const Exit = SpriteKind.create()
}

let valerian: Sprite = null
let caseNumber = 0
let cluesNeeded = 0
let clueTexts: string[] = []
let noteTexts: string[] = []
let notesRead = 0
let closing = ""
let floorTile: Image = null
let exitHintUntil = 0

// Prepares one case: which maze, how many clues, what the clues and the witnesses say
function startCase(n: number) {
    sprites.destroyAllSpritesOfKind(SpriteKind.Message)
    sprites.destroyAllSpritesOfKind(SpriteKind.Exit)
    ajtacka.resetClues()
    notesRead = 0
    if (n == 1) {
        tiles.setCurrentTilemap(tilemap`maze_d1`)
        floorTile = assets.tile`maze_floor`
        cluesNeeded = 4
        clueTexts = ["Škrábanec nad pravým kolem.", "Promáčklina pod kufrem.", "Nálepka hrdinů ze Zootropolis.", "SPZ je jiná než v hlášení. Zloděj ji vyměnil."]
        noteTexts = ["Švestka z policie: Auto bylo naposledy vidět uprostřed čtverce na mapě.", "Poznámka: Tři garáže vedle sebe, a v žádné nikdo neparkuje."]
        closing = "Modré Porsche je nalezené. SPZ je jiná, ale škrábanec, promáčklina i nálepka ho prozradily."
        game.splash("Případ 1", "Ukradené Porsche")
    } else if (n == 2) {
        tiles.setCurrentTilemap(tilemap`maze_d2`)
        floorTile = assets.tile`office_floor`
        cluesNeeded = 5
        clueTexts = ["Všechny příspěvky vyšly přesně v 10:00.", "Text je bez chyb, ale Fox je dyslektik. To nepsal on.", "Na zvoncích je jediné samotné mužské jméno: Kryštof Kopecký.", "V sobotu zámečníci nepracují.", "Klíč je zasunutý mezi cihlami na ulici."]
        noteTexts = ["Paní Drábová: Pana Kopeckého jsem neviděla už tři týdny.", "Poznámka: Zámečník u bytu měl papíry s logem new ID."]
        closing = "Fox94 nikam neodjel. Zprávy za něj psal někdo jiný. Víme, kde ho hledat."
        game.splash("Případ 2", "Ztracený hráč Fox94")
    } else {
        tiles.setCurrentTilemap(tilemap`maze_d3`)
        floorTile = assets.tile`lab_floor`
        cluesNeeded = 4
        clueTexts = ["Na prahu leží balíček se zaheslovaným paměťovým diskem.", "Vzkaz: Do rukou Valeriana Drakea. Julie Haklová.", "Heslo je přezdívka, kterou Julie říkala dceři.", "Na disku jsou dvě složky: Sofie a new ID."]
        noteTexts = ["Ben: Disk je zašifrovaný. Bez hesla se dovnitř nedostaneme.", "Sofie: Maminka mi říkala Sofátor."]
        closing = "Heslo je Sofátor. Disk se otevřel."
        game.splash("Případ 3", "Disk na prahu")
    }
    let start = tiles.getTilesByType(assets.tile`marker_start`)[0]
    tiles.placeOnTile(valerian, start)
    tiles.setTileAt(start, floorTile)
    for (let loc of tiles.getTilesByType(assets.tile`marker_clue`)) {
        ajtacka.addClue(loc, ClueBehavior.Glowing)
        tiles.setTileAt(loc, floorTile)
    }
    for (let loc of tiles.getTilesByType(assets.tile`marker_message`)) {
        let note = sprites.create(assets.image`cipher_message`, SpriteKind.Message)
        tiles.placeOnTile(note, loc)
        tiles.setTileAt(loc, floorTile)
    }
    for (let loc of tiles.getTilesByType(assets.tile`marker_exit`)) {
        let portal = sprites.create(assets.image`exit_portal`, SpriteKind.Exit)
        tiles.placeOnTile(portal, loc)
        tiles.setTileAt(loc, floorTile)
    }
}

// Every clue says what it is. The text is chosen by how many clues Valerian already has
ajtacka.onClueFound(function () {
    ajtacka.showDialog(DetectiveHero.Valerian, clueTexts[ajtacka.cluesFoundCount() - 1])
    if (ajtacka.hasEnoughClues(cluesNeeded)) {
        ajtacka.showDialog(DetectiveHero.Valerian, "To je všechno. Teď k východu a případ uzavřu.")
    }
})

// Witness notes: a hint, each one only once
sprites.onOverlap(SpriteKind.Player, SpriteKind.Message, function (player, note) {
    note.destroy()
    if (notesRead < noteTexts.length) {
        ajtacka.showDialog(DetectiveHero.Valerian, noteTexts[notesRead])
    }
    notesRead += 1
})

// The exit closes the case, but only when every clue is found
sprites.onOverlap(SpriteKind.Player, SpriteKind.Exit, function (player, portal) {
    if (ajtacka.hasEnoughClues(cluesNeeded)) {
        ajtacka.showDialog(DetectiveHero.Valerian, closing)
        if (caseNumber == 3) {
            game.setGameOverMessage(true, "Všechny tři případy jsou vyřešené!")
            game.gameOver(true)
        } else {
            caseNumber += 1
            startCase(caseNumber)
        }
    } else if (game.runtime() > exitHintUntil) {
        exitHintUntil = game.runtime() + 2500
        valerian.sayText("Ještě chybí stopy: " + (cluesNeeded - ajtacka.cluesFoundCount()), 1500, false)
    }
})

scene.setBackgroundColor(15)
valerian = ajtacka.createDetective(DetectiveHero.Valerian, DetectiveLook.TopDown)
controller.moveSprite(valerian, 70, 70)
scene.cameraFollowSprite(valerian)
caseNumber = 1
startCase(caseNumber)
ajtacka.showDialog(DetectiveHero.Valerian, "Tři případy, žádný podřízený a šéf pořád ve vlaku. Do práce.")
