// cps = cycles per second
// REPL: https://strudel.cc/
// https://strudel.cc/understand/cycles/

setcps(0.5) // i dont trust the default is actually 0.5 cps like the doco says, so setting it explicitly
s("bd") // the kick repeats once every two seconds
// s("bd bd bd bd") // the kick repeats 4 times every 2 seconds, or 2 times every second
// s("bd hh bd hh") // this will *feel* slower