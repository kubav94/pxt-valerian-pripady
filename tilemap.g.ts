// Auto-generated code. Do not edit.
namespace myTiles {
    //% fixedInstance jres blockIdentity=images._tile
    export const transparency16 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const maze_wall = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const maze_floor = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const marker_exit = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const marker_message = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const marker_start = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const marker_clue = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const office_wall = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const office_floor = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const lab_wall = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const lab_floor = image.ofBuffer(hex``);

    helpers._registerFactory("tilemap", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "maze_d1":return tiles.createTilemap(hex`0d000b000101010101010101010101010101050106020202020202020401010201010102010101010102010102010202020102020201020101020102010101020102010201010201020202010601020204010102010101020102010101010101020202020201020202020201010101010101010101010102010103020202060202020602020101010101010101010101010101`, img`
2222222222222
2.2.........2
2.222.22222.2
2.2...2...2.2
2.2.222.2.2.2
2.2...2.2...2
2.222.2.22222
2.....2.....2
22222222222.2
2...........2
2222222222222
`, [myTiles.transparency16, myTiles.maze_wall, myTiles.maze_floor, myTiles.marker_exit, myTiles.marker_message, myTiles.marker_start, myTiles.marker_clue], TileScale.Sixteen);
            case "maze_d2":return tiles.createTilemap(hex`0f000d00010101010101010101010101010101010501060202020201060202020401010201010102010201010101010201010202020202010201020202010201010101010101010201020102010201010202020202010202020102010201010201020102010101010102010201010401020102020602020102020201010201020101010101020101010201010201020202020201020203010201010201010101010201010101010201010602020206010202020202020201010101010101010101010101010101`, img`
222222222222222
2.2.....2.....2
2.222.2.22222.2
2.....2.2...2.2
2222222.2.2.2.2
2.....2...2.2.2
2.2.2.22222.2.2
2.2.2.....2...2
2.2.22222.222.2
2.2.....2...2.2
2.22222.22222.2
2.....2.......2
222222222222222
`, [myTiles.transparency16, myTiles.office_wall, myTiles.office_floor, myTiles.marker_exit, myTiles.marker_message, myTiles.marker_start, myTiles.marker_clue], TileScale.Sixteen);
            case "maze_d3":return tiles.createTilemap(hex`0f000d00010101010101010101010101010101010501020203010202020202020201010201020101010201010101010201010201020202020202020206010201010201010101010101010101010201010202020102020202020202010201010101020102010101010102010201010601020202010202020202010401010201010101010201010101010201010202020202010201060202020201010201010102010201010101010201010202060102020202020202020401010101010101010101010101010101`, img`
222222222222222
2.2...2.......2
2.2.222.22222.2
2.2.........2.2
2.22222222222.2
2...2.......2.2
222.2.22222.2.2
2.2...2.....2.2
2.22222.22222.2
2.....2.2.....2
2.222.2.22222.2
2...2.........2
222222222222222
`, [myTiles.transparency16, myTiles.lab_wall, myTiles.lab_floor, myTiles.marker_exit, myTiles.marker_message, myTiles.marker_start, myTiles.marker_clue], TileScale.Sixteen);
        }
        return null;
    })

    helpers._registerFactory("tile", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "transparency16":return transparency16;
            case "maze_wall":return maze_wall;
            case "maze_floor":return maze_floor;
            case "marker_exit":return marker_exit;
            case "marker_message":return marker_message;
            case "marker_start":return marker_start;
            case "marker_clue":return marker_clue;
            case "office_wall":return office_wall;
            case "office_floor":return office_floor;
            case "lab_wall":return lab_wall;
            case "lab_floor":return lab_floor;
        }
        return null;
    })

}
// Auto-generated code. Do not edit.
