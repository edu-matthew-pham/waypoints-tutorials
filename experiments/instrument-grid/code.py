# Test for grid.py: press keys and read their numbers in the serial monitor. On the Pimoroni base, a pressed key
# lights blue. Change KIND to "pimoroni" for the RGB Keypad Base, or "matrix" for the cheap 4x4 keypad.
# Expect key 0 at the top left and key 15 at the bottom right, with the USB at the top.
from grid import Grid

KIND = "pimoroni"

keys = Grid(KIND)
print("Grid ready:", KIND)
while True:
    for k, pressed in keys.events():
        print("key", k, "pressed" if pressed else "released")
        keys.light(k, (0, 0, 255) if pressed else (0, 0, 0))
