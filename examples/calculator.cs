title Calculator
formfield text #input
button Calculate
  target #input
  getvalue $variable
  calculate $result $variable
  target #output
  setvalue $result
end button
target reset
formfield text #output