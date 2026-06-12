function getRoute() {
  return location.hash.replace("#", "") || "/";
}

function navigate() {
  window.dispatchEvent(new Event("routeChange"));
}

window.addEventListener("hashchange", navigate);