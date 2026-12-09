# synthio: a synthesizer on the Pico itself, out of the Maker Pi Pico base's audio jack (GP18 and GP19).
# Display only: these regions are read and ordered on the page, not run.

# region: setup
import board
import audiopwmio
import synthio
audio = audiopwmio.PWMAudioOut(board.GP18, right_channel=board.GP19)
synth = synthio.Synthesizer(sample_rate=22050)
audio.play(synth)
# endregion

# region: sam
while True:
    event = keys.events.get()
    if event:
        k = event.key_number
        hz = synthio.midi_to_hz(KEY + SCALE[k])
        if event.pressed:
            synth.press(synthio.Note(hz))
        else:
            synth.release(synthio.Note(hz))
# endregion
