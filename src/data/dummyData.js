// src/data/dummyData.js

// Users
export const USERS = [
    {
        id: 1,
        username: "state_admin",
        password: "admin123",
        role: "admin",
        district: "All",
        department: "All",
        name: "State Admin"
    },
    {
        id: 2,
        username: "chennai_roads_mgr",
        password: "mgr123",
        role: "manager",
        district: "Chennai",
        department: "Roads",
        name: "Chennai Roads Manager"
    },
    {
        id: 3,
        username: "madurai_sanitation_mgr",
        password: "mgr123",
        role: "manager",
        district: "Madurai",
        department: "Sanitation",
        name: "Madurai Sanitation Manager"
    },
    {
        id: 4,
        username: "coimbatore_sanitation_worker",
        password: "worker123",
        role: "worker",
        district: "Coimbatore",
        department: "Sanitation",
        name: "Coimbatore Sanitation Worker"
    },
    {
        id: 5,
        username: "madurai_electricity_viewer",
        password: "viewer123",
        role: "viewer",
        district: "Madurai",
        department: "Electricity",
        name: "Madurai Electricity Viewer"
    }
];

// Districts
export const DISTRICTS = [
    "Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem", "Erode", "Thanjavur",
    "Vellore", "Tirunelveli", "Thoothukudi", "Dindigul", "Kanchipuram", "Cuddalore",
    "Nagapattinam", "Villupuram", "Namakkal", "Sivaganga", "Virudhunagar", "Ramanathapuram",
    "Krishnagiri", "Dharmapuri", "Nilgiris", "Ariyalur", "Perambalur", "Karur", "Pudukkottai",
    "Tiruppur", "Kallakurichi", "Tenkasi", "Ranipet", "Tirupattur", "Mayiladuthurai"
];

// Categories
export const CATEGORIES = [
    { name: "Pothole", department: "Roads" },
    { name: "Garbage", department: "Sanitation" },
    { name: "Streetlight", department: "Electricity" },
    { name: "Water Leak", department: "Water" }
];

// Issues
export const INITIAL_ISSUES = [
    {
        id: 101,
        title: "Large pothole near bus stop",
        description: "A big pothole making roads unsafe",
        district: "Chennai",
        category: "Pothole",
        department: "Roads",
        status: "Pending",
        priority: "High",
        votes: 12,
        reportedBy: "user_23",
        createdAt: "2025-09-01T09:30:00Z",
        resolvedAt: null,
        lat: 13.0738,
        lng: 80.2083,
        image: null,
        assignedTo: null
    },
    {
        id: 102,
        title: "Overflowing garbage bin",
        description: "Garbage not collected for 5 days",
        district: "Coimbatore",
        category: "Garbage",
        department: "Sanitation",
        status: "In Progress",
        priority: "Medium",
        votes: 20,
        reportedBy: "user_9",
        createdAt: "2025-09-02T08:15:00Z",
        resolvedAt: null,
        lat: 11.0168,
        lng: 76.9558,
        image: null,
        assignedTo: 4
    },
    {
        id: 103,
        title: "Streetlight not working",
        description: "Dark street near the playground",
        district: "Madurai",
        category: "Streetlight",
        department: "Electricity",
        status: "Resolved",
        priority: "Low",
        votes: 5,
        reportedBy: "user_7",
        createdAt: "2025-08-27T11:00:00Z",
        resolvedAt: "2025-08-30T15:00:00Z",
        lat: 9.9252,
        lng: 78.1198,
        image: null,
        assignedTo: null
    },
    {
        id: 104,
        title: "Water leak in main pipeline",
        description: "Continuous water leakage causing wastage",
        district: "Madurai",
        category: "Water Leak",
        department: "Water",
        status: "Pending",
        priority: "High",
        votes: 15,
        reportedBy: "user_11",
        createdAt: "2025-09-03T10:00:00Z",
        resolvedAt: null,
        lat: 9.9196,
        lng: 78.1212,
        image: null,
        assignedTo: null
    },
    {
        id: 105,
        title: "Broken streetlight on 3rd avenue",
        description: "Light not functioning for 3 nights",
        district: "Chennai",
        category: "Streetlight",
        department: "Electricity",
        status: "In Progress",
        priority: "Medium",
        votes: 8,
        reportedBy: "user_18",
        createdAt: "2025-09-04T19:20:00Z",
        resolvedAt: null,
        lat: 13.0827,
        lng: 80.2707,
        image: null,
        assignedTo: 2
    }
];

// Posts
export const INITIAL_POSTS = [
    {
        id: 201,
        title: "Sanitation drive this weekend",
        content: "Join us for the community cleanup event at Madurai central park.",
        district: "Madurai",
        department: "Sanitation",
        createdAt: "2025-09-01T07:00:00Z",
        assignedTo: null
    },
    {
        id: 202,
        title: "New streetlight installation",
        content: "Installing 20 new streetlights in Coimbatore.",
        district: "Coimbatore",
        department: "Electricity",
        createdAt: "2025-09-02T09:00:00Z",
        assignedTo: 4
    },
    {
        id: 203,
        title: "Road maintenance schedule",
        content: "Potholes in Chennai will be repaired from 10th September.",
        district: "Chennai",
        department: "Roads",
        createdAt: "2025-09-03T08:30:00Z",
        assignedTo: 2
    },
    {
        id: 204,
        title: "Water supply interruption",
        content: "Scheduled maintenance in Madurai affecting water supply.",
        district: "Madurai",
        department: "Water",
        createdAt: "2025-09-04T11:00:00Z",
        assignedTo: null
    },
    {
        id: 205,
        title: "Community awareness campaign",
        content: "Awareness about energy saving and electricity safety.",
        district: "Madurai",
        department: "Electricity",
        createdAt: "2025-09-05T15:00:00Z",
        assignedTo: null
    }
];

// Notifications
export const INITIAL_NOTIFICATIONS = [
    {
        id: 301,
        title: "Issue #101 updated",
        description: "Large pothole status changed to In Progress.",
        district: "Chennai",
        department: "Roads",
        createdAt: "2025-09-02T12:00:00Z"
    },
    {
        id: 302,
        title: "Issue #102 resolved",
        description: "Garbage bin overflow issue has been resolved.",
        district: "Coimbatore",
        department: "Sanitation",
        createdAt: "2025-09-03T14:00:00Z"
    },
    {
        id: 303,
        title: "Streetlight repair scheduled",
        description: "Repairing streetlight on 3rd avenue, Chennai.",
        district: "Chennai",
        department: "Electricity",
        createdAt: "2025-09-04T09:30:00Z"
    },
    {
        id: 304,
        title: "Water pipeline maintenance",
        description: "Madurai water supply interruption for 2 hours.",
        district: "Madurai",
        department: "Water",
        createdAt: "2025-09-05T10:00:00Z"
    },
    {
        id: 305,
        title: "Sanitation alert",
        description: "Overflowing garbage in central Madurai area.",
        district: "Madurai",
        department: "Sanitation",
        createdAt: "2025-09-05T11:30:00Z"
    }
];
