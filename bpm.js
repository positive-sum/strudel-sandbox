// bpm = beats per minute
// REPL: https://strudel.cc/
// https://strudel.cc/understand/cycles/
// Examples can be played one at a time by uncommenting their lines of code

// ### Cycles ####
// a cycle is a fixed unit of time (2 seconds by default)
// default cycles per second (cps) of 0.5
// 0.5*60 = 30 cycles per minute = 2 seconds

/* 
Example 0.0: 1 sound per cycle (30 bpm)

This single-sound sequence, 'bd', plays once every 2 seconds for a perceived
tempo of 30 bpm (using 1 drum kick as 1 beat)
*/
s('bd'); // 1 sequence per cycle, 1 sound per sequence (i.e. 1 sound spread across 1 cycle)

/*
Example 0.1: 4 sounds per cycle (120 bpm)

This longer sequence, 'bd bd bd bd', plays four times every 2 seconds for a
perceived tempo of 120 bpm (using 1 drum kick as 1 beat)
*/
// s('bd bd bd bd'); // 1 sequence per cycle, 4 sounds per sequence (i.e. 4 sounds spread across 1 cycle)

// ### Beats ####

// setcpm(bpm/bpc)
// target beats per minute over number of *perceived* beats per cycle

/*
Example 1: 220 bpm
These sounds play at (110/1)*2 = 220 bpm
Uncomment the two lines below to play this example
*/
// setcpm(110); // 110/1, global tempo is 110 cycles per minute with 1 beat per cycle
// s('bd bd'); // 1 sequence per cycle, 2 sounds per sequence, 1/2 beat per sound (or, 2 sounds per beat)

/*
Example 2: 110 bpm
These sounds play at (110/2)*2 = 110 bpm
Uncomment the two lines below to play this example
*/
// setcpm(110/2) // global tempo is 110 cycles per minute with 2 beats per cycle
// s("bd bd") // 1 sequence per cycle, 2 sounds per cycle, 1 beat per sound (or, 1 sound per beat)

/*
Example 3: 110 bpm
The first set of sounds, "bd sd bd rim", play at (110/4)*4 = 110 bpm
The second set of sounds, "hh*8", play at (110/4)*8 = 220 bpm (or, to think of
it differently, at "double-time", at double the "pulse" of the track)
Uncomment the two lines below to play this example
*/
// setcpm(110/4) // global tempo is 110 cycles per minute with 4 beats per cycle
// s("bd sd bd rim, hh*8") // 1 sequence per cycle, 4 sounds per cycle, 1 beat per sound (or, 1 sound per beat)
