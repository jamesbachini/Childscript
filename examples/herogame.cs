title The Hero Game
draw hero
draw monster
move monster right
ask $variable1 What is your name?
write $variable1 The Hero starts the journey and upon entering the woods comes across an ugly monster!
newline
write Attack monster or run away?
button Attack!
  move hero right
  target #monster
  remove
  target reset
  write You win +1 power points but hero is injured -1 health
  power = 1
  health = 9
  button Continue
    start step2
  end button
end button
button Run Away
  move hero center
  target monster
  remove
  target reset
  write You got away safe!
  power = 0
  health = 10
  button Continue
    start step2
  end button
end button

function step2
  clear
  draw hero
  draw potion
  write The hero finds a magic potion, do you want to drink the magic potion?
  newline
  button Drink
    write Oh no it's poison! -1 health
    button Continue
      start step3
    end button
  end button
  button Don't Drink
    write It smelt like poison anyway...
    button Continue
      start step3
    end button
  end buttton
end function

function step3
  clear
  title The Hero Game
  title The End!
end function
