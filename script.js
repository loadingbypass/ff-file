document.addEventListener("DOMContentLoaded", () => {
    const downloadBtn = document.getElementById("download-btn");

    // ==========================================
    // এডমিন সেটিংস (ADMIN SETTINGS)
    // ==========================================

    // ১. আপনার বিজ্ঞাপন বা Ad লিংক এখানে সেট করুন (যা প্রথম ক্লিকে খুলবে)
    const adLink = "https://www.effectivegatecpm.com/rj3s08emsi?key=6d69327fc1849f5d052d736548c24ad4";

    // ২. আপনার ফাইলের আসল ডাউনলোড লিংক এখানে দিন:
    const fileDownloadLink = "https://www.effectivegatecpm.com/fe1fnseg70?key=6f9106b751b14e0ec1f531ca343c4ff2";

    // ==========================================

    downloadBtn.addEventListener("click", () => {
        // Find which radio button is selected
        const selectedFileRadio = document.querySelector('input[name="file-choice"]:checked');

        if (!selectedFileRadio) {
            alert("অনুগ্রহ করে একটি ফাইল নির্বাচন করুন।");
            return;
        }

        const actualDownloadLink = fileDownloadLink;

        // Check the local storage/session storage to see if Ad was already clicked
        // Using sessionStorage is better so it resets if the user closes the site completely
        const hasClickedAd = sessionStorage.getItem("adClicked_ff_page");

        if (!hasClickedAd) {
            // -- FIRST CLICK ACTION --
            // Set session storage to true so next click registers as second click
            sessionStorage.setItem("adClicked_ff_page", "true");

            // Redirect to AD link in the *SAME PAGE* ("ad ar link jeda takbo oida ai page ai kulbo")
            window.location.href = adLink;
        } else {
            // -- SECOND CLICK ACTION --
            // Redirect to Real Download file

            // Note: If you want every file download to require clicking an AD first, 
            // you can uncomment the line below. Otherwise, once clicked, all downloads work immediately!
            sessionStorage.removeItem("adClicked_ff_page");

            // Go to the download link
            window.location.href = actualDownloadLink;
        }
    });
});
