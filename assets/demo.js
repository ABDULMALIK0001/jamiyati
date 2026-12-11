// Demo glue: phone/desktop switch, links between drawn pages, phone menu.
// Built from pages.js and links.js by build.js. No data is sent anywhere.
(function () {
  var TWIN = {"index":"PhoneHome","PhoneHome":"index","Opp":"PhoneOpp","PhoneOpp":"Opp","Volunteer":"PhoneVolunteer","PhoneVolunteer":"Volunteer","Apply":"PhoneApply","PhoneApply":"Apply","LoginChoice":"PhoneLoginChoice","PhoneLoginChoice":"LoginChoice","Login":"PhoneLogin","PhoneLogin":"Login","About":"PhoneAbout","PhoneAbout":"About","Terms":"PhoneTerms","PhoneTerms":"Terms","Experts":"PhoneExperts","PhoneExperts":"Experts","Expert":"PhoneExpert","PhoneExpert":"Expert","XJoin":"PhoneXJoin","PhoneXJoin":"XJoin","XSetup1":"PhoneXSetup1","PhoneXSetup1":"XSetup1","XSetup2":"PhoneXSetup2","PhoneXSetup2":"XSetup2","XSetup3":"PhoneXSetup3","PhoneXSetup3":"XSetup3","XMine":"PhoneXMine","PhoneXMine":"XMine","XEditExp":"PhoneXExpList","PhoneXExpList":"XEditExp","XAddExp":"PhoneXAddExp","PhoneXAddExp":"XAddExp","RequestLogin":"PhoneRequestLogin","PhoneRequestLogin":"RequestLogin","Request":"PhoneRequest","PhoneRequest":"Request","Requests":"PhoneRequests","PhoneRequests":"Requests","XInbox":"PhoneXInbox","PhoneXInbox":"XInbox","Join":"PhoneJoin","PhoneJoin":"Join","Setup":"PhoneSetup","PhoneSetup":"Setup","Pending":"PhonePending","PhonePending":"Pending","Profile":"PhoneProfile","PhoneProfile":"Profile","Assoc":"PhoneAssoc","PhoneAssoc":"Assoc","Menu":"PhoneMenu","PhoneMenu":"Menu","Opps":"PhoneOpps","PhoneOpps":"Opps","OppMenu":"PhoneOppMenu","PhoneOppMenu":"OppMenu","Post1":"PhonePost1","PhonePost1":"Post1","Post3":"PhonePost3","PhonePost3":"Post3","ExpertKhalid":"PhoneExpertKhalid","PhoneExpertKhalid":"ExpertKhalid","ExpertFahd":"PhoneExpertFahd","PhoneExpertFahd":"ExpertFahd"};      // page -> its phone/desktop twin
  var KIND = {"index":"desktop","PhoneHome":"phone","Opp":"desktop","PhoneOpp":"phone","Volunteer":"desktop","PhoneVolunteer":"phone","Apply":"desktop","PhoneApply":"phone","LoginChoice":"desktop","PhoneLoginChoice":"phone","Login":"desktop","PhoneLogin":"phone","About":"desktop","PhoneAbout":"phone","Terms":"desktop","PhoneTerms":"phone","Experts":"desktop","PhoneExperts":"phone","Expert":"desktop","PhoneExpert":"phone","XJoin":"desktop","PhoneXJoin":"phone","PhoneXCode":"phone","XSetup1":"desktop","PhoneXSetup1":"phone","XSetup2":"desktop","PhoneXSetup2":"phone","XSetup3":"desktop","PhoneXSetup3":"phone","PhoneXDone":"phone","XMine":"desktop","PhoneXMine":"phone","XEditDialog":"desktop","PhoneXEditBio":"phone","PhoneXMenu":"phone","PhoneXEditLinks":"phone","PhoneXPhoto":"phone","XEditExp":"desktop","PhoneXExpList":"phone","PhoneXExpForm":"phone","PhoneXQualForm":"phone","XAddExp":"desktop","PhoneXAddExp":"phone","PhoneXAddQual":"phone","RequestLogin":"desktop","PhoneRequestLogin":"phone","PhoneRequestCode":"phone","Request":"desktop","PhoneRequest":"phone","PhoneRequestSent":"phone","Requests":"desktop","PhoneRequests":"phone","PhoneRequestEdit":"phone","XInbox":"desktop","PhoneXInbox":"phone","PhoneXAccept":"phone","PhoneXAccepted":"phone","Join":"desktop","PhoneJoin":"phone","PhoneCode":"phone","Setup":"desktop","PhoneSetup":"phone","Pending":"desktop","PhonePending":"phone","PhoneFailed":"phone","PhoneFix":"phone","Profile":"desktop","PhoneProfile":"phone","PhoneEditBio":"phone","PhoneLogo":"phone","Assoc":"desktop","PhoneAssoc":"phone","Menu":"desktop","PhoneMenu":"phone","Opps":"desktop","PhoneOpps":"phone","OppMenu":"desktop","PhoneOppMenu":"phone","PhoneClose":"phone","PhoneDelete":"phone","Post1":"desktop","PhonePost1":"phone","PhonePost1Vol":"phone","PhonePost2":"phone","Post3":"desktop","PhonePost3":"phone","PhonePostDone":"phone","PhoneEdit":"phone","PhoneFixOpp":"phone","PhoneRepublish":"phone","admin":"admin","admin-done":"admin","admin-first-day":"admin","admin-email":"admin","admin-new-assoc":"admin","admin-assoc-fail":"admin","admin-opp":"admin","admin-opp-reject":"admin","admin-assoc-review":"admin","admin-assoc":"admin","admin-assoc-revoke":"admin","admin-opp-stop":"admin","admin-edit":"admin","admin-edit-reject":"admin","admin-experts":"admin","admin-experts-empty":"admin","admin-expert-new":"admin","admin-expert":"admin","admin-expert-hide":"admin","admin-expert-hidden":"admin","admin-license-warn":"admin","admin-opp-decided":"admin","admin-opp-gone":"admin","admin-error":"admin","ExpertKhalid":"desktop","PhoneExpertKhalid":"phone","ExpertFahd":"desktop","PhoneExpertFahd":"phone"};      // page -> desktop | phone | admin
  var LINKS = {"index":[["انشر فرصة","Join"],["تصفح الخبراء","Experts"],["~سارة العتيبي","Expert"],["~خالد الشهري","ExpertKhalid"],["~فهد الدوسري","ExpertFahd"],["انضم إلى الخبراء","XJoin"]],"PhoneHome":[["انشر فرصة","Join"],["تصفح الخبراء","Experts"],["~سارة العتيبي","Expert"],["~خالد الشهري","ExpertKhalid"],["~فهد الدوسري","ExpertFahd"],["انضم إلى الخبراء","XJoin"]],"LoginChoice":[["~خبير أو مستشار","XJoin"]],"PhoneLoginChoice":[["~خبير أو مستشار","XJoin"]],"Login":[["أرسل الرمز","PhoneCode?next=Opps"]],"PhoneLogin":[["أرسل الرمز","PhoneCode?next=Opps"]],"Experts":[["~خالد الشهري","ExpertKhalid"],["~فهد الدوسري","ExpertFahd"],["انضم إلى الخبراء","XJoin"]],"PhoneExperts":[["~خالد الشهري","ExpertKhalid"],["~فهد الدوسري","ExpertFahd"],["انضم إلى الخبراء","XJoin"]],"Expert":[["أرسل طلبًا","RequestLogin"]],"PhoneExpert":[["أرسل طلبًا","RequestLogin"]],"XJoin":[["حسابي","PhoneXMenu"],["أرسل رمز الدخول","PhoneXCode"]],"PhoneXJoin":[["حسابي","PhoneXMenu"],["أرسل رمز الدخول","PhoneXCode"]],"PhoneXCode":[["حسابي","PhoneXMenu"],["ادخل","XSetup1"],["غيّر البريد","back"]],"XSetup1":[["حسابي","PhoneXMenu"],["تابع","XSetup2"]],"PhoneXSetup1":[["حسابي","PhoneXMenu"],["تابع","XSetup2"]],"XSetup2":[["حسابي","PhoneXMenu"],["~تعديل","XAddExp"],["تابع","XSetup3"],["رجوع","XSetup1"],["أضف خبرة","XAddExp"],["أضف مؤهلًا","PhoneXAddQual"]],"PhoneXSetup2":[["حسابي","PhoneXMenu"],["~تعديل","XAddExp"],["تابع","XSetup3"],["رجوع","XSetup1"],["أضف خبرة","XAddExp"],["أضف مؤهلًا","PhoneXAddQual"]],"XSetup3":[["حسابي","PhoneXMenu"],["انشر الملف","PhoneXDone"],["رجوع","XSetup2"],["عدّل","XSetup1"]],"PhoneXSetup3":[["حسابي","PhoneXMenu"],["انشر الملف","PhoneXDone"],["رجوع","XSetup2"],["عدّل","XSetup1"]],"PhoneXDone":[["حسابي","PhoneXMenu"],["حسابي","PhoneXMenu"],["طلبان ينتظران ردك","XInbox"],["افتح ملفك","XMine"]],"XMine":[["حسابي","PhoneXMenu"],["غيّر الصورة","PhoneXPhoto"],["أضف صورة","PhoneXPhoto"],["تعديل المؤهلات","PhoneXQualForm"],["تعديل النبذة","PhoneXEditBio"],["حسابي","PhoneXMenu"],["طلبان ينتظران ردك","XInbox"],["تعديل الاسم والمسمى والروابط","XEditDialog"],["تعديل الخبرة","XEditExp"]],"PhoneXMine":[["حسابي","PhoneXMenu"],["حسابي","PhoneXMenu"],["طلبان ينتظران ردك","XInbox"],["تعديل النبذة","PhoneXEditBio"],["تعديل الاسم والمسمى والروابط","PhoneXEditLinks"],["غيّر الصورة","PhoneXPhoto"],["أضف صورة","PhoneXPhoto"],["تعديل الخبرة","PhoneXExpList"],["تعديل المؤهلات","PhoneXQualForm"]],"XEditDialog":[["حسابي","PhoneXMenu"],["إغلاق","XMine"],["إلغاء","XMine"],["احفظ","XMine"]],"PhoneXEditBio":[["حسابي","PhoneXMenu"],["حسابي","PhoneXMenu"],["طلبان ينتظران ردك","XInbox"],["إغلاق","XMine"],["إلغاء","XMine"],["احفظ","XMine"]],"PhoneXMenu":[["حسابي","back"],["ملفك","XMine"],["~طلبات الجمعيات","XInbox"],["طلبان ينتظران ردك","XInbox"],["خروج","index"],["عدّل","XMine"]],"PhoneXEditLinks":[["حسابي","PhoneXMenu"],["حسابي","PhoneXMenu"],["طلبان ينتظران ردك","XInbox"],["إغلاق","XMine"],["إلغاء","XMine"],["احفظ","XMine"]],"PhoneXPhoto":[["حسابي","PhoneXMenu"],["حسابي","PhoneXMenu"],["طلبان ينتظران ردك","XInbox"],["إغلاق","XMine"],["إلغاء","XMine"],["احفظ","XMine"],["اختر صورة","XMine"],["اختر صورة أخرى","XMine"],["احذف الصورة","XMine"]],"XEditExp":[["حسابي","PhoneXMenu"],["إغلاق","XMine"],["إلغاء","XMine"],["احفظ","XMine"]],"PhoneXExpList":[["حسابي","PhoneXMenu"],["حسابي","PhoneXMenu"],["طلبان ينتظران ردك","XInbox"],["أضف خبرة","PhoneXExpForm"],["إغلاق","XMine"],["تم","XMine"],["~تعديل خبرة","PhoneXExpForm"]],"PhoneXExpForm":[["حسابي","PhoneXMenu"],["حسابي","PhoneXMenu"],["طلبان ينتظران ردك","XInbox"],["إغلاق","PhoneXExpList"],["إلغاء","PhoneXExpList"],["احفظ","PhoneXExpList"],["رجوع","PhoneXExpList"]],"PhoneXQualForm":[["حسابي","PhoneXMenu"],["حسابي","PhoneXMenu"],["طلبان ينتظران ردك","XInbox"],["إغلاق","XMine"],["إلغاء","XMine"],["احفظ","XMine"]],"XAddExp":[["حسابي","PhoneXMenu"],["احفظ","XSetup2"],["إلغاء","XSetup2"],["إغلاق","XSetup2"],["تابع","XSetup3"],["رجوع","XSetup1"]],"PhoneXAddExp":[["حسابي","PhoneXMenu"],["احفظ","XSetup2"],["إلغاء","XSetup2"],["إغلاق","XSetup2"],["تابع","XSetup3"],["رجوع","XSetup1"]],"PhoneXAddQual":[["حسابي","PhoneXMenu"],["احفظ","XSetup2"],["إلغاء","XSetup2"],["إغلاق","XSetup2"],["تابع","XSetup3"],["رجوع","XSetup1"]],"RequestLogin":[["أرسل الرمز","PhoneRequestCode"],["ارجع إلى صفحة الخبير","Expert"]],"PhoneRequestLogin":[["أرسل الرمز","PhoneRequestCode"],["ارجع إلى صفحة الخبير","Expert"]],"PhoneRequestCode":[["ادخل","Request"],["غيّر البريد","back"]],"Request":[["حسابي","Menu"],["فرصك","Opps"],["~طلباتك للخبراء","Requests"],["انشر فرصة","Post1"],["العودة إلى فرصك","Opps"],["أرسل الطلب","PhoneRequestSent"],["ارجع إلى صفحة الخبير","Expert"]],"PhoneRequest":[["حسابي","Menu"],["فرصك","Opps"],["~طلباتك للخبراء","Requests"],["انشر فرصة","Post1"],["العودة إلى فرصك","Opps"],["أرسل الطلب","PhoneRequestSent"],["ارجع إلى صفحة الخبير","Expert"]],"PhoneRequestSent":[["حسابي","Menu"],["فرصك","Opps"],["~طلباتك للخبراء","Requests"],["انشر فرصة","Post1"],["العودة إلى فرصك","Opps"],["اعرض طلباتك","Requests"],["تصفح خبراء آخرين","Experts"]],"Requests":[["حسابي","Menu"],["فرصك","Opps"],["~طلباتك للخبراء","Requests"],["انشر فرصة","Post1"],["العودة إلى فرصك","Opps"],["اطلب خبيرًا آخر","Experts"]],"PhoneRequests":[["حسابي","Menu"],["فرصك","Opps"],["~طلباتك للخبراء","Requests"],["انشر فرصة","Post1"],["العودة إلى فرصك","Opps"],["اطلب خبيرًا آخر","Experts"]],"PhoneRequestEdit":[["حسابي","Menu"],["فرصك","Opps"],["~طلباتك للخبراء","Requests"],["انشر فرصة","Post1"],["العودة إلى فرصك","Opps"],["احفظ التعديل","Requests"]],"XInbox":[["حسابي","PhoneXMenu"],["حسابي","PhoneXMenu"],["طلبان ينتظران ردك","XInbox"],["أقبل الطلب","PhoneXAccept"]],"PhoneXInbox":[["حسابي","PhoneXMenu"],["حسابي","PhoneXMenu"],["طلبان ينتظران ردك","XInbox"],["أقبل الطلب","PhoneXAccept"]],"PhoneXAccept":[["حسابي","PhoneXMenu"],["B:أقبل الطلب","PhoneXAccepted"],["A:أقبل الطلب","PhoneXAccepted"],["رجوع","XInbox"]],"PhoneXAccepted":[["حسابي","PhoneXMenu"],["حسابي","PhoneXMenu"],["طلبان ينتظران ردك","XInbox"]],"Join":[["أرسل رمز الدخول","PhoneCode?next=Setup"]],"PhoneJoin":[["أرسل رمز الدخول","PhoneCode?next=Setup"]],"PhoneCode":[["ادخل","?next|Opps"],["غيّر البريد","back"]],"Setup":[["حسابي","Menu"],["فرصك","Opps"],["~طلباتك للخبراء","Requests"],["انشر فرصة","Post1"],["العودة إلى فرصك","Opps"],["أرسل للمراجعة","Pending"]],"PhoneSetup":[["حسابي","Menu"],["فرصك","Opps"],["~طلباتك للخبراء","Requests"],["انشر فرصة","Post1"],["العودة إلى فرصك","Opps"],["أرسل للمراجعة","Pending"]],"Pending":[["حسابي","Menu"],["فرصك","Opps"],["~طلباتك للخبراء","Requests"],["انشر فرصة","Post1"],["العودة إلى فرصك","Opps"]],"PhonePending":[["حسابي","Menu"],["فرصك","Opps"],["~طلباتك للخبراء","Requests"],["انشر فرصة","Post1"],["العودة إلى فرصك","Opps"]],"PhoneFailed":[["حسابي","Menu"],["فرصك","Opps"],["~طلباتك للخبراء","Requests"],["انشر فرصة","Post1"],["العودة إلى فرصك","Opps"],["صحّح البيانات","PhoneFix"]],"PhoneFix":[["حسابي","Menu"],["فرصك","Opps"],["~طلباتك للخبراء","Requests"],["انشر فرصة","Post1"],["العودة إلى فرصك","Opps"],["أرسل للمراجعة","Pending"]],"Profile":[["حسابي","Menu"],["فرصك","Opps"],["~طلباتك للخبراء","Requests"],["انشر فرصة","Post1"],["العودة إلى فرصك","Opps"],["اعرض الصفحة","Assoc"],["تعديل النبذة","PhoneEditBio"],["أضف الشعار","PhoneLogo"],["غيّر الشعار","PhoneLogo"]],"PhoneProfile":[["حسابي","Menu"],["فرصك","Opps"],["~طلباتك للخبراء","Requests"],["انشر فرصة","Post1"],["العودة إلى فرصك","Opps"],["اعرض الصفحة","Assoc"],["تعديل النبذة","PhoneEditBio"],["أضف الشعار","PhoneLogo"],["غيّر الشعار","PhoneLogo"]],"PhoneEditBio":[["حسابي","Menu"],["فرصك","Opps"],["~طلباتك للخبراء","Requests"],["انشر فرصة","Post1"],["العودة إلى فرصك","Opps"],["إغلاق","Profile"],["إلغاء","Profile"],["احفظ","Profile"]],"PhoneLogo":[["حسابي","Menu"],["فرصك","Opps"],["~طلباتك للخبراء","Requests"],["انشر فرصة","Post1"],["العودة إلى فرصك","Opps"],["إغلاق","Profile"],["اختر صورة","Profile"]],"Assoc":[["~منسق برامج تطوعية","Opp"]],"PhoneAssoc":[["~منسق برامج تطوعية","Opp"]],"Menu":[["حسابي","back"],["فرصك","Opps"],["طلباتك للخبراء","Requests"],["ملف جمعيتك","Profile"],["خروج","index"]],"PhoneMenu":[["حسابي","back"],["فرصك","Opps"],["طلباتك للخبراء","Requests"],["ملف جمعيتك","Profile"],["خروج","index"]],"Opps":[["حسابي","Menu"],["فرصك","Opps"],["~طلباتك للخبراء","Requests"],["انشر فرصة","Post1"],["العودة إلى فرصك","Opps"],["عدّل الفرصة","PhoneEdit"],["~خيارات الفرصة","OppMenu"],["أعد نشرها","PhoneRepublish"]],"PhoneOpps":[["حسابي","Menu"],["فرصك","Opps"],["~طلباتك للخبراء","Requests"],["انشر فرصة","Post1"],["العودة إلى فرصك","Opps"],["عدّل الفرصة","PhoneEdit"],["~خيارات الفرصة","OppMenu"],["أعد نشرها","PhoneRepublish"]],"OppMenu":[["حسابي","Menu"],["فرصك","Opps"],["~طلباتك للخبراء","Requests"],["انشر فرصة","Post1"],["العودة إلى فرصك","Opps"],["عدّل الفرصة","PhoneEdit"],["~خيارات الفرصة","Opps"],["أعد نشرها","PhoneRepublish"],["إغلاق","Opps"],["اعرض الفرصة","Opp"],["أغلق الفرصة","PhoneClose"]],"PhoneOppMenu":[["حسابي","Menu"],["فرصك","Opps"],["~طلباتك للخبراء","Requests"],["انشر فرصة","Post1"],["العودة إلى فرصك","Opps"],["عدّل الفرصة","PhoneEdit"],["~خيارات الفرصة","Opps"],["أعد نشرها","PhoneRepublish"],["إغلاق","Opps"],["اعرض الفرصة","Opp"],["أغلق الفرصة","PhoneClose"]],"PhoneClose":[["حسابي","Menu"],["فرصك","Opps"],["~طلباتك للخبراء","Requests"],["انشر فرصة","Post1"],["العودة إلى فرصك","Opps"],["إغلاق","Opps"],["رجوع","Opps"],["أغلق الفرصة","Opps"]],"PhoneDelete":[["حسابي","Menu"],["فرصك","Opps"],["~طلباتك للخبراء","Requests"],["انشر فرصة","Post1"],["العودة إلى فرصك","Opps"],["إغلاق","Opps"],["رجوع","Opps"],["احذف الفرصة","Opps"]],"Post1":[["حسابي","Menu"],["فرصك","Opps"],["~طلباتك للخبراء","Requests"],["انشر فرصة","Post1"],["العودة إلى فرصك","Opps"],["تابع","PhonePost2"]],"PhonePost1":[["حسابي","Menu"],["فرصك","Opps"],["~طلباتك للخبراء","Requests"],["انشر فرصة","Post1"],["العودة إلى فرصك","Opps"],["تابع","PhonePost2"]],"PhonePost1Vol":[["حسابي","Menu"],["فرصك","Opps"],["~طلباتك للخبراء","Requests"],["انشر فرصة","Post1"],["العودة إلى فرصك","Opps"],["تابع","PhonePost2"]],"PhonePost2":[["حسابي","Menu"],["فرصك","Opps"],["~طلباتك للخبراء","Requests"],["انشر فرصة","Post1"],["العودة إلى فرصك","Opps"],["تابع","Post3"],["رجوع","Post1"]],"Post3":[["حسابي","Menu"],["فرصك","Opps"],["~طلباتك للخبراء","Requests"],["انشر فرصة","Post1"],["العودة إلى فرصك","Opps"],["أرسل للمراجعة","PhonePostDone"],["رجوع","PhonePost2"],["~عدّل","Post1"]],"PhonePost3":[["حسابي","Menu"],["فرصك","Opps"],["~طلباتك للخبراء","Requests"],["انشر فرصة","Post1"],["العودة إلى فرصك","Opps"],["أرسل للمراجعة","PhonePostDone"],["رجوع","PhonePost2"],["~عدّل","Post1"]],"PhonePostDone":[["حسابي","Menu"],["فرصك","Opps"],["~طلباتك للخبراء","Requests"],["انشر فرصة","Post1"],["العودة إلى فرصك","Opps"],["اعرض فرصك","Opps"],["انشر فرصة أخرى","Post1"]],"PhoneEdit":[["حسابي","Menu"],["فرصك","Opps"],["~طلباتك للخبراء","Requests"],["انشر فرصة","Post1"],["العودة إلى فرصك","Opps"],["~عدّل","Post1"],["أرسل التعديل للمراجعة","Opps"]],"PhoneFixOpp":[["حسابي","Menu"],["فرصك","Opps"],["~طلباتك للخبراء","Requests"],["انشر فرصة","Post1"],["العودة إلى فرصك","Opps"],["أرسل للمراجعة","Opps"]],"PhoneRepublish":[["حسابي","Menu"],["فرصك","Opps"],["~طلباتك للخبراء","Requests"],["انشر فرصة","Post1"],["العودة إلى فرصك","Opps"],["~عدّل","Post1"],["أرسل للمراجعة","Opps"]],"admin":[["مراجعة#2","admin-opp"],["مراجعة#3","admin-edit"],["مراجعة#4","admin-expert-new"],["مراجعة#5","admin-expert"],["منسق برامج تطوعية","admin-edit"]],"admin-done":[["منسق برامج تطوعية","admin-edit"]],"admin-email":[["افتح لوحة الإدارة","admin"]],"admin-new-assoc":[["وثّق الجمعية","admin-done"],["ارفض التوثيق","admin-assoc-fail"]],"admin-assoc-fail":[["A:وثّق الجمعية","admin-done"],["B:ارفض التوثيق","admin-done"],["رجوع","admin-new-assoc"]],"admin-opp":[["اقبل وانشر","admin-done"],["ارفض الفرصة","admin-opp-reject"]],"admin-opp-reject":[["B:ارفض الفرصة","admin-done"],["رجوع","admin-opp"]],"admin-assoc-review":[["وثّق الجمعية","admin-done"],["ارفض التوثيق","admin-assoc-fail"]],"admin-assoc":[["ألغِ التوثيق","admin-assoc-revoke"]],"admin-assoc-revoke":[["B:ألغِ التوثيق","admin-assoc"],["رجوع","admin-assoc"]],"admin-opp-stop":[["B:أوقف الفرصة","admin-done"],["رجوع","admin-assoc"]],"admin-edit":[["اعرضها كما هي الآن","Opp"],["اقبل التعديل","admin-done"],["ارفض التعديل","admin-edit-reject"]],"admin-edit-reject":[["B:ارفض التعديل","admin-done"],["رجوع","admin-edit"]],"admin-expert-new":[["اقبل الملف","admin-experts"],["أخفِ الملف","admin-expert-hide"]],"admin-expert":[["اقبل التعديل","admin-experts"],["أخفِ الملف","admin-expert-hide"]],"admin-expert-hide":[["B:أخفِ الملف","admin-expert-hidden"],["رجوع","admin-expert"],["A:اقبل التعديل","admin-experts"]],"admin-expert-hidden":[["أظهر الملف","admin-expert"]],"admin-license-warn":[["وثّق الجمعية","admin-done"],["ارفض التوثيق","admin-assoc-fail"]],"admin-opp-decided":[["أوقف الفرصة","admin-opp-stop"]],"admin-error":[["B:ارفض الفرصة","admin-done"],["رجوع","admin-opp"]],"ExpertKhalid":[["أرسل طلبًا","RequestLogin?x=khalid"]],"PhoneExpertKhalid":[["أرسل طلبًا","RequestLogin?x=khalid"]],"ExpertFahd":[["أرسل طلبًا","RequestLogin?x=fahd"]],"PhoneExpertFahd":[["أرسل طلبًا","RequestLogin?x=fahd"]],"*":[["جمعيتي","index"],["الفرص","index"],["الخبراء","Experts"],["للجمعيات","Join"],["الأسئلة الشائعة","index#faq"],["دخول","LoginChoice"],["من نحن","About"],["الشروط والخصوصية","Terms"],["العودة للفرص","index"],["تواصل معنا","mailto:info@jamiyati.sa"],["info@jamiyati.sa","mailto:info@jamiyati.sa"]],"*admin":[["حسابك: خروج","index"],["جمعية رِفد للتنمية الأسرية","admin-assoc"]]};    // page -> [[match, target], ...]
  var file = location.pathname.split('/').pop() || 'index.html';
  var page = file.replace(/\.html$/, '') || 'index';
  if (!KIND[page]) page = 'index';
  var kind = KIND[page], w = window.innerWidth;

  // 1. Phone or desktop: open the twin that fits the screen.
  var twin = TWIN[page];
  if (twin && ((kind === 'desktop' && w < 760) || (kind === 'phone' && w >= 760))) {
    location.replace(twin + '.html' + location.search + location.hash);
    return;
  }
  var root = document.documentElement;
  root.classList.add('demo-' + kind);
  if (kind === 'phone' && !twin) root.classList.add('demo-phone-only');
  // Desktop pages are drawn at 1280px: scale them down on smaller screens.
  if ((kind === 'desktop' || kind === 'admin') && w < 1280) root.style.zoom = w / 1280;

  var X = new URLSearchParams(location.search).get('x');
  var XP = { khalid: { name: 'خالد الشهري', title: 'محاسب قانوني', years: '9 سنوات خبرة', letter: 'خ', page: 'Khalid' },
             fahd: { name: 'فهد الدوسري', title: 'مستشار تقنية', years: '5 سنوات خبرة', letter: 'ف', page: 'Fahd' } }[X];
  // Request types each expert offers, with the drawn descriptions (request form and expert sign-up boards).
  var KINDS = { 'استشارة': 'جلسة أو اتصال قصير لنصيحة في موضوع محدد', 'تدريب أو ورشة عمل': 'تدريب موظفي الجمعية أو متطوعيها',
    'مشروع محدد': 'عمل له بداية ونهاية، مثل إعداد لائحة أو تصميم حملة', 'تطوع': 'مشاركة في أنشطة الجمعية، مثل يوم صحي أو فعالية' };
  if (XP) XP.kinds = { khalid: ['استشارة', 'مشروع محدد', 'تطوع'], fahd: ['مشروع محدد', 'تطوع'] }[X];
  var FLOW = { RequestLogin: 1, PhoneRequestLogin: 1, PhoneRequestCode: 1, Request: 1, PhoneRequest: 1, PhoneRequestSent: 1 };
  function go(target) {
    if (/^mailto:/.test(target)) { location.href = target; return; }
    if (target === 'back') { history.length > 1 ? history.back() : (location.href = 'index.html'); return; }
    var q = new URLSearchParams(location.search);
    if (target.charAt(0) === '?') { var p = target.slice(1).split('|'); target = q.get(p[0]) || p[1]; }
    var hash = '', i = target.indexOf('#');
    if (i >= 0) { hash = target.slice(i); target = target.slice(0, i); }
    var qs = '', j = target.indexOf('?');
    if (j >= 0) { qs = target.slice(j); target = target.slice(0, j); }
    // Same flow on the phone: use the phone twin of the target when we are on a phone page.
    if (kind === 'phone' && TWIN[target] && KIND[target] !== 'phone') target = TWIN[target];
    if (kind !== 'phone' && TWIN[target] && KIND[target] === 'phone') target = TWIN[target];
    if (XP && (target === 'Expert' || target === 'PhoneExpert')) target += XP.page;
    if (XP && FLOW[target] && !qs) qs = '?x=' + X;
    location.href = target + '.html' + qs + hash;
  }
  function label(el) {
    var t = (el.getAttribute('aria-label') || el.textContent || '').replace(/\s+/g, ' ').trim();
    if (!t) { var img = el.querySelector('img[alt]'); if (img) t = img.getAttribute('alt'); }
    return t;
  }
  function setGo(el, target) {
    if (/^mailto:/.test(target)) { if (el.tagName === 'A') el.setAttribute('href', target); else el.setAttribute('data-go', target); return; }
    el.setAttribute('data-go', target);
    if (el.tagName === 'A') el.setAttribute('href', '#');
    el.style.cursor = 'pointer';
  }
  function wire() {
    var els = [].slice.call(document.querySelectorAll('a, button, [role=button]'));
    var rules = (LINKS['*'] || []).concat(LINKS[kind === 'admin' ? '*admin' : kind === 'phone' ? '*phone' : '*desktop'] || [], LINKS[page] || []);
    // later rules win: page rules come last
    var seen = {};
    els.forEach(function (el) {
      var t = label(el), tag = el.tagName === 'A' ? 'A' : 'B';
      seen[t] = (seen[t] || 0) + 1;
      var target = null;
      rules.forEach(function (r) {
        var m = r[0], want = null, n = null, exact = true;
        if (/^[AB]:/.test(m)) { want = m[0]; m = m.slice(2); }
        var k = m.lastIndexOf('#'); if (k > 0 && /^\d+$/.test(m.slice(k + 1))) { n = +m.slice(k + 1); m = m.slice(0, k); }
        if (m.charAt(0) === '~') { exact = false; m = m.slice(1); }
        if (want && want !== tag) return;
        if (exact ? t !== m : t.indexOf(m) !== 0) return;
        if (n && seen[t] !== n) return;
        target = r[1];
      });
      var href = el.getAttribute('href');
      var deadAnchor = href && href.length > 1 && href.charAt(0) === '#' && !document.getElementById(href.slice(1));
      var realLink = href && href !== '#' && !deadAnchor;
      if (!target) { if (deadAnchor) el.setAttribute('href', '#'); return; }
      var force = target.charAt(0) === '!';
      if (force) target = target.slice(1);
      if (realLink && !force) return;
      setGo(el, target);
    });
  }
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('[data-go], a[href="#"], form button, button[type=submit]');
    if (!el) return;
    if (el.hasAttribute('data-go')) { e.preventDefault(); go(el.getAttribute('data-go')); return; }
    if (el.getAttribute('href') === '#') e.preventDefault();
  }, true);
  document.addEventListener('submit', function (e) { e.preventDefault(); }, true);

  // 2. Phone menu for visitors, as drawn on the shared-parts canvas («القائمة مفتوحة»).
  var MENU = "<div role=\"dialog\" aria-modal=\"true\" aria-label=\"القائمة\" class=\"demo-menu\" style=\"width: 358px; border-radius: 24px; background: #ffffff; box-shadow: 0 16px 40px rgb(21 30 68 / 16%), 0 0 0 1px rgb(0 0 0 / 6%); padding: 8px 8px 12px; box-sizing: border-box; display: flex; flex-direction: column\">\r\n<span style=\"display: flex; justify-content: space-between; align-items: center; padding: 4px 8px 4px 4px; padding-inline-start: 12px\"><b style=\"font-size: 16px\">القائمة</b><button aria-label=\"إغلاق القائمة\" style=\"width: 44px; height: 44px; border: 0; border-radius: 12px; background: #ffffff; color: #1E2A5A; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 0 1px #E4E1DA\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" aria-hidden=\"true\"><path d=\"M6 6l12 12M18 6L6 18\"></path></svg></button></span>\r\n<nav aria-label=\"القائمة\" style=\"display: flex; flex-direction: column; font-size: 17px; font-weight: 500\">\r\n<a href=\"#\" style=\"min-height: 52px; padding: 0 12px; border-radius: 12px\">الفرص</a>\r\n<a href=\"#\" style=\"min-height: 52px; padding: 0 12px; border-radius: 12px\">الخبراء</a>\r\n<a href=\"#\" style=\"min-height: 52px; padding: 0 12px; border-radius: 12px\">للجمعيات</a>\r\n<a href=\"#\" style=\"min-height: 52px; padding: 0 12px; border-radius: 12px\">الأسئلة الشائعة</a>\r\n<a href=\"#\" style=\"min-height: 52px; padding: 0 12px; border-radius: 12px; border-top: 1px solid #ECE8E0; margin-top: 4px\">من نحن</a>\r\n\r\n</nav>\n</div>";
  function openMenu() {
    var bg = document.createElement('div');
    bg.className = 'demo-menu-bg';
    bg.innerHTML = MENU;
    bg.addEventListener('click', function (e) {
      if (e.target === bg || e.target.closest('[aria-label="إغلاق القائمة"]')) bg.remove();
    });
    document.body.appendChild(bg);
    var cur = { index: 'الفرص', PhoneHome: 'الفرص', PhoneExperts: 'الخبراء', PhoneExpert: 'الخبراء', PhoneJoin: 'للجمعيات', PhoneAbout: 'من نحن' }[page];
    var to = { 'الفرص': 'index', 'الخبراء': 'Experts', 'للجمعيات': 'Join', 'الأسئلة الشائعة': 'index#faq', 'من نحن': 'About' };
    [].forEach.call(bg.querySelectorAll('nav a'), function (a) {
      var t = label(a);
      if (t === cur) a.setAttribute('aria-current', 'page');
      if (to[t]) setGo(a, to[t]);
    });
    bg.querySelector('button').focus();
  }

  // 3. The request pages show the expert chosen on the experts page (drawn for Sara).
  function swapExpert() {
    if (!XP || !FLOW[page]) return;
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) {
      var v = n.nodeValue;
      if (v.indexOf('سارة العتيبي') >= 0 || v.indexOf('مستشارة حوكمة') >= 0 || v.indexOf('12 سنة خبرة') >= 0)
        n.nodeValue = v.split('سارة العتيبي').join(XP.name).split('مستشارة حوكمة').join(XP.title).split('12 سنة خبرة').join(XP.years);
    }
    [].forEach.call(document.querySelectorAll('[data-photo="sara"]'), function (el) {
      var img = el.querySelector('img');
      if (img) img.src = 'assets/experts/' + X + '.jpg'; else el.textContent = XP.letter;
      el.setAttribute('data-photo', X);
    });
    var opts = [].slice.call(document.querySelectorAll('label:has(input[name=kind])'));
    if (opts.length >= 2) {
      var onT = opts[0], offT = opts[1], box = onT.parentElement;
      XP.kinds.forEach(function (k, i) {
        var l = (i ? offT : onT).cloneNode(true);
        l.querySelector('b').textContent = k;
        l.querySelector('b').nextElementSibling.textContent = KINDS[k];
        var inp = l.querySelector('input'); inp.setAttribute('checked', i ? 'false' : 'true');
        box.insertBefore(l, onT);
      });
      opts.forEach(function (o) { o.remove(); });
    }
  }

  // 4. «الكل / وظائف / تطوع» on the home page.
  function wireTabs() {
    [].forEach.call(document.querySelectorAll('[role=tablist][aria-label="نوع الفرصة"]'), function (list) {
      var tabs = [].slice.call(list.querySelectorAll('[role=tab]'));
      var on = tabs.filter(function (t) { return t.getAttribute('aria-selected') === 'true'; })[0];
      var off = tabs.filter(function (t) { return t !== on; })[0];
      if (!on || !off) return;
      var onStyle = on.getAttribute('style'), offStyle = off.getAttribute('style');
      var cards = [].slice.call(document.querySelectorAll('a.card[data-type]'));
      tabs.forEach(function (t) {
        t.addEventListener('click', function () {
          tabs.forEach(function (o) { o.setAttribute('aria-selected', o === t ? 'true' : 'false'); o.setAttribute('style', o === t ? onStyle : offStyle); });
          var k = label(t);
          cards.forEach(function (c) {
            var vol = c.getAttribute('data-type') === 'تطوع';
            c.style.display = (k === 'الكل' || (k === 'تطوع') === vol) ? '' : 'none';
          });
        });
      });
    });
  }

  // 5. «الطلبات مفتوحة فقط» on the experts page, with the drawn count words.
  function wireOpenOnly() {
    var count = document.querySelector('[data-count]');
    [].forEach.call(document.querySelectorAll('label.chip input[type=checkbox]'), function (box) {
      var lab = box.closest('label'), offStyle = lab.getAttribute('style');
      var onStyle = offStyle.replace(/background: #ffffff/, 'background: #E9ECF4').replace(/color: #1B1F2E/, 'color: #1E2A5A')
        .replace(/font-weight: 500/, 'font-weight: 600').replace(/inset 0 0 0 1\.5px #D9D4CA/, 'inset 0 0 0 1.5px #1E2A5A');
      box.addEventListener('change', function () {
        lab.setAttribute('style', box.checked ? onStyle : offStyle);
        var n = 0;
        [].forEach.call(document.querySelectorAll('a.card[data-paused]'), function (c) {
          var hide = box.checked && c.getAttribute('data-paused') === 'flex';
          c.style.display = hide ? 'none' : ''; if (!hide) n++;
        });
        if (count) count.textContent = n === 1 ? 'خبير واحد' : n === 2 ? 'خبيران' : n + ' خبراء';
      });
    });
  }

  // 6. The sign-in code: six boxes you can type in; the last digit opens the next page.
  function wireCode() {
    [].forEach.call(document.querySelectorAll('[role=group][aria-label="رمز الدخول"], [role=group][aria-label="رمز من 6 أرقام"]'), function (g) {
      var boxes = [].slice.call(g.children).map(function (el) {
        if (el.tagName === 'INPUT') return el;
        var inp = document.createElement('input');
        inp.setAttribute('style', (el.getAttribute('style') || '') + '; font: inherit; font-size: 24px; font-weight: 600; text-align: center; min-width: 0; width: 100%; box-sizing: border-box; color: #1B1F2E');
        inp.value = el.textContent.trim();
        el.replaceWith(inp);
        return inp;
      });
      boxes.forEach(function (b, i) {
        b.setAttribute('inputmode', 'numeric'); b.setAttribute('autocomplete', i ? 'off' : 'one-time-code');
        b.setAttribute('maxlength', '1'); b.setAttribute('aria-label', 'الرقم ' + (i + 1));
        b.addEventListener('input', function () {
          var v = b.value.replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }).replace(/\D/g, '');
          if (v.length > 1) { // pasted code
            v.split('').slice(0, boxes.length - i).forEach(function (d, k) { boxes[i + k].value = d; });
          } else b.value = v;
          var next = boxes.filter(function (x) { return !x.value; })[0];
          if (next) { if (v) next.focus(); return; }
          var enter = [].filter.call(document.querySelectorAll('[data-go]'), function (e) { return label(e) === 'ادخل'; })[0];
          if (enter) setTimeout(function () { enter.click(); }, 350);
        });
        b.addEventListener('keydown', function (e) {
          if (e.key === 'Backspace' && !b.value && i > 0) { boxes[i - 1].value = ''; boxes[i - 1].focus(); }
        });
      });
    });
  }

  // 7. Choices in forms (service type, field, reasons, current job): picking one shows it as picked,
  //    using the drawn look of the picked and unpicked options of the same group.
  function looks(el) {
    var out = [el.getAttribute('style')], all = el.querySelectorAll('*');
    for (var i = 0; i < all.length; i++) out.push(all[i].getAttribute('style'));
    return out;
  }
  function wear(el, l) {
    var all = [el].concat([].slice.call(el.querySelectorAll('*')));
    if (all.length !== l.length) { if (l[0] != null) el.setAttribute('style', l[0]); return; }
    all.forEach(function (n, i) { if (l[i] == null) n.removeAttribute('style'); else n.setAttribute('style', l[i]); });
  }
  function wireChoices() {
    var inputs = [].slice.call(document.querySelectorAll('label input[type=radio], label input[type=checkbox]'));
    inputs.forEach(function (i) { var c = i.getAttribute('checked'); i.checked = c !== null && c !== 'false'; i.removeAttribute('checked'); });
    var groups = {};
    inputs.forEach(function (i) {
      var key = i.type === 'radio' && i.name ? 'r:' + i.name : 'c:' + [].indexOf.call(document.querySelectorAll('*'), i.closest('label').parentElement);
      (groups[key] = groups[key] || []).push(i);
    });
    Object.keys(groups).forEach(function (k) {
      var g = groups[k];
      var on = g.filter(function (i) { return i.checked; })[0], off = g.filter(function (i) { return !i.checked; })[0];
      if (!on || !off) return; // a single toggle: the drawn look stays
      var onLook = looks(on.closest('label')), offLook = looks(off.closest('label'));
      g.forEach(function (i) {
        i.addEventListener('change', function () {
          g.forEach(function (o) { wear(o.closest('label'), o.checked ? onLook : offLook); });
        });
      });
    });
  }

  // 8. «انسخ…» and «مشاركة»: copy for real and show the drawn toast («نُسخ الرابط», «نُسخ الرقم»).
  function toast(text) {
    var old = document.querySelector('.demo-toast'); if (old) old.remove();
    var t = document.createElement('div');
    t.className = 'demo-toast'; t.setAttribute('role', 'status');
    t.setAttribute('style', 'background: #18224D; color: #ffffff; border-radius: 12px; padding: 12px 16px; display: flex; align-items: center; gap: 10px; font-size: 15px; font-weight: 600; box-shadow: 0 8px 24px rgb(0 0 0 / 18%)');
    t.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"></path></svg><span></span>';
    t.querySelector('span').textContent = text;
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 2200);
  }
  function near(el, re) {
    for (var n = el; n && n !== document.body; n = n.parentElement) { var m = (n.textContent || '').match(re); if (m) return m[0]; }
    return '';
  }
  function copy(text) { try { navigator.clipboard.writeText(text).catch(function () {}); } catch (e) {} }
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('a, button');
    if (!el || el.hasAttribute('data-go')) return;
    var t = label(el);
    if (/^انسخ (الرقم)/.test(t)) { e.preventDefault(); copy(near(el, /05\d{8}/)); toast('نُسخ الرقم'); }
    else if (/^انسخ البريد/.test(t)) { e.preventDefault(); copy(near(el, /[\w.+-]+@[\w.-]+\.\w+/)); toast('نُسخ البريد'); }
    else if (/^انسخ/.test(t)) { e.preventDefault(); copy(location.href.split('?')[0]); toast('نُسخ الرابط'); }
    else if (t === 'مشاركة') {
      e.preventDefault();
      if (navigator.share) navigator.share({ title: document.title, url: location.href.split('?')[0] }).catch(function () {});
      else { copy(location.href.split('?')[0]); toast('نُسخ الرابط'); }
    }
  });

  // 9. The «أستقبل طلبات الجمعيات» switch turns on and off.
  function wireSwitches() {
    [].forEach.call(document.querySelectorAll('button[role=switch]'), function (b) {
      b.addEventListener('click', function () {
        var on = b.getAttribute('aria-checked') !== 'true';
        b.setAttribute('aria-checked', on ? 'true' : 'false');
        var track = b.firstElementChild, knob = track && track.firstElementChild;
        if (track) track.style.background = on ? '#1E2A5A' : '#8F8A80';
        if (knob) knob.style.insetInlineStart = on ? '23px' : '3px';
      });
    });
  }
  document.addEventListener('DOMContentLoaded', function () {
    wire(); swapExpert(); wireTabs(); wireChoices(); wireOpenOnly(); wireCode(); wireSwitches();
    [].forEach.call(document.querySelectorAll('button[aria-label="القائمة"]'), function (b) {
      b.addEventListener('click', openMenu);
    });
  });
})();
