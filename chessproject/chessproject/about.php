<?php
include "connection.php"
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>About</title>
    <link rel="stylesheet" href="about.css">
</head>
<body>
<?php
$sql = "SELECT name, nationality, date_of_birth, rating FROM chess_players";
$result = $con->query($sql);

if ($result->num_rows > 0) {
    echo "<table>
            <tr>
                <th>Name</th>
                <th>Nationality</th>
                <th>Date of Birth</th>
                <th>Rating</th>
            </tr>";
    // Output data of each row
    while($row = mysqli_fetch_array($result)) {
        echo "<tr>
                <td>" . htmlspecialchars($row["name"]) . "</td>
                <td>" . htmlspecialchars($row["nationality"]) . "</td>
                <td>" . htmlspecialchars($row["date_of_birth"]) . "</td>
                <td>" . htmlspecialchars($row["rating"]) . "</td>
              </tr>";
    }
    echo "</table>";
} else {
    echo "0 results";
}

$con->close();
?>
</body>
</html>