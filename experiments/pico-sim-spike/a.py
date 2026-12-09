import time
n=0
while True:
    print("MARK-A", n, time.monotonic())
    n+=1
    time.sleep(0.2)
