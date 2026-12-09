# A button on a Raspberry Pi Pico in CircuitPython: one leg on GP2, the other on GND, with the Pico's own pull-up.
# Display only: these regions are read and ordered on the page, not run.

# region: read
import board
import digitalio
import time
button = digitalio.DigitalInOut(board.GP2)
button.switch_to_input(pull=digitalio.Pull.UP)
while True:
    print(button.value)
    time.sleep(0.1)
# endregion

# region: pressed
import board
import digitalio
button = digitalio.DigitalInOut(board.GP2)
button.switch_to_input(pull=digitalio.Pull.UP)
while True:
    if not button.value:
        print("pressed")
# endregion

# region: sam
import board
import digitalio
button = digitalio.DigitalInOut(board.GP2)
button.switch_to_input(pull=digitalio.Pull.UP)
while True:
    if button.value:
        print("pressed")
# endregion
