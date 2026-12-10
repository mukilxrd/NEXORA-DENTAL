(() => {
 const root=document.documentElement;
 let lang=0, theme='dark';
 try{lang=Number(localStorage.getItem('nx-lang'))||0;theme=localStorage.getItem('nx-theme')==='light'?'light':'dark'}catch{}
 try {const requested=['en','sq','mk'].indexOf(new URL(location.href).searchParams.get('lang'));if(requested>=0)lang=requested;}catch{}
 if(![0,1,2].includes(lang))lang=0;
 root.lang=['en','sq','mk'][lang];root.dataset.theme=theme;
 document.title=['Website privacy — Nexora','Privatësia e faqes — Nexora','Приватност на веб-страницата — Nexora'][lang];
 const headings=[['Website privacy.','Privatësia e faqes.','Приватност на веб-страницата.'],['Information about how this public website works. Choose English, Shqip or Македонски below.','Informacion për funksionimin e kësaj faqeje. Zgjidhni gjuhën më poshtë.','Информации за функционирањето на оваа веб-страница. Изберете јазик подолу.'],['Back to Nexora','Kthehu te Nexora','Назад кон Nexora']];
 const selectors=['h1','.intro','.privacy-return'];
 selectors.forEach((sel,i)=>{const el=document.querySelector(sel);if(el)el.textContent=headings[i][lang]});
 const loc=['index.html','sq/index.html','mk/index.html'][lang];
 document.querySelectorAll('.privacy-lang').forEach((el,i)=>el.open=i===lang);
 document.querySelectorAll('a[href="index.html"]').forEach(a=>a.href=loc);
})();
