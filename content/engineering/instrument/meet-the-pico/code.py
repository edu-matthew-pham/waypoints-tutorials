# CircuitPython on a Raspberry Pi Pico. Display only: these regions are read and ordered on the page, not run.

# region: hello
import time

while True:
    print("hello")
    time.sleep(1)
# endregion

# region: blink
import board
import digitalio
import time
led = digitalio.DigitalInOut(board.LED)
led.direction = digitalio.Direction.OUTPUT
while True:
    led.value = True
    time.sleep(0.5)
    led.value = False
    time.sleep(0.5)
# endregion

# region: sam
import time
while True:
print("hello")
    time.sleep(1)
# endregion
