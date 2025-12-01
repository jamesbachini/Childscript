title School Quiz - World War 1

background url(http://nhdthebattleofmidway.weebly.com/uploads/1/4/6/1/14618154/1353604811.jpg) no-repeat
backgroundsize cover

place div scorebox
float right
background yellow
padding 10
set score 0

function updateScore
  target #scorebox
  clear
  type $score / 10
  target reset
end function
start updateScore

place div questionbox
padding 30
borderradius 10
background grey
color white
type Question 1. What year did World War 1 begin?
button 1916
  start question2
end
button 1914
  score ++
  start updateScore
  start question2
end
button 1912
  start question2
end

function question2
  target questionbox
  clear
  type Question 2. Which Arch Duke was assaniated leading into the first world war?
  button Arch Duke Franz Ferdinand
    score ++
    start updateScore
    start question3
  end
  button Arch Duke Muse
    start question3
  end
end

function question3
  target questionbox
  clear
  type Question 3. After Germany invaded which country did Britain get involved in the war?
  button France
    start question4
  end
  button Poland
    start question4
  end
  button Belgium
    score ++
    start updateScore
    start question4
  end
end

function question4
  target questionbox
  clear
  type Question 4. At what time was peace declared after the war?
  button 4pm
    start question5
  end
  button 8pm
    start question5
  end
  button 11am
    score ++
    start updateScore
    start question5
  end
end

function question5
  target questionbox
  clear
  type Question 5. When did World War 1 end?
  button 1915
    start question6
  end
  button 1918
    score ++
    start updateScore
    start question6
  end
  button 1919
    start question6
  end
end


function question6
  target questionbox
  clear
  type Question 6. Which event brought America into the war?
  button The sinking of the Titanic
    start question7
  end
  button The sinking of RMS Lusitania
    score ++
    start updateScore
    start question7
  end
end


function question7
  target questionbox
  clear
  type Question 7. Which of the following countries was an allie of England during the first world war?
  button Serbia
    start question8
  end
  button Russia
    score ++
    start updateScore
    start question8
  end
end

function question8
  target questionbox
  clear
  type Question 8. During World War 1 which country was the first to use a flamethrower?
  button Germany
    score ++
    start updateScore
    start question9
  end
  button England
    start question9
  end
end


function question9
  target questionbox
  clear
  type Question 9. The stomache of which animal was used to build the zeplin aircrafts?
  button Pigs
    start question10
  end
  button Lambs
    start question10
  end
  button Cows
    score ++
    start updateScore
    start question10
  end
end

function question9
  target questionbox
  clear
  type Question 10. The Big Bertha tanks used in WW1 were named after Gustav Krups what?
  button Walking Stick
    start showresults
  end
  button Wife
    score ++
    start updateScore
    start showresults
  end
  button Sword
    start showresults
  end
end

function showresults
  alert Congratulations you scored $score / 10 :D
end
