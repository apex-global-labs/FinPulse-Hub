"use strict";
(() => {
  const form=document.getElementById("tool-search-bar");
  const input=document.getElementById("search");
  const directory=document.getElementById("tool-links");
  const count=document.getElementById("tool-count");
  if(!form||!input||!directory)return;
  const normalize=value=>String(value||"").trim().toLocaleLowerCase();
  const filter=()=>{
    const query=normalize(input.value);
    let visibleCount=0;
    directory.querySelectorAll(".tool-category-group").forEach(category=>{
      let categoryVisible=false;
      if(query){category.style.contentVisibility="visible";category.style.containIntrinsicSize="none"}else{category.style.removeProperty("content-visibility");category.style.removeProperty("contain-intrinsic-size")}
      category.querySelectorAll(".tool-subcategory-group").forEach(subcategory=>{
        let subcategoryVisible=false;
        if(query){subcategory.style.contentVisibility="visible";subcategory.style.containIntrinsicSize="none"}else{subcategory.style.removeProperty("content-visibility");subcategory.style.removeProperty("contain-intrinsic-size")}
        subcategory.querySelectorAll("li").forEach(item=>{
          const match=!query||normalize(item.textContent).includes(query)||normalize(subcategory.querySelector("h4")?.textContent).includes(query)||normalize(category.querySelector("h3")?.textContent).includes(query);
          item.hidden=!match;
          if(match){subcategoryVisible=true;categoryVisible=true;visibleCount++}
        });
        subcategory.hidden=!subcategoryVisible;
      });
      category.hidden=!categoryVisible;
    });
    if(count)count.textContent=String(visibleCount);
    directory.setAttribute("aria-live","polite");
  };
  input.addEventListener("input",filter);
  form.addEventListener("submit",event=>{event.preventDefault();filter()});
  directory.dataset.searchReady="true";
})();
