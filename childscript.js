cS = function() {}

// Clean string up ready for insertion into HTML
cS.parseString = function(csString) {
	csString = csString.split("'").join(' [\singlequote/] ');
	if (csString.indexOf('$') > -1) {
		csWords = csString.split('$');
		for ( var csWordRef in csWords ) {
			if (csString.charAt(0) !== '$' && csWordRef == 0) { continue; } // skip first block if not starting with $
			csBlockLength = csWords[csWordRef].length;
			var csVariable = '$';
			for ( var csI = 0; csI < csBlockLength; csI++ ) {
				if (/^[a-zA-Z0-9.\[\]]/.test(csWords[csWordRef].charAt(csI)) == true) {
					csVariable += csWords[csWordRef].charAt(csI);
				} else {
					csString = csString.split(csVariable).join("' + " + csVariable.replace('$','') + " + '");
					continue;
				}
				if (csI == csBlockLength -1) { // needed in case string ends with variable
					csString = csString.split(csVariable).join("' + " + csVariable.replace('$','') + " + '");
				}
			}
		}
	}
	if (/^\d+$/.test(csString) == true && csString.length > 0) {
		//alert(csString);
		//csString = "'" + csString + "'";
	} else {
		csString = "'" + csString + "'";
	}
	csString = csString.replace(/'' \+ | \+ ''/g, '');
	csString = csString.split(' [\singlequote/] ').join("\\'");
	//console.log('L.'+csString);
	return csString;
}

// takes csString and returns either 10px from 10 or 10% from 10% or 10px auto from 10 auto, used for multiple css functions
cS.addPx = function(csString) {
	if (csString.indexOf('$') > -1) {
		return csString.replace('$','') + " + 'px'";
	}
	if (/^[\d\s]+$/.test(csString)) {
		if (csString.indexOf(' ') > -1) {
			csSplit = csString.split(' ');
			csString = '';
			for ( var i = 0; i < csSplit.length; i++ ) {
				if (/[0-9]/.test(csSplit[i]) == true) {
					csString += csSplit[i] + 'px ';
				} else {
					csString += csSplit[i] + ' ';
				}
			}
			csString = csString.trim();
		} else {
			csString += 'px';
		}
		return "'" + csString + "'";
	} else {
		return "'" + csString + "'";
	}
}

// animation function to scroll down/up to a certain pixel
cS.scrollTo = function(csPixel) {
	if (typeof document.scrollingElement !== 'undefined') { 
		csDocElement = document.scrollingElement;
		cS.browserScroll = function(csPixelHeight) { document.scrollingElement.scrollTop = csPixelHeight; }
	} else {
		csDocElement = document.documentElement;
		cS.browserScroll = function(csPixelHeight) { document.documentElement.scrollTop = csPixelHeight; }
	}
	var perTick = ((csPixel - csDocElement.scrollTop) / 15);
	if (perTick <= 0 && perTick >= -20) { perTick = -20; } else if (perTick >= 0 && perTick <= 20) { perTick = 20; }
	setTimeout(function() {
		var preScrollHeight = csDocElement.scrollTop;
		var csToMove = csDocElement.scrollTop + perTick;
		cS.browserScroll(csToMove);
		if (perTick >= 0) {
		if (csDocElement.scrollTop >= csPixel || csDocElement.scrollTop == preScrollHeight) { cS.browserScroll(csPixel); return; }
		} else {
		if (csDocElement.scrollTop <= csPixel || csDocElement.scrollTop == preScrollHeight) { cS.browserScroll(csPixel); return; }
		}
		cS.scrollTo(csPixel);
	}, 10);
}

//Fisher Yates Shuffle Array
cS.arrayShuffle = function(csArray) {
    var csCounter = csArray.length, csTemp, csIndex;
    while (csCounter > 0) {
        csIndex = Math.floor(Math.random() * csCounter);
        csCounter--;
        csTemp = csArray[csCounter];
        csArray[csCounter] = csArray[csIndex];
        csArray[csIndex] = csTemp;
    }
    return csArray;
}

// Ajax Commands
cS.ajaxGet = function(csUrl) {
	var csXhr = window.ActiveXObject ? new ActiveXObject("Microsoft.XMLHTTP") : new XMLHttpRequest();
	csXhr.open('GET', csUrl, false);
	csXhr.send(null);
	csAjaxCode = csXhr.responseText;
	csXhr = null;
	return csAjaxCode;
}
cS.ajaxPost = function(csUrl,csQuery) {
	var csXhr = window.ActiveXObject ? new ActiveXObject("Microsoft.XMLHTTP") : new XMLHttpRequest();
	csXhr.open('POST', csUrl, false);
	csXhr.setRequestHeader("Content-type","application/x-www-form-urlencoded");
	csXhr.send(csQuery);
	csAjaxCode = csXhr.responseText;
	csXhr = null;
	return csAjaxCode;
}

// get URL ?q=searchterm
cS.getUrlParams = function() {
    qs = document.location.search.split("+").join(" ");
    var params = {},tokens,re = /[?&]?([^=]+)=([^&]*)/g;
    while (tokens = re.exec(qs)) {
        params[decodeURIComponent(tokens[1])] = decodeURIComponent(tokens[2]);
    }
    return params;
}

// generate password
cS.genPassword = function() {
	var chars = ['0','1','2','3','4','5','6','7','8','9','a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z','A','B','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z'];
	chars = cS.arrayShuffle(chars);
	var randPass = chars.join('').slice(0,10);
	return randPass;
}

// check if two div id's are touching/overlapping
cS.touching = function(csAid, csBid) {
	if (!!document.getElementById(csAid) && !!document.getElementById(csBid)) {
		csAel = document.getElementById(csAid);
		csBel = document.getElementById(csBid);
		csArect = csAel.getBoundingClientRect();
		csBrect = csBel.getBoundingClientRect();
        return !(((csArect.top + csAel.height) < (csBrect.top)) || (csArect.top > (csBrect.top + csBel.height)) || ((csArect.left + csAel.width) < csBrect.left) || (csArect.left > (csBrect.left + csBel.width)));
    }
}

cS.keyCodes = { backspace:8,tab:9,enter:13,shift:16,ctrl:17,alt:18,pause:19,capslock:20,escape:27,spacebar:32,pageup:33,pagedown:34,end:35,home:36,leftarrow:37,uparrow:38,rightarrow:39,downarrow:40,insert:45,delete:46,0:48,1:49,2:50,3:51,4:52,5:53,6:54,7:55,8:56,9:57,a:65,b:66,c:67,d:68,e:69,f:70,g:71,h:72,i:73,j:74,k:75,l:76,m:77,n:78,o:79,p:80,q:81,r:82,s:83,t:84,u:85,v:86,w:87,x:88,y:89,z:90,leftwindowkey:91,rightwindowkey:92,selectkey:93,numpad0:96,numpad1:97,numpad2:98,numpad3:99,numpad4:100,numpad5:101,numpad6:102,numpad7:103,numpad8:104,numpad9:105,multiply:106,add:107,subtract:109,decimalpoint:110,divide:111,f1:112,f2:113,f3:114,f4:115,f5:116,f6:117,f7:118,f8:119,f9:120,f10:121,f11:122,f12:123,numlock:144,scrolllock:145,semicolon:186,equalsign:187,comma:188,dash:189,period:190,forwardslash:191,graveaccent:192,openbracket:219,backslash:220,closebraket:221,singlequote:222,space:32,left:37,up:38,right:39,down:40 };


cS.fadeIn = function(csEl) {
  csEl.style.opacity = 0;
  var csLast = +new Date();
  var csTick = function() {
    csEl.style.opacity = +csEl.style.opacity + (new Date() - csLast) / 800;
    csLast = +new Date();
    if (+csEl.style.opacity < 1) {
      (window.requestAnimationFrame && requestAnimationFrame(csTick)) || setTimeout(csTick, 16)
    }
  };
  csTick();
}

cS.fadeOut = function(csEl) {
  csEl.style.opacity = 1;
  var csLast = +new Date();
  var csTick = function() {
    csEl.style.opacity -= 0.05;
    csLast = +new Date();
    if (+csEl.style.opacity > 0) {
      (window.requestAnimationFrame && requestAnimationFrame(csTick)) || setTimeout(csTick, 16)
    }
  };
  csTick();
}

cS.multiLine = function(f) { 
	return f.toString().replace(/^[^\/]+\/\*!?/, '').replace(/\*\/[^\/]+$/, ''); 
}

cS.conditions = function(csString) {
	var csCondition = '(1 == 1) {'; //default
	
	if (/ equals | does not equal | contains | does not contain | is greater than | is more than | > | is less than | < /.test(csString) == true) {
		csSplit = csString.split(/ equals | does not equal | contains | does not contain | is greater than | is more than | > | is less than | < /);
		csObj = csSplit[0].replace(/^\$/g, '');
		csVal = csSplit[1].replace(' {','');
		csValparsed = cS.parseString(csVal);
	}
	
	if (csString.indexOf(' equals ') > -1) { 
		csCondition = "(" + csObj + " == " + csValparsed + ") {\n";
	} else if (csString.indexOf(' does not equal ') > -1) {
		csCondition = "(" + csObj + " !== " + csValparsed + ") {\n";
	} else if (csString.indexOf(' contains ') > -1) {
		csCondition = "(" + csObj + ".indexOf(" + csValparsed + ") > -1) {\n";
	} else if (csString.indexOf(' does not contain ') > -1) {
		csCondition = "(" + csObj + ".indexOf(" + csValparsed + ") == -1) {\n";
	} else if (/ is greater than | is more than | > /.test(csString) == true) {
		csCondition = "(" + csObj + " > " + csVal + ") {\n";
	} else if (/ is less than | < /.test(csString) == true) {
		csCondition = "(" + csObj + " < " + csVal + ") {\n";
	} else if (csString.indexOf(' exists') > -1) {
		csSplit = csString.split(' exists');
		csObj = csSplit[0].replace(/^\$/g, '');
		csCondition = "(typeof " + csObj + " !== 'undefined') {\n";
	} else if (csString.slice(0,4) == 'msie' || csString.slice(0,16) == 'internetexplorer' || csString.slice(0,17) == 'internet explorer') {
		csCondition = "(/MSIE|Trident/.test(navigator.userAgent)){\n";
	} else if (csString.slice(0,7) == 'firefox') {
		csCondition = "(/Firefox/.test(navigator.userAgent)){\n";
	} else if (csString.slice(0,6) == 'chrome') {
		csCondition = "(/Chrome/.test(navigator.userAgent)){\n";
	} else if (csString.slice(0,6) == 'safari') {
		csCondition = "(/Safari/.test(navigator.userAgent)){\n";
	} else if (csString.slice(0,4) == 'ipad') {
		csCondition = "(/iPad/.test(navigator.userAgent)){\n";
	} else if (csString.slice(0,6) == 'iphone') {
		csCondition = "(/iPhone/.test(navigator.userAgent)){\n";
	} else if (csString.slice(0,7) == 'android') {
		csCondition = "(/Android/.test(navigator.userAgent)){\n";
	} else if (csString.slice(0,6) == 'mobile') {
		csCondition = "(/Mobile/.test(navigator.userAgent)){\n";
	} else if (csString.slice(0,4) == 'key ') {
		csKey = csString.replace('key ','').replace(' {','').replace(' ','');
		csKeyCode = cS.keyCodes[csKey];
		csCondition = "(key == " + csKeyCode + "){ csKeyEvent.preventDefault(); \n";
	} else if (/ is touching | touching /.test(csString) == true) {
		csSplit = csString.split(/ is touching | touching /);
		csObj = csSplit[0].replace('#','');
		csVal = csSplit[1].replace('#','').replace(' {','');
		csCondition = "(cS.touching('" + csObj + "','" + csVal + "')) {\n";
	}
	return csCondition;
}
cS.debug = function(csNewCode,csError) {
	if (typeof alert !== 'undefined') {
		alert(csNewCode);
	}
}

cS.load = function() {
	var scripts = document.getElementsByTagName('script');
    var sLength = scripts.length;
    while (sLength--) {
        var script = scripts[sLength],
            type = script.type,
			scriptType = 'childscript',
            csCode = script.innerHTML;
        if (scriptType.test ? scriptType.test(type) : type === scriptType) {
            if (script.src) { csCode = cS.ajaxGet(script.src); } //remote scripts
		cS.run(csCode);
		}
	}
}

cS.execute = function(parsed) {
	if (typeof window !== 'undefined') {
	// Execute parsed script in global context.
	var csScript = document.createElement('script');
	try {
		csScript.appendChild( document.createTextNode(parsed) );
		document.body.appendChild(csScript);
	} catch(csError) {
		csScript.text = parsed;
		document.getElementsByTagName('head')[0].appendChild(csScript);
	}
	if (csScript.parentNode) { csScript.parentNode.removeChild(csScript); }
	} else {
		eval(parsed);
	}
};

cS.run = function(csCode) {
	csNewCode = "";
	if (typeof target == 'undefined') { 
		if (typeof document == 'undefined') { 
		} else {
		csNewCode += "csE = document.body;\n";
		var csTargets = ["document.body"];
		}
	} else {
		csNewCode +="csE = " + target + ";\n";
		var csTargets = [target];
	}
	csClose = 0;
	functionCount = 0;
	objectCount = 0;
	objectAlias = [];
	
	// Check for comments // not http://
	
	//  '&lt\;
	var csRegExp = new RegExp('\r?\n');
	csLines = csCode.split('&nbsp;').join(' ').split('\\;').join('[\semicolon/]').split(csRegExp);
	csCode = '';
	for ( var csLineRef in csLines ) {
		csLine = csLines[csLineRef].trim();
		var csRegExp = new RegExp('[a-zA-Z0-9;,. ?!$£&\'@#\t\s\n]//');
		if (csRegExp.test(csLine)) {
			csSplit = csLine.split(csRegExp);
			csCode += csSplit[0].trim() + "\n";
		} else {
			csCode += csLine.trim() + "\n";
		}
	}
	
	var csRegExp = new RegExp(';|\r?\n');
	csLines = csCode.split(csRegExp);
	for ( var csLineRef in csLines ) {
		csLine = csLines[csLineRef].trim().split('[\semicolon/]').join(';');

	
		// Replace commands with spaces for basic commands
		if (csLine.slice(0,7) == 'else if' && csLine.indexOf("(") == -1) { csLine = csLine.replace('else if', 'elseif'); }
		if (csLine.slice(0,9) == '} else if' && csLine.indexOf("(") == -1) { csLine = csLine.replace('} else if', 'elseif'); }
		if (csLine.slice(0,6) == '} elseif' && csLine.indexOf("(") == -1) { csLine = csLine.replace('} elseif', 'elseif'); }
		if (csLine.slice(0,8) == 'new line' && csLine.indexOf("(") == -1) { csLine = csLine.replace('new line', 'csNewLine'); }
		if (csLine.slice(0,13) == 'set attribute' && csLine.indexOf("(") == -1) { csLine = csLine.replace('set attribute', 'setattribute'); }
		if (csLine.slice(0,9) == 'list item' && csLine.indexOf("(") == -1) { csLine = csLine.replace('set attribute', 'setattribute'); }
		if (csLine.slice(0,9) == 'get value' && csLine.indexOf("(") == -1) { csLine = csLine.replace('get value', 'getvalue'); }
		if (csLine.slice(0,9) == 'set value' && csLine.indexOf("(") == -1) { csLine = csLine.replace('set value', 'setvalue'); }
		if (csLine.slice(0,8) == 'get html' && csLine.indexOf("(") == -1) { csLine = csLine.replace('get html', 'gethtml'); }
		if (csLine.slice(0,8) == 'set html' && csLine.indexOf("(") == -1) { csLine = csLine.replace('set html', 'sethtml'); }
		if (csLine.slice(0,12) == 'no underline' && csLine.indexOf("(") == -1) { csLine = csLine.replace('no underline', 'nounderline'); }
		if (csLine.slice(0,6) == 'colour' && csLine.indexOf("(") == -1) { csLine = csLine.replace('colour', 'color'); }
		if (csLine.slice(0,9) == 'font size' && csLine.indexOf("(") == -1) { csLine = csLine.replace('font size', 'fontsize'); }
		
		
		csWords = csLine.split(" ");
		csFunction = csWords[0].toLowerCase(); ;
		csWords.splice(0,1);
		csString = csWords.join(" ").trim();
		csNewLine = '';

		// Common usage
		if (csString.indexOf(' ') > -1) {
			csSplit = csString.split(' ');
			csObj = csSplit.splice(0,1).join('').replace(/^\$/, '').replace(/^#/, '');
			csVal = csSplit.join(' ');
		} else {
			csObj = csString.replace(/^\$/, '').replace(/^#/, '');
			csVal = '';
		}
		csValParsed = cS.parseString(csVal);
		csPx = cS.addPx(csString);
		
		// Core
		if (csFunction == 'type') {
			csNewLine = "csE.innerHTML += " + cS.parseString(csString) + " + '<br>';\n";
		} else if (csFunction == 'write') {
			csNewLine = "csE.innerHTML += " + cS.parseString(csString) + ";\n";
		} else if (csFunction == 'if' && csLine.indexOf("(") == -1) {
			csNewLine = 'if ' + cS.conditions(csString);
		} else if (csFunction == 'elseif' && csLine.indexOf("(") == -1) {
			csNewLine = '} else if ' + cS.conditions(csString);
		} else if (csFunction == 'while' && csLine.indexOf("(") == -1) {
			csNewLine = 'while ' + cS.conditions(csString);	
		} else if (csFunction == 'end') {
			csNewLine = "}\n";
		} else if (csFunction == 'else') {
			csNewLine = "} else {\n";
		} else if (csFunction == 'function' && csLine.indexOf("(") == -1) {
			csString = csString.replace(' {','');
			if (csString.indexOf(' ') > -1) {
				csSplit = csString.split(' ');
				csObj = csSplit[0];
				csVal = csSplit[1].replace(/^\$/g, '');
			} else {
				csObj = csString; csVal = '';
			}
			csNewLine = csObj + " = function(" + csVal + ") {\n";
		} else if (csFunction == 'return') {
			csNewLine = "return " + csString.replace(/^\$/g, '') + ";\n";
		} else if (csFunction == 'start') {
			if (csString.indexOf(' ') > -1) {
				csSplit = csString.split(' ');
				csObj = csSplit[0];
				csVarRec = csSplit[1].replace(/^\$/g, '');
				if (typeof csSplit[2] !== 'undefined') {
					csVarSen = csSplit[2].replace(/^\$/g, '');
				} else {
					csVarSen = '';
				}
			} else {
				csObj = csString; csVarRec = 'csFuncReturn'; csVarSen = '';
			}
			csNewLine = csVarRec + " = " + csObj + "(" + csVarSen + ");\n";
		} else if (csFunction == 'do') {
			n = csString.substr(0, csString.indexOf(' '));
			csNewLine = "for ( var n = 0; n < " + n + "; n++ ) {\n"
		} else if (csFunction == 'image') {
			objectCount ++;
			if (csString.slice(0,1) == '$') {
				csNewLine = "csE.innerHTML += '<img id=\"object" + objectCount + "\" src=\"' + " + csString.replace(/^\$/g, '') + " + '\" />';\n";
			} else {
				csNewLine = "csE.innerHTML += '<img id=\"object" + objectCount + "\" src=\"" + csString + "\" />';\n";
			}
		} else if (csFunction == 'video') {
			objectCount ++;
			if (csString.indexOf(' ') > -1) {
				csSplit = csString.split(' ');
				csObj = csSplit[0];
				if (/vimeo/i.test(csObj) == true) {
					csVal = csSplit[csSplit.length - 1];
					csNewLine = "csE.innerHTML += '<iframe id=\"object" + objectCount + "\" width=\"420\" height=\"315\" src=\"https://player.vimeo.com/video/" + csVal + "\" frameborder=\"0\"></iframe>';\n";
				} else {
					csVal = csSplit[csSplit.length - 1];
					csNewLine = "csE.innerHTML += '<iframe id=\"object" + objectCount + "\" width=\"420\" height=\"315\" src=\"http://www.youtube.com/embed/" + csVal + "\"></iframe>';\n";
				} 
			} else {
				csNewLine = "csE.innerHTML += '<iframe id=\"object" + objectCount + "\" width=\"420\" height=\"315\" src=\"http://www.youtube.com/embed/" + csString + "\"></iframe>';\n";
			}
		} else if (csFunction == 'visit') {
			if (csObj == 'new') {
				csNewLine = "window.open(" + csValParsed + ",'_blank');\n";
			} else {
				csNewLine = "document.location.href = '" + csString + "';\n";
			}
		} else if (csFunction == 'clear') {
			csNewLine = "csE.innerHTML = '';\n";
		} else if (csFunction == 'target') {
			if (csClose == 1) {
				csNewLine = "}\n";
				csClose = 0;
			} else {
				csNewLine = "";
			}
			// check for tag addition :
			if (csString.indexOf(':') > -1) {
				csSplit = csString.split(':');
				csString = csSplit[0];
				csAddition = csSplit[1];
			} else {
				csAddition = false;
			}
			if (csString.slice(0,1) == '#') {
				csId = csString.replace('#','');
				csNewLine += "csE = document.getElementById('" + csId +"');\n";
				csTarget = "document.getElementById('" + csId +"')";
			} else if (csString.slice(0,1) == '.') {
				csId = csString.replace('.','');
				csNewLine += "var csNodes = document.getElementsByClassName('" + csId +"'); csNodeCount = csNodes.length; csNodeCount = csNodes.length; while (csNodeCount--) { csE = csNodes[csNodeCount];\n";
				csClose = 1;
			} else if (csString.slice(0,1) == '$') {
				csNewLine += "csE = document.getElementById(" + csObj +");\n";
				csTarget = "document.getElementById('" + csObj +"')";
			} else if (csString == 'document') {
				csNewLine += "csE = document;\n";
				csTarget = "document";
			} else if (csString == 'body') {
				csNewLine += "csE = document.body;\n";
				csTarget = "document.body";
			} else if (csString == 'parent') {
				csNewLine += "csE = csE.parentElement;\n";
				csTarget = "csE.parentElement";
			} else if (csString == 'image') {
				csNewLine += "csE = csE.getElementsByTagName('img')[csE.getElementsByTagName('img').length -1];\n";
				csTarget = "csE.getElementsByTagName('img')[csE.getElementsByTagName('img').length -1]";
			} else if (csString == 'object') {
				csNewLine += "csE = document.getElementById('object" + objectCount +"');\n";
				csTarget = "csE = document.getElementById('object" + objectCount +"')";
			} else if (csString == 'last') {
				csNewLine += "csE = " + csTargets[csTargets.length - 2] + ";\n";
				csTarget = csTargets[csTargets.length - 2];
			} else if (csString == 'penultimate') {
				csNewLine += "csE = " + csTargets[csTargets.length - 3] + ";\n";
				csTarget = csTargets[csTargets.length - 3];
			} else if (csString == 'reset') {
				csNewLine += "csE = " + csTargets[0] + ";\n";
				csTarget = csTargets[0];
			} else { //try id by default
				csNewLine += "csE = document.getElementById('" + csString +"');\n";
				csTarget = "document.getElementById('" + csString +"')";
			}
			if (csAddition !== false) {
				if (csAddition == 'a') {
					csNewLine += "var csNodes2 = csE.getElementsByTagName('a'); csNode2Count = csNodes2.length; csNode2Count = csNodes2.length; while (csNode2Count--) { csE = csNodes2[csNode2Count];\n";
					csClose = 1;
				}
			}
			csTargets.push(csTarget);
		} else if (csFunction == 'alert') {
			csNewLine = "alert(" + cS.parseString(csString) + ");\n";
		} else if (csFunction == 'ask') {
			csNewLine = csObj + " = prompt(" + csValParsed + ");\n";
		} else if (csFunction == 'confirm') {
			csNewLine = "if (confirm('" + csString.replace(' {','') + "')) {\n";
		} else if (csFunction == 'onclick' || csFunction == 'onmouseclick') {
			csNewLine = "csE.onclick = function() {\n";
		} else if (csFunction == 'onmouseover' || csFunction == 'onhover') {
			csNewLine = "csE.onmouseover = function() {\n";
		} else if (csFunction == 'onmouseout') {
			csNewLine = "csE.onmouseout = function() {\n";
		} else if (csFunction == 'onfocus') {
			csNewLine = "csE.onfocus = function() {\n";
		
		} else if (csFunction == 'onkeydown') {
			csNewLine = "document.onkeydown = function(csKeyEvent) { var key = csKeyEvent.keyCode || csKeyEvent.which;\n";
		} else if (csFunction == 'onkeyup') {
			csNewLine = "document.onkeyup = function(csKeyEvent) { var key = csKeyEvent.keyCode || csKeyEvent.which;\n";
		} else if (csFunction == 'onkeypress') {
			csNewLine = "document.onkeypress = function(csKeyEvent) { var key = csKeyEvent.keyCode || csKeyEvent.which;\n";
		
		} else if (csFunction == 'onscroll') {
			csNewLine = "window.onscroll = function() {\n";

		} else if (csFunction == 'set') {
			if (csVal.slice(0,1) == '[') {
				csNewLine = csObj + " = " + csVal + ";\n";
			} else {
				csNewLine = csObj + " = " + csValParsed + ";\n";
			}
		} else if (csFunction == 'setattribute') {
			csNewLine = "csE.setAttribute('" + csObj + "'," + csValParsed + ");\n";
		} else if (csFunction == 'debug') {
			window.csDebug = 1;
			csNewLine = "window.csDebug = 1;\n";
			
		// HTML
		} else if (csFunction == 'title') {
			csNewLine = "csE.innerHTML += '<h1 id=\"title\">' + " + cS.parseString(csString) + " + '</h1>';\n";
		} else if (csFunction == 'newline') {
			csNewLine = "csE.innerHTML += '<br>';\n";
		} else if (csFunction == 'hr' || csFunction == 'horizontalrule') {
			csNewLine = "csE.innerHTML += '<hr>';\n";
		
		} else if (csFunction == 'italic') {
			csNewLine = "csE.innerHTML += '<i>' + " + cS.parseString(csString) + " + '</i>';\n";
		} else if (csFunction == 'bold') {
			csNewLine = "csE.innerHTML += '<b>' + " + cS.parseString(csString) + " + '</b>';\n";
		} else if (csFunction == 'link') {
			objectCount ++;
			if (csString.indexOf(' ') > -1) {
				csSplit = csString.split(' ');
				csObj = csSplit[csSplit.length - 1]; //url
				csVal = csString.replace(csObj,''); //name
			} else {
				csVal = csString;
				csObj = csString;
			}
			csNewLine = "csE.innerHTML += '<a href=" + '"' + csObj + '"' +" id=\"object" + objectCount + "\">" + csVal + "</a>';\n";
		} else if (csFunction == 'place') {
			if (csString.slice(0,3) == 'div' || csString.slice(0,3) == 'box') {
				csId = csString.replace('div ','').replace('box ','').replace('#','');
				csNewLine = "var newdiv = document.createElement('div'); newdiv.setAttribute('id','" + csId + "'); csE.appendChild(newdiv); csE = document.getElementById('" + csId +"');\n";
			}
		} else if (csFunction == 'list') {
			csNewLine = "csE.innerHTML += '<ul><li>' + " + cS.parseString(csString) + " + '</li></ul>'\n";
		} else if (csFunction == 'listitem') {
			csNewLine = "csE.innerHTML += '<li>' + " + cS.parseString(csString) + " + '</li>'\n";
		} else if (csFunction == 'button') {
			functionCount ++;
			objectCount ++;
			csNewLine = "csE.innerHTML += '<button type=\"button\" id=\"object" + objectCount + "\" onclick=\"csFunction" + functionCount + "();\">' + " + cS.parseString(csString) + " + '</button>';\n";
			csNewLine += 'csFunction' + functionCount + ' = function() {' + "\n";
		} else if (csFunction == 'getvalue') {
			csString = csString.replace(/^\$/g, '');
			csNewLine = csString + " = " + "csE.value;\n";
		} else if (csFunction == 'setvalue') {
			csNewLine = "csE.value = " + cS.parseString(csString) + ";\n";
		} else if (csFunction == 'gethtml') {
			csString = csString.replace(/^\$/g, '');
			csNewLine = csString + " = " + "csE.innerHTML;\n";
		} else if (csFunction == 'sethtml') {
			csNewLine = "csE.innerHTML = " + cS.parseString(csString) + ";\n";
		} else if (csFunction == 'formfield') {
			csNewLine = "csE.innerHTML += '<input type=\"" + csObj + "\" name=\"" + csVal.replace(/^\$|^#/g, '') + "\" id=\"" + csVal.replace(/^\$|^#/g, '') + "\">';\n";
		
		// CSS
		} else if (csFunction == 'css') {
			csNewLine = "csE.style.cssText += " + cS.parseString(csString) + ";\n";
		} else if (csFunction == 'background') {
			csBkgs = 'beach,beanstalk,birds,blackboard,bluesmoke,canyon,castles,church,city,cityview,class,clouds,concert,desert,doorway,downtown,earth,farm,fire,flowers,golf,greendots,haunted,hill,island,jungle,lake,library,london,moon,mountains,newyork,ocean,pad,paris,park,path,picnic,playground,radar,room,sea,seafront,snow,space,sunrise,sunset,traintracks,warp,wave,windmills,woods,';
			if (csTargets[csTargets.length - 1] == 'document.body') { csCCF = ' center center fixed'; } else { csCCF = ''; }
			if (/png$|jpg$|gif$/i.test(csString) == true && csString.indexOf(' ') == -1) {
				csNewLine = "csE.style.background = 'url(" + csString + ") no-repeat"+csCCF+"'; csE.style.backgroundSize = 'cover';\n";
			} else if (csBkgs.indexOf(csString+',') > -1) {
				csNewLine = "csE.style.background = 'url(http://childscript.com/background/" + csString + ".jpg) no-repeat"+csCCF+"'; csE.style.backgroundSize = 'cover';\n";
			} else {
				csNewLine = "csE.style.background = '" + csString + "';\n";
			}
		} else if (csFunction == 'backgroundsize') {
			csNewLine = "csE.style.backgroundSize = '" + csString + "';\n";
		} else if (csFunction == 'color') {
			csNewLine = "csE.style.color = '" + csString + "';\n";
		} else if (csFunction == 'opacity') {
			csNewLine = "csE.style.opacity = '" + csString + "';\n";
		} else if (csFunction == 'border') {
			if (csString.length <= 6) {
				csNewLine = "csE.style.border = 'solid " + csString + "px #000000';\n";
			} else {
				csNewLine = "csE.style.border = '" + csString + "';\n";
			}
		} else if (csFunction == 'borderradius') {
			csNewLine = "csE.style.borderRadius = " + csPx + ";\n";
		} else if (csFunction == 'font') {
			csNewLine = "csE.style.fontFamily = '" + csString + ", sans-serif';\n";
		} else if (csFunction == 'fontsize') {
			csNewLine = "csE.style.fontSize = " + csPx + ";\n";
		} else if (csFunction == 'fontweight') {
			csNewLine = "csE.style.fontWeight = '" + csString + "';\n";
		} else if (csFunction == 'underline') {
			csNewLine = "csE.style.textDecoration = 'underline';\n";
		} else if (csFunction == 'nounderline') {
			csNewLine = "csE.style.textDecoration = 'none';\n";
		} else if (csFunction == 'zindex') {
			csNewLine = "csE.style.zIndex = '" + csString + "';\n";
		} else if (csFunction == 'lineheight') {
			csNewLine = "csE.style.lineHeight = " + csPx + ";\n";
		} else if (csFunction == 'float') {
			if (csString == 'center' || csString == 'centre') {
				csNewLine = "csE.style.marginLeft = 'auto'; csE.style.marginRight = 'auto'; csE.style.textAlign = 'center';\n";
			} else if (csString == 'clear') {
				csNewLine = "csE.style.clear = 'both';\n";
			} else {
				csNewLine = "csE.style.float = '" + csString + "';\n";
			}
		} else if (csFunction == 'addclass') {
			csNewLine = "csE.className = " + "csE.className += ' " + csString + "';\n";
		} else if (csFunction == 'removeclass') {
			csNewLine = "csE.className = " + "csE.className.replace('" + csString + "','');\n";
		} else if (csFunction == 'display') {
			csNewLine = "csE.style.display = '" + csString + "';\n";
		} else if (csFunction == 'toggle') {
			csNewLine = "csE.style.display = csE.style.display === 'none' ? '' : 'none';\n";
		} else if (csFunction == 'position') {
			csNewLine = "csE.style.position = '" + csString + "';\n";
		} else if (csFunction == 'height') {
			csNewLine = "csE.style.height = " + csPx + ";\n";
		} else if (csFunction == 'width') {
			csNewLine = "csE.style.width = " + csPx + ";\n";
		} else if (csFunction == 'maxwidth') {
			csNewLine = "csE.style.maxWidth = " + csPx + ";\n";
		} else if (csFunction == 'minwidth') {
			csNewLine = "csE.style.minWidth = " + csPx + ";\n";
		} else if (csFunction == 'minheight') {
			csNewLine = "csE.style.minHeight = " + csPx + ";\n";
		} else if (csFunction == 'maxheight') {
			csNewLine = "csE.style.maxHeight = " + csPx + ";\n";
		} else if (csFunction == 'textalign') {
			csNewLine = "csE.style.textAlign = '" + csString.replace('centre','center') + "';\n";
		} else if (csFunction == 'rotate') {
			if (csString.indexOf('$') > -1) { csString = "' + " + csString.replace('$','') + " + '"; }
			csNewLine = "csE.style.transform = 'rotate(" + csString + "deg)';\n";
		} else if (csFunction == 'margin') {
			csDistance = csString.replace('right ','').replace('left ','').replace('top ','').replace('bottom ','');
			csPx = cS.addPx(csDistance);
			if (csString.slice(0,5) == 'right') {
				csNewLine = "csE.style.marginRight = " + csPx + ";\n";
			} else if (csString.slice(0,4) == 'left') {
				csNewLine = "csE.style.marginLeft = " + csPx + ";\n";
			} else if (csString.slice(0,3) == 'top') {
				csNewLine = "csE.style.marginTop = " + csPx + ";\n";
			} else if (csString.slice(0,6) == 'bottom') {
				csNewLine = "csE.style.marginBottom = " + csPx + ";\n";
			} else {
				csNewLine = "csE.style.margin = " + csPx + ";\n";
			}
		} else if (csFunction == 'padding') {
			csDistance = csString.replace('right ','').replace('left ','').replace('top ','').replace('bottom ','');
			csPx = cS.addPx(csDistance);
			if (csString.slice(0,5) == 'right') {
				csNewLine = "csE.style.paddingRight = " + csPx + ";\n";
			} else if (csString.slice(0,4) == 'left') {
				csNewLine = "csE.style.paddingLeft = " + csPx + ";\n";
			} else if (csString.slice(0,3) == 'top') {
				csNewLine = "csE.style.paddingTop = " + csPx + ";\n";
			} else if (csString.slice(0,6) == 'bottom') {
				csNewLine = "csE.style.paddingBottom = " + csPx + ";\n";
			} else {
				csNewLine = "csE.style.padding = " + csPx + ";\n";
			}
		} else if (csFunction == 'left') {
			csNewLine = "csE.style.left = " + csPx + ";\n";
		} else if (csFunction == 'right') {
			csNewLine = "csE.style.right = " + csPx + ";\n";
		} else if (csFunction == 'top') {
			csNewLine = "csE.style.top = " + csPx + ";\n";
		} else if (csFunction == 'bottom') {
			csNewLine = "csE.style.bottom = " + csPx + ";\n";
		} else if (csFunction == 'focus') {
			csNewLine = "csE.focus();\n";
		} else if (csFunction == 'unfocus' || csFunction == 'blur') {
			csNewLine = "csE.blur();\n";

		// Record
		} else if (csFunction == 'record') {
			csNewLine = "setTimeout(function() { \n";
		} else if (csFunction == 'repeat') {
			csNewLine = "setInterval(function() { \n";
		} else if (csFunction == 'play') {
			if (!csString) { csString = 1; }
			csNewLine = "}, " + csString + " * 1000);\n";

		// Draw
		} else if (csFunction == 'draw') {
			csArt = csString.replace('a ','');
			csNewLine = "csE.innerHTML += '<img id=\"" + csArt + "\" src=" + '"http://childscript.com/art/' + csArt + '.png"' +" />';\n";			
		} else if (csFunction == 'move') {
			csNewLine = "document.getElementById('" + csObj + "').style.float = '" + csVal + "';\n";
		} else if (csFunction == 'remove') {
			if (csString.length > 2) {
				csNewLine = "csElement = document.getElementById(" + csString.replace('#','') + "); csElement.parentElement.removeChild(csElement);\n";
			} else {
				csNewLine = "csE.parentElement.removeChild(csE);\n";
			}
		// String Functions
		} else if (csFunction == 'setstring') {
			csNewLine = csObj + " = " + csVal + ";\n";
		} else if (csFunction == 'replace') {
			csSplit = csString.split(' ');
			csObj = csSplit.splice(0,1).join('').replace(/^\$/g, '');
			csVal1 = cS.parseString(csSplit.splice(0,1).join(''));
			csVal2 = cS.parseString(csSplit.join(' '));
			csNewLine = csObj + " = " + csObj + ".split(" + csVal1 + ").join(" + csVal2 + ");\n";
		} else if (csFunction == 'trim') {
			csNewLine = csObj + " = " + csObj + ".trim();\n";
		} else if (csFunction == 'split') {
			csSplit = csString.split(' ');
			csObj = csSplit.splice(0,1).join('').replace(/^\$/g, '');
			csVar = csSplit.splice(0,1).join('').replace(/^\$/g, '');
			csVal = cS.parseString(csSplit.join(' '));
			csNewLine = csObj + " = " + csVar + ".split(" + csVal + ");\n";
		} else if (csFunction == 'join') {
			csSplit = csString.split(' ');
			csObj = csSplit.splice(0,1).join('').replace(/^\$/g, '');
			csVar = csSplit.splice(0,1).join('').replace(/^\$/g, '');
			csVal = cS.parseString(csSplit.join(' '));
			csNewLine = csObj + " = " + csVar + ".join(" + csVal + ");\n";
		
		// Array Functions
		} else if (csFunction == 'shuffle') {
			csNewLine = csString + " = cS.arrayShuffle(" + csString + ");\n";
		} else if (csFunction == 'randomvalue') {
			csNewLine = csVal.replace(/^\$/g, '') + " = " + csObj + "[Math.floor(Math.random()*" + csObj + ".length)];\n";
		} else if (csFunction == 'push') {
			csNewLine = csObj + ".push(" + csValParsed + ");\n";
		} else if (csFunction == 'pop') {
			csNewLine = csVal.replace(/^\$/g, '') + " = " + csObj + ".pop();\n";
		} else if (csFunction == 'foreach') {
			csString = csString.replace(' {','');
			csString = csString.replace(' as','');		
			csSplit = csString.split(' ');
			csObj = csSplit[0];
			csVal = csSplit[1].replace(/^\$/g, '');
			csNewLine = "for (var csCount in " + csObj + ") { " + csVal + " = " + csObj + "[csCount];\n";
		} else if (csFunction == 'newarray') {
			csNewLine = csString.replace(/\$/g, '') + " = [];\n";
		} else if (csFunction == 'arraylength') {
			csNewLine = csVal.replace(/^\$/g, '') + " = " + csObj + ".length;\n";
		
		// Object Functions
		} else if (csFunction == 'newobject') {
			csNewLine = csString.replace(/\$/g, '') + " = {};\n";
		} else if (csFunction == 'objectlength') {
			csNewLine = csVal.replace(/^\$/g, '') + " = Object.keys(" + csObj + ").length;\n";
		
		// JSON
		} else if (csFunction == 'jsonencode') {
			csNewLine = csObj + " = JSON.stringify(" + csValParsed + ");\n";
		} else if (csFunction == 'jsondecode') {
			csNewLine = csObj + " = JSON.parse(" + csValParsed + ");\n";
		// Ajax Functions
		} else if (csFunction == 'ajaxget') {
			csNewLine = csObj + " = cS.ajaxGet(" + csValParsed + ");\n";
		} else if (csFunction == 'ajaxpost') {
			csSplit = csString.split(' ');
			csObj = csSplit.splice(0,1).join('').replace(/^\$/g, '');
			csUrlparsed = cS.parseString(csSplit.splice(0,1).join(''));
			csValparsed = cS.parseString(csSplit.join(' '));
			csNewLine = csObj + " = cS.ajaxPost(" + csUrlparsed + "," + csValparsed + ");\n";

		// Local Storage
		} else if (csFunction == 'setcookie') {
			csNewLine = "localStorage.setItem('" + csObj + "'," + csValParsed + ");\n";
		} else if (csFunction == 'getcookie') {
			csNewLine = csObj + " = localStorage." + csVal.replace(/^\$/g, '') + ";\n";

		// Misc
		} else if (csFunction == 'randomnumber') {
			csNewLine = csObj + " = Math.floor(Math.random() * " + csVal + " + 1);\n";
		} else if (csFunction == 'geturlparams') {
			csNewLine = csObj + " = cS.getUrlParams();\n";		
		} else if (csFunction == 'password') {
			csNewLine = csObj + " = cS.genPassword();\n";
		} else if (csFunction == 'date') {
			csNewLine = csObj + " = new Date().toDateString();\n";
		} else if (csFunction == 'scroll') {
			if (csString.replace('to ','') == 'top') {
				csNewLine = "var csPixelHeight = 0;\n";
			} else if (csString.replace('to ','') == 'bottom') {
				csNewLine = "var csPixelHeight = " + csDocElement + ".scrollHeight;\n";
			} else {
				csNewLine = "var csPixelHeight = document.getElementById('" + csString.replace('to ','').replace('#','') + "').offsetTop;\n";
			}
			csNewLine += "cS.scrollTo(csPixelHeight);\n";
		} else if (csFunction == 'fadein') {
			csNewLine = "cS.fadeIn(csE);\n";
		} else if (csFunction == 'fadeout') {
			csNewLine = "cS.fadeOut(csE);\n";
		} else if (csFunction == 'log') {
			csNewLine = "console.log(" + cS.parseString(csString) + ");\n";
		} else if (csFunction == 'flash' || csFunction == 'blink') {
			csUniq = Math.floor(Math.random() * 99999 + 1);
			csNewLine = "csE" + csUniq + " = csE; setInterval(function(){ csE" + csUniq + ".style.display = csE" + csUniq + ".style.display === 'none' ? '' : 'none'; }, 1000);\n";
		} else if (csFunction == 'dance') {
			csUniq = Math.floor(Math.random() * 99999 + 1);
			csNewLine = "csE" + csUniq + " = csE; setInterval(function(){ csE" + csUniq + " = " + csTarget + "; " + "csE" + csUniq + ".style.transform = 'rotate(' + Math.floor(Math.random() * 90 -45) + 'deg)'; }, 100);\n";
		} else if (csFunction == 'calculate') {
			csNewLine = csObj + " = eval(" + csValParsed + ");\n";
		} else if (csFunction == 'add') {
			csNewLine = csObj + " += " + csVal.replace(/^\$/g, '') + ";\n";
		} else if (csFunction == 'minus') {
			csNewLine = csObj + " -= " + csVal.replace(/^\$/g, '') + ";\n";	
			
		// ********* New ********* //
		

			

		// need to update if and elseif
		// change remove function help not remove car anymore

		// to be implimented from logo
		//} else if (csFunction == 'setposition' || csFunction == 'setpos') {
		//} else if (csFunction == 'getposition' || csFunction == 'getpos') {
		//} else if (csFunction == 'setx') {
		//} else if (csFunction == 'sety') {
		//} else if (csFunction == 'forward') {
		//} else if (csFunction == 'back') {
		//} else if (csFunction == 'home') {
		//} else if (csFunction == 'pendown') {
		//} else if (csFunction == 'penup') {
		//} else if (csFunction == 'pencolor' || csFunction == 'pencolour') {
		
		
		
		




		
		// Else default to JS
		} else {
			if (csCode.indexOf(csLine + ';') > -1 && csLine.length > 1) {
				csNewLine = csLine + ";\n";
			} else {
				if (csLine !== '') {
					csNewLine = csLine + "\n";
				}
			}
		}
		csNewCode += csNewLine;
	}
	if (csClose == 1) {	csNewCode += "}\n"; }
	//csDbug = 1;
	try {
		cS.execute(csNewCode);
		if (typeof csDebug !== 'undefined') { cS.debug(csNewCode, 'No Error Generated.'); }
	} catch(csError) {
		cS.debug(csNewCode,csError);
    }
}
if (typeof document !== 'undefined') {
	document.onreadystatechange = function () {
		if (document.readyState == "complete") {
			cS.load();
		}
	}
}