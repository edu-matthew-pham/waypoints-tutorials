# Starting programs for the Pico simulator ("Run your code here" on the midi board, and the No Pico? link).
# Each region is copied by the build to <lesson>/pico/<region>.py; each must match a program shown in lesson.md
# (npm run check-picosim).

# region: hello
import time

while True:
    print("hello")
    time.sleep(1)
# endregion
