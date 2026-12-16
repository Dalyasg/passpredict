/* Tiny bilingual (AR/EN) i18n core · Dalia Alotibi */
/* ---------- tiny i18n core (shared) ---------- */
const T={_name:["Dalia Alotibi","داليا العتيبي"],_site:["Website","الموقع"],
h1:["PassPredict","متنبئ النجاح"],
lead:["A data-science walkthrough: 240 synthetic trainee records → features are standardised → logistic regression learns with gradient descent while you watch the decision boundary move. Then predict any trainee's chance of passing and see which feature matters most.","جولة عملية في علم البيانات: ٢٤٠ سجلاً لمتدربين ببيانات مولّدة، تُوحَّد مقاييس الخصائص، ثم يتعلم الانحدار اللوجستي بالانحدار التدرّجي وأنت تشاهد حد القرار يتحرك. بعدها تنبأ بفرصة نجاح أي متدرب، وشف أي خاصية هي الأهم."],
pass:["Passed","ناجح"],fail:["Did not pass","لم ينجح"],bnd:["decision boundary (50%)","حد القرار (٥٠٪)"],you:["your trainee","متدربك"],
train:["▶ Train","▶ درّب"],pause:["❚❚ Pause","❚❚ إيقاف"],reset:["Reset","إعادة"],lr:["Learning rate","معدل التعلّم"],ep:["Epoch","الدورة"],
pred:["Predict a trainee","تنبأ لمتدرب"],f0:["Attendance %","الحضور ٪"],f1:["Avg quiz score","متوسط الاختبارات"],f2:["LMS activity %","نشاط المنصة ٪"],
chance:["probability of passing","احتمال النجاح"],wts:["Learned feature weights","أوزان الخصائص المتعلَّمة"],acc:["Accuracy","الدقة"],n:["Records","السجلات"],
x:["Attendance %","الحضور ٪"],y:["Quiz score","درجة الاختبار"],
};
let LANG=(()=>{try{return localStorage.getItem("da-lang")||"ar"}catch(e){return "ar"}})();
const t=k=>(T[k]||[k,k])[LANG==="ar"?1:0];
function applyLang(){document.documentElement.lang=LANG;document.documentElement.dir=LANG==="ar"?"rtl":"ltr";
document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t(e.dataset.t));
document.querySelectorAll("[data-ph]").forEach(e=>e.placeholder=t(e.dataset.ph));
document.getElementById("langBtn").textContent=LANG==="ar"?"EN":"عربي";
try{localStorage.setItem("da-lang",LANG)}catch(e){}
if(typeof onLang==="function")onLang();}
document.getElementById("langBtn").onclick=()=>{LANG=LANG==="ar"?"en":"ar";applyLang()};
document.getElementById("yr").textContent=new Date().getFullYear();
