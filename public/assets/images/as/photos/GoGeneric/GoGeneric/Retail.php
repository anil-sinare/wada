<?php include 'header.php';?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link href="assets/images/favicon/favicon.png" rel="icon">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.6.0/css/all.min.css" integrity="sha512-Kc323vGBEqzTmouAECnVceyQqyqdsSiqLQISBL29aUW4U/M7pSPA/gEUZQqv1cwx4OnYxTxve5UMg5GT6L4JJg==" crossorigin="anonymous" referrerpolicy="no-referrer" />
    <title>Document</title>
    <link rel="stylesheet"
     href="https://fonts.googleapis.com/css2?family=Quicksand:wght@400;500;600;700&amp;family=Roboto:wght@400;700&amp;display=swap">
     
     <link rel="stylesheet" href="../../../use.fontawesome.com/releases/v5.15.3/css/all.css">
  <link rel="stylesheet" href="assets/css/libraries.css">
   <link rel="stylesheet" href="assets/css/style.css">
   <style>
        /* Custom card style */
        .card {
            margin: 20px;
        }
        /* Adjust carousel image size */
        .carousel-item img {
            width: 100%;
            height: 300px;
            object-fit: cover;
        }

        #map {
      height: 500px;
      width: 100%;
    }
    .container {
      margin-top: 20px;
    }

    .container {
      margin-top: 50px;
    }
    .img-fluid {
      max-width: 100%;
      height: auto;
    }
    .btn-custom {
      background-color: #007bff;
      color: white;
    }
    </style>

</head>
<body>

<div class="container my-5">
        <div class="row align-items-center">
            <!-- Left Div with Image -->
            <div class="col-lg-6 col-md-12 text-center mb-4 mb-lg-0">
                <img src="assets/images/retail/download.jpeg" class="img-fluid rounded" alt="Sample Image">
            </div>
            <!-- Right Div with Text and Button -->
            <div class="col-lg-6 col-md-12 d-flex flex-column align-items-start justify-content-center">
                <h2 class="mb-3"> high-quality generic medicines</h2>
                <p class="">In medicine, the generic product development process follows a meticulous journey from ideation to market introduction. The initial stages involve identifying healthcare needs and conducting feasibility analyses to ensure both efficacy and cost-effectiveness. Collaborative efforts between medical experts, researchers, and pharmaceutical developers lead to the design and prototyping of <a href="#"> medications.</a></p>
                <p><b>Rigorous testing for safety and effectiveness ensues </b>, followed by regulatory compliance procedures. Marketing strategies tailored to the medical community and patients are devised, and post-launch support includes ongoing monitoring and potential adjustments based on patient outcomes and feedback. The process is a comprehensive endeavour, aiming to deliver accessible and high-quality pharmaceutical solutions to address healthcare challenges. </p>
                <button id="moreInfoBtn" class="btn btn-primary">Learn More</button>
            </div>
        </div>
    </div>

    <!--/2nd div-->

    <div class="container my-5 pt-5">
        <div class="row align-items-center">
           
            <!-- left Div with Text and Button -->
            <div class="col-lg-6 col-md-12 d-flex flex-column align-items-start justify-content-center">
                <h3 class="mb-3"> accessible to communities in both urban and rural areas</h3>
                <p class="">high-quality generic medicines are accessible to communities in both urban and rural areas.  <a href="#"> medications.</a></p>
                <p>Many customers appreciated the helpful and supportive staff, who also provided in-person guidance on what to buy and how to care for medications.The pharmacy offers home delivery of medicines, which is a convenient service for many customers. </p>
               <p>Basic healthcare is important for both rural and urban communities. However, there is often a shortage of qualified medical professionals in rural areas.</p>
                <button id="moreInfoBtn" class="btn btn-primary">Learn More</button>
            </div>
             <!-- right Div with Image -->
             <div class="col-lg-6 col-md-12 text-center mb-4 mb-lg-0">
                <img src="assets/images/retail/is12.jpg" class="img-fluid rounded" alt="Sample Image">
            </div>
        </div>
    </div>
   

    <!--/review-->
    <div class="container mb-5 p-5">
        <div class="card">
            <div class="card-body">
                <h5 class="card-title">Health is the foundation for everything in life. </h5>
                <p class="card-text">Healthy people are better able to reach their full potential. Generics and biosimilars help more people in more places live healthier and longer.</p>

                <!-- Carousel Start -->
                <div id="imageCarousel" class="carousel slide" data-ride="carousel">
                    <!-- Indicators -->
                    <ol class="carousel-indicators">
                        <li data-target="#imageCarousel" data-slide-to="0" class="active"></li>
                        <li data-target="#imageCarousel" data-slide-to="1"></li>
                        <li data-target="#imageCarousel" data-slide-to="2"></li>
                        <li data-target="#imageCarousel" data-slide-to="3"></li>
                        <li data-target="#imageCarousel" data-slide-to="4"></li>
                        <li data-target="#imageCarousel" data-slide-to="5"></li>
                    </ol>

                    <!-- Carousel inner (slides) -->
                    <div class="carousel-inner">
                        <div class="carousel-item active">
                            <img src="assets/images/retail/img1.jpeg" alt="Slide 1">
                        </div>
                        <div class="carousel-item">
                            <img src="assets/images/retail/img2.jpeg" alt="Slide 2">
                        </div>
                        <div class="carousel-item">
                            <img src="assets/images/retail/img 3.jpeg" alt="Slide 3">
                        </div>
                        <div class="carousel-item">
                            <img src="assets/images/retail/img4.jpeg" alt="Slide 4">
                        </div>
                        <div class="carousel-item">
                            <img src="assets/images/retail/img5.jpeg" alt="Slide 5">
                        </div>
                        <div class="carousel-item">
                            <img src="assets/images/retail/img7.jpeg" alt="Slide 6">
                        </div>
                    </div>

                    <!-- Carousel controls -->
                    <a class="carousel-control-prev" href="#imageCarousel" role="button" data-slide="prev">
                        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                        <span class="sr-only">Previous</span>
                    </a>
                    <a class="carousel-control-next" href="#imageCarousel" role="button" data-slide="next">
                        <span class="carousel-control-next-icon" aria-hidden="true"></span>
                        <span class="sr-only">Next</span>
                    </a>
                </div>
                <!-- Carousel End -->
            </div>
        </div>
    </div>
    <div class="container mb-5 pb-5">
  <h1 class="text-center">Order Tracking System</h1>

  <div class="row">
    <!-- Order Details Section -->
    <div class="col-md-4">
      <h3>Order Information</h3>
      <p><strong>Order ID:</strong> #12345</p>
      <p><strong>Delivery Status:</strong> In Transit</p>

      <h4>Route</h4>
      <ul class="list-group">
        <li class="list-group-item"><strong>From:</strong> Warehouse A (New York)</li>
        <li class="list-group-item"><strong>To:</strong> Customer Location (Boston)</li>
      </ul>
    </div>

    <!-- Map Section -->
    <div class="col-md-8">
      <h3>Tracking Map</h3>
      <div id="map"></div>
    </div>
  </div>
</div>


<div class="container mb-5 pb-5 mt-5 pt-5">
  <div class="row">
    <!-- First column for the image -->
    <div class="col-md-4">
      <img src="assets/images/retail/images.jpeg"  alt="Placeholder Image" class="img-fluid">
    </div>

    <!-- Second column for the heading, paragraph, and button -->
    <div class="col-md-8">
      <h2>Patients & Healthcare</h2>
      <p><i> <b>Research is important for the development of generic medicines because it helps to ensure the safety, effectiveness, and quality of these medicines. </b></i> </p>

<p>In order to be approved as a generic medicine, a company must conduct research to demonstrate that its product is the same as the brand-name drug in these regards. This research helps to ensure that patients can trust that the generic medicine will work just as well as the brand-name version.</p>
      <button class="btn btn-custom">Learn More</button>
    </div>
  </div> 
</div>

<!-- Bootstrap JS and dependencies -->
<script src="https://code.jquery.com/jquery-3.3.1.slim.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/popper.js/1.14.7/umd/popper.min.js"></script>
<script src="https://stackpath.bootstrapcdn.com/bootstrap/4.3.1/js/bootstrap.min.js"></script>

</body>

<!-- Google Maps API -->
<script src="https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY"></script>

<!-- Bootstrap JS and dependencies -->
<script src="https://code.jquery.com/jquery-3.3.1.slim.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/popper.js/1.14.7/umd/popper.min.js"></script>
<script src="https://stackpath.bootstrapcdn.com/bootstrap/4.3.1/js/bootstrap.min.js"></script>

<!-- JavaScript to handle Google Maps -->
<script>
  function initMap() {
    let startLocation = { lat: 40.7128, lng: -74.0060 }; // New York (Warehouse A)
    let endLocation = { lat: 42.3601, lng: -71.0589 }; // Boston (Customer Location)

    // Initialize the map centered at the start location
    let map = new google.maps.Map(document.getElementById('map'), {
      zoom: 7,
      center: startLocation
    });

    // Marker for the start location
    let markerStart = new google.maps.Marker({
      position: startLocation,
      map: map,
      title: 'Warehouse A (New York)'
    });

    // Marker for the end location
    let markerEnd = new google.maps.Marker({
      position: endLocation,
      map: map,
      title: 'Customer Location (Boston)'
    });

    // Set up Directions service and renderer
    let directionsService = new google.maps.DirectionsService();
    let directionsRenderer = new google.maps.DirectionsRenderer();
    directionsRenderer.setMap(map);

    // Request a route between the two points
    let request = {
      origin: startLocation,
      destination: endLocation,
      travelMode: 'DRIVING'
    };

    // Display the route on the map
    directionsService.route(request, function(result, status) {
      if (status == 'OK') {
        directionsRenderer.setDirections(result);
      }
    });
  }

  // Initialize the map once the window loads
  window.onload = function() {
    initMap();
  };
</script>

    <!-- Bootstrap JS and dependencies -->
    <script src="https://code.jquery.com/jquery-3.5.1.slim.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/@popperjs/core@2.9.3/dist/umd/popper.min.js"></script>
    <script src="https://stackpath.bootstrapcdn.com/bootstrap/4.5.2/js/bootstrap.min.js"></script>
</body>
        
</body>
</html>
<?php include 'footer.php';?>



