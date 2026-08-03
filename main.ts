tiles.setCurrentTilemap(tilemap`level1`)
let mySprite = sprites.create(img`
    . . . . f f f f f f f . . . . . 
    . . . f f 8 8 8 8 8 f f . . . . 
    . . . f 8 8 8 8 8 8 8 f . . . . 
    . . . f 8 d d d d d 8 f . . . . 
    . . . f 8 d f d f d 8 f . . . . 
    . . . f 8 d d d d d 8 f . . . . 
    . . . f f d f f f d f f . . . . 
    . . f f f d d d d d f f f . . . 
    . . f d d 1 1 1 1 1 d d f . . . 
    . . f d d 1 1 1 1 1 d d f . . . 
    . . f d d 1 1 1 1 1 d d f . . . 
    . . f d d 1 1 1 1 1 d d f . . . 
    . . f d d 1 1 1 1 1 d d f . . . 
    . . f d d 1 1 1 1 1 d d f . . . 
    . . f f f 8 8 f 8 8 f f f . . . 
    . . . . f 8 8 f 8 8 f . . . . . 
    `, SpriteKind.Player)
controller.moveSprite(mySprite)
scene.cameraFollowSprite(mySprite)
music.play(music.createSong(hex`0078000408020200001c00010a006400f401640000040000000000000000000000000005000004660000000400012c04000800012908000c00012c0c001000012910001400012c14001800012918001c00012c1c002000012920002400012c24002800012928002c000325292c2c00300002252c3000340002252c340038000325292c38003c0001293c004000012905001c000f0a006400f4010a00000400000000000000000000000000000000021a002c003000012930003400012938003c0002252c3c00400002252c`), music.PlaybackMode.LoopingInBackground)
tiles.placeOnRandomTile(mySprite, sprites.dungeon.collectibleInsignia)
