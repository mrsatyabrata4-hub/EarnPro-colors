<?php
define('DB_SERVER', 'localhost');
define('DB_USERNAME', 'vvawngmm_colortrading');
define('DB_PASSWORD', 'vvawngmm_colortrading');
define('DB_NAME', 'vvawngmm_colortrading');

function getDBConnection() {
    $conn = new mysqli(DB_SERVER, DB_USERNAME, DB_PASSWORD, DB_NAME);

    if ($conn->connect_error) {
        die("Connection failed: " . $conn->connect_error);
    }
    return $conn;
}
?>
