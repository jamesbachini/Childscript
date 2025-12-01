<?php
if (isset($_GET['u'])) {
	$raw = $_GET['u'];
	$clean = preg_replace("/[^a-zA-Z0-9]/","",$_GET['u']);
	if (preg_match("/index/i", $clean) || preg_match("/mobile/i", $clean) || strlen($clean) > 6) { echo 'File format error'; exit; }

	$dir = '/var/www/vhosts/childscript.com/httpdocs/code/';
	$code = file_get_contents($dir.$clean.'.cs');
	
	$myFile = $clean.".html";
	$fullFile = $dir.$myFile;
	$html = '<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Childscript.com</title>
<meta name="description" content="Experiment and learn childscript using the interactive whiteboard. Write childscript code in the left box and it will execute and display in the right box when you click load">
<script src="http://childscript.com/childscript.js" ></script>
<script type="childscript">
'.$code.'
</script>
<style>
html, body{ font-family: Arial, sans-serif; font-size:15px; color:black; font-weight:400; height:100%; }
a{ text-decoration:none; outline:none; font-size:14px; }
h1{ font-size:34px; font-weight:400; letter-spacing:6px; line-height:1.2; margin: 20px; 0px; }
</style>
</head>
<body>
</body>
</html>';

if (isset($_GET['txt'])) {
	$myFile = $clean.".txt";
	$fullFile = $dir.$myFile;
	$html = str_replace("\n\n", "\r\n", $code);
}
				
	
$fh = fopen($fullFile, 'w') or die("can't open file");
fwrite($fh, $html);
fclose($fh);


//Add below to download the text file created
$filename = $myFile; //name of the file
$filepath = $fullFile; //location of the file. I have put $file since your file is create on the same folder where this script is
header("Cache-control: private");
header("Content-type: application/force-download");
header("Content-transfer-encoding: binary\n");
header("Content-disposition: attachment; filename=\"$filename\"");
header("Content-Length: ".filesize($filepath));
readfile($filepath);
exit;
}
?>