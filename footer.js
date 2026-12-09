/* Wish Code · localized "Privacy" footer link (shared by index.html and tianchang/index.html). Follows the page language. */
(()=>{
  const T={zh:'隐私说明',en:'Privacy',de:'Datenschutz',it:'Privacy',fr:'Confidentialité',es:'Privacidad',pt:'Privacidade',sv:'Integritet',fi:'Tietosuoja',ko:'개인정보 처리',ja:'プライバシー',th:'ความเป็นส่วนตัว',ar:'الخصوصية',fa:'حریم خصوصی'};
  function update(){
    const l=(document.documentElement.lang||'en').split('-')[0];
    document.querySelectorAll('[data-privacy-link]').forEach(a=>{a.textContent=T[l]||T.en;a.href=a.dataset.base+'?lang='+(T[l]?l:'en')});
  }
  update();
  new MutationObserver(update).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  document.addEventListener('DOMContentLoaded',update);
})();
