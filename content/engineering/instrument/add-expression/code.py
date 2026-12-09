# The joystick as expression: X (GP26) sends pitch bend, Y (GP27) sends control 1 (the mod wheel).
# Display only: these regions are read and ordered on the page, not run.

# region: send
    bend = max(0, min(16383, int(8192 + amount(x.value, cx) * 8191)))
    if abs(bend - last_bend) > 64 or (bend == 8192 and last_bend != 8192):
        midi.send(PitchBend(bend))
        last_bend = bend
    mod = int(abs(amount(y.value, cy)) * 127)
    if mod != last_mod:
        midi.send(ControlChange(1, mod))
        last_mod = mod
# endregion

# region: sam
while True:
    bend = int(8192 + amount(x.value, cx) * 8191)
    midi.send(PitchBend(bend))
    mod = int(abs(amount(y.value, cy)) * 127)
    midi.send(ControlChange(1, mod))
# endregion
