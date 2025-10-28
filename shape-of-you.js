// danjovi sheet music: https://danjovi.com/wp-content/uploads/2020/09/Ed-Sheeran-Shape-of-you-sheet-music.pdf
setcpm(85 / 4); // use 92/4 when targetting 92 bpm at 4/4
note(`<
[~@2 ~ ~/2 a2/2]
[e e*2 e/2 e]
[e*2 e e e*2]
[e e a/2 g g/2]
[g@2 ~@2]
>`)
  .sound("gm_voice_oohs")
  .decay("<.2>")
  .sustain(0)
  .color("white")
  ._punchcard();
