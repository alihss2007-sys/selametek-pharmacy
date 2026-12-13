// 1) قائمة الموبايل: الزر يفتح القائمة ويغلقها
const menuBtn = document.getElementById('menu-btn');   // زر القائمة
const menu = document.getElementById('menu');          // قائمة الروابط
if (menuBtn && menu) {
  menuBtn.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');      // يضيف/يشيل الكلاس open
    menuBtn.setAttribute('aria-expanded', isOpen);     // يخبر قارئ الشاشة بالحالة
  });
}

// 2) التحقق من نموذج الاتصال (يشتغل فقط في صفحة contact)
const form = document.getElementById('contact-form');
if (form) {
  // لكل حقل: دالة ترجع true إذا القيمة صحيحة، أو رسالة الخطأ
  const rules = {
    name: v => v.trim().length >= 3 || 'اكتب اسمك (3 أحرف على الأقل).',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'اكتب بريداً إلكترونياً صحيحاً مثل name@mail.com.',
    subject: v => v.trim().length >= 3 || 'اكتب موضوع الرسالة.',
    message: v => v.trim().length >= 10 || 'اكتب رسالة لا تقل عن 10 أحرف.'
  };

  form.addEventListener('submit', event => {
    event.preventDefault();                            // يمنع إعادة تحميل الصفحة
    let allValid = true;
    for (const id in rules) {
      const input = document.getElementById(id);
      const result = rules[id](input.value);           // true أو نص الخطأ
      const valid = result === true;
      document.getElementById(id + '-error').textContent = valid ? '' : result;
      input.classList.toggle('invalid', !valid);       // يلوّن الحقل الخطأ بالأحمر
      if (!valid) allValid = false;
    }
    const status = document.getElementById('form-status');
    if (allValid) {
      status.textContent = 'تم استلام رسالتك. سنرد عليك قريباً.';
      form.reset();
    } else {
      status.textContent = 'صحّح الحقول المعلّمة ثم أعد الإرسال.';
    }
  });








  
}
