import board
import keypad

keys = keypad.KeyMatrix(
    row_pins=(board.GP2, board.GP3, board.GP4, board.GP5),
    column_pins=(board.GP6, board.GP7, board.GP8, board.GP9))

while True:
    event = keys.events.get()
    if event and event.pressed:
        print("key", event.key_number)
