
const employees = [
  {
    id: 1,
    firstname: "Ahsan",
    email: "employee1@example.com",
    password: "password123",
    taskStats: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    },
    tasks: [
      {
        title: "Submit Report",
        description: "Monthly report submission",
        date: "2025-05-08",
        category: "Documentation",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Client Meeting",
        description: "Zoom meeting with client",
        date: "2025-05-09",
        category: "Meetings",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Code Review",
        description: "Review PR #145",
        date: "2025-05-10",
        category: "Development",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      }
    ]
  },
  {
    id: 2,
    firstname: "Kinza",
    email: "employee2@example.com",
    password: "password123",
    taskStats: {
      active: 2,
      newTask: 2,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        title: "Update Website",
        description: "Homepage banner update",
        date: "2025-05-08",
        category: "Frontend",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Fix Login Bug",
        description: "Resolve issue with login API",
        date: "2025-05-09",
        category: "Backend",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Create Test Cases",
        description: "Add unit tests for new feature",
        date: "2025-05-10",
        category: "QA",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      },
      {
        title: "Deploy Build",
        description: "Push staging build to production",
        date: "2025-05-11",
        category: "Deployment",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      }
    ]
  },
  {
    id: 3,
    firstname: "Hamza",
    email: "employee3@example.com",
    password: "password123",
    taskStats: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        title: "Design Logo",
        description: "Create logo for client X",
        date: "2025-05-07",
        category: "Design",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Email Campaign",
        description: "Launch campaign for new product",
        date: "2025-05-09",
        category: "Marketing",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Social Media Audit",
        description: "Analyze engagement on IG and Twitter",
        date: "2025-05-10",
        category: "Marketing",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 4,
    firstname: "Laiba",
    email: "employee4@example.com",
    password: "password123",
    taskStats: {
      active: 1,
      newTask: 1,
      completed: 2,
      failed: 1
    },
    tasks: [
      {
        title: "Write Blog Post",
        description: "Write article on AI in 2025",
        date: "2025-05-08",
        category: "Content",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Edit Video",
        description: "Edit promotional video",
        date: "2025-05-09",
        category: "Media",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Script Voiceover",
        description: "Prepare voiceover script",
        date: "2025-05-10",
        category: "Content",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Thumbnail Design",
        description: "Design YouTube thumbnail",
        date: "2025-05-11",
        category: "Design",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 5,
    firstname: "Bilal",
    email: "employee5@example.com",
    password: "password123",
    taskStats: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        title: "Conduct Interview",
        description: "Interview junior developer candidate",
        date: "2025-05-08",
        category: "HR",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Prepare Onboarding",
        description: "Documents and setup for new joiners",
        date: "2025-05-09",
        category: "HR",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Organize Team Lunch",
        description: "Book venue and invite team",
        date: "2025-05-10",
        category: "Events",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  }
];
const admin=[
    {
        "id": 1,
        "email": "admin@example.com",
        "password": "password123"
      }
];

  export const setLocalStorage = () =>{
     localStorage.setItem('employees',JSON.stringify(employees))
     localStorage.setItem('admin',JSON.stringify(admin))
  }
  export const getLocalStorage= () =>{
     const employees=JSON.parse(localStorage.getItem('employees'))
     const admin=JSON.parse(localStorage.getItem('admin'))

     return{employees,admin}
     
  }