import board


class Grid:
    def __init__(self, kind="matrix", rows=None, cols=None):
        self.kind = kind
        if kind == "matrix":
            import keypad
            self._km = keypad.KeyMatrix(
                row_pins=rows or (board.GP2, board.GP3, board.GP4, board.GP5),
                column_pins=cols or (board.GP6, board.GP7, board.GP8, board.GP9))
        elif kind == "pimoroni":
            from pmk import PMK
            from pmk.platform.rgbkeypadbase import RGBKeypadBase
            self._pmk = PMK(RGBKeypadBase())
            self._queue = []
            for key in self._pmk.keys:
                self._watch(key)
        else:
            raise ValueError('Grid: use "matrix" or "pimoroni"')

    # Pimoroni's library numbers keys from the bottom left, up each column (USB at the top).
    # These turn that into our numbering (row by row from the top left) and back.
    @staticmethod
    def _ours(n):
        return (3 - n % 4) * 4 + n // 4

    @staticmethod
    def _theirs(k):
        return (k % 4) * 4 + (3 - k // 4)

    def _watch(self, key):
        @self._pmk.on_press(key)
        def pressed(key):
            self._queue.append((self._ours(key.number), True))

        @self._pmk.on_release(key)
        def released(key):
            self._queue.append((self._ours(key.number), False))

    def events(self):
        """Every key that went down (True) or came up (False) since last time, as (key, pressed)."""
        if self.kind == "matrix":
            out = []
            while True:
                e = self._km.events.get()
                if not e:
                    return out
                out.append((e.key_number, e.pressed))
        self._pmk.update()
        out, self._queue = self._queue, []
        return out

    def light(self, k, colour):
        """Light key k (r, g, b from 0 to 255). Plain buttons have no lights, so this does nothing there."""
        if self.kind == "pimoroni":
            self._pmk.set_led(self._theirs(k), *colour)
