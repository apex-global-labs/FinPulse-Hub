"use strict";
(() => {
  const form=document.getElementById("tool-search-bar");
  const input=document.getElementById("search");
  const directory=document.getElementById("tool-links");
  const disclosure=directory?.closest("details");
  const count=document.getElementById("tool-count");
  if(!form||!input||!directory)return;
  const emptyState=document.createElement("p");
  emptyState.id="tool-search-empty-state";
  emptyState.className="tool-search-empty-state";
  emptyState.setAttribute("role","status");
  emptyState.setAttribute("aria-live","polite");
  emptyState.textContent="No calculators match your search.";
  emptyState.hidden=true;
  directory.before(emptyState);
  const normalize=value=>String(value||"").normalize("NFKC").replace(/\s+/gu," ").trim().toLocaleLowerCase();
  const matchesPhrase=(text,query)=>{
    const value=normalize(text);
    const index=value.indexOf(query);
    if(index<0)return false;
    const isWord=character=>character!==""&&/[\p{L}\p{N}]/u.test(character);
    return !isWord(value[index-1]||"")&&!isWord(value[index+query.length]||"");
  };
  const filter=()=>{
    const query=normalize(input.value);
    if(disclosure)disclosure.open=true;
    let visibleCount=0;
    directory.querySelectorAll(".tool-category-group").forEach(category=>{
      let categoryVisible=false;
      if(query){category.style.contentVisibility="visible";category.style.containIntrinsicSize="none"}else{category.style.removeProperty("content-visibility");category.style.removeProperty("contain-intrinsic-size")}
      category.querySelectorAll(".tool-subcategory-group").forEach(subcategory=>{
        let subcategoryVisible=false;
        if(query){subcategory.style.contentVisibility="visible";subcategory.style.containIntrinsicSize="none"}else{subcategory.style.removeProperty("content-visibility");subcategory.style.removeProperty("contain-intrinsic-size")}
        subcategory.querySelectorAll("li").forEach(item=>{
          const match=!query||normalize(item.textContent).includes(query)||matchesPhrase(subcategory.querySelector("h4")?.textContent,query)||matchesPhrase(category.querySelector(".category-title")?.textContent,query);
          item.hidden=!match;item.style.display=match?"":"none";
          if(match){subcategoryVisible=true;categoryVisible=true;visibleCount++}
        });
        subcategory.hidden=!subcategoryVisible;
      });
      category.hidden=!categoryVisible;
    });
    if(count)count.textContent=String(visibleCount);
    emptyState.hidden=!query||visibleCount>0;
    directory.setAttribute("aria-live","polite");
  };
  input.addEventListener("input",filter);
  form.addEventListener("submit",event=>{event.preventDefault();filter()});
  directory.dataset.searchReady="true";
})();
