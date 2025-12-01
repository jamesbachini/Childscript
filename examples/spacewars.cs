background black
place div gamescreen
width 680
height 380
background http://childscript.com/examples/spacewars_background.jpg
backgroundsize cover
write <img src="http://childscript.com/examples/spacewars_startscreen.jpg" id="startscreen" />
target #startscreen
width 100%
height 100%
onclick {
  start beginGame
}
function beginGame
target #startscreen
remove
target #gamescreen

set x 0
set y 100
set lives 3
set points 0

function newGame {
  set lives 3
  set points 0
}

place div scorebox
target #scorebox
float right
color black
background #004
color #FFF
padding 10
borderradius 5
opacity 0.5



function updateScore {
  target #scorebox
  clear
  write <strong>SPACEWARS</strong> Points: $points Lives: $lives
}
start updateScore

target #gamescreen
place div spritecontainer
write <img id="spaceship" src="http://childscript.com/examples/spacewars_spaceship.png" />
target #spaceship
position absolute
zindex 3
top 0
left 0
target #spritecontainer
position relative

function reposition {
  if $y is more than 300 {
    start crash
  }
  start updateScore
  target #spritecontainer
  top $y
  left $x
}

start reposition

target #gamescreen
onkeydown {
  if key up {
    minus y 10
    start reposition
	target #spaceship
	setattribute src http://childscript.com/examples/spacewars_spaceshipup.png
  }
  if key down {
    add y 10
    start reposition
	target #spaceship
	setattribute src http://childscript.com/examples/spacewars_spaceshipdown.png
  }
  if key right {
    add x 10
    start reposition
 }
  if key left {
    minus x 10
    start reposition
  }
  if key space bar {
    start shoot
  }
}
onkeyup {
  target #spaceship
  setattribute src http://childscript.com/examples/spacewars_spaceship.png
}


function crash {
  target #badguy
  remove
  target #spaceship
  setattribute src http://childscript.com/examples/spacewars_explosion.gif
  minus lives 1
  set x 0
  set y 100
  if lives equals 0 {
	alert GAME OVER - FINAL SCORE $points
    start newGame  
  } else {  
    alert Crash! -1 Life
  }
  start placeBadGuy
  start reposition
  setattribute src http://childscript.com/examples/spacewars_spaceship.png

}

function shoot {
  target #spritecontainer
  write <img id="lazer" src="http://childscript.com/examples/spacewars_lazer.png" />
  target #lazer
  position absolute
  top 30
  left 20
  zindex 1
  record
    target #lazer
    remove
  play 0.1
 
}

randomnumber $bady 300
set $badx 650
 
function placeBadGuy {
  target #gamescreen
  randomnumber $badguyref 5
  setstring badsrc 'src="http://childscript.com/examples/spacewars_badguy' + badguyref + '.png"'
  write <img id="badguy" $badsrc />
  target #badguy
  position relative
  randomnumber $bady 300
  set $badx 600
  top $bady
  left $badx
}
start placeBadGuy

function moveBadGuy {
  target #badguy
  if $points is greater than 1500 {
	minus $badx $badguyref //double speed
   }
   minus $badx $badguyref
  
  minus $badx $badguyref
  if $badx is less than 0 {
    remove
    start placeBadGuy
  } else {
    top $bady
    left $badx    
  }
  //check collission  
}

repeat
  start moveBadGuy
  if lazer is touching badguy {
      target #badguy
	  remove
	  start placeBadGuy
	  add points 50
	  start updateScore
  }
  if spaceship is touching badguy {
	  start crash
  }
play 0.02

end function beginGame