<?php
if ($_SERVER["REQUEST_METHOD"] === "POST") {
  $name = $_POST["name"];
  $email = $_POST["email"];
  $phone = $_POST["phone"];
  $service = $_POST["service"];
  $genre = $_POST["genre"];
  $desc = $_POST["message"];
  $pageType = $_POST["page_type"] ?? 'home';

  $isServicePage = $pageType === 'service';
  $isGenrePage = $pageType === 'genre';
  $isOtherPage = $pageType === 'home';


  if ($isServicePage) {
    $subject = "Services Details - Custom eBook Writing";
  } elseif ($isGenrePage) {
    $subject = "Genre Details - Custom eBook Writing";
  } else {
    $subject = "Requirement Details - Custom eBook Writing";
  }


  $message = "Name: $name\n";
  $message .= "Email: $email\n";
  $message .= "Phone: $phone\n";
  if (!empty($service)) $message .= "Service: $service\n";
  if (!empty($genre)) $message .= "Genre: $genre\n";
  if($isOtherPage){
     $message .= "Requirement Details: $desc\n"; 
  } else{
     $message .= "Message: $desc\n";
  }

  $to = "info@customebookwriting.com";
  $headers = "From: $email\r\n";
  $headers .= "Reply-To: $email\r\n";

  if (mail($to, $subject, $message, $headers)) {
    header("Location: thank-you");
    exit;
  } else {
    echo "Form send nahi hua. Error aya.";
  }
}
?>
