<?php
require_once "db.php";

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $fullname = mysqli_real_escape_string($conn, $_POST['fullname']);
    $email    = mysqli_real_escape_string($conn, $_POST['email']);
    $message  = mysqli_real_escape_string($conn, $_POST['message']);

    // Basic validation
    if (empty($fullname) || empty($email) || empty($message)) {
        echo "All required fields must be filled.";
        exit;
    }

    $sql = "INSERT INTO contacts (fullname, email, message)
            VALUES ('$fullname', '$email', '$message')";

    if (mysqli_query($conn, $sql)) {
        header("Location: thank-you.html");
        exit;
    } else {
        echo "Error: " . mysqli_error($conn);
    }
}
?>