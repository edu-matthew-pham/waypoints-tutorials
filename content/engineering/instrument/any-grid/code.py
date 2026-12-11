# One program, any grid: the instrument loop using grid.py. Display only: these regions are read and ordered on the
# page, not run.

# region: loop
while True:
    for k, pressed in keys.events():
        if pressed:
            note = KEY + SCALE[k]
            playing[k] = note
            midi.send(NoteOn(note, 100))
            keys.light(k, (0, 80, 255))
        elif k in playing:
            midi.send(NoteOff(playing.pop(k), 0))
            keys.light(k, (0, 0, 0))
# endregion

# region: sam
while True:
    for k in keys.events():
        note = KEY + SCALE[k]
        midi.send(NoteOn(note, 100))
# endregion
