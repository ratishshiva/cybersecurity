// Detection rules return TRUE if suspicious

export function isRepeatedFailedLogin(log) {
    return log.type === "login" && log.failedAttempts >= 5;
  }
  
  export function isHighFailedLogin(log) {
    return log.type === "login" && log.failedAttempts >= 10;
  }
  
  export function isUnknownNetworkSource(log) {
    return log.type === "network_request" && log.unknownIP === true;
  }
  
  export function isSuspiciousFileAccess(log) {
    return log.type === "file_access" && log.unknownIP === true;
  }
  
 
  export const detectionRules = [
    {
      name: "High Failed Login",
      check: isHighFailedLogin,
      risk: "High"
    },
    {
      name: "Repeated Failed Login",
      check: isRepeatedFailedLogin,
      risk: "Medium"
    },
    {
      name: "Unknown Network Source",
      check: isUnknownNetworkSource,
      risk: "Medium"
    },
    {
      name: "Suspicious File Access",
      check: isSuspiciousFileAccess,
      risk: "Medium"
    }
  ];