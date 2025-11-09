// Function to download an image by its element
function downloadImage(imgElement) {
    const imageUrl = imgElement.src;
    const fileName = imageUrl.split('/').pop().split('?')[0];
    const a = document.createElement('a');
    a.href = imageUrl;
    a.download = fileName || 'downloaded-image';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

}

// Function to open image in fullscreen modal
function openImageModal(imgElement) {
    // Create modal elements
    const modal = document.createElement('div');
    modal.style.position = 'fixed';
    modal.style.top = 0;
    modal.style.left = 0;
    modal.style.width = '100vw';
    modal.style.height = '100vh';
    modal.style.background = 'rgba(0,0,0,0.9)';
    modal.style.display = 'flex';
    modal.style.alignItems = 'center';
    modal.style.justifyContent = 'center';
    modal.style.zIndex = 9999;

    const img = document.createElement('img');
    img.src = imgElement.src;
    img.style.maxWidth = '90vw';
    img.style.maxHeight = '90vh';
    img.style.boxShadow = '0 0 20px #000';

    // Close button
    const closeBtn = document.createElement('button');
    closeBtn.textContent = '✖';
    closeBtn.style.position = 'absolute';
    closeBtn.style.top = '30px';
    closeBtn.style.right = '40px';
    closeBtn.style.fontSize = '2rem';
    closeBtn.style.background = 'transparent';
    closeBtn.style.color = '#fff';
    closeBtn.style.border = 'none';
    closeBtn.style.cursor = 'pointer';

    closeBtn.onclick = () => document.body.removeChild(modal);

    modal.appendChild(img);
    modal.appendChild(closeBtn);

    // Close modal on background click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });

    document.body.appendChild(modal);
}

// Attach event listeners to images
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('.card-content img');
    images.forEach(img => {
        // Open in fullscreen on click
        img.style.cursor = 'pointer';
        img.addEventListener('click', () => openImageModal(img));

        // Optional: Add a download button for each image
        const downloadBtn = document.createElement('button');
        downloadBtn.textContent = 'Download';
        downloadBtn.style.display = 'block';
        downloadBtn.style.marginTop = '8px';
        downloadBtn.style.cursor = 'pointer';
        downloadBtn.onclick = (e) => {
            e.stopPropagation();
            downloadImage(img);
        };
        img.parentElement.appendChild(downloadBtn);
    });
});