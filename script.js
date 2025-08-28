document.addEventListener('DOMContentLoaded', function() {
    // APK file path
    const apkFilePath = 'secure_learn_app.apk';
    
    // Get all download buttons
    const downloadBtn = document.getElementById('downloadBtn');
    const secondaryDownloadBtn = document.getElementById('secondaryDownloadBtn');
    const directDownloadLink = document.getElementById('directDownloadLink');
    const downloadModal = document.getElementById('downloadModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    
    // Function to handle download
    function initiateDownload() {
        // Create a hidden anchor element to force download
        const downloadLink = document.createElement('a');
        downloadLink.href = apkFilePath;
        downloadLink.download = 'SecureLearn.apk'; // Set file name for download
        downloadLink.style.display = 'none';
        
        // Add to DOM, click, then remove
        document.body.appendChild(downloadLink);
        downloadLink.click();
        
        // Show feedback modal
        showDownloadModal();
        
        // Set timeout to remove the element
        setTimeout(() => {
            document.body.removeChild(downloadLink);
        }, 100);
    }
    
    // Show download feedback modal
    function showDownloadModal() {
        // Set direct link href
        directDownloadLink.href = apkFilePath;
        directDownloadLink.download = 'SecureLearn.apk';
        
        // Show modal
        downloadModal.style.display = 'flex';
        
        // Auto-hide after 8 seconds
        setTimeout(() => {
            downloadModal.style.display = 'none';
        }, 8000);
    }
    
    // Add event listeners to download buttons
    if (downloadBtn) {
        downloadBtn.addEventListener('click', initiateDownload);
    }
    
    if (secondaryDownloadBtn) {
        secondaryDownloadBtn.addEventListener('click', initiateDownload);
    }
    
    if (directDownloadLink) {
        directDownloadLink.addEventListener('click', function(e) {
            e.preventDefault();
            const directLink = document.createElement('a');
            directLink.href = apkFilePath;
            directLink.download = 'SecureLearn.apk';
            directLink.style.display = 'none';
            document.body.appendChild(directLink);
            directLink.click();
            setTimeout(() => {
                document.body.removeChild(directLink);
            }, 100);
        });
    }
    
    // Close modal button
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', function() {
            downloadModal.style.display = 'none';
        });
    }
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === downloadModal) {
            downloadModal.style.display = 'none';
        }
    });
});
