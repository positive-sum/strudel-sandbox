// bpm = beats per minute
// REPL: https://strudel.cc/
// https://strudel.cc/understand/cycles/
// Examples can be played one at a time by uncommenting their lines of code

/*
Example 1: 220 bpm
These sounds play at (110/1)*2 = 220 bpm
Comment the two lines below to play the other examples
*/
setcpm(110) // 110/1, global tempo is 110 cycles per minute with 1 beat per cycle
s("bd bd") // 1 sequence per cycle, 2 sounds per sequence, 1/2 beat per sound (or, 2 sounds per beat)

/*
Example 2: 110 bpm
These sounds play at (110/2)*2 = 110 bpm
Uncomment the two lines below to play this example
*/
// setcpm(110/2) // global tempo is 110 cycles per minute with 2 beats per cycle
// s("bd bd") // 1 sequence per cycle, 2 sounds per cycle, 1 beat per sound (or, 1 sound per beat)

/*
Example 3: 110 bpm
These sounds play at (110/4)*4 = 110 bpm
Uncomment the two lines below to play this example
*/
// setcpm(110/4) // global tempo is 110 cycles per minute with 4 beats per cycle
// s("bd sd bd rim, hh*8") // 1 sequence per cycle, 4 sounds per cycle, 1 beat per sound (or, 1 sound per beat)