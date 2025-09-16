{\rtf1\ansi\ansicpg1252\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 const imageUpload = document.getElementById('image-upload');\
const canvas = document.getElementById('image-canvas');\
const ctx = canvas.getContext('2d');\
const overlayOptionsContainer = document.querySelector('.overlay-options');\
const downloadBtn = document.getElementById('download-btn');\
\
let baseImage = null; // Stores the user's uploaded image\
let currentOverlay = null; // Stores the currently selected overlay\
\
// An array to hold the paths to your 26 PNG overlays\
// You must have these files in a folder, e.g., 'overlays/'.\
const overlayPaths = Array.from(\{ length: 26 \}, (_, i) => `overlays/overlay$\{i + 1\}.png`);\
\
// Function to draw both the base image and the overlay on the canvas\
function drawImages() \{\
    if (!baseImage) return;\
\
    // Set canvas dimensions to match the base image\
    canvas.width = baseImage.width;\
    canvas.height = baseImage.height;\
\
    // Draw the base image first\
    ctx.clearRect(0, 0, canvas.width, canvas.height); // Clear the canvas\
    ctx.drawImage(baseImage, 0, 0, canvas.width, canvas.height);\
\
    // Draw the overlay on top if one is selected\
    if (currentOverlay) \{\
        ctx.drawImage(currentOverlay, 0, 0, canvas.width, canvas.height);\
    \}\
\
    // Show the download button after an image is processed\
    downloadBtn.style.display = 'block';\
\}\
\
// Handle image file upload\
imageUpload.addEventListener('change', (event) => \{\
    const file = event.target.files[0];\
    if (file) \{\
        const reader = new FileReader();\
        reader.onload = (e) => \{\
            baseImage = new Image();\
            baseImage.onload = () => \{\
                drawImages();\
            \};\
            baseImage.src = e.target.result;\
        \};\
        reader.readAsDataURL(file);\
    \}\
\});\
\
// Generate and handle clicks on overlay options\
overlayPaths.forEach((path) => \{\
    const img = document.createElement('img');\
    img.src = path;\
    img.className = 'overlay-option';\
\
    img.addEventListener('click', () => \{\
        // Remove 'selected' class from all other overlays\
        document.querySelectorAll('.overlay-option').forEach(opt => opt.classList.remove('selected'));\
        // Add 'selected' class to the clicked overlay\
        img.classList.add('selected');\
\
        // Load the selected overlay and redraw the canvas\
        currentOverlay = new Image();\
        currentOverlay.onload = () => \{\
            drawImages();\
        \};\
        currentOverlay.src = path;\
    \});\
\
    overlayOptionsContainer.appendChild(img);\
\});\
\
// Handle download button click\
downloadBtn.addEventListener('click', () => \{\
    if (baseImage) \{\
        const image = canvas.toDataURL('image/png').replace('image/png', 'image/octet-stream');\
        const link = document.createElement('a');\
        link.download = 'edited_image.png';\
        link.href = image;\
        link.click();\
    \}\
\});}