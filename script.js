document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const form = document.getElementById('registrationForm');
    const studentNameInput = document.getElementById('studentName');
    const studentIdInput = document.getElementById('studentId');
    const emailIdInput = document.getElementById('emailId');
    const contactNoInput = document.getElementById('contactNo');
    const studentList = document.getElementById('studentList');
    const submitBtn = document.getElementById('submitBtn');
    const updateBtn = document.getElementById('updateBtn');
    const cancelBtn = document.getElementById('cancelBtn');
    const editIndexInput = document.getElementById('editIndex');
    const tableContainer = document.getElementById('tableContainer');
    const noRecords = document.getElementById('noRecords');

    // Error message elements
    const nameError = document.getElementById('studentNameError');
    const idError = document.getElementById('studentIdError');
    const emailError = document.getElementById('emailIdError');
    const contactError = document.getElementById('contactNoError');
    
    // App state
    let students = JSON.parse(localStorage.getItem('students')) || [];

    // --- VALIDATION FUNCTIONS ---
    
    const validateName = () => {
        const name = studentNameInput.value.trim();
        const regex = /^[A-Za-z\s]+$/;
        if (!name) {
            nameError.textContent = 'Student name is required.';
            return false;
        }
        if (!regex.test(name)) {
            nameError.textContent = 'Name can only contain letters and spaces.';
            return false;
        }
        nameError.textContent = '';
        return true;
    };

    const validateId = () => {
        const id = studentIdInput.value.trim();
        const regex = /^[0-9]+$/;
        if (!id) {
            idError.textContent = 'Student ID is required.';
            return false;
        }
        if (!regex.test(id)) {
            idError.textContent = 'Student ID can only contain numbers.';
            return false;
        }
        idError.textContent = '';
        return true;
    };

    const validateEmail = () => {
        const email = emailIdInput.value.trim();
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email) {
            emailError.textContent = 'Email is required.';
            return false;
        }
        if (!regex.test(email)) {
            emailError.textContent = 'Please enter a valid email address.';
            return false;
        }
        emailError.textContent = '';
        return true;
    };
    
    const validateContact = () => {
        const contact = contactNoInput.value.trim();
        const regex = /^[0-9]{10,}$/;
            if (!contact) {
            contactError.textContent = 'Contact number is required.';
            return false;
        }
        if (!regex.test(contact)) {
            contactError.textContent = 'Contact number must be at least 10 digits and contain only numbers.';
            return false;
        }
        contactError.textContent = '';
        return true;
    };

    // Main render function
    const renderStudents = () => {
        studentList.innerHTML = '';
        if (students.length === 0) {
            noRecords.classList.remove('hidden');
            studentList.parentElement.classList.add('hidden');
        } else {
            noRecords.classList.add('hidden');
            studentList.parentElement.classList.remove('hidden');
            students.forEach((student, index) => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${student.name}</td>
                    <td>${student.id}</td>
                    <td>${student.email}</td>
                    <td>${student.contact}</td>
                    <td class="actions">
                        <button onclick="editStudent(${index})" class="btn-edit">Edit</button>
                        <button onclick="deleteStudent(${index})" class="btn-delete">Delete</button>
                    </td>
                `;
                studentList.appendChild(row);
            });
        }
        checkTableScrollbar();
    };

    const checkTableScrollbar = () => {
        // This function is now primarily handled by CSS media queries,
        // but can be kept for more complex dynamic adjustments if needed.
    };
    
    const saveStudents = () => {
        localStorage.setItem('students', JSON.stringify(students));
    };

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const isNameValid = validateName();
        const isIdValid = validateId();
        const isEmailValid = validateEmail();
        const isContactValid = validateContact();

        if (isNameValid && isIdValid && isEmailValid && isContactValid) {
            const newStudent = {
                name: studentNameInput.value.trim(),
                id: studentIdInput.value.trim(),
                email: emailIdInput.value.trim(),
                contact: contactNoInput.value.trim()
            };
            students.push(newStudent);
            saveStudents();
            renderStudents();
            form.reset();
        }
    });

    window.editStudent = (index) => {
        const student = students[index];
        studentNameInput.value = student.name;
        studentIdInput.value = student.id;
        emailIdInput.value = student.email;
        contactNoInput.value = student.contact;
        editIndexInput.value = index;

        submitBtn.classList.add('hidden');
        updateBtn.classList.remove('hidden');
        cancelBtn.classList.remove('hidden');
        window.scrollTo(0, 0); // Scroll to top for better UX on mobile
    };

    updateBtn.addEventListener('click', () => {
            const isNameValid = validateName();
        const isIdValid = validateId();
        const isEmailValid = validateEmail();
        const isContactValid = validateContact();
        
        if (isNameValid && isIdValid && isEmailValid && isContactValid) {
            const index = parseInt(editIndexInput.value);
            if (index >= 0) {
                students[index] = {
                    name: studentNameInput.value.trim(),
                    id: studentIdInput.value.trim(),
                    email: emailIdInput.value.trim(),
                    contact: contactNoInput.value.trim()
                };
                saveStudents();
                renderStudents();
                resetFormState();
            }
        }
    });

    cancelBtn.addEventListener('click', () => {
        resetFormState();
    });

    window.deleteStudent = (index) => {
        // Using a custom modal would be better, but confirm is simple for this example.
        if (confirm('Are you sure you want to delete this record?')) {
            students.splice(index, 1);
            saveStudents();
            renderStudents();
        }
    };

    const resetFormState = () => {
        form.reset();
        editIndexInput.value = '';
        submitBtn.classList.remove('hidden');
        updateBtn.classList.add('hidden');
        cancelBtn.classList.add('hidden');
        nameError.textContent = '';
        idError.textContent = '';
        emailError.textContent = '';
        contactError.textContent = '';
    };

    // Add event listeners for real-time validation feedback
    studentNameInput.addEventListener('input', validateName);
    studentIdInput.addEventListener('input', validateId);
    emailIdInput.addEventListener('input', validateEmail);
    contactNoInput.addEventListener('input', validateContact);
    
    // Initial render on page load
    renderStudents();
});