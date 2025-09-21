interface DeviceInfo {
    deviceType: "Mobile" | "Tablet" | "Desktop";
    browser: string;
    os: string;
}

export function getDeviceInfo(): DeviceInfo {
   // Check if we're in a browser environment
   if (typeof window === 'undefined' || !window.navigator) {
    // Return default values for server-side execution
    return {
        deviceType: "Desktop",
        browser: "Unknown",
        os: "Unknown"
    };
} 
    const userAgent: string = navigator.userAgent.toLowerCase();
    const browser: string =
        /chrome/.test(userAgent) ? "Chrome" :
        /safari/.test(userAgent) ? "Safari" :
        /firefox/.test(userAgent) ? "Firefox" :
        /edge/.test(userAgent) ? "Edge" :
        /opr/.test(userAgent) ? "Opera" :
        /msie|trident/.test(userAgent) ? "Internet Explorer" :
        "Unknown";

    const os: string =
        /windows/.test(userAgent) ? "Windows" :
        /macintosh|mac os x/.test(userAgent) ? "MacOS" :
        /android/.test(userAgent) ? "Android" :
        /linux/.test(userAgent) ? "Linux" :
        /iphone|ipad|ipod/.test(userAgent) ? "iOS" :
        "Unknown";

    let deviceType: "Mobile" | "Tablet" | "Desktop" = "Desktop";
    if (/mobile|android|iphone|ipod|blackberry|iemobile|opera mini/.test(userAgent)) {
        deviceType = "Mobile";
    } else if (/tablet|ipad/.test(userAgent)) {
        deviceType = "Tablet";
    }

    return { deviceType, browser, os };
}

