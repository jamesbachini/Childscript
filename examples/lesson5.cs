title My Google
formfield text #searchform
button Search
  target #searchform
  getvalue myvariable
  setstring mylink "https://google.com/#q="+myvariable
  visit new $mylink
end button

target reset
newline
link Advanced https://support.google.com/websearch/answer/2466433