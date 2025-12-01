title TxtSpeak Translator
write Enter English:
formfield text #english
newline
button Translate to Txt
  target #english
  getvalue myvariable
  replace myvariable late l8
  replace myvariable tonight 2nite
  replace myvariable you u
  target #txtspeak
  setvalue $myvariable
end button
target reset
formfield text txtspeak
