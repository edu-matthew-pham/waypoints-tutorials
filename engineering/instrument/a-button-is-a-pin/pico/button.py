import board
import digitalio
import time

button = digitalio.DigitalInOut(board.GP2)
button.switch_to_input(pull=digitalio.Pull.UP)

while True:
    print(button.value)
    time.sleep(0.1)
