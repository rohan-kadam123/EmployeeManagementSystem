const employees = [
  {
    id: 1,
    email: "employee1@example.com",
    password: "123",
    tasks: [
      {
        title: "Build Login Page",
        description: "Create and style the login page with TailwindCSS",
        date: "2025-08-14",
        category: "Development",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Fix Navbar Bug",
        description: "Resolve mobile menu toggle issue in React navbar",
        date: "2025-08-15",
        category: "Bug Fix",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Write Unit Tests",
        description: "Add unit tests for authentication components",
        date: "2025-08-20",
        category: "Testing",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      }
    ]
  },
  {
    id: 2,
    email: "employee2@example.com",
    password: "123",
    tasks: [
      {
        title: "Create Dashboard UI",
        description: "Design the admin dashboard with charts and tables",
        date: "2025-08-12",
        category: "Design",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "API Integration",
        description: "Connect dashboard to backend API endpoints",
        date: "2025-08-16",
        category: "Development",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Write Documentation",
        description: "Document API endpoints for frontend usage",
        date: "2025-08-18",
        category: "Documentation",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      }
    ]
  },
  {
    id: 3,
    email: "employee3@example.com",
    password: "123",
    tasks: [
      {
        title: "Create Landing Page",
        description: "Build responsive landing page for marketing site",
        date: "2025-08-10",
        category: "Development",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "SEO Optimization",
        description: "Improve meta tags and page speed score",
        date: "2025-08-14",
        category: "SEO",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Setup Analytics",
        description: "Integrate Google Analytics with dashboard",
        date: "2025-08-17",
        category: "Analytics",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 4,
    email: "employee4@example.com",
    password: "123",
    tasks: [
      {
        title: "Fix Footer Layout",
        description: "Align footer links properly on all screen sizes",
        date: "2025-08-09",
        category: "Bug Fix",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Add Dark Mode",
        description: "Implement dark mode using TailwindCSS",
        date: "2025-08-15",
        category: "Feature",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Migrate Database",
        description: "Move database from MySQL to PostgreSQL",
        date: "2025-08-20",
        category: "Database",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 5,
    email: "employee5@example.com",
    password: "123",
    tasks: [
      {
        title: "Design Logo",
        description: "Create a new logo for the mobile app",
        date: "2025-08-08",
        category: "Design",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Push Notifications",
        description: "Implement push notifications for mobile users",
        date: "2025-08-14",
        category: "Feature",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Update Privacy Policy",
        description: "Revise privacy policy according to new regulations",
        date: "2025-08-19",
        category: "Legal",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  }
]

const admin = [
    {
  id: 1,
  email: "admin@example.com",
  password: "123"
}
];

export const setLocalStorage=()=>{
    localStorage.setItem('employees',JSON.stringify(employees))
      localStorage.setItem('admin',JSON.stringify(admin))
}

export const getLocalStorage=()=>{
    const employees=JSON.parse(localStorage.getItem('employees'));
      const admin=JSON.parse(localStorage.getItem('admin'));

      console.log(employees,admin);
      
}