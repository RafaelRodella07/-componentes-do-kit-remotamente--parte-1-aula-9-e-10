let distancia = 0
input.onButtonPressed(Button.A, function () {
    basic.showNumber(0)
})
basic.forever(function () {
    distancia = grove.measureInCentimeters(DigitalPin.P1)
    if (distancia < 10) {
        music.play(music.tonePlayable(262, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    } else {
        music.stopAllSounds()
    }
})
