background http://childscript.com/background/spacex.jpg
Title Can you help land the SpaceX rocket on the floating platform?
colour white

draw rocket
target rocket
rotate -45
set startheight 400
set startwidth 400
set startright 50
set starttop 200
height $startheight
width $startwidth
position absolute
right $startright
top $starttop

target reset

place div buttonbox
textalign center
width 200

button Move Up
  target rocket
  starttop = starttop - 10
  top $starttop
end

newline

button Move Left
  target rocket
  startright = startright + 10
  right $startright
end

button Move Right
  target rocket
  startright = startright - 10
  right $startright
end

newline

button Move Down
  target rocket
  starttop = starttop + 10
  top $starttop
end

repeat
  target rocket
  if startheight is greater than 70
    randomnumber $rotation 10
    rotation = rotation - 50
    rotate $rotation
    startheight = startheight -3
    startwidth = startwidth -3
    height $startheight
    width $startwidth
  else
    target buttonbox
    sethtml OK we have touched down! Thanks for your help.
  end
play 0.3

