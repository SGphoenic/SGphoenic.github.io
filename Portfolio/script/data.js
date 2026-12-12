/* =====================================================================
   MY CONTENT
   ---------------------------------------------------------------------
   Edit this file to change the About Me page and the Showcase.
   You do not need to touch any HTML.

   Tips:
   - Text goes inside "double quotes". If your text needs a double quote,
     write \" instead.
   - Every item in a list ends with a comma, like the examples below.
   - Images and videos go in the images/ folder. Refer to them as
     "images/your-file.jpg".
   - After saving, refresh the page in your browser to see the change.
   ===================================================================== */


/* ---------------------------------------------------------------------
   ABOUT ME PAGE
   --------------------------------------------------------------------- */
var ABOUT = {

    // Each string is one paragraph. Use \n for a line break inside a paragraph.
    intro: [
        "Hello. My name is Ashley.\nI am currently studying my diploma in Game Development and Technology.",
        "I enjoy making games from scratch as I get to learn and build systems and mechanics from the beginning to the end."
    ],

    // Each group becomes a heading with a numbered list under it.
    // Add a skill by adding a new "..." to a list. Add a whole new group by
    // copying one { title: ..., items: [...] } block.
    skills: [
        {
            title: "Programming Languages",
            items: ["HTML", "CSS", "JavaScript", "C++", "C#", "Java", "Python", "MySQL", "PHP"]
        },
        {
            title: "Softwares",
            items: ["Unity", "Unreal", "Android Studio", "MySQL Workbench", "Amazon Web Services", "Excel", "Powerpoint", "Word"]
        }
    ]
};


/* ---------------------------------------------------------------------
   SHOWCASE PAGE
   ---------------------------------------------------------------------
   Projects appear in the library in the order below. The first one opens
   when the page loads.

   TO ADD A PROJECT: copy this template, paste it into the list below
   (inside the [ ]), and fill it in. Delete any lines you don't need.

    {
        id: "MyNewProject",               // short name, letters and numbers only, must be unique
        title: "My New Project",          // name shown in the library list
        heading: "My New Project",        // big title on the project page
        category: "game",                 // "game" or "web" (used by the filter chips)
        team: "Solo project",             // or "Group project"
        cover: "images/my-cover.jpg",     // square-ish picture for the list
                                          // no picture? use: cover: { text: "NEW", color: "#e8115b" },
        media: [                          // pictures and videos, shown in this order
            { image: "images/shot1.jpg" },
            { video: "images/trailer.mp4" },
            { youtube: "https://www.youtube.com/embed/VIDEO_ID" }
        ],
        description: [                    // one string per paragraph
            "What the project was about."
        ],
        sections: [                       // optional lists under their own heading
            {
                title: "My Contributions",
                items: [
                    "Something I built",
                    { text: "Something with sub-points", items: ["Detail one", "Detail two"] }
                ]
            }
        ]
    },
   --------------------------------------------------------------------- */
var PROJECTS = [

    {
        id: "WebP",
        title: "Web Publishing",
        heading: "Web Publishing Assignment 2",
        category: "web",
        team: "Group project",
        cover: "images/webp1.jpg",
        media: [
            { image: "images/webp1.jpg" },
            { image: "images/webp2.jpg" },
            { image: "images/webp3.jpg" },
            { image: "images/webp4.jpg" },
            { image: "images/webp5.jpg" }
        ],
        description: [
            "We were tasked to work in groups of 5 to create a website for a non-existent or currently existing company.",
            "My group created a false company to target on, the objective was to create a website that allowed consumers to order from nearby branches for delivery or prior to visiting a branch."
        ],
        sections: [
            {
                title: "My Contributions",
                items: [
                    {
                        text: "Order webpage",
                        items: [
                            "Main order page, where the consumer can view the different items that they can order",
                            "Check-out page, where the consumer can view the total cost of the selected items",
                            "Payment page, where the consumer selects if they are eating in or want delivery"
                        ]
                    },
                    {
                        text: "Navigation Bar",
                        items: ["Allowed the consumer to navigate between each webpage"]
                    }
                ]
            }
        ]
    },

    {
        id: "Dsn2",
        title: "Database and Server Networking",
        heading: "Database and Server Networking Assignment 2",
        category: "web",
        team: "Solo project",
        cover: { text: "DB", color: "#0d7377" },
        media: [
            { youtube: "https://www.youtube.com/embed/-WO5E5OIoO0?si=2FAMnwexfE2aZos_" }
        ],
        description: [
            "This is an individual assignment where we had to make an online quiz game that is linked to Amazon Web Sevices (AWS) Database"
        ],
        sections: [
            {
                title: "Programming Lanuages",
                items: ["HTML", "CSS", "MySQL", "PHP"]
            }
        ]
    },

    {
        id: "WebDev1",
        title: "Web Development 1",
        heading: "Web Development Assignment 1",
        category: "web",
        team: "Solo project",
        cover: "images/webDev.jpg",
        media: [
            { image: "images/webDev.jpg" }
        ],
        description: [
            "This was an individual assignment where we were tasked to create a personal website using only HTML and CSS"
        ]
    },

    {
        id: "WebDev2",
        title: "Web Development 2",
        heading: "Web Development Assignment 2",
        category: "web",
        team: "Solo project",
        cover: { text: "JS", color: "#e8115b" },
        media: [
            { youtube: "https://www.youtube.com/embed/w5HXjeteQ5o?si=1A8p6dgebTXTfD4P" }
        ],
        description: [
            "This was an individual assignment where we had to make an interactive JavaScript website that had only one webpage"
        ]
    },

    {
        id: "2D1",
        title: "2D Game Engine 1",
        heading: "2D Game Engine Application Assignment 1",
        category: "game",
        team: "Solo project",
        cover: "images/2dgen1.jpg",
        media: [
            { image: "images/2dgen1.jpg" },
            { image: "images/2dgen1_1.jpg" }
        ],
        description: [
            "This was an individual assignment where we were tasked to create an isometric game"
        ]
    },

    {
        id: "2D2",
        title: "2D Game Engine 2",
        heading: "2D Game Engine Application Assignment 2",
        category: "game",
        team: "Solo project",
        cover: "images/2dgen2.jpg",
        media: [
            { image: "images/2dgen2.jpg" }
        ],
        description: [
            "This was an individual assignment where we were tasked to create a platformer RPG game"
        ]
    },

    {
        id: "2DGameProject",
        title: "2D Game Project",
        heading: "2D Game Project",
        category: "game",
        team: "Group project",
        cover: "images/2dproj.jpg",
        media: [
            { image: "images/2dproj.jpg" },
            { image: "images/2dproj1.jpg" }
        ],
        description: [
            "This was a group studio project. We were given 2 weeks to create a game that spread awareness on a given topic"
        ],
        sections: [
            {
                title: "My Contributions",
                items: ["Inventory System", "Crafting System", "Loading Screen", "Login System"]
            }
        ]
    },

    {
        id: "3DGameProject",
        title: "3D Game Project",
        heading: "3D Game Project",
        category: "game",
        team: "Group project",
        cover: { text: "3D", color: "#1e3264" },
        media: [
            { video: "images/WIU4_GameTrailer.mp4" }
        ],
        description: [
            "This was a group studio project, we were given 2 weeks to create a survival game."
        ],
        sections: [
            {
                title: "My Contributions",
                items: ["Inventory and player hotbar", "Crafting", "Dialogue", "Quest"]
            }
        ]
    },

    {
        id: "FYP",
        title: "Final Year Project",
        heading: "Final Year Project",
        category: "game",
        team: "Group project",
        cover: { text: "FYP", color: "#3a0a84" },
        media: [
            { video: "images/Vestige.mp4" }
        ],
        description: [
            "For my Final Year Project (FYP), I was assigned to work in a group of 6 students to participate in a compeition while using Unreal Engine. Thus, Vestige, a horror puzzle game, was made within the span of 12 weeks."
        ],
        sections: [
            {
                title: "My Contributions",
                items: ["Inventory and player hotbar", "Environment Interactables", "Dialogue", "Player Diary", "Puzzle System", "Main Game HUD UI"]
            }
        ]
    }

];
