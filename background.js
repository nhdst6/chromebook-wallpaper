chrome.runtime.onInstalled.addListener(() => { setCustomWallpaper(); });
chrome.runtime.onStartup.addListener(() => { setCustomWallpaper(); });
if (chrome.runtime.onSignInChanged) {
  chrome.runtime.onSignInChanged.addListener(() => { setCustomWallpaper(); });
}

function setCustomWallpaper() {
  chrome.enterprise.deviceAttributes.getDeviceAnnotatedLocation((location) => {
    
    let wallpaperFile = 'default.jpg'; 

    if (location === 'Grade 1') { wallpaperFile = 'grade 1.jpg'; }
    else if (location === 'Grade 2') { wallpaperFile = 'grade 2.jpg'; }
    else if (location === 'Grade 3') { wallpaperFile = 'grade 3.jpg'; }
    else if (location === 'Grade 4') { wallpaperFile = 'grade 4.jpg'; }
    else if (location === 'Grade 5') { wallpaperFile = 'grade 5.jpg'; }
    else if (location === 'Grade 6') { wallpaperFile = 'grade 6.jpg'; }
    else if (location === 'Grade 7') { wallpaperFile = 'grade 7.jpg'; }
    else if (location === 'Grade 8') { wallpaperFile = 'grade 8.jpg'; }
    else if (location === 'Loaners') { wallpaperFile = 'loaners.jpg'; }
    else if (location === 'Staff') { wallpaperFile = 'staff.jpg'; }
    else if (location === 'Lost') { wallpaperFile = 'lost.jpg'; }
    else if (location === 'Missing') { wallpaperFile = 'missing.jpg'; }
    else if (location === 'Registration') { wallpaperFile = 'registration.jpg'; }
    else if (location === 'Spares') { wallpaperFile = 'spares.jpg'; }
    else if (location === 'Staging') { wallpaperFile = 'staging.jpg'; }
    else if (location === 'Band') { wallpaperFile = 'band.jpg'; }

    const encodedFile = encodeURIComponent(wallpaperFile);
    
    // CHANGE THIS LINE BELOW TO MATCH YOUR GITHUB DETAILS
    const githubPagesUrl = `https://nhdst6.github.io/chromebook-wallpaper/wallpapers/${encodedFile}`;

    chrome.wallpaper.setWallpaper({
      url: githubPagesUrl,
      layout: 'STRETCH',
      filename: wallpaperFile
    }, () => {
      if (chrome.runtime.lastError) {
        console.error("Wallpaper Engine Error: ", chrome.runtime.lastError.message);
      }
    });
  });
}