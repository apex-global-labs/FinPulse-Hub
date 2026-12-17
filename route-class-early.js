"use strict";
const isToolRouteEarly=new URLSearchParams(window.location.search).has("tool");
document.documentElement.classList.add(isToolRouteEarly?"tool-route":"home-route");
