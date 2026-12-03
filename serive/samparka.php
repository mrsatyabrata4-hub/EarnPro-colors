<?php
	$conn = mysqli_connect('localhost', 'vvawngmm_colortrading', 'vvawngmm_colortrading', 'vvawngmm_colortrading');
	
	if (!$conn) {
		echo "Error: " . mysqli_connect_error();
		exit();
	}
	
	date_default_timezone_set("Asia/Kolkata"); 
?>