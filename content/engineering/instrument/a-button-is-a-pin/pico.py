# Starting programs for the Pico simulator ("Run your code here" on the midi board, and the No Pico? link).
# Each region is copied by the build to <lesson>/pico/<region>.py; each must match a program shown in lesson.md
# (npm run check-picosim).

# region: button
import board
import digitalio
import time

button = digitalio.DigitalInOut(board.GP2)
button.switch_to_input(pull=digitalio.Pull.UP)

while True:
    print(button.value)
    time.sleep(0.1)
# endregion
