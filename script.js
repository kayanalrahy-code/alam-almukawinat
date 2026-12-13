// قائمة التنقل للأجهزة الصغيرة
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => {
  const opened = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(opened));
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

// الاختبار التفاعلي: الأسئلة والإجابات والتفسيرات من محتوى الاختبار المرسل
const questions = [
 {q:'أيّ مما يأتي يُعد من البرامج التطبيقية الجاهزة؟',o:['برنامج معالجة النصوص Word','لغة البرمجة Python','نظام التشغيل Windows'],a:0,e:'Word من برامج معالجة النصوص، وهي من البرامج التطبيقية.'},
 {q:'أيّ مما يأتي يُعد نظام تشغيل؟',o:['لغة C','Windows','برنامج Excel'],a:1,e:'Windows أحد أمثلة أنظمة التشغيل.'},
 {q:'ما البرنامج الذي يتولى تشغيل الحاسوب والتحكم في تنفيذ المهام؟',o:['نظام التشغيل','برامج الاتصالات','برنامج معالجة النصوص'],a:0,e:'نظام التشغيل يشغّل الحاسوب ويتحكم في تنفيذ مهامه.'},
 {q:'ماذا نعني بالبرمجيات (Software)؟',o:['الأجزاء التي يمكن لمسها في الحاسوب','البرامج والتعليمات التي تجعل الحاسوب ينفذ المهام','الأجهزة الملحقة بالحاسوب فقط'],a:1,e:'البرمجيات هي البرامج والتعليمات التي تجعل الحاسوب ينفذ المهام.'},
 {q:'ما المصطلح الذي يعبّر عن الأجزاء المادية التي يمكن لمسها في الحاسوب؟',o:['Software','Programming Languages','Hardware'],a:2,e:'Hardware هو المصطلح الذي يعبّر عن المكونات المادية.'},
 {q:'أيّ مما يأتي مثال على لغة برمجة دنيا؟',o:['لغة التجميع (Assembly)','لغة بايثون (Python)','لغة باسكال (Pascal)'],a:0,e:'Assembly من أمثلة لغات البرمجة الدنيا.'},
 {q:'أيّ مجموعة تضم أمثلة على لغات برمجة عليا؟',o:['Windows وDOS','Python وPascal','Word وExcel'],a:1,e:'Python وPascal من أمثلة لغات البرمجة العليا.'},
 {q:'ما المقصود بالبرامج التطبيقية؟',o:['برامج تتحكم في تشغيل الحاسوب فقط','أجزاء الحاسوب المادية','برامج تساعد المستخدم على إنجاز مهام محددة'],a:2,e:'البرامج التطبيقية تساعد المستخدم على تنفيذ مهام محددة.'},
 {q:'أيّ مما يأتي يُعد من أمثلة برامج الجداول الإلكترونية؟',o:['Excel','Unix','Assembly'],a:0,e:'Excel برنامج للجداول الإلكترونية.'},
 {q:'أيّ عبارة تصف العلاقة الصحيحة بين المكونات المادية والبرمجيات؟',o:['البرمجيات هي الأجزاء التي يمكن لمسها','يعمل الحاسوب بالاعتماد على المكونات المادية والبرمجيات معاً','لا يحتاج الحاسوب إلى برمجيات'],a:1,e:'يحتاج الحاسوب إلى المكونات المادية والبرمجيات معاً.'}
];
const questionsHost = document.getElementById('questions');
questions.forEach((item, i) => {
  const card = document.createElement('section');
  card.className = 'question-card'; card.id = `q${i+1}-container`;
  const title = document.createElement('h2'); title.className = 'question-title';
  const number = document.createElement('span'); number.className = 'question-number'; number.textContent = i+1;
  title.append(number, document.createTextNode(item.q)); card.append(title);
  item.o.forEach((option, j) => {
    const label = document.createElement('label'); label.className = 'quiz-option';
    const input = document.createElement('input'); input.type = 'radio'; input.name = `q${i+1}`; input.value = j;
    label.append(input, document.createTextNode(option)); card.append(label);
  });
  questionsHost.append(card);
});
const quizForm = document.getElementById('quizForm');
const resultBox = document.getElementById('result-box');
const progressFill = document.getElementById('progressFill');
const progressBar = document.getElementById('progressBar');
const answeredCount = document.getElementById('answeredCount');
const progressPercent = document.getElementById('progressPercent');
const submitButton = document.getElementById('submitQuiz');
function updateProgress() {
  const answered = questions.filter((_, i) => quizForm.querySelector(`input[name="q${i+1}"]:checked`)).length;
  const percent = Math.round(answered / questions.length * 100);
  answeredCount.textContent = `تمت الإجابة عن ${answered} من ${questions.length}`;
  progressPercent.textContent = `${percent}%`; progressFill.style.width = `${percent}%`;
  progressBar.setAttribute('aria-valuenow', String(percent));
}
quizForm.addEventListener('change', updateProgress);
submitButton.addEventListener('click', () => {
  const unanswered = questions.map((_, i) => i+1).filter(i => !quizForm.querySelector(`input[name="q${i}"]:checked`));
  questions.forEach((_, i) => { document.getElementById(`q${i+1}-container`).style.borderColor = unanswered.includes(i+1) ? '#f59e0b' : 'var(--border-color)'; });
  if (unanswered.length) {
    resultBox.className = 'result-box visible average';
    resultBox.textContent = `لم تكتمل الإجابة بعد. يرجى الإجابة عن جميع الأسئلة قبل التصحيح. الأسئلة التي لم تتم الإجابة عنها: ${unanswered.join('، ')}`;
    resultBox.scrollIntoView({behavior:'smooth',block:'center'}); return;
  }
  let score = 0; const review = document.createElement('ol'); review.className = 'answer-review';
  questions.forEach((item, i) => {
    const selected = Number(quizForm.querySelector(`input[name="q${i+1}"]:checked`).value);
    const correct = selected === item.a; if (correct) score++;
    document.getElementById(`q${i+1}-container`).style.borderColor = correct ? '#10b981' : '#f59e0b';
    const li = document.createElement('li');
    const status = document.createElement('strong'); status.textContent = correct ? 'إجابة صحيحة — ' : 'إجابة غير صحيحة — ';
    li.append(status, document.createTextNode(item.e)); review.append(li);
  });
  const percentage = Math.round(score / questions.length * 100);
  const resultClass = score >= 8 ? 'success' : score >= 5 ? 'average' : 'needs-work';
  const message = score >= 8 ? 'أحسنت! لديك فهم جيد لمحتوى الدرس.' : score >= 5 ? 'نتيجة جيدة، ويمكنك تحسينها بمراجعة بعض أجزاء الدرس.' : 'راجع الدرس مرة أخرى ثم حاول من جديد.';
  resultBox.className = `result-box visible ${resultClass}`; resultBox.replaceChildren();
  const heading = document.createElement('h2'); heading.textContent = `نتيجتك: ${score} من ${questions.length}`;
  const percent = document.createElement('p'); percent.textContent = `النسبة المئوية: ${percentage}%`;
  const note = document.createElement('p'); note.textContent = message;
  const reviewHeading = document.createElement('h3'); reviewHeading.textContent = 'مراجعة الإجابات';
  resultBox.append(heading, percent, note, reviewHeading, review);
  submitButton.disabled = true; submitButton.textContent = 'تم تصحيح الاختبار';
  resultBox.scrollIntoView({behavior:'smooth',block:'start'});
});
document.getElementById('resetQuiz').addEventListener('click', () => {
  quizForm.reset(); resultBox.className = 'result-box'; resultBox.replaceChildren();
  questions.forEach((_, i) => document.getElementById(`q${i+1}-container`).style.borderColor = 'var(--border-color)');
  submitButton.disabled = false; submitButton.textContent = 'إنهاء الاختبار وتصحيح الإجابات'; updateProgress();
  window.scrollTo({top:document.getElementById('quiz').offsetTop - 80,behavior:'smooth'});
});
updateProgress();

// نموذج التواصل: تحقق محلي فقط، ولا يرسل البيانات إلى بريد أو خادم
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
contactForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!contactForm.checkValidity()) { contactForm.reportValidity(); return; }
  formStatus.textContent = 'تم التحقق من البيانات بنجاح. ملاحظة: النموذج حالياً غير مرتبط بخدمة إرسال، لذلك لم تُرسل الرسالة فعلياً.';
  formStatus.className = 'form-status visible info'; contactForm.reset();
});

// المساعد الذكي: ردود محددة مسبقاً حول موضوع الدرس
const chatWindow = document.getElementById('aiChatWindow');
const chatBody = document.getElementById('chatBody');
const userInput = document.getElementById('userInput');
const chatToggle = document.getElementById('chatToggle');
function toggleChat() {
  const open = chatWindow.style.display !== 'flex';
  chatWindow.style.display = open ? 'flex' : 'none'; chatToggle.setAttribute('aria-expanded', String(open));
  if (open) userInput.focus();
}
document.getElementById('chatToggle').addEventListener('click', toggleChat);
document.getElementById('chatClose').addEventListener('click', toggleChat);
function addMessage(text, className) {
  const message = document.createElement('div'); message.className = `msg ${className}`;
  message.textContent = text; chatBody.append(message); chatBody.scrollTop = chatBody.scrollHeight;
}
function getBotReply(question) {
  const q = question.toLowerCase();
  if (q.includes('ما هي البرمجيات') || q.includes('software')) return 'البرمجيات هي المكونات والبرامج المخزنة في الحاسوب، وهي التي تعطي الأوامر للمكونات المادية لتنفيذ المهام.';
  if (q.includes('انواع') || q.includes('تصنيف')) return 'تنقسم البرمجيات إلى نوعين أساسيين: برمجيات النظام مثل Windows، والبرامج التطبيقية مثل Word وExcel.';
  if (q.includes('نظام التشغيل') || q.includes('operating')) return 'نظام التشغيل مجموعة برامج تعمل على تشغيل الحاسوب والتحكم في تنفيذ المهام. ومن أمثلته Windows وUnix وDOS.';
  if (q.includes('لغات البرمجة')) return 'لغات البرمجة نوعان: لغات دنيا مثل Assembly، ولغات عليا مثل Python وPascal وC++ وVisual Basic.';
  if (q.includes('البرامج التطبيقية')) return 'البرامج التطبيقية تساعد المستخدم على إنجاز مهام محددة، مثل Word للكتابة وExcel للجداول الإلكترونية والبرامج التعليمية.';
  if (q.includes('اختبار') || q.includes('quiz')) return 'انتقل إلى قسم الاختبار التفاعلي، وأجب عن الأسئلة العشرة، ثم اضغط «إنهاء الاختبار وتصحيح الإجابات» لمعرفة درجتك.';
  if (q.includes('مرحبا') || q.includes('السلام')) return 'وعليكم السلام! كيف أستطيع مساعدتك في درس البرمجيات؟';
  return 'يمكنني الإجابة عن أسئلة حول البرمجيات، وأنواعها، ونظام التشغيل، ولغات البرمجة، والبرامج التطبيقية. جرب أن تسألني عن أحد هذه الموضوعات.';
}
function sendAIMessage() {
  const question = userInput.value.trim(); if (!question) return;
  addMessage(question, 'user-msg'); userInput.value = '';
  window.setTimeout(() => addMessage(getBotReply(question), 'bot-msg'), 500);
}
document.getElementById('sendMessage').addEventListener('click', sendAIMessage);
userInput.addEventListener('keydown', event => { if (event.key === 'Enter') sendAIMessage(); });
