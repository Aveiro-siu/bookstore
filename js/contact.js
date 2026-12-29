/* 实验 15：客户服务表单验证（教材 21.8.3） */
const form = document.getElementById('contact');
const message = document.getElementById('message');
const summary = document.getElementById('submitmessage');
let timer;

// 保留 HTML 的校验规则，提交时统一在各字段旁提示错误。
form.noValidate = true;
document.getElementById('name').focus();
form.addEventListener('submit', event => {
    event.preventDefault();
    clearPreview();
    form.classList.add('checked');
    if (!form.checkValidity()) {
        form.querySelector('input:invalid').focus();
        return;
    }
    showPreview();
    timer = setTimeout(() => {
        if (confirm('确定提交吗？')) form.submit();
    }, 2000);
});

// 年龄显示选项文字，多选的爱好用顿号分隔。
function showPreview() {
    const data = new FormData(form);
    const age = form.elements.age.selectedOptions[0]?.text || '未选择';
    const interests = data.getAll('interest').join('、') || '未选择';
    summary.textContent = `姓名：${data.get('name')}
性别：${data.get('sex') || '未选择'}
年龄范围：${age}
爱好：${interests}
电子邮件：${data.get('email')}
固定电话：${data.get('telephone')}
公司：${data.get('company')}`;
    if (data.get('content')) summary.textContent += '\n内容：' + data.get('content');
    message.hidden = false;
    message.scrollIntoView({ block: 'nearest' });
}

// 修改、重填或再次发送时，取消上一次的确认计时。
function clearPreview() {
    clearTimeout(timer);
    message.hidden = true;
    summary.textContent = '';
}
form.addEventListener('input', clearPreview);
form.addEventListener('reset', () => {
    clearPreview();
    form.classList.remove('checked');
});

// 确认后由 GET 返回本页，恢复表单和摘要，不再触发确认框。
const saved = new URLSearchParams(location.search);
if (saved.has('name')) {
    for (const field of form.elements) {
        if (!field.name || !saved.has(field.name)) continue;
        if (field.type === 'radio' || field.type === 'checkbox') {
            field.checked = saved.getAll(field.name).includes(field.value);
        } else {
            field.value = saved.get(field.name);
        }
    }
    if (form.checkValidity()) showPreview();
} else {
    form.scrollIntoView({ block: 'center' });
}
