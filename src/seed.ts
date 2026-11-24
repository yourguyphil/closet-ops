export const phases = [
  {
    "id": 0,
    "title": "Planning",
    "tasks": [
      "Measure closet dimensions",
      "Locate electrical outlets",
      "Determine network cable routing",
      "Verify laptop specifications",
      "Inspect laptop battery",
      "Decide initial hardware budget"
    ]
  },
  {
    "id": 1,
    "title": "Laptop Preparation",
    "tasks": [
      "Clean laptop",
      "Inspect vents",
      "Generate and save battery health report",
      "Record verified hardware specifications before wiping",
      "Update BIOS while Windows is still installed",
      "Back up anything worth keeping from Windows",
      "Create Windows or HP recovery media (optional)",
      "Verify RAM compatibility",
      "Upgrade RAM if needed",
      "Upgrade SSD if needed",
      "Download Ubuntu Desktop LTS and verify its checksum",
      "Create the bootable Ubuntu USB installer",
      "Test hardware from the Ubuntu live session",
      "Wipe the internal SSD and install Ubuntu Desktop LTS",
      "Run full system updates and reboot",
      "Reserve a fixed LAN address in the router",
      "Configure Ubuntu power, suspend and lid settings"
    ]
  },
  {
    "id": 2,
    "title": "Physical Setup",
    "tasks": [
      "Purchase or assemble desk",
      "Install monitor",
      "Install docking station",
      "Install laptop stand",
      "Connect keyboard and mouse",
      "Install cable management",
      "Install Ethernet",
      "Install temperature sensor",
      "Install UPS",
      "Organize external storage",
      "Verify airflow"
    ]
  },
  {
    "id": 3,
    "title": "Remote Access",
    "tasks": [
      "Install Tailscale",
      "Configure MFA",
      "Configure trusted devices",
      "Install Tailscale on phone",
      "Configure SSH with key-only login",
      "Enable UFW with access limited to the Tailscale interface",
      "Enable automatic login for the desktop session",
      "Install Sunshine and enable its user service",
      "Secure the Sunshine web UI with a strong admin password",
      "Install Moonlight on phone and pair it",
      "Test Moonlight with the lid closed (monitor or dummy plug)",
      "Test access from cellular data",
      "Test access after reboot"
    ]
  },
  {
    "id": 4,
    "title": "AI Development",
    "tasks": [
      "Install Git",
      "Install GitHub CLI",
      "Install Claude Code",
      "Install Codex",
      "Install T3 Code",
      "Authenticate supported subscriptions",
      "Clone personal repositories",
      "Configure development workspaces",
      "Test coding from phone",
      "Test application previews",
      "Test Git worktrees"
    ]
  },
  {
    "id": 5,
    "title": "Backend Infrastructure",
    "tasks": [
      "Install Docker Engine",
      "Configure Docker Compose",
      "Configure networks",
      "Deploy PostgreSQL",
      "Create development databases",
      "Create application roles",
      "Deploy Redis",
      "Deploy a sample Spring Boot API",
      "Deploy a sample lightweight API",
      "Configure persistent volumes",
      "Configure resource limits",
      "Configure health checks"
    ]
  },
  {
    "id": 6,
    "title": "Website Hosting",
    "tasks": [
      "Deploy reverse proxy",
      "Configure private application routing",
      "Test internal websites",
      "Configure a public domain if needed",
      "Configure Cloudflare Tunnel",
      "Enable HTTPS",
      "Verify database ports remain private",
      "Configure public application security",
      "Test external access"
    ]
  },
  {
    "id": 7,
    "title": "Personal Cloud and Storage",
    "tasks": [
      "Connect primary external HDD",
      "Configure persistent mount paths",
      "Deploy or migrate existing personal cloud",
      "Configure file permissions",
      "Configure database backups",
      "Connect backup HDD",
      "Configure versioned backups",
      "Configure off-site backups",
      "Perform a test restore"
    ]
  },
  {
    "id": 8,
    "title": "Monitoring",
    "tasks": [
      "Install lm-sensors for hardware monitoring",
      "Configure smartmontools drive health monitoring",
      "Install Uptime Kuma",
      "Configure notification service",
      "Configure external heartbeat monitor",
      "Configure temperature alerts",
      "Configure service alerts",
      "Configure backup alerts",
      "Create internal Homepage dashboard"
    ]
  },
  {
    "id": 9,
    "title": "Reliability Testing",
    "tasks": [
      "Test sustained CPU workloads",
      "Test multiple applications running",
      "Test database load",
      "Test large file transfers",
      "Monitor closet temperature",
      "Record idle and loaded power draw",
      "Test automatic service startup",
      "Test UPS behavior safely",
      "Test graceful shutdown",
      "Test recovery after reboot",
      "Document recovery procedures"
    ]
  },
  {
    "id": 10,
    "title": "Automation and Expansion",
    "tasks": [
      "Set up GitHub Actions deployments",
      "Configure container registry",
      "Automate routine backups",
      "Automate application health checks",
      "Evaluate additional self-hosted applications",
      "Identify hardware bottlenecks",
      "Evaluate second server",
      "Evaluate dedicated NAS"
    ]
  }
];

export const inventory = [
  [
    "Compact desk",
    50,
    "Essential"
  ],
  [
    "24-inch monitor",
    85,
    "Recommended"
  ],
  [
    "Keyboard and mouse",
    25,
    "Recommended"
  ],
  [
    "USB-C dock",
    45,
    "Essential"
  ],
  [
    "Laptop cooling stand",
    25,
    "Essential"
  ],
  [
    "4 TB external HDD",
    100,
    "Essential"
  ],
  [
    "Cat6 Ethernet cable",
    12,
    "Essential"
  ],
  [
    "USB flash drive (16 GB+) for Ubuntu installer",
    10,
    "Essential"
  ],
  [
    "Wi-Fi temperature sensor",
    25,
    "Essential"
  ],
  [
    "Cable management kit",
    20,
    "Recommended"
  ],
  [
    "UPS battery backup",
    90,
    "High"
  ],
  [
    "Second 4 TB backup HDD",
    100,
    "High"
  ],
  [
    "Closet ventilation fans",
    25,
    "Conditional"
  ],
  [
    "HDMI dummy plug (headless Moonlight)",
    8,
    "Conditional"
  ],
  [
    "Smart energy-monitoring plug",
    18,
    "Recommended"
  ],
  [
    "RAM upgrade",
    40,
    "Conditional"
  ],
  [
    "1 TB internal SSD",
    65,
    "Conditional"
  ],
  [
    "Monitor arm",
    30,
    "Optional"
  ],
  [
    "Network switch",
    20,
    "Optional"
  ],
  [
    "LED lighting",
    15,
    "Optional"
  ],
  [
    "Storage shelf",
    25,
    "Optional"
  ],
  [
    "Hardware remote management",
    150,
    "Future"
  ]
] as const;
