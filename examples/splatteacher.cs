color white
title Splat The Teacher

background class
backgroundsize cover

place div classroom
width 600
height 400

// Code for score box
place div scorebox
float right
color black
background yellow
padding 10
set score 0
function updateScore
  target #scorebox
  clear
  type Score: $score
  target reset
end function

// Code for time box
target #classroom
place div timebox
float right
background green
padding 10
set timer 61
function updateTime
  timer --
  target #timebox
  clear
  type $timer seconds left...
  if $timer equals 0
    alert Game Over! You scored $score points!
    set timer 61
    set score 0
  end
end


target #classroom
draw teacher
target #teacher
onclick
  score++
  target #classroom
  css cursor:url(http://childscript.com/art/splat.png) 64 64,auto
end

function moveTeacher
  target #classroom
  css cursor:crosshair
  randomnumber x 330
  randomnumber y 230
  target #teacher
  position absolute
  margin left $x
  margin top $y
end


repeat
  start moveTeacher
  start updateScore
  start updateTime
play 1

