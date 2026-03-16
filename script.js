function portalData() {
    return {
        // --- Core Page State ---
        page: 'home',
        
        // --- Payment Portal Logic ---
        payStep: 'form', 
        payData: { id: '', amount: '' }, 
        
        // --- Application & Admission Logic ---
        searchID: '',
        searchResult: null,
        formData: { first: '', last: '', email: '', program: 'B.Tech Computer Science' },
        
        // --- Event Registration Data (Student Corner) ---
        showRegModal: false,
        regStep: 1,
        selectedEvent: '',
        regName: '',

        // --- Curriculum Modal Data (Academics) ---
        showCurriculumModal: false,
        selectedDept: null,

        // --- Event Registration Functions ---
        openRegistration() {
            this.showRegModal = true;
            this.regStep = 1;
        },
        nextRegStep(eventTitle) {
            this.selectedEvent = eventTitle;
            this.regStep = 2;
        },
        completeRegistration() {
            if(!this.regName) {
                alert("Please enter your name");
                return;
            }
            this.regStep = 3;
        },

        // --- Curriculum Modal Functions ---
        openCurriculum(dept) {
            this.selectedDept = dept;
            this.showCurriculumModal = true;
        },
        closeCurriculum() {
            this.showCurriculumModal = false;
            this.selectedDept = null;
        },
        
        // --- Payment Flow Logic ---
        startPaymentFlow() {
            if(!this.payData.id || !this.payData.amount) {
                alert("Please enter both ID and Amount");
                return;
            }
            this.payStep = 'scanner'; 
            
            // Simulate 3 second delay for bank processing
            setTimeout(() => {
                this.payStep = 'success'; 
            }, 3000);
        },

        // --- Academic Data ---
        departments: [
            { name: 'Computer Science', desc: 'Focus on AI, Cloud Computing, and Cybersecurity.', icon: 'fas fa-laptop-code' },
            { name: 'Business (MBA)', desc: 'Management programs for global trade and finance.', icon: 'fas fa-chart-line' },
            { name: 'Robotics', desc: 'Practical labs for mechatronics and automation.', icon: 'fas fa-robot' },
            { name: 'Data Science', desc: 'Advanced analytics, machine learning, and big data solutions.', icon: 'fas fa-database' },
            { name: 'Information Technology', desc: 'Expertise in software development and networking.', icon: 'fas fa-network-wired' },
            { name: 'Biotechnology', desc: 'Integration of biology and technology.', icon: 'fas fa-dna' }
        ],

        // --- Application Records ---
        applications: [
            { id: 'SIT-1001', first: 'Rohit', last: 'Verma', email: 'rohit@example.com', program: 'B.Tech CS', status: 'Pending' },
            { id: 'SIT-1002', first: 'Priya', last: 'Singh', email: 'priya@example.com', program: 'MBA', status: 'Accepted' },
            { id: 'SIT-1003', first: 'Anushka', last: 'Shekhar', email: 'anu@example.com', program: 'B.Tech IT', status: 'Accepted' },
            { id: 'SIT-1004', first: 'Deepika', last: 'Yadav', email: 'deepika@example.com', program: 'Biotechnology', status: 'Pending' }
        ],

        // --- Admission Helper Functions ---
        submitForm() {
            const newId = 'SIT-' + Math.floor(1000 + Math.random() * 9000);
            this.applications.push({ id: newId, ...this.formData, status: 'Pending' });
            alert('SUCCESS! ID: ' + newId);
            this.searchID = newId;
            this.page = 'status';
            this.checkStatus();
        },

        checkStatus() {
            this.searchResult = this.applications.find(a => a.id === this.searchID.toUpperCase());
            if (!this.searchResult) alert('Invalid ID.');
        },

        updateStatus(id, status) {
            const app = this.applications.find(a => a.id === id);
            if (app) app.status = status;
        },

        // --- Contact Helper ---
        sendContactMessage() {
            alert("Thank you! Your message has been received successfully. Our team will get back to you within 24 hours.");
        }
    }
}