<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>ChildScript Contact Us</title>
<meta name="description" content="Contact the ChildScript team to give us feedback or report bugs in the software. Let us know what you think and what we can do to improve the coding language">
<link href='https://fonts.googleapis.com/css?family=Open+Sans' rel='stylesheet' type='text/css'>
<script src="childscript.js"></script>
<script type="childscript">

</script>
<link rel="stylesheet" type="text/css" href="style.css">
</head>
<body>
<div class="container">
  <!-- section menu -->
  <section class="menu" id="aboutmenu">
    <div class="menu-content">
    <div class="logo">ChildScript.com</div>
      <ul id="menu">
        <li><a href="index.html">Home</a></li>
        <li><a href="documentation.html">Docs</a></li>
        <li><a href="whiteboard.html">Whiteboard</a></li>
      </ul>
    </div>
  </section>

  <!-- section contact -->
  <section class="contact" id="contact">
	  <div class="content">
		
      <h1>Contact</h1>
      <div style="width:400px; margin: 20px auto;">
        Contact us at the following address:<br>
        <img src="img/mcambridge.png" />
        <br><br>
        Childscript is a project funded by:<br><br>
        MCambridge Ltd<br>
        21 Nightingale Way<br>
        St Neots<br>
        Cambridgeshire<br>
        PE19 1UQ<br>
      </div>

	  </div>
  </section>
  
  <!-- section lessonspage -->
  <section class="lessonspage" id="lessonspage"></section>
  
<!-- Footer -->
    <section class="footer">
        <div class="logo">ChildScript</div>
        <div class="menu-footer">
          <a href="index.html#home">Home</a>
          <a href="index.html#menu">About</a>
          <a href="whiteboard.html?noads=1">Whiteboard</a>
          <a href="lessons.html">Lessons</a>
          <a href="index.html#documentation">Documentation</a>
		  <a href="lessonplans/ChildScriptQuickStartGuide.pdf">Quick Start Guide</a>
		  <a href="news.html">News</a>
		  <a href="contact.php">Contact</a>
		  <br /><br />
		  <i><a href="contact.php">We want your feedback, click here to report bugs or make suggestions</a></i>
        </div>
        <div class="copyright">© 2015-<span id="_this-year"></span> <script>document.getElementById('_this-year').innerHTML = new Date().getFullYear();</script>. All Rights Reserved</div>
    </section>     
	<div id="feedbackbutton"><a href="contact.php">Feedback</a></div>

</div>
<script>
  (function(i,s,o,g,r,a,m){i['GoogleAnalyticsObject']=r;i[r]=i[r]||function(){
  (i[r].q=i[r].q||[]).push(arguments)},i[r].l=1*new Date();a=s.createElement(o),
  m=s.getElementsByTagName(o)[0];a.async=1;a.src=g;m.parentNode.insertBefore(a,m)
  })(window,document,'script','//www.google-analytics.com/analytics.js','ga');

  ga('create', 'UA-48537439-8', 'auto');
  ga('send', 'pageview');

</script>
</body>
</html>