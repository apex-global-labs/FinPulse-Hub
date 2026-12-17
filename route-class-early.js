"use strict";
const routeParamsEarly=new URLSearchParams(window.location.search);
const rootEarly=document.documentElement;
const isToolRouteEarly=routeParamsEarly.has("tool")||rootEarly.dataset.staticPrerender==="true"||Boolean(rootEarly.dataset.toolId)||rootEarly.classList.contains("tool-route");
rootEarly.classList.add(isToolRouteEarly?"tool-route":"home-route");
