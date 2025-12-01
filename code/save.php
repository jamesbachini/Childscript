<?php
if (isset($_POST['code'])) {
	$raw = $_POST['code'];
	$code = json_decode($raw);
	$chars = array('0','1','2','3','4','5','6','7','8','9','a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z','A','B','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z');

	$randstring = $chars[array_rand($chars)].$chars[array_rand($chars)].$chars[array_rand($chars)].$chars[array_rand($chars)].$chars[array_rand($chars)];
	$dir = '/var/www/vhosts/childscript.com/httpdocs/code/';
	$myFile = $dir.$randstring.".cs";
	$fh = fopen($myFile, 'w') or die("can't open file");
	fwrite($fh, $code);
	fclose($fh);

	echo $randstring;
} else {
	echo 'Oops no code to save';
}
?>