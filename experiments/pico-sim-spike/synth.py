import time
time.sleep(0.5)
import synthio
print("1 import synthio")
synth = synthio.Synthesizer(sample_rate=22050)
synth.press(60)
print("2 synth made, note pressed", synth.pressed)
import audiopwmio, board
audio = audiopwmio.PWMAudioOut(left_channel=board.GP18, right_channel=board.GP19)
print("3 PWMAudioOut made")
audio.play(synth)
print("4 playing")
time.sleep(0.3)
print("5 slept")
