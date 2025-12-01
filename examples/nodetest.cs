var request = require("request");

request({
  uri: "http://childscript.com/childscript.js",
}, function(error, response, body) {
 eval(body);
 
 var cscode = childScript.multiLine(function() {/*!
    
	// Start of ChildScript
	
    log Node.js works with childscript.js!
    set $x 2
    add $x 3
    if $x equals 5
      log The answer is $x
    end

    set $sentence Lucy Lou loves chocolate
    if $sentence contains loves 
      split $myarray $sentence loves
      set $name $myarray[0]
      trim $name
      log $name loves Node.js
    end
	
	// End of ChildScript
	
  */}); childScript.run(cscode);
});



