const resultsData = {
    '10thA': {
        'students': {
            '12': { name: 'Ali Ahmed', parent: 'Ahmed Khan' },
            '13': { name: 'Sakib Khan', parent: 'Imran Khan' },
            '14': { name: 'Bilal Yousuf', parent: 'Yousuf Ali' },
            '15': { name: 'Shahrukh Husain', parent: 'Mohammad Hussain' },
			'35': { name: 'Raja Najaf Khan', parent: 'Main Kyo Batao' }
        },
        'English': {
            '1': { totalMarks: 50, passMarks: 25, students: { '12': 48, '13': 22, '14': 35, '15': 40, '35': 50 } },
            '2': { totalMarks: 50, passMarks: 25, students: { '12': 40, '13': 30, '14': 28, '15': 45, '35': 50 } },
            '3': { totalMarks: 50, passMarks: 25, students: { '12': 42, '13': 35, '14': 32, '15': 48, '35': 50 } },
            '4': { totalMarks: 50, passMarks: 25, students: { '12': 45, '13': 38, '14': 30, '15': 49, '35': 50 } }
        },
        'Urdu': {
            '1': { totalMarks: 50, passMarks: 25, students: { '12': 45, '13': 20, '14': 38, '15': 42, '35': 50 } },
            '2': { totalMarks: 50, passMarks: 25, students: { '12': 38, '13': 28, '14': 32, '15': 45, '35': 50 } },
            '3': { totalMarks: 50, passMarks: 25, students: { '12': 48, '13': 35, '14': 40, '15': 48, '35': 50 } }
        },
        'Math': {
            '1': { totalMarks: 60, passMarks: 30, students: { '12': 55, '13': 25, '14': 40, '15': 58, '35': 60 } },
            '2': { totalMarks: 60, passMarks: 30, students: { '12': 52, '13': 32, '14': 45, '15': 56, '35': 60 } },
            '3': { totalMarks: 60, passMarks: 30, students: { '12': 58, '13': 40, '14': 50, '15': 59, '35': 60 } },
            '4': { totalMarks: 60, passMarks: 30, students: { '12': 50, '13': 35, '14': 48, '15': 55, '35': 60 } },
            '5': { totalMarks: 60, passMarks: 30, students: { '12': 60, '13': 45, '14': 55, '15': 60, '35': 60 } }
        },
        'Physics': {
            '1': { totalMarks: 50, passMarks: 25, students: { '12': 45, '13': 20, '14': 35, '15': 42, '35': 50 } },
            '2': { totalMarks: 50, passMarks: 25, students: { '12': 48, '13': 25, '14': 40, '15': 45, '35': 50 } },
            '3': { totalMarks: 50, passMarks: 25, students: { '12': 40, '13': 30, '14': 38, '15': 48, '35': 50 } }
        },
        'Chemistry': {
            '1': { totalMarks: 50, passMarks: 25, students: { '12': 42, '13': 22, '14': 38, '15': 45, '35': 50 } },
            '2': { totalMarks: 50, passMarks: 25, students: { '12': 45, '13': 28, '14': 40, '15': 48, '35': 50 } },
            '3': { totalMarks: 50, passMarks: 25, students: { '12': 48, '13': 30, '14': 42, '15': 49, '35': 50 } }
        },
        'Computer': {
            '1': { totalMarks: 40, passMarks: 20, students: { '12': 35, '13': 18, '14': 32, '15': 38, '35': 40 } },
            '2': { totalMarks: 30, passMarks: 15, students: { '12': 25, '13': 16, '14': 22, '15': 28, '35': 30 } },
            '3': { totalMarks: 50, passMarks: 25, students: { '12': 45, '13': 20, '14': 35, '15': 42, '35': 50 } },
            '4': { totalMarks: 50, passMarks: 25, students: { '12': 48, '13': 25, '14': 40, '15': 45, '35': 50 } }
        },
        'TQ': {
            '1': { totalMarks: 30, passMarks: 15, students: { '12': 28, '13': 20, '14': 25, '15': 30, '35': 30 } },
            '2': { totalMarks: 40, passMarks: 20, students: { '12': 35, '13': 22, '14': 30, '15': 38, '35': 40 } }
        },
        'Biology': {
            '1': { totalMarks: 50, passMarks: 25, students: { '12': 45, '13': 28, '14': 35, '15': 42, '35': 50 } },
            '2': { totalMarks: 50, passMarks: 25, students: { '12': 40, '13': 30, '14': 32, '15': 45, '35': 50 } },
            '3': { totalMarks: 50, passMarks: 25, students: { '12': 48, '13': 35, '14': 40, '15': 48, '35': 50 } }
        },
        'PakStudy': {
            '1': { totalMarks: 40, passMarks: 20, students: { '12': 38, '13': 25, '14': 32, '15': 35, '35': 40 } },
            '2': { totalMarks: 50, passMarks: 25, students: { '12': 45, '13': 30, '14': 35, '15': 42, '35': 50 } }
        }
    },
    '10thB': {
        'students': {
            '12': { name: 'Usman Ali', parent: 'Ali Akbar' },
            '13': { name: 'Ali Siddiqui', parent: 'Siddiqui Ahmed' },
            '14': { name: 'Omar Farooq', parent: 'Farooq Ahmad' },
            '15': { name: 'Adil Malik', parent: 'Malik Iqbal' }
        },
        'English': {
            '1': { totalMarks: 50, passMarks: 25, students: { '12': 38, '13': 42, '14': 28, '15': 45 } },
            '2': { totalMarks: 50, passMarks: 25, students: { '12': 42, '13': 35, '14': 30, '15': 40 } }
        },
        'Urdu': {
            '1': { totalMarks: 50, passMarks: 25, students: { '12': 40, '13': 38, '14': 32, '15': 42 } }
        },
        'Math': {
            '1': { totalMarks: 60, passMarks: 30, students: { '12': 50, '13': 45, '14': 35, '15': 52 } }
        },
        'Physics': {
            '1': { totalMarks: 50, passMarks: 25, students: { '12': 40, '13': 35, '14': 28, '15': 38 } }
        },
        'Chemistry': {
            '1': { totalMarks: 50, passMarks: 25, students: { '12': 38, '13': 32, '14': 25, '15': 40 } }
        },
        'Computer': {
            '1': { totalMarks: 40, passMarks: 20, students: { '12': 32, '13': 28, '14': 22, '15': 35 } },
            '2': { totalMarks: 30, passMarks: 15, students: { '12': 25, '13': 20, '14': 18, '15': 28 } }
        },
        'TQ': {
            '1': { totalMarks: 30, passMarks: 15, students: { '12': 25, '13': 20, '14': 18, '15': 28 } }
        },
        'Biology': {
            '1': { totalMarks: 50, passMarks: 25, students: { '12': 40, '13': 35, '14': 30, '15': 42 } }
        },
        'PakStudy': {
            '1': { totalMarks: 40, passMarks: 20, students: { '12': 35, '13': 30, '14': 25, '15': 38 } }
        }
    },
    '10thC': {
        'students': {
            '12': { name: 'Shahzaib Hassan', parent: 'Hassan Raza' },
            '13': { name: 'Haris Malik', parent: 'Malik Asif' },
            '14': { name: 'Ali Khan', parent: 'Khan Sahab' },
            '15': { name: 'Faisal Iqbal', parent: 'Iqbal Ahmed' }
        },
        'English': {
            '1': { totalMarks: 50, passMarks: 25, students: { '12': 40, '13': 35, '14': 42, '15': 38 } }
        },
        'Computer': {
            '1': { totalMarks: 40, passMarks: 20, students: { '12': 35, '13': 30, '14': 38, '15': 32 } }
        },
        'TQ': {
            '1': { totalMarks: 30, passMarks: 15, students: { '12': 28, '13': 25, '14': 30, '15': 26 } }
        },
        'Biology': {
            '1': { totalMarks: 50, passMarks: 25, students: { '12': 42, '13': 38, '14': 45, '15': 40 } }
        },
        'PakStudy': {
            '1': { totalMarks: 40, passMarks: 20, students: { '12': 35, '13': 32, '14': 38, '15': 34 } }
        }
    },
    '10thD': {
        'students': {
            '12': { name: 'Sanaullah Khan', parent: 'Khan Bahadur' },
            '13': { name: 'Raza Ahmed', parent: 'Ahmed Hassan' },
            '14': { name: 'Tariq Jamil', parent: 'Jamil Ahmed' },
            '15': { name: 'Ali Shah', parent: 'Shah Sahib' }
        },
        'English': {
            '1': { totalMarks: 50, passMarks: 25, students: { '12': 45, '13': 38, '14': 40, '15': 42 } }
        },
        'TQ': {
            '1': { totalMarks: 30, passMarks: 15, students: { '12': 28, '13': 25, '14': 30, '15': 26 } }
        },
        'Biology': {
            '1': { totalMarks: 50, passMarks: 25, students: { '12': 42, '13': 38, '14': 45, '15': 40 } }
        },
        'PakStudy': {
            '1': { totalMarks: 40, passMarks: 20, students: { '12': 35, '13': 32, '14': 38, '15': 34 } }
        }
    },
    '10thE': {
        'students': {
            '12': { name: 'Kamran Ali', parent: 'Ali Shan' },
            '13': { name: 'Ali Akhtar', parent: 'Akhtar Hussain' },
            '14': { name: 'Javed Iqbal', parent: 'Iqbal Khan' },
            '15': { name: 'Bilo Khitran', parent: 'Shah Bilo' }
        },
        'English': {
            '1': { totalMarks: 50, passMarks: 25, students: { '12': 38, '13': 42, '14': 35, '15': 40 } }
        },
        'TQ': {
            '1': { totalMarks: 30, passMarks: 15, students: { '12': 25, '13': 28, '14': 22, '15': 30 } }
        },
        'Biology': {
            '1': { totalMarks: 50, passMarks: 25, students: { '12': 40, '13': 45, '14': 35, '15': 42 } }
        },
        'PakStudy': {
            '1': { totalMarks: 40, passMarks: 20, students: { '12': 35, '13': 38, '14': 32, '15': 36 } }
        }
    }
};

const subjectIcons = {
    'English': 'fa-book',
    'Urdu': 'fa-language',
    'Math': 'fa-calculator',
    'Physics': 'fa-atom',
    'Chemistry': 'fa-flask',
    'Computer': 'fa-laptop-code',
    'TQ': 'fa-quran',
    'Biology': 'fa-dna',
    'PakStudy': 'fa-landmark'
};

// DOM Elements
const classSelect = document.getElementById('class-select');
const subjectGrid = document.getElementById('subject-grid');
const subjectSelect = document.getElementById('subject');
const testSelect = document.getElementById('test');
const searchForm = document.getElementById('search-form');
const resultDisplay = document.getElementById('result-display');
const studentInfoSection = document.getElementById('student-info');
const messageContainer = document.getElementById('message-container');

// Functions
function updateSubjectCards() {
    const currentClass = classSelect.value;
    const subjects = resultsData[currentClass];
    subjectGrid.innerHTML = '';
    subjectSelect.innerHTML = '<option value="">Select Subject</option>';

    if (!subjects) {
        return;
    }

    // Filter out the 'students' key
    const subjectList = Object.keys(subjects).filter(key => key !== 'students');
    
    subjectList.forEach(subjectName => {
        const tests = Object.keys(subjects[subjectName]).length;
        const iconClass = subjectIcons[subjectName] || 'fa-question';
        
        // Create subject card
        const cardHtml = `
            <div class="subject-card" data-subject="${subjectName}">
                <div class="subject-icon">
                    <i class="fas ${iconClass}"></i>
                </div>
                <h4>${subjectName}</h4>
                <p>${tests} Tests Conducted</p>
            </div>
        `;
        subjectGrid.innerHTML += cardHtml;

        // Populate subject dropdown
        const option = document.createElement('option');
        option.value = subjectName;
        option.textContent = subjectName;
        subjectSelect.appendChild(option);
    });

    // Add event listeners to the new cards
    document.querySelectorAll('.subject-card').forEach(card => {
        card.addEventListener('click', () => {
            subjectSelect.value = card.dataset.subject;
            updateTestDropdown();
        });
    });

    // Enable subject select
    subjectSelect.disabled = false;
}

function updateTestDropdown() {
    const currentClass = classSelect.value;
    const selectedSubject = subjectSelect.value;
    testSelect.innerHTML = '<option value="">Select Test</option>';

    if (!currentClass || !selectedSubject) {
        testSelect.disabled = true;
        return;
    }

    const subjectData = resultsData[currentClass][selectedSubject];
    if (subjectData) {
        Object.keys(subjectData).forEach(testId => {
            const option = document.createElement('option');
            option.value = testId;
            option.textContent = `Test ${testId}`;
            testSelect.appendChild(option);
        });
        testSelect.disabled = false;
    } else {
        testSelect.disabled = true;
    }
}

function searchResult(event) {
    event.preventDefault();
    hideAll();

    const rollNumber = document.getElementById('roll-number').value.trim();
    const subject = subjectSelect.value;
    const test = testSelect.value;
    const currentClass = classSelect.value;

    if (!rollNumber || !subject || !test) {
        showMessage('Please fill all fields to search for a result.', 'info');
        return;
    }

    const classData = resultsData[currentClass];
    const testData = classData?.[subject]?.[test];
    
    if (!classData || !testData) {
        showMessage('No data found for the selected criteria. Please check your selections.', 'error');
        return;
    }

    const studentMarks = testData.students[rollNumber];
    const studentInfo = classData.students[rollNumber];

    if (!studentInfo || studentMarks === undefined) {
        showMessage(`Roll Number ${rollNumber} not found in this class or test.`, 'error');
        return;
    }

    // Display student info
    document.getElementById('student-name').textContent = studentInfo.name;
    document.getElementById('student-roll').textContent = rollNumber;
    document.getElementById('student-class').textContent = currentClass;
    document.getElementById('student-parent').textContent = studentInfo.parent;
    document.getElementById('student-avatar').src = `https://ui-avatars.com/api/?name=${encodeURIComponent(studentInfo.name)}&background=1a73e8&color=fff`;

    // Display result details
    const totalMarks = testData.totalMarks;
    const passMarks = testData.passMarks;
    const percentage = ((studentMarks / totalMarks) * 100).toFixed(2);
    const status = studentMarks >= passMarks ? 'Pass' : 'Fail';
    const statusClass = status.toLowerCase();

    document.getElementById('result-subject').textContent = subject;
    document.getElementById('result-test').textContent = test;
    document.getElementById('result-marks').textContent = studentMarks;
    document.getElementById('result-total').textContent = totalMarks;
    document.getElementById('result-percentage').textContent = `${percentage}%`;
    document.getElementById('result-status').textContent = status;
    document.getElementById('result-status').className = `detail-value status-${statusClass}`;
    
    resultDisplay.style.display = 'block';
    resultDisplay.scrollIntoView({ behavior: 'smooth' });
}

function showMessage(msg, type) {
    messageContainer.textContent = msg;
    messageContainer.className = `message-container message-${type}`;
    messageContainer.style.display = 'block';
}

function hideAll() {
    resultDisplay.style.display = 'none';
    messageContainer.style.display = 'none';
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    updateSubjectCards();
    updateTestDropdown();
});

classSelect.addEventListener('change', () => {
    updateSubjectCards();
    updateTestDropdown();
    hideAll();
});

subjectSelect.addEventListener('change', () => {
    updateTestDropdown();
    hideAll();
});

searchForm.addEventListener('submit', searchResult);