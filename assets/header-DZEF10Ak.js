import{a as d,i as x}from"./vendor-CK1Rzdhu.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const i of a.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function s(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function o(r){if(r.ep)return;r.ep=!0;const a=s(r);fetch(r.href,a)}})();class E{constructor(){this.baseURL="https://your-energy.b.goit.study/api/",this.page=0}resetPage(){this.page=0}async getExercises(e,s,o){try{return(await d.get(`${this.baseURL}exercises?${e}=${s}&page=${o}&limit=10`)).data}catch(r){console.log(r)}}async getSearch(e,s,o){try{return(await d.get(`${this.baseURL}exercises?${e}=${s}&keyword=${o}&page=1&limit=10`)).data.results}catch(r){console.log(r)}}async getExercisesById(e){try{return(await d.get(`${this.baseURL}exercises/${e}`)).data}catch(s){console.log(s)}}async getFilter(e,s){try{return(await d.get(`${this.baseURL}filters?filter=${e}&page=${s}&limit=12`)).data}catch(o){console.log(o)}}async getQuote(){try{return this.page+=1,(await d.get(`${this.baseURL}quote`)).data}catch(e){console.log(e)}}async patchRating(e,s){try{return this.page+=1,(await d.patch(`${this.baseURL}exercises/${e}/rating`,s)).data}catch(o){console.log(o)}}async postSubscriptions(e){try{return this.page+=1,(await d.post(`${this.baseURL}subscription`,e)).data}catch(s){console.log(s)}}}const u="/Katya-vanilla-app/assets/sprite-Da3IUN7k.svg",B="/Katya-vanilla-app/assets/no-image-exercise-Cg8E8yYC.jpg",A="/Katya-vanilla-app/assets/no-image-exercise@2x-DcDnhckO.jpg",f=document.querySelector(".js-list");f.addEventListener("click",R);function R(t){if(!t.target.closest(".js-remove-btn"))return;const e=t.target.closest(".js-remove-btn").getAttribute("data-id"),o=JSON.parse(localStorage.getItem("exerciseData")).filter(r=>r._id!==e);localStorage.setItem("exerciseData",JSON.stringify(o)),q()}function q(){const t=JSON.parse(localStorage.getItem("exerciseData"));if(t.length===0)f.innerHTML="",f.insertAdjacentHTML("beforeend",`
     <li class="favorites__empty">
            It appears that you haven't added any exercises to your favorites
            yet. To get started, you can add exercises that you like to your
            favorites for easier access in the future.
          </li>
    `);else{f.innerHTML="";const e=t.map(({_id:s,name:o,burnedCalories:r,bodyPart:a,target:i})=>`
      <li class="fav-filters__item-card">
        <div class="fav-card__wrap">
          <div class="fav-card__block-btn">
            <div class="fav-card__trash-btn-wrap">
              <p class="fav-card__badge">Workout</p>
              <button class="fav-card__btn js-remove-btn" data-id="${s}" type="button">
                <svg class="fav-card__btn-trash-svg" width="16" height="16">
                <use href="${u}#icon-trash"></use>
                </svg>
              </button>
            </div>
            <button class="fav-card__btn-start card__btn" data-id="${s}" type="button">Start
              <svg class="fav-card__btn-start-svg" width="16" height="16">
                 <use href="${u}#icon-arrow"></use>
              </svg>
            </button>
          </div>

          <div class="fav-card__title-wrap">
            <svg class="fav-card__title-svg" width="24" height="24">
              <use href="${u}#icon-running-stick-figure"></use>
            </svg>
            <h2 class="fav-card__title">${o}</h2>
          </div>

          <div class="fav-card__block-info">
            <p class="fav-card__text-info"><span>Burned calories:</span>${r}</p>
            <p class="fav-card__text-info"><span>Body part:</span>${a}</p>
            <p class="fav-card__text-info"><span>Target:</span>${i}</p>
          </div>
        </div>
      </li>`).join("");f.insertAdjacentHTML("beforeend",e)}}const N=new E;let g=!1,S=null;const c=document.querySelector(".modal-exercises"),n=document.querySelector(".overlay"),M=document.querySelector(".js-list");M&&c&&n&&M.addEventListener("click",j);async function j(t){const e=t.target.closest(".card__btn");if(!e)return;const s=e.getAttribute("data-id");if(s)try{const o=await N.getExercisesById(s);S=s;const r=J(o);P(r),H();const a=document.querySelector(".modal-exercises__btn-favorites"),i=document.querySelector(".modal-exercises__btn-close");a&&a.addEventListener("click",Q),i&&i.addEventListener("click",w)}catch(o){console.error("Failed to load exercise:",o)}}function H(){if(!c||!n)return;const t=window.innerWidth-document.body.offsetWidth+"px";c.classList.remove("hidden"),n.classList.remove("hidden"),document.body.style.paddingRight=t,document.body.style.overflow="hidden"}function w(){!c||!n||(c.classList.add("hidden"),n.classList.add("hidden"),document.body.style.paddingRight="0px",document.body.style.overflow="auto")}n&&n.addEventListener("click",t=>{t.target===n&&w()});document.addEventListener("keydown",t=>{t.key==="Escape"&&c&&!c.classList.contains("hidden")&&w()});function P(t){c&&(c.innerHTML=t,z())}function U(t){const e=Number.isFinite(t)?t:0,s=5,o="#EEA10C",r="#F4F4F4";let a="";for(let l=0;l<s;l++){const p=`starGradient-${l}-${e}`,v=l+1<=e?100:l<e?e%1*100:0,_=[{offset:"0%",color:o,opacity:"1"},{offset:`${v}%`,color:o,opacity:"1"},{offset:`${v+1}%`,color:r,opacity:"0.20"}],y=`
      <linearGradient id="${p}" x1="0%" y1="0%" x2="100%" y2="0%">
        ${_.map(b=>`<stop offset="${b.offset}" style="stop-color:${b.color};stop-opacity:${b.opacity}" />`).join("")}
      </linearGradient>
    `,h=`url(#${p})`;a+=`
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="13" viewBox="0 0 14 13" fill="none">
        <defs>${y}</defs>
        <path d="M6.04894 0.927052C6.3483 0.0057416 7.6517 0.00574088 7.95106 0.927052L8.79611 3.52786C8.92999 3.93989 9.31394 4.21885 9.74717 4.21885H12.4818C13.4505 4.21885 13.8533 5.45846 13.0696 6.02786L10.8572 7.63525C10.5067 7.8899 10.3601 8.34127 10.494 8.75329L11.339 11.3541C11.6384 12.2754 10.5839 13.0415 9.80017 12.4721L7.58779 10.8647C7.2373 10.6101 6.7627 10.6101 6.41222 10.8647L4.19983 12.4721C3.41612 13.0415 2.36164 12.2754 2.66099 11.3541L3.50604 8.75329C3.63992 8.34127 3.49326 7.8899 3.14277 7.63525L0.930391 6.02787C0.146677 5.45846 0.549452 4.21885 1.51818 4.21885H4.25283C4.68606 4.21885 5.07001 3.93989 5.20389 3.52786L6.04894 0.927052Z" fill="${h}" fill-opacity="1"/>
      </svg>
    `}return`${Number.isInteger(e)?`${e}.0`:e.toFixed(1)} ${a}`}function J({_id:t,bodyPart:e,equipment:s,gifUrl:o,name:r,target:a,description:i,rating:l,burnedCalories:p,time:v,popularity:_}){const y=U(l??0),h=G(o);return`
    <div class="modal-exercises__container" data-id="${t}">
      <button class="modal-exercises__btn-close" type="button">
        <svg width="24" height="24">
          <use href="${u}#icon-menu-mobile-close"></use>
        </svg>
      </button>

      <img
        class="modal-exercises__img"
        ${h}
        alt="Exercise image"
        loading="lazy"
      />

      <div class="modal-exercises__card">
        <h2 class="modal-exercises__name">${r}</h2>
        <div class="modal-exercises__rating">${y}</div>

        <div class="modal-exercises__block">
          <ul class="modal-exercises__list">
            <li class="modal-exercises__item">
              <h3 class="modal-exercises__subtitle">Target</h3>
              <p class="modal-exercises__text">${a}</p>
            </li>

            <li class="modal-exercises__item">
              <h3 class="modal-exercises__subtitle">Body Part</h3>
              <p class="modal-exercises__text">${e}</p>
            </li>

            <li class="modal-exercises__item">
              <h3 class="modal-exercises__subtitle">Equipment</h3>
              <p class="modal-exercises__text">${s}</p>
            </li>

            <li class="modal-exercises__item">
              <h3 class="modal-exercises__subtitle">Popular</h3>
              <p class="modal-exercises__text">${_}</p>
            </li>

            <li class="modal-exercises__item">
              <h3 class="modal-exercises__subtitle">Burned Calories</h3>
              <p class="modal-exercises__text">${p}/${v}</p>
            </li>
          </ul>
          <p class="modal-exercises__description">${i}</p>
        </div>
      </div>
    </div>

    <div class="modal-exercises__btn-container">
      <button
        class="modal-exercises__btn-favorites modal-exercises__btn"
        type="button"
        data-id="${t}"
      >
        ${k()}
      </button>

      <button
        class="modal-exercises__btn-rating modal-exercises__btn"
        type="button"
        data-id="${t}"
      >
        Give a rating
      </button>
    </div>
  `}function G(t){return t?`src="${t}"`:`
      src="${B}"
      srcset="${B} 1x, ${A} 2x"
    `}function K(){try{const t=localStorage.getItem("exerciseData");if(!t)return[];const e=JSON.parse(t);return Array.isArray(e)?e:[]}catch(t){return console.error("Failed to parse favorites from localStorage",t),[]}}function z(){if(!S)return;const t=document.querySelector(".modal-exercises__btn-favorites");if(!t)return;K().some(s=>s._id===S)?(g=!0,t.innerHTML=T()):(g=!1,t.innerHTML=k())}function Q(){g=!g;const t=document.querySelector(".modal-exercises__btn-favorites");if(!t)return;const e=document.querySelector(".favorites__list");g?t.innerHTML=T():t.innerHTML=k(),e&&setTimeout(()=>{q()},100)}function k(){return`
    Add to favorites
    <svg class="btn-favorites__icon">
      <use href="${u}#icon-favorites"></use>
    </svg>
  `}function T(){return`
    Remove from favorites
    <svg class="btn-favorites__icon">
      <use href="${u}#icon-trash"></use>
    </svg>
  `}const V=new E,W=document.querySelector(".modal-exercises");W.addEventListener("click",Y);let m=JSON.parse(localStorage.getItem("exerciseData"))||[];async function Y(t){if(t.target.closest(".modal-exercises__btn-favorites"))try{const e=t.target.closest(".modal-exercises__btn-favorites").getAttribute("data-id"),s=await V.getExercisesById(e);m.some(o=>o._id===s._id)?m=m.filter(o=>o._id!==s._id):m.push(s),localStorage.setItem("exerciseData",JSON.stringify(m))}catch(e){console.log(e)}}const Z=document.querySelector(".js-quote"),X=new E;ee();async function ee(){const t=JSON.parse(localStorage.getItem("quoteDay")),s=new Date().toISOString().split("T")[0];if((t==null?void 0:t.currentDate)===s){D(t.data);return}try{const o=await X.getQuote(),r={data:o,currentDate:s};localStorage.setItem("quoteDay",JSON.stringify(r)),D(o)}catch(o){console.log(o)}}function D({author:t,quote:e}){Z.innerHTML=`
  <p class="quote__text">${e}</p>
  <h4 class="quote__author">${t}</h4>
    `}const L={timeout:3e3,close:!1,closeOnClick:!0,icon:null,position:"topRight",transitionIn:"fadeInDown",transitionOut:"fadeOutUp"};class ie{static success(e){x.success({title:"OK",titleColor:"green",message:e,messageColor:"green",progressBarColor:"green",...L})}static error(e){x.error({title:"Error",titleColor:"red",message:e,messageColor:"red",progressBarColor:"red",...L})}static warning(e){x.warning({title:"Caution",message:e,titleColor:"red",messageColor:"red",progressBarColor:"red",...L})}}let O=document.getElementById("mySVG");O.style.transform="scale(1)";O.style.fill="var(--color-black)";document.addEventListener("DOMContentLoaded",function(){const t=document.getElementById("homeButton"),e=document.getElementById("favoritesButton");t.addEventListener("click",()=>{t.classList.add("active"),e.classList.remove("active")}),e.addEventListener("click",()=>{e.classList.add("active"),t.classList.remove("active")})});const te=document.querySelector(".js-open-menu"),se=document.querySelector(".js-close-menu"),F=document.querySelector("#mobile-menu"),C=document.querySelector("[data-menu-backdrop]"),oe=document.querySelectorAll(".menu__nav-link");function re(){F.classList.add("is-open"),C.classList.remove("is-hidden"),document.body.classList.add("no-scroll")}function I(){F.classList.remove("is-open"),C.classList.add("is-hidden"),document.body.classList.remove("no-scroll")}te.addEventListener("click",()=>{re()});se.addEventListener("click",()=>{I()});C.addEventListener("click",()=>{I()});oe.forEach(t=>{t.addEventListener("click",()=>{const e=t.getAttribute("href").substring(1),s=document.getElementById(e);s&&(s.scrollIntoView({behavior:"smooth"}),I())})});document.addEventListener("DOMContentLoaded",()=>{const t=window.location.pathname,e=document.getElementById("homeButton"),s=document.getElementById("favoritesButton");t.includes("index.html")?(e.classList.add("active"),e.addEventListener("click",$)):t.includes("favorites.html")?(s.classList.add("active"),s.addEventListener("click",$)):(e.classList.add("active"),e.addEventListener("click",$))});const $=t=>{const e=document.getElementById("homeButton"),s=document.getElementById("favoritesButton");t.currentTarget.classList.contains("active")&&t.preventDefault(),t.currentTarget===s&&e.classList.remove("active")};export{E as A,ie as M,u as i};
//# sourceMappingURL=header-DZEF10Ak.js.map
