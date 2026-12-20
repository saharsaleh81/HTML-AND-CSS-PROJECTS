// Get all images in the gallery
const galleryImages = document.querySelectorAll("#gallery img");
let currentImageIndex = 0;

// Create the lightbox overlay
const lightbox = document.createElement("div");
lightbox.id = "lightbox";

lightbox.innerHTML = `
  <span id="closeLightbox">&times;</span>
  <button id="prevImage">&#10094;</button>
  <img id="lightboxImage" alt="Enlarged gallery image">
  <button id="nextImage">&#10095;</button>
`;

document.body.appendChild(lightbox);

// Display the selected image
function showImage(index) {
  currentImageIndex = (index + galleryImages.length) % galleryImages.length;
  document.getElementById("lightboxImage").src =
    galleryImages[currentImageIndex].src;
}

// Open the lightbox when an image is clicked
galleryImages.forEach(function(image, index) {
  image.addEventListener("click", function() {
    showImage(index);
    lightbox.style.display = "flex";
  });
});

// Close the lightbox
document.getElementById("closeLightbox").addEventListener("click", function() {
  lightbox.style.display = "none";
});

// Show the previous image
document.getElementById("prevImage").addEventListener("click", function() {
  showImage(currentImageIndex - 1);
});

// Show the next image
document.getElementById("nextImage").addEventListener("click", function() {
  showImage(currentImageIndex + 1);
});

// Close when clicking outside the image
lightbox.addEventListener("click", function(event) {
  if (event.target === lightbox) {
    lightbox.style.display = "none";
  }
});
