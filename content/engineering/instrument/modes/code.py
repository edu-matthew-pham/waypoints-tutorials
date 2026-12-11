# Modes: an instrument with two modes, "play" and "key" (the next pad chooses the key). Pad 15, the mode pad,
# switches between them.
# Display only: these regions are read and ordered on the page, not run.

# region: loop
while True:
    event = keys.events.get()
    if event:
        k = event.key_number
        if k == MODE_PAD:
            if event.pressed:
                mode = "key" if mode == "play" else "play"
        elif mode == "play":
            if event.pressed:
                playing[k] = KEY + SCALE[k]
                midi.send(NoteOn(playing[k], 100))
            elif k in playing:
                midi.send(NoteOff(playing.pop(k), 0))
        elif mode == "key":
            if event.pressed:
                KEY = 48 + k
                mode = "play"
# endregion

# region: sam
while True:
    event = keys.events.get()
    if event:
        k = event.key_number
        if k == MODE_PAD:
            mode = "key" if mode == "play" else "play"
        elif mode == "play":
            if event.pressed:
                playing[k] = KEY + SCALE[k]
                midi.send(NoteOn(playing[k], 100))
            elif k in playing:
                midi.send(NoteOff(playing.pop(k), 0))
        elif mode == "key":
            KEY = 48 + k
            mode = "play"
# endregion
