var map;
var markers = [];
var infoWindow;
var directionsService;
var directionsRenderer;
var userMarker = null;

function initMap() {
    var Bhubaneswar = { lat: 20.2961, lng: 85.8245 };

    map = new google.maps.Map(document.getElementById('map'), {
        center: Bhubaneswar,
        zoom: 12,
        styles: [
            { elementType: 'geometry', stylers: [{ color: '#ffffff' }] },
            { elementType: 'labels.text.stroke', stylers: [{ color: '#ffffff' }] },
            { elementType: 'labels.text.fill', stylers: [{ color: '#000000' }] },
            { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#f5f5f5' }] },
            { featureType: 'poi', elementType: 'geometry', stylers: [{ color: '#e9e9e9' }] },
            { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#c9e6ff' }] }
        ]
    });

    infoWindow = new google.maps.InfoWindow();
    directionsService = new google.maps.DirectionsService();
    directionsRenderer = new google.maps.DirectionsRenderer({ suppressMarkers: false });
    directionsRenderer.setMap(map);

    loadHospitals();
}

function loadHospitals() {
    showHospitalsMarker(hospitals);
    displayHospitals(hospitals);
}

// ✅ Display hospital markers on the map
function showHospitalsMarker(hospitalsList) {
    var bounds = new google.maps.LatLngBounds();
    clearLocations();

    hospitalsList.forEach((hospital, index) => {
        var latlng = new google.maps.LatLng(hospital.lat, hospital.lng);
        var marker = new google.maps.Marker({
            map: map,
            position: latlng,
            label: `${index + 1}`
        });

        var html = `
            <div class="hospital-info-window">
                <h3>${hospital.name}</h3>
                <p>${hospital.location}</p>
                <a href="${hospital.link}" target="_blank">View on Map</a>
                <br>
                <button onclick="navigateToNearestHospital()">Get Directions</button>
            </div>
        `;

        google.maps.event.addListener(marker, 'click', function () {
            infoWindow.setContent(html);
            infoWindow.open(map, marker);
        });

        markers.push(marker);
        bounds.extend(latlng);
    });

    map.fitBounds(bounds);
}

// ✅ Display the hospital list in the left panel
function displayHospitals(hospitalsList) {
    var hospitalListDiv = document.getElementById("hospital-list");
    hospitalListDiv.innerHTML = ""; // Clear previous results

    hospitalsList.forEach((hospital, index) => {
        var hospitalItem = document.createElement("div");
        hospitalItem.classList.add("hospital-item");
        hospitalItem.innerHTML = `
            <h4>${index + 1}. ${hospital.name}</h4>
            <p>${hospital.location}</p>
            <button onclick="navigateToNearestHospital()">Get Directions</button>
        `;
        hospitalListDiv.appendChild(hospitalItem);
    });
}

// ✅ Clear existing markers from the map
function clearLocations() {
    infoWindow.close();
    markers.forEach(marker => marker.setMap(null));
    markers = [];
}

// ✅ Get directions to the **nearest** hospital
function navigateToNearestHospital() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(function (position) {
            var userLatLng = new google.maps.LatLng(position.coords.latitude, position.coords.longitude);
            var nearestHospital = findNearestHospital(userLatLng);

            if (!nearestHospital) {
                alert("No hospitals found nearby!");
                return;
            }

            var request = {
                origin: userLatLng,
                destination: new google.maps.LatLng(nearestHospital.lat, nearestHospital.lng),
                travelMode: 'DRIVING'
            };

            directionsService.route(request, function (result, status) {
                if (status == 'OK') {
                    directionsRenderer.setDirections(result);
                } else {
                    alert('Could not get directions: ' + status);
                }
            });

            // Mark user's location
            if (userMarker) {
                userMarker.setPosition(userLatLng);
            } else {
                userMarker = new google.maps.Marker({
                    map: map,
                    position: userLatLng,
                    title: "Your Location",
                    icon: {
                        url: "http://maps.google.com/mapfiles/ms/icons/blue-dot.png"
                    }
                });
            }

            map.setCenter(userLatLng);
            map.setZoom(14);
        }, function () {
            alert("Geolocation service failed.");
        });
    } else {
        alert("Your browser does not support Geolocation.");
    }
}

// ✅ Function to find the **nearest** hospital
function findNearestHospital(userLatLng) {
    var minDistance = Number.MAX_VALUE;
    var nearestHospital = null;

    hospitals.forEach((hospital) => {
        var hospitalLatLng = new google.maps.LatLng(hospital.lat, hospital.lng);
        var distance = google.maps.geometry.spherical.computeDistanceBetween(userLatLng, hospitalLatLng);

        if (distance < minDistance) {
            minDistance = distance;
            nearestHospital = hospital;
        }
    });

    return nearestHospital;
}

// 📍 Locate Me - Centers the map on the user's current location
function locateMe() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(function (position) {
            var userLocation = new google.maps.LatLng(position.coords.latitude, position.coords.longitude);
            
            // Add a user marker if it doesn't exist
            if (userMarker) {
                userMarker.setPosition(userLocation);
            } else {
                userMarker = new google.maps.Marker({
                    map: map,
                    position: userLocation,
                    title: "Your Location",
                    icon: {
                        url: "http://maps.google.com/mapfiles/ms/icons/blue-dot.png"
                    }
                });
            }

            map.setCenter(userLocation);
            map.setZoom(14);
        }, function () {
            alert("Geolocation service failed.");
        });
    } else {
        alert("Your browser does not support Geolocation.");
    }
}

// 🔄 Reset Map - Clears directions and resets to default view
function resetMap() {
    directionsRenderer.setDirections({ routes: [] });  // Clear existing routes
    if (userMarker) {
        userMarker.setMap(null);  // Remove user marker
        userMarker = null;
    }
    loadHospitals();  // Reload hospital markers
    map.setCenter({ lat: 20.2961, lng: 85.8245 });
    map.setZoom(12);
}
