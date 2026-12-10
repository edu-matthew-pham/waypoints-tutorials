# Tutorial mode: the grid lights the next key of a song, and moves on when it is pressed. Needs grid.py and a grid
# with lights (KIND = "pimoroni"). Save as code.py to try it. Tried on a Pimoroni RGB Keypad Base, 11 Dec 2026 (lights only; it sends no notes yet).
#   blue: press this key    green flash: right    red flash: wrong key, try again
import time
from grid import Grid

KIND = "pimoroni"
SONG = [0, 0, 4, 4, 5, 5, 4]      # key numbers in order (with lesson 5's C major SCALE: Twinkle, Twinkle)

keys = Grid(KIND)
BLUE, GREEN, RED, OFF = (0, 0, 255), (0, 255, 0), (255, 0, 0), (0, 0, 0)


def flash(k, colour):
    keys.light(k, colour)
    time.sleep(0.15)
    keys.light(k, OFF)


step = 0
keys.light(SONG[step], BLUE)
while True:
    for k, pressed in keys.events():
        if not pressed:
            continue
        if k == SONG[step]:
            flash(k, GREEN)
            step = (step + 1) % len(SONG)          # back to the start after the last note
            if step == 0:
                print("Song done! Again from the start.")
        else:
            flash(k, RED)
        keys.light(SONG[step], BLUE)
