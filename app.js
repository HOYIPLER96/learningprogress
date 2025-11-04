// 双语翻译数据
const translations = {
  zh: {
    title: "双语学习进度系统",
    addStudent: "添加学生",
    exportData: "导出PDF",
    importData: "导入数据",
    searchPlaceholder: "搜索学生...",
    studentName: "学生姓名",
    class: "班级",
    currentMonth: "本月日期",
    learnedPoints: "本月已学知识点",
    masteryStatus: "掌握情况",
    mastered: "已掌握",
    needReview: "待巩固",
    notMastered: "未掌握",
    homeworkRate: "作业完成率 (%)",
    participation: "课堂参与度",
    high: "高",
    medium: "中",
    low: "低",
    classPerformance: "课堂表现 (1-5分)",
    homeworkQuality: "作业质量 (1-5分)",
    testScore: "测试成绩 (百分制)",
    strengths: "优点评语",
    improvements: "待改善方向",
    cancel: "取消",
    save: "保存",
    edit: "编辑",
    delete: "删除",
    viewLink: "查看链接",
    overallScore: "综合评分",
    copyLink: "复制链接",
    copied: "已复制！",
    confirmDelete: "确定要删除这个学生吗？",
    deleteSuccess: "删除成功",
    saveSuccess: "保存成功",
    noStudents: "暂无学生数据",
    addFirst: "点击上方按钮添加第一个学生"
  },
  en: {
    title: "Bilingual Learning Progress System",
    addStudent: "Add Student",
    exportData: "Export Data",
    importData: "Import Data",
    searchPlaceholder: "Search students...",
    studentName: "Student Name",
    class: "Class",
    currentMonth: "Current Month",
    learnedPoints: "Monthly Learned Knowledge Points",
    masteryStatus: "Mastery Status",
    mastered: "Mastered",
    needReview: "Need Review",
    notMastered: "Not Mastered",
    homeworkRate: "Homework Completion Rate (%)",
    participation: "Class Participation",
    high: "High",
    medium: "Medium",
    low: "Low",
    classPerformance: "Class Performance (1-5)",
    homeworkQuality: "Homework Quality (1-5)",
    testScore: "Test Score (100-point scale)",
    strengths: "Strengths Comments",
    improvements: "Areas for Improvement",
    cancel: "Cancel",
    save: "Save",
    edit: "Edit",
    delete: "Delete",
    viewLink: "View Link",
    overallScore: "Overall Score",
    copyLink: "Copy Link",
    copied: "Copied!",
    confirmDelete: "Are you sure you want to delete this student?",
    deleteSuccess: "Deleted successfully",
    saveSuccess: "Saved successfully",
    noStudents: "No student data",
    addFirst: "Click the button above to add your first student"
  }
};

let currentLanguage = localStorage.getItem('language') || 'zh';
let students = JSON.parse(localStorage.getItem('students') || '[]');
let editingStudentId = null;

// 初始化
document.addEventListener('DOMContentLoaded', function() {
  loadLanguage();
  renderStudents();
});

// 切换语言
function switchLanguage(lang) {
  currentLanguage = lang;
  localStorage.setItem('language', lang);
  loadLanguage();
  renderStudents();
}

// 加载语言
function loadLanguage() {
  const t = translations[currentLanguage];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) el.textContent = t[key];
  });
  
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (t[key]) el.placeholder = t[key];
  });
  
  // 更新语言按钮状态
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  event.target?.classList.add('active');
  
  // 更新选项文本
  document.querySelectorAll('select option').forEach(opt => {
    const key = opt.getAttribute('data-i18n');
    if (key && t[key]) opt.textContent = t[key];
  });
}

// 渲染学生列表
function renderStudents(filteredStudents = null) {
  const container = document.getElementById('studentsContainer');
  const list = filteredStudents || students;
  
  if (list.length === 0) {
    container.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <div class="empty-state-icon">📚</div>
        <h3 data-i18n="noStudents">暂无学生数据</h3>
        <p data-i18n="addFirst">点击上方按钮添加第一个学生</p>
      </div>
    `;
    loadLanguage();
    return;
  }
  
  container.innerHTML = list.map(student => createStudentCard(student)).join('');
  loadLanguage();
}

// 创建学生卡片
function createStudentCard(student) {
  const t = translations[currentLanguage];
  const overallScore = calculateOverallScore(student);
  const month = formatMonth(student.currentMonth);
  
  const masteryStatusMap = {
    zh: { mastered: '已掌握', needReview: '待巩固', notMastered: '未掌握' },
    en: { mastered: 'Mastered', needReview: 'Need Review', notMastered: 'Not Mastered' }
  };
  
  const participationMap = {
    zh: { high: '高', medium: '中', low: '低' },
    en: { high: 'High', medium: 'Medium', low: 'Low' }
  };
  
  return `
    <div class="student-card">
      <div class="student-header">
        <div>
          <div class="student-name">${student.name}</div>
          <div class="student-class">${t.class}: ${student.class} | ${t.currentMonth}: ${month}</div>
        </div>
        <a href="parent-view.html?id=${student.id}&lang=${currentLanguage}" 
           class="view-link-btn" 
           target="_blank" 
           data-i18n="viewLink">查看链接</a>
      </div>
      
      <div class="progress-section">
        <div class="progress-label">
          <span data-i18n="homeworkRate">作业完成率</span>
          <span>${student.homeworkRate}%</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" style="width: ${student.homeworkRate}%"></div>
        </div>
      </div>
      
      <div class="score-section">
        <div class="score-item">
          <div class="score-value">${student.classPerformance}</div>
          <div class="score-label" data-i18n="classPerformance">课堂表现</div>
        </div>
        <div class="score-item">
          <div class="score-value">${student.homeworkQuality}</div>
          <div class="score-label" data-i18n="homeworkQuality">作业质量</div>
        </div>
        ${student.testScore && student.testScore > 0 ? `
        <div class="score-item">
          <div class="score-value">${student.testScore}</div>
          <div class="score-label" data-i18n="testScore">测试成绩</div>
        </div>
        ` : ''}
      </div>
      
      <div class="comments-section">
        <div class="comment-label" data-i18n="masteryStatus">掌握情况</div>
        <div class="comment-box">
          ${masteryStatusMap[currentLanguage][student.masteryStatus]}
        </div>
        
        <div class="comment-label" style="margin-top: 10px;" data-i18n="participation">课堂参与度</div>
        <div class="comment-box">
          ${participationMap[currentLanguage][student.participation]}
        </div>
        
        <div class="comment-label" style="margin-top: 10px;" data-i18n="strengths">优点评语</div>
        <div class="comment-box">${student.strengths || '-'}</div>
        
        <div class="comment-label" style="margin-top: 10px;" data-i18n="improvements">待改善方向</div>
        <div class="comment-box">${student.improvements || '-'}</div>
      </div>
      
      <div class="action-buttons">
        <button class="btn btn-primary btn-small" onclick="editStudent('${student.id}')" data-i18n="edit">编辑</button>
        <button class="btn btn-secondary btn-small" onclick="deleteStudent('${student.id}')" data-i18n="delete">删除</button>
        <button class="btn btn-success btn-small" onclick="copyParentLink('${student.id}')" data-i18n="copyLink">复制链接</button>
      </div>
    </div>
  `;
}

// 计算综合评分
function calculateOverallScore(student) {
  const classPerformance = (student.classPerformance / 5) * 100;
  const homeworkQuality = (student.homeworkQuality / 5) * 100;
  const testScore = student.testScore;
  
  // 权重：课堂表现30%，作业质量30%，测试成绩40%
  const overall = (classPerformance * 0.3) + (homeworkQuality * 0.3) + (testScore * 0.4);
  return overall;
}

// 格式化月份
function formatMonth(monthStr) {
  if (!monthStr) return '';
  const [year, month] = monthStr.split('-');
  const months = {
    zh: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  };
  return currentLanguage === 'zh' 
    ? `${year}年${months.zh[parseInt(month) - 1]}` 
    : `${months.en[parseInt(month) - 1]} ${year}`;
}

// 打开添加模态框
function openAddModal(student = null) {
  editingStudentId = student ? student.id : null;
  const modal = document.getElementById('studentModal');
  const form = document.getElementById('studentForm');
  const title = document.getElementById('modalTitle');
  
  if (student) {
    title.textContent = translations[currentLanguage].edit || '编辑学生';
    document.getElementById('studentName').value = student.name;
    document.getElementById('studentClass').value = student.class;
    document.getElementById('currentMonth').value = student.currentMonth;
    document.getElementById('learnedPoints').value = student.learnedPoints || '';
    document.getElementById('masteryStatus').value = student.masteryStatus;
    document.getElementById('homeworkRate').value = student.homeworkRate;
    document.getElementById('participation').value = student.participation;
    document.getElementById('classPerformance').value = student.classPerformance;
    document.getElementById('homeworkQuality').value = student.homeworkQuality;
    document.getElementById('testScore').value = student.testScore;
    document.getElementById('strengths').value = student.strengths || '';
    document.getElementById('improvements').value = student.improvements || '';
  } else {
    form.reset();
    title.textContent = translations[currentLanguage].addStudent;
    // 设置默认日期为当前月份
    const now = new Date();
    document.getElementById('currentMonth').value = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  }
  
  modal.classList.add('active');
}

// 关闭模态框
function closeModal() {
  document.getElementById('studentModal').classList.remove('active');
  editingStudentId = null;
}

// 保存学生
function saveStudent(event) {
  event.preventDefault();
  
  const studentData = {
    id: editingStudentId || generateId(),
    name: document.getElementById('studentName').value,
    class: document.getElementById('studentClass').value,
    currentMonth: document.getElementById('currentMonth').value,
    learnedPoints: document.getElementById('learnedPoints').value,
    masteryStatus: document.getElementById('masteryStatus').value,
    homeworkRate: parseInt(document.getElementById('homeworkRate').value) || 0,
    participation: document.getElementById('participation').value,
    classPerformance: parseInt(document.getElementById('classPerformance').value) || 3,
    homeworkQuality: parseInt(document.getElementById('homeworkQuality').value) || 3,
    testScore: parseInt(document.getElementById('testScore').value) || 0,
    strengths: document.getElementById('strengths').value,
    improvements: document.getElementById('improvements').value,
    createdAt: editingStudentId ? students.find(s => s.id === editingStudentId)?.createdAt || Date.now() : Date.now(),
    updatedAt: Date.now()
  };
  
  if (editingStudentId) {
    const index = students.findIndex(s => s.id === editingStudentId);
    students[index] = studentData;
  } else {
    students.push(studentData);
  }
  
  saveStudents();
  renderStudents();
  closeModal();
  alert(translations[currentLanguage].saveSuccess);
}

// 编辑学生
function editStudent(id) {
  const student = students.find(s => s.id === id);
  if (student) {
    openAddModal(student);
  }
}

// 删除学生
function deleteStudent(id) {
  if (confirm(translations[currentLanguage].confirmDelete)) {
    students = students.filter(s => s.id !== id);
    saveStudents();
    renderStudents();
    alert(translations[currentLanguage].deleteSuccess);
  }
}

// 复制家长链接
function copyParentLink(id) {
  const url = `${window.location.origin}${window.location.pathname.replace('index.html', 'parent-view.html')}?id=${id}&lang=${currentLanguage}`;
  navigator.clipboard.writeText(url).then(() => {
    alert(translations[currentLanguage].copied);
  }).catch(() => {
    // 降级方案
    const textarea = document.createElement('textarea');
    textarea.value = url;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    alert(translations[currentLanguage].copied);
  });
}

// 搜索学生
function filterStudents() {
  const searchTerm = document.getElementById('searchBox').value.toLowerCase();
  const filtered = students.filter(student => 
    student.name.toLowerCase().includes(searchTerm) ||
    student.class.toLowerCase().includes(searchTerm)
  );
  renderStudents(filtered);
}

// 导出为PDF（使用html2canvas截图，避免中文字体乱码）
async function exportToPDF() {
  if (students.length === 0) {
    alert(translations[currentLanguage].noStudents || '暂无学生数据');
    return;
  }

  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF('p', 'mm', 'a4');
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 10; // 更小边距以适应内容

  // 创建临时容器用于渲染学生卡片
  const temp = document.createElement('div');
  temp.style.position = 'fixed';
  temp.style.left = '-10000px';
  temp.style.top = '0';
  temp.style.width = '800px'; // 统一渲染宽度，保证清晰度
  document.body.appendChild(temp);

  // 逐个学生生成截图并加入PDF
  for (let i = 0; i < students.length; i++) {
    const student = students[i];

    // 构建单个学生卡片HTML（复用现有渲染）
    const wrapper = document.createElement('div');
    wrapper.innerHTML = createStudentCard(student);
    // 去掉操作按钮，避免在PDF中出现
    const actions = wrapper.querySelector('.action-buttons');
    if (actions) actions.remove();
    // 去掉“查看链接”按钮
    const viewBtn = wrapper.querySelector('.view-link-btn');
    if (viewBtn) viewBtn.remove();

    temp.appendChild(wrapper);

    // 等待样式应用
    await new Promise(r => setTimeout(r, 50));

    // 使用html2canvas截图
    const canvas = await html2canvas(wrapper, { scale: 2, backgroundColor: '#ffffff' });
    const imgData = canvas.toDataURL('image/jpeg', 0.95);

    // 计算缩放以适配A4
    const imgWidth = pageWidth - margin * 2;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    // 如果不是第一页则新增页
    if (i > 0) pdf.addPage();
    pdf.addImage(imgData, 'JPEG', margin, margin, imgWidth, Math.min(imgHeight, pageHeight - margin * 2));

    // 如果一张卡片高度超过一页，继续分页（切割剩余部分）
    let remainingHeight = imgHeight - (pageHeight - margin * 2);
    let sY = (canvas.height * (pageHeight - margin * 2)) / imgHeight; // 起始裁剪Y
    while (remainingHeight > 0) {
      pdf.addPage();
      const sliceCanvas = document.createElement('canvas');
      sliceCanvas.width = canvas.width;
      const sliceHeight = Math.min(
        canvas.height - sY,
        (canvas.width * (pageHeight - margin * 2)) / imgWidth
      );
      sliceCanvas.height = sliceHeight;
      const ctx = sliceCanvas.getContext('2d');
      ctx.drawImage(
        canvas,
        0,
        sY,
        canvas.width,
        sliceHeight,
        0,
        0,
        canvas.width,
        sliceHeight
      );
      const partImg = sliceCanvas.toDataURL('image/jpeg', 0.95);
      pdf.addImage(partImg, 'JPEG', margin, margin, imgWidth, pageHeight - margin * 2);
      remainingHeight -= (pageHeight - margin * 2);
      sY += sliceHeight;
    }

    // 清理当前卡片节点
    temp.removeChild(wrapper);
  }

  document.body.removeChild(temp);

  const fileName = `学习进度报告_${new Date().toISOString().split('T')[0]}.pdf`;
  pdf.save(fileName);
}

// 导入数据
function importData() {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.json';
  input.onchange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const imported = JSON.parse(event.target.result);
          if (Array.isArray(imported)) {
            if (confirm(translations[currentLanguage].confirmDelete.replace('删除这个学生', '替换所有学生数据'))) {
              students = imported;
              saveStudents();
              renderStudents();
              alert(translations[currentLanguage].saveSuccess);
            }
          } else {
            alert('Invalid data format');
          }
        } catch (error) {
          alert('Error importing data: ' + error.message);
        }
      };
      reader.readAsText(file);
    }
  };
  input.click();
}

// 保存到localStorage
function saveStudents() {
  localStorage.setItem('students', JSON.stringify(students));
}

// 生成ID
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

