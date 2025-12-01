background http://blogs.msdn.com/cfs-filesystemfile.ashx/__key/communityserver-blogs-components-weblogfiles/00-00-01-10-92-metablogapi/4784.image_5F00_2030D56F.png

place div spritecontainer
draw spaceship
rotate 90
target #spritecontainer
position absolute

set x 0
set y 200
set lives 3
set points 0


place div scorebox
float right
color black
background yellow
padding 10

function updateScore {
  target #scorebox
  clear
  write Points: $score Lives: $lives
}
start updateScore

function reposition {
  // crash
  if y is more than 500 {
    start crash
  }
  start updateScore
  target #car
  top x
  left y
}

if keydown up {
  add x 10
  start reposition
}
if keydown down {
  minus x 10
  start reposition
}
if keydown right {
  add y 10
  start reposition
}
if keydown up {
  minus y 10
  start reposition
}

if keydown spacebar {
  start shoot
}

function crash {
  alert Crash!
  minus lives 1
  set x 0
  set y 200
  start reposition
}

function shoot {
  target #spritecontainer
  write <img id="shotanimation" src="http://childscript.com/examples/spacewars_bullet.gif" />
   record
    target #shotanimation
	remove
   play 2
}


function moverock {
  set rockx -100
  repeat
    if rockx equals 0 {
	  target #rockanimation
	  remove
	}
    if rockx equals -200 {
	  randomnumber rocky 400
      set rockx 800
      target reset
      write <img id="rockanimation" src="http://childscript.com/examples/spacewars_rock.gif" />
	}
	minus rockx 10
  play 0.1
}

  
  
  
  
  